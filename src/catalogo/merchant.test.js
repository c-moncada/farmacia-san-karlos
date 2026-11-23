// La lista para Google Merchant Center (merchant.js), con productos inventados:
// solo lo que no es medicamento, con foto propia, precio y existencia de a2.
import test from 'node:test';
import assert from 'node:assert/strict';
import { feedMerchant } from './merchant.js';

const CATEGORIAS = [{ nombre: 'Cosméticos y cuidado de la piel' }, { nombre: 'Tabletas y cápsulas' }, { nombre: 'Primeros auxilios y material médico' }];
const FOTO = (slug) => `/img/productos/${slug}.200.jpg`;
const PRODUCTOS = [
  ['Nivea Lata 150ml', 0, FOTO('nivea-lata-150-ml'), null, false, true, 110],
  ['Crema Agotada 50g', 0, FOTO('crema-agotada-50-g'), 'Crema hidratante.\nTarro de 50 g.', false, false, 80],
  ['Metformina 850mg x 30 Tab.', 1, FOTO('metformina'), null, false, true, 248], // medicamento
  ['Crema sin Foto 20g', 0, null, null, false, true, 50], // sin foto propia
  ['Crema de Internet', 0, 'https://images.openfoodfacts.org/x.200.jpg', null, false, true, 50], // la foto no es propia
  ['Crema sin Dato', 0, FOTO('crema-sin-dato'), null, false, null, 50], // a2 no la tiene
  ['Jeringa 3ml x 1', 2, FOTO('jeringa-3-ml-x-1'), null, false, true, 5], // material que Google restringe
];
const { cuantos, tsv } = feedMerchant(CATEGORIAS, PRODUCTOS, 'https://farmacia-san-karlos.vercel.app');
const filas = tsv.trim().split('\n').map((f) => f.split('\t'));

test('solo lo que no es medicamento, con foto propia, precio y dato de a2', () => {
  assert.equal(cuantos, 2);
  assert.deepEqual(filas.slice(1).map((f) => f[1]), ['Nivea Lata 150ml', 'Crema Agotada 50g']);
});

test('cada renglón con los campos que pide Google, sin tabuladores adentro', () => {
  assert.equal(filas[0].join(','), 'id,title,description,link,image_link,availability,price,condition,identifier_exists,product_type');
  const [nivea, agotada] = filas.slice(1);
  assert.deepEqual(nivea, [
    'nivea-lata-150-ml',
    'Nivea Lata 150ml',
    'Nivea Lata 150ml. Cosméticos y cuidado de la piel en Farmacia San Karlos, Barrio Guanacaste, Tegucigalpa.',
    'https://farmacia-san-karlos.vercel.app/producto/nivea-lata-150-ml',
    'https://farmacia-san-karlos.vercel.app/img/productos/nivea-lata-150-ml.400.jpg',
    'in_stock',
    '110.00 HNL',
    'new',
    'no',
    'Cosméticos y cuidado de la piel',
  ]);
  assert.equal(agotada[2], 'Crema hidratante. Tarro de 50 g.');
  assert.equal(agotada[5], 'out_of_stock');
  for (const f of filas) assert.equal(f.length, 10);
});
