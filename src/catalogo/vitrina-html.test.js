/* La vitrina de la portada contra el catálogo real: `npm test` (necesita
 * src/data/catalogo-productos.js, que escribe `npm run catalogo`).
 *
 * Lo que importa no es el HTML sino que cada producto caiga donde va: es
 * información de salud y sale en la página más vista del sitio.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { CATEGORIAS_CATALOGO } from '../data/catalogo-categorias.js';
import { PRODUCTOS } from '../data/catalogo-productos.js';
import { escapar } from './lista-html.js';
import { htmlDeVitrina, masBuscados, productosPorNecesidad } from './vitrina-html.js';

const TODAS = productosPorNecesidad(CATEGORIAS_CATALOGO, PRODUCTOS);
/* Los bloques de la portada: sin las necesidades que solo tienen página. */
const bloques = Object.fromEntries(
  TODAS.filter(({ necesidad }) => !necesidad.soloPagina).map(({ necesidad, productos }) => [
    necesidad.id,
    productos.map(([nombre]) => nombre),
  ]),
);
const VISIBLES = 6;
const hay = (id, patron) => bloques[id].some((nombre) => patron.test(nombre));

test('los seis bloques se llenan', () => {
  assert.equal(Object.keys(bloques).length, 6);
  for (const [id, nombres] of Object.entries(bloques)) assert.ok(nombres.length >= 6, `${id} tiene ${nombres.length}`);
});

test('cada principio activo cae en su bloque', () => {
  assert.ok(hay('diabetes', /Metformina/));
  assert.ok(hay('corazon', /Losartan|Irbesartan/));
  assert.ok(hay('ninos', /Pedialyte|Gerber/));
  assert.ok(hay('gripe', /Loratadina|Gripex/));
  assert.ok(hay('dolor', /Acetaminofen/));
  assert.ok(hay('estomago', /Omeprazol/));
});

test('lo que se parece y no es', () => {
  assert.ok(!hay('diabetes', /Dologlucoflex/), 'glucosamina no es glucosa');
  assert.ok(!hay('dolor', /cardio/i), 'la aspirina del corazón no va en dolor');
  assert.ok(!hay('ninos', /Adulto/), 'el pañal de adulto no es de niños');
  assert.ok(!hay('gripe', /Muscular/), 'el Zepol muscular no es para la gripe');
  assert.ok(!hay('ninos', /Aspirina/) && !hay('dolor', /Aspirina Niño/), 'la aspirina no se le da a un niño');
});

test('las gotas para los ojos van en Ojos, no en Dolor y fiebre (6 de diciembre de 2026)', () => {
  const de = (id) =>
    productosPorNecesidad(CATEGORIAS_CATALOGO, [
      ['3A Ofteno Gotas 5ml', 5, null, '3A Ofteno, gotas para los ojos de diclofenaco sódico 0,1 %.', false, true, 100],
      ['Nazil Gotas 15ml', 5, null, 'Nazil Ofteno, gotas para los ojos de nafazolina 0,1 %.', false, true, 80],
      ['Diclofenac ASOL 50mg x 1 Tab.', 0, null, null, false, true, 3],
    ]).find(({ necesidad }) => necesidad.id === id).todos.map(([n]) => n);
  assert.deepEqual(de('dolor'), ['Diclofenac ASOL 50mg x 1 Tab.']);
  assert.deepEqual(de('ojos'), ['3A Ofteno Gotas 5ml', 'Nazil Gotas 15ml']);
});

test('arriba de cada bloque no hay dos con la misma primera palabra, si alcanza', () => {
  for (const [id, nombres] of Object.entries(bloques)) {
    const primera = (nombre) => nombre.split(/\s+/)[0].toLowerCase();
    const distintas = new Set(nombres.map(primera)).size;
    const arriba = new Set(nombres.slice(0, VISIBLES).map(primera)).size;
    assert.ok(arriba >= Math.min(VISIBLES, distintas) - 1, `${id}: ${nombres.slice(0, VISIBLES).join(' · ')}`);
  }
});

test('cada bloque muestra 24 como mucho y la franja dice cuántos hay', () => {
  for (const { necesidad, productos, total } of productosPorNecesidad(CATEGORIAS_CATALOGO, PRODUCTOS)) {
    assert.ok(productos.length <= 24 && total >= productos.length, necesidad.id);
  }
});

test('arriba de cada bloque no se repite nada de los bloques anteriores', () => {
  const vistos = new Set();
  for (const [id, nombres] of Object.entries(bloques)) {
    for (const nombre of nombres.slice(0, VISIBLES)) {
      assert.ok(!vistos.has(nombre), `${nombre} se ve arriba de dos bloques (el segundo, ${id})`);
      vistos.add(nombre);
    }
  }
});

