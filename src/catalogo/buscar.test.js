/* El buscador contra el catálogo real: `npm test` (necesita
 * src/data/catalogo-productos.js, que escribe `npm run catalogo`).
 *
 * Los casos salen de lo que se midió en octubre de 2026: plurales y errores
 * de tipeo que daban cero resultados en productos que sí están.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PRODUCTOS } from '../data/catalogo-productos.js';
import { CONSULTAS_DEL_LOCAL, PREGUNTA_DE_SALUD, crearCatalogo, sinRelleno } from '../../backend/src/bot.js';
import { armarConsulta, coincide, crearCorrector } from '../../backend/src/busqueda.js';
import { normalizar } from './normalizar.js';

const nombres = PRODUCTOS.map(([nombre]) => nombre);
const items = nombres.map((nombre) => {
  const clave = normalizar(nombre);
  return { clave, palabras: ` ${clave} ` };
});
const contar = (texto) => items.filter((item) => coincide(item, armarConsulta(texto))).length;
const corregir = crearCorrector(nombres);

test('el plural encuentra lo mismo que el singular', () => {
  for (const [plural, singular] of [
    ['pañales', 'pañal'],
    ['cremas', 'crema'],
    ['vitaminas', 'vitamina'],
    ['jabones', 'jabon'],
    ['gasas', 'gasa'],
    ['bebes', 'bebe'],
  ]) {
    assert.ok(contar(plural) >= contar(singular), `${plural}: ${contar(plural)} contra ${contar(singular)}`);
    assert.ok(contar(singular) > 0, `${singular} no está en el catálogo`);
  }
});

test('"pastillas" e "inyección" encuentran como está escrito en el sistema', () => {
  assert.ok(contar('pastillas') > 500);
  assert.ok(contar('inyeccion') > 100);
});

const resultados = (texto) => items.filter((item) => coincide(item, armarConsulta(texto))).map((item) => item.clave);

test('lo que se pide por lo que es encuentra las marcas', () => {
  for (const [busqueda, marca] of [
    ['protector solar', 'UMBRELLA'],
    ['protectores solares', 'HELIOCARE'],
    ['bloqueador solar', 'NIVEA'],
    ['filtro solar', 'NOAD'],
    ['bloqueador', 'LOUV'],
    ['toallas sanitarias', 'KOTEX'],
    ['toallas femeninas', 'SABA'],
    ['pasta dental', 'COLGATE PASTA'],
    ['pasta de dientes', 'SENSODYNE PASTA'],
    ['crema dental', 'COLGATE PASTA'],
    ['cepillo de dientes', 'COLGATE CEPILLO'],
    ['hilo dental', 'COLGATE HILO'],
    ['enjuague bucal', 'LISTERINE'],
    ['condones', 'DUREX'],
    ['preservativos', 'VIVE AMOR'],
    ['formula', 'NAN 1'],
    ['formula infantil', 'ENFAMIL'],
    ['leche para bebe', 'SIMILAC'],
    ['perfume', 'BRUT COLONIA'],
    ['rastrillo', 'PRESTOBARBA'],
    ['crema de afeitar', 'SHAVE'],
    ['pacha', 'PEPE GERBER'],
    ['venditas', 'CURITA'],
    ['tapabocas', 'MASCARILLA QUIRURGICA'],
    ['suero oral', 'PEDIALYTE'],
    ['champu', 'SHAMPOO'],
    ['tinte para el cabello', 'KOLESTON'],
    ['vaporub', 'VICK TARR'],
    ['crema para rozaduras', 'DESITIN'],
  ]) {
    assert.ok(resultados(busqueda).some((clave) => clave.includes(marca)), `${busqueda} no trae ${marca}`);
  }
});

test('los sinónimos no traen lo que no es', () => {
  const sinNada = (busqueda, pedazo) =>
    assert.ok(!resultados(busqueda).some((clave) => clave.includes(pedazo)), `${busqueda} trae ${pedazo}`);
  sinNada('cepillo de dientes', 'ZAPATO');
  sinNada('condones', 'REVIVE');
  sinNada('formula', 'RANITIDINA');
  sinNada('pacha', 'PEPERMINT');
  sinNada('papel higienico', 'KOTEX');
  sinNada('toallitas', 'KOTEX');
  sinNada('protector', 'UMBRELLA');
  sinNada('enjuague bucal', 'BECLOMETASONA');
  // La marca sigue trayendo solo la marca: los sinónimos van en una dirección.
  assert.ok(resultados('kotex').every((clave) => clave.includes('KOTEX')));
  assert.ok(resultados('umbrella').every((clave) => clave.includes('UMBRELLA')));
});

test('corrige errores de tipeo hacia una palabra del catálogo', () => {
  for (const [escrito, esperado] of [
    ['omeprasol', 'omeprazol'],
    ['amoxicilna', 'amoxicilina'],
    ['acitromicina', 'azitromicina'],
    ['setirizina', 'cetirizina'],
    ['dexametazona', 'dexametasona'],
    ['salbutamon', 'salbutamol'],
    ['jarave', 'jarabe'],
    ['pedialite', 'pedialyte'],
    ['asetaminofen', 'acetaminofen'],
    ['presevativos', 'preservativo'],
  ]) {
    const corregido = corregir(escrito);
    assert.equal(normalizar(corregido ?? ''), normalizar(esperado), `${escrito} → ${corregido}`);
    assert.ok(contar(corregido) > 0, `${corregido} no encuentra nada`);
  }
});

test('no cambia una palabra de verdad por otro producto', () => {
  for (const palabra of ['quemadura', 'quemaduras', 'infeccion', 'antibiotico', 'antibioticos', 'laxante', 'dolor', 'dolores', 'caspa', 'hongos']) {
    assert.equal(corregir(palabra), null, palabra);
  }
  assert.equal(corregir('dolor de cabeza'), null);
});

test('deja intacto lo que no hace falta corregir', () => {
  assert.equal(corregir('omeprazol'), null);
  assert.equal(corregir('para la tos'), null);
  assert.equal(corregir('omeprasol 20mg'), 'omeprazol 20mg');
});

/* El bot lee las mismas búsquedas en una frase: lo que le saca a la frase y lo
   que manda a una persona no pueden comerse el nombre de un producto. */
test('el bot: ningún producto del catálogo parece una pregunta de salud o del local', () => {
  const preguntas = [PREGUNTA_DE_SALUD, ...CONSULTAS_DEL_LOCAL.map(([pregunta]) => pregunta)];
  assert.deepEqual(nombres.filter((nombre) => preguntas.some((pregunta) => pregunta.test(normalizar(nombre)))), []);
});

test('el bot encuentra los productos que tienen palabras de relleno en el nombre', () => {
  const catalogo = crearCatalogo(nombres.map((nombre) => ({ nombre, precio: null, hay: null })));
  const perdidos = nombres
    .filter((nombre) => sinRelleno(nombre) !== normalizar(nombre))
    .filter((nombre) => {
      const pedido = sinRelleno(nombre);
      return pedido.length < 3 || !catalogo.buscar(pedido).encontrados.some((item) => item.nombre === nombre);
    });
  assert.deepEqual(perdidos, []);
});
