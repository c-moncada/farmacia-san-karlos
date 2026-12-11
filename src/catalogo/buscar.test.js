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
import { armarConsulta, coincide, crearCorrector, parecido, relajar } from '../../backend/src/busqueda.js';
import { CATEGORIAS_CATALOGO } from '../data/catalogo-categorias.js';
import { puestosDeVenta } from './buscar.js';
import { ordenDeVentas } from './lista-html.js';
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
    ['leche para bebe', 'NESTOGENO'],
    ['perfume', 'BRUT COLONIA'],
    ['rastrillo', 'PRESTOBARBA'],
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
  for (const palabra of ['quemadura', 'quemaduras', 'infeccion', 'antibiotico', 'antibioticos', 'laxante', 'dolor', 'dolores', 'caspa', 'hongos', 'sarna', 'piojos', 'lombrices', 'colesterol', 'tiroides', 'presion', 'gastritis', 'varices', 'flujo', 'canas', 'covid', 'colico', 'colicos', 'depresion', 'riñon', 'polvora', 'herida', 'heridas', 'cortada', 'raspon', 'antiseptico']) {
    assert.equal(corregir(palabra), null, palabra);
  }
  assert.equal(corregir('dolor de cabeza'), null);
});

/* Los resultados como los ordena buscar.js: el más parecido primero y, entre
   parecidos, lo que hay antes que lo que falta (existencia, en lista-html.js)
   y el que más se vende (PRODUCTOS ya viene por ventas). */
const falta = PRODUCTOS.map(([, , , , agotado, hay]) => (hay === false || (hay !== true && agotado) ? 1 : 0));
const enOrden = (texto) => {
  const consulta = armarConsulta(texto);
  return items
    .map((item, puesto) => ({ item, puesto }))
    .filter(({ item }) => coincide(item, consulta))
    .sort(
      (a, b) =>
        parecido(a.item, consulta) - parecido(b.item, consulta) || falta[a.puesto] - falta[b.puesto] || a.puesto - b.puesto,
    )
    .map(({ puesto }) => nombres[puesto]);
};

test('al buscar, primero lo más parecido y, entre parecidos, lo más vendido', () => {
  const alcohol = enOrden('alcohol');
  assert.match(alcohol[0], /^Alcohol /);
  assert.match(alcohol.at(-1), /^Antialcoholicas/);
  assert.match(enOrden('panadol')[0], /^Panadol Ultra/);
  assert.match(normalizar(enOrden('vitamina c')[0]), /^VITAMINA C /);
  assert.match(enOrden('suero')[0], /^Suero /);
});

test('data-orden devuelve el puesto de ventas de cada producto de la página', () => {
  /* La página: categoría por categoría y, adentro, por ventas. */
  const enPagina = CATEGORIAS_CATALOGO.flatMap((_, c) =>
    PRODUCTOS.map(([, categoria], puesto) => [categoria, puesto]).filter(([categoria]) => categoria === c),
  );
  const puestos = puestosDeVenta(
    ordenDeVentas(CATEGORIAS_CATALOGO, PRODUCTOS),
    enPagina.map(([categoria]) => categoria),
  );
  assert.deepEqual(
    puestos,
    enPagina.map(([, puesto]) => puesto),
  );
  assert.equal(puestosDeVenta('0', [0, 0]), null, 'una cadena que no cuadra se descarta');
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

test('cómo se les dice acá (1 de diciembre de 2026): daban cero teniendo el producto', () => {
  for (const [texto, esperado] of [
    ['pañitos', /Toallitas/],
    ['pañitos humedos', /Toallitas/],
    ['toallas humedas', /Toallitas/],
    ['tiritas', /Curita/],
    ['electrolitos', /Pedialyte|Oralectril|Suero/],
    ['pañuelos', /Kleenex/],
    ['mamila', /Mamadera/],
    ['leche de magnesia', /Magnesia/],
    ['gotas para los ojos', /Colirio/],
    ['gotas para el oido', /Oticas/],
    ['lagrimas artificiales', /Lagrima/],
    ['crema humectante', /Hidratante/],
    ['crema para bebe', /Baby/],
    ['repelente de mosquitos', /Repelente|Off/],
    ['zancudos', /Repelente|Off/],
    ['leche nan', /^Nan /],
    ['zithromax', /Azitromicina/],
    ['glucophage', /Metformina/],
    ['motrin', /Ibuprofeno/],
    ['epamin', /Fenitoina/i],
  ]) {
    const primeros = enOrden(texto);
    assert.ok(primeros.length > 0, `${texto}: cero`);
    assert.match(primeros[0], esperado, texto);
  }
  /* "Lancetas" llevaba a Lanzogastric, un medicamento para el estómago. */
  assert.equal(corregir('lancetas'), null);
  /* Lo de antes sigue igual. */
  assert.match(enOrden('toalla sanitaria')[0], /Kotex|Saba/);
});

/* Lo que se le suma al nombre (6 de diciembre de 2026): de las búsquedas de Google que daban cero en el
   sitio, unas 40 eran un producto que está, con una palabra de más. Sin ella, la página muestra las otras
   presentaciones y avisa. */
test('sin la dosis, la forma o para quién, se ven las otras presentaciones de lo mismo', () => {
  assert.equal(relajar('traxil 1 mg'), 'traxil');
  assert.equal(relajar('Matricaria bebés'), 'Matricaria');
  assert.equal(relajar('fenacox arsal'), 'fenacox');
  assert.equal(relajar('crema 30 g'), null, '"crema 30 g" no se vuelve todas las cremas');
  assert.equal(relajar('omeprazol'), null, 'nada que sacar');
  for (const [texto, esperado] of [
    ['andovical crema', /^Andovical/],
    ['matricaria bebes', /^Matricaria/],
    ['ulticlox jarabe', /^Ulticlox/],
    ['kaler 1 mg', /^Kaler/],
    ['menaxol 200 mg', /^Menaxol/],
  ]) {
    const primeros = enOrden(relajar(texto));
    assert.ok(primeros.length > 0, `${texto}: cero`);
    assert.match(primeros[0], esperado, texto);
  }
});

test('palabras comunes no se corrigen a un producto (6 de diciembre de 2026)', () => {
  /* "silla" iba a Cialis, "oxímetro" a un antibiótico, "medicina" a Mesigyna. */
  for (const palabra of ['precio', 'medicina', 'silla', 'oximetro', 'proteina', 'horarios', 'abierto', 'mejor', 'reumavit', 'dormir']) {
    assert.equal(corregir(palabra), null, palabra);
  }
});

test('"precio", los miles, el formol, el agua salina y los "Ovul." (6 de diciembre de 2026)', () => {
  assert.ok(contar('pregabalina') > 0 && contar('pregabalina precio') === contar('pregabalina'));
  for (const [texto, esperado] of [
    ['bioplexin 25000', /^Bioplexin 25,000/],
    ['unicil 1200', /^Unicil 1,200/],
    ['formol', /^Formalina/],
    ['agua salina', /Solucion Salina/],
    ['suero fisiologico', /Solucion Salina/],
  ]) {
    const primeros = enOrden(texto);
    assert.ok(primeros.length > 0, `${texto}: cero`);
    assert.match(primeros[0], esperado, texto);
  }
  assert.ok(enOrden('andizol ovulos').some((nombre) => /Ovul\./.test(nombre)), 'los que dicen "Ovul."');
});