test('las necesidades con página y sin bloque en la portada (22 de noviembre de 2026)', () => {
  const paginas = Object.fromEntries(
    TODAS.filter(({ necesidad }) => necesidad.soloPagina).map(({ necesidad, todos }) => [necesidad.id, todos.map(([n]) => n)]),
  );
  assert.deepEqual(Object.keys(paginas), ['planificacion', 'colesterol', 'tiroides', 'desparasitantes', 'hongos', 'acne', 'ojos', 'antibioticos', 'embarazo', 'hemorroides', 'piojos', 'botica', 'adulto-mayor', 'relajantes', 'heridas']);
  const tiene = (id, patron) => paginas[id].some((nombre) => patron.test(nombre));
  assert.ok(tiene('planificacion', /Mesigyna|Depoprovera/) && tiene('planificacion', /Prueba Embarazo/));
  assert.ok(tiene('colesterol', /Atorvastatina|Liposan/));
  assert.ok(tiene('tiroides', /Eutirox/));
  assert.ok(tiene('desparasitantes', /Albendazol/));
  assert.ok(tiene('hongos', /Fluconazol/) && tiene('hongos', /Andivagil/));
  assert.ok(!tiene('planificacion', /lubricante/i), 'un lubricante no es planificación');
  assert.ok(tiene('ojos', /Lagrimax/) && !tiene('ojos', /Spray/), 'el spray nasal de nafazolina no es de los ojos');
  assert.ok(tiene('antibioticos', /Amoxicilina/) && tiene('embarazo', /Prenatales|Acfol/));
  assert.ok(tiene('hemorroides', /Daflon/) && tiene('piojos', /Permetrina/));
  assert.ok(!tiene('embarazo', /Bencobal/), 'un complejo B no es prenatal');
  assert.ok(tiene('heridas', /Sulfadiazina de Plata/) && tiene('heridas', /Recoveron N/));
  assert.ok(!tiene('heridas', /Tab\.|Bucal|Granulado/), 'ni las tabletas de sulfadiazina, ni el enjuague, ni el granulado');
  assert.ok(tiene('botica', /Creolina/) && tiene('botica', /Borax/) && tiene('botica', /Alumbre/));
  assert.ok(!tiene('botica', /Dermacare|Alka|Andrews|Vick|Mentolina/), 'ni los de marca ni los que solo la llevan en la fórmula');
  assert.ok(tiene('adulto-mayor', /Pañal Adulto/) && tiene('adulto-mayor', /Ensure/) && !tiene('adulto-mayor', /Gripex|Tosan|Afrin/));
  assert.ok(!Object.values(paginas).flat().some((nombre) => /Cytotec|Misoprostol|Tramadol|Rivotril/i.test(nombre)), 'ningún controlado');
  const portada = htmlDeVitrina(CATEGORIAS_CATALOGO, PRODUCTOS);
  /* Sin bloque, pero con su enlace al pie, en "Por necesidad". */
  assert.ok(!/<section class="vit-bloque"[^>]*aria-labelledby="vit-(planificacion|colesterol|ojos)"/.test(portada), 'no son bloques de la portada');
  assert.match(portada, /aria-labelledby="vit-nec"><p id="vit-nec">Por necesidad<\/p><a href="\/para\/planificacion-familiar">Planificación familiar<\/a>/);
});

test('ningún controlado en la portada', () => {
  for (const nombres of Object.values(bloques)) {
    assert.ok(!nombres.some((nombre) => /Tramadol|Tramacet|Rivotril|Clonazepam|Avamigran|Cytotec/i.test(nombre)));
  }
});

test('lo más buscado: sin el agotado ni el controlado, y con lo que hay hoy', () => {
  const inventados = [
    ['Tartarosal x 1 Sobre', 0, null, null, true],
    ['Kemicol Shampoo 120ml', 0, null, 'Tabletas de clonazepam.'],
    ['Rubadol Forte x 1 Tab Uni', 0, null, null],
  ];
  assert.deepEqual(masBuscados(inventados), ['Rubadol Forte x 1 Tab Uni']);
  const hoy = masBuscados(PRODUCTOS);
  assert.ok(hoy.length >= 12, `quedan ${hoy.length}: hay que rehacer MAS_BUSCADOS`);
  assert.ok(!hoy.some((nombre) => /Rebasin|Traxil|Etizepan|Terfamex|Tramadol/i.test(nombre)));
});

test('el HTML enlaza cada producto, cada categoría y la receta', () => {
  const html = htmlDeVitrina(CATEGORIAS_CATALOGO, PRODUCTOS);
  const productos = Object.values(bloques).reduce((suma, nombres) => suma + nombres.length, 0);
  assert.equal((html.match(/<a class="vit-p" href="\/producto\//g) ?? []).length, productos);
  for (const categoria of CATEGORIAS_CATALOGO.filter((c) => c.cuenta > 0)) {
    assert.ok(html.includes(`>${escapar(categoria.nombre)}</a>`), categoria.nombre);
  }
  assert.ok(html.includes('href="https://wa.me/'), 'el botón de la receta');
});
