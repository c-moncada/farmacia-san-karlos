/* `npm test` en backend/. Lo que manda la PC de la farmacia, con las mañas de
 * a2: el mismo producto escrito de dos maneras y fichas que no son dato. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { filasDeA2 } from './a2.js';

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

test('una lista vacía o que no es lista no se acepta', () => {
  assert.throws(() => filasDeA2([]));
  assert.throws(() => filasDeA2(undefined));
});
