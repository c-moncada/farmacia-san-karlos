/* Lo que cada página de producto le dice a Google del precio: `npm test`.
 * Con productos inventados: importa la regla, no el catálogo.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { paginasDeFichas, paginasDeNecesidades, unidadesDe } from './fichas-html.js';
import { rutaProducto } from './rutas.js';

/* Lo sella vite.config.js al compilar; acá no hay compilación. */
globalThis.__FOTOS_DISPONIBLES__ = [];

/* [nombre, categoría, miniatura, nota, agotado, hay, precio] */
const productos = [
  ['Tartarosal x 1 Sobre', 0, null, null, false, true, 5],
  ['Kemicol Shampoo 120ml', 0, null, 'Shampoo con ketoconazol.\nFrasco de 120 ml.', true, false, 1496.5],
  ['Rivotril 2mg x 30 Tab.', 0, null, null, false, true, 300],
  ['Calmante x 30 Tab.', 0, null, 'Tabletas de clonazepam.', false, true, 300],
  ['Alcohol Isopropilico 480ml', 0, null, null, false, null, null],
];
const cabezas = Object.fromEntries(
  paginasDeFichas([{ nombre: 'Otros productos', cuenta: productos.length }], productos)
    .filter((pagina) => pagina.tipo === 'producto')
    .map((pagina) => [pagina.nombre, pagina.cabeza]),
);
const marcado = (nombre) =>
  JSON.parse(cabezas[nombre].match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find(
    (nodo) => nodo['@type'] === 'Product',
  );

test('el precio por unidad: cajas de varias, no la suelta ni lo que no se cuenta por pieza', () => {
  assert.deepEqual(unidadesDe('Metformina Denk 850mg x 30 Comp.'), { n: 30, palabra: 'comprimido' });
  assert.deepEqual(unidadesDe('Andivagil "C" 100mg x 6 Ovul.'), { n: 6, palabra: 'óvulo' });
  assert.deepEqual(unidadesDe('Eutirox 25mg x 50 Tab'), { n: 50, palabra: 'tableta' });
  assert.equal(unidadesDe('Acetaminofen ASOL. 500mg x 1 Tab. Uni.'), null);
  assert.equal(unidadesDe('Gasa Esteril 4"x 4" x 1 Unid.'), null);
  assert.equal(unidadesDe('Toallitas Huggies x 80'), null);
  assert.equal(unidadesDe('Kfenac 100mg x 10 Cap. Uni.'), null, '"Uni.": no se sabe si el precio es de una o de la caja');
  const [pagina] = paginasDeFichas([{ nombre: 'Tabletas y cápsulas', cuenta: 1 }], [['Metformina Prueba 850mg x 30 Comp.', 0, null, null, false, true, 248]])
    .filter((p) => p.tipo === 'producto');
  assert.match(pagina.contenido, /<small class="ficha-unidad">L 8\.27 cada comprimido<\/small>/);
  assert.match(pagina.contenido, /cuesta L 248\.00, L 8\.27 cada comprimido en/);
});

test('con precio de a2: Product con su Offer, y el precio en la descripción', () => {
  const { offers, image } = marcado('Tartarosal x 1 Sobre');
  assert.deepEqual([offers.price, offers.priceCurrency], ['5.00', 'HNL']);
  assert.match(offers.availability, /InStock$/);
  assert.equal(image, undefined, 'sin foto propia no se inventa una imagen');
  assert.match(cabezas['Tartarosal x 1 Sobre'], /name="description" content="Precio de Tartarosal x 1 Sobre: L 5\.00\. Disponible en /);

  const kemicol = marcado('Kemicol Shampoo 120ml');
  assert.equal(kemicol.offers.price, '1496.50', 'sin la coma de los miles');
  assert.match(kemicol.offers.availability, /OutOfStock$/);
  assert.equal(kemicol.description, 'Shampoo con ketoconazol. Frasco de 120 ml.');
  assert.match(cabezas['Kemicol Shampoo 120ml'], /L 1,496\.50\. Por ahora no disponible en /);
});

test('sin precio, o controlado: ni Product ni el precio en la descripción', () => {
  for (const nombre of ['Rivotril 2mg x 30 Tab.', 'Calmante x 30 Tab.', 'Alcohol Isopropilico 480ml']) {
    assert.equal(marcado(nombre), undefined, nombre);
    assert.match(cabezas[nombre], /name="description" content="[^"]*preguntá el precio/, nombre);
    assert.doesNotMatch(cabezas[nombre], /content="[^"]*L 300/, nombre);
  }
});

test('la página de cada necesidad: sus productos, sin agotados ni controlados', () => {
  const lista = [
    ['Metformina Denk 850mg x 30 Tab.', 0, null, null, false, true, 120],
    ['Glucometro Accu-Chek Instant', 0, null, null, true, false, 900],
    ['Losartan Calox 50mg x 30 Tab.', 0, null, null, false, null, null],
    ['Calmante x 30 Tab.', 0, null, 'Tabletas de clonazepam y losartán.', false, true, 300],
    ['Tartarosal x 1 Sobre', 0, null, null, false, true, 5],
  ];
  const paginas = paginasDeNecesidades([{ nombre: 'Otros productos', cuenta: lista.length }], lista);
  assert.deepEqual(
    paginas.map((pagina) => [pagina.ruta, pagina.cuantos]),
    [
      ['/para/diabetes', 1],
      ['/para/presion-y-corazon', 1],
    ],
    'una necesidad sin productos no tiene página, y el agotado y el controlado no cuentan',
  );
  const [diabetes, corazon] = paginas;
  assert.ok(diabetes.contenido.includes(`<a href="${rutaProducto('Metformina Denk 850mg x 30 Tab.')}"`));
  assert.ok(!diabetes.contenido.includes('Glucometro'), 'el agotado no va');
  assert.ok(!corazon.contenido.includes('Calmante'), 'el controlado no va aunque nombre losartán');
  assert.ok(diabetes.contenido.includes('href="/para/presion-y-corazon"'), 'enlaza a las otras necesidades');
  assert.match(diabetes.cabeza, /<title>Medicamentos para la diabetes: precios en Tegucigalpa, Honduras — /);
});

test('cada producto enlaza a la página de su necesidad, también si no hay', () => {
  const lista = [
    ['Metformina Denk 850mg x 30 Tab.', 0, null, null, false, true, 120],
    ['Glucometro Accu-Chek Instant', 0, null, null, true, false, 900],
    ['Losartan Calox 50mg x 30 Tab.', 0, null, null, false, null, null],
    ['Calmante x 30 Tab.', 0, null, 'Tabletas de clonazepam y losartán.', false, true, 300],
    ['Tartarosal x 1 Sobre', 0, null, null, false, true, 5],
  ];
  const paginas = paginasDeFichas([{ nombre: 'Otros productos', cuenta: lista.length }], lista);
  const de = (nombre) => paginas.find((pagina) => pagina.nombre === nombre && pagina.tipo === 'producto').contenido;
  assert.ok(de('Metformina Denk 850mg x 30 Tab.').includes('<a href="/para/diabetes">'));
  assert.ok(de('Glucometro Accu-Chek Instant').includes('<a href="/para/diabetes">'), 'el que no hay, más que nunca');
  assert.ok(!de('Calmante x 30 Tab.').includes('class="ficha-para"'), 'el controlado no');
  assert.ok(!de('Tartarosal x 1 Sobre').includes('class="ficha-para"'));
  const categoria = paginas.find((pagina) => pagina.tipo === 'categoria').contenido;
  assert.ok(categoria.includes('href="/para/presion-y-corazon"'), 'la categoría enlaza a las necesidades');
});
