/* Lo que cada página de producto le dice a Google del precio: `npm test`.
 * Con productos inventados: importa la regla, no el catálogo.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { paginasDeFichas } from './fichas-html.js';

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
