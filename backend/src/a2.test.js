/* `npm test` en backend/. Lo que manda la PC de la farmacia, con las mañas de
 * a2: el mismo producto escrito de dos maneras y fichas que no son dato. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ALIAS_A2 } from '../db/alias-a2.js';
import { filasDeA2 } from './a2.js';
import { normalizar } from './normalizar.js';

test('arma la clave como la base, suma las fichas repetidas y descarta lo que no es dato', () => {
  const { filas, descartados } = filasDeA2([
    ['Pedialyte Coco 500ml', 95.5, 12],
    ['PEDIALYTE COCO  500 ML', 99, 3],
    ['Gasa Esteril x 1', 2.5, -2],
    ['', 10, 1],
    ['Precio negativo', -1, 1],
    ['Sin unidades', 5, null],
    'no es una fila',
  ]);
  assert.deepEqual(filas, [
    { clave: 'PEDIALYTE COCO 500 ML', nombre: 'Pedialyte Coco 500ml', precio: 99, existencia: 15 },
    { clave: 'GASA ESTERIL X 1', nombre: 'Gasa Esteril x 1', precio: 2.5, existencia: -2 },
  ]);
  assert.equal(descartados, 4);
});

test('lo que en a2 se llama distinto llega al producto del sitio (db/alias-a2.js)', () => {
  const { filas } = filasDeA2([
    ['Algodon Bolsa 20 G. Solf (22.00)', 22, 1],
    ['VICK TARRITO MY 50 G.', 128, 7],
  ]);
  assert.deepEqual(
    filas.map((f) => f.clave),
    ['ALGODON BOLSA 20 G SOLF', 'VICK TARRITO 50 G'],
  );
});

test('si el producto ya se llama como en a2, el par no se usa', () => {
  const { filas } = filasDeA2([['Saca Leche Noor x 1', 180, 6]], new Set(['SACA LECHE NOOR X 1']));
  assert.equal(filas[0].clave, 'SACA LECHE NOOR X 1');
});

test('cada par de alias-a2.js: la de a2 escrita como clave, sin repetir, y otro producto', () => {
  for (const [deA2, delSitio] of ALIAS_A2) {
    assert.equal(normalizar(deA2), deA2, `«${deA2}» no está escrita como clave`);
    assert.notEqual(normalizar(delSitio), deA2, `«${delSitio}» ya coincide con a2: el par sobra`);
  }
  assert.equal(new Set(ALIAS_A2.map(([deA2]) => deA2)).size, ALIAS_A2.length);
});

test('una lista vacía o que no es lista no se acepta', () => {
  assert.throws(() => filasDeA2([]));
  assert.throws(() => filasDeA2(undefined));
});
