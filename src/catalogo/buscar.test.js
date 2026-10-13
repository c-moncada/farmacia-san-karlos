/* El buscador contra el catálogo real: `npm test` (necesita
 * src/data/catalogo-productos.js, que escribe `npm run catalogo`).
 *
 * Los casos salen de lo que se midió en octubre de 2026: plurales y errores
 * de tipeo que daban cero resultados en productos que sí están.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PRODUCTOS } from '../data/catalogo-productos.js';
import { armarConsulta, coincide, crearCorrector } from './buscar.js';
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
  ]) {
    const corregido = corregir(escrito);
    assert.equal(normalizar(corregido ?? ''), normalizar(esperado), `${escrito} → ${corregido}`);
    assert.ok(contar(corregido) > 0, `${corregido} no encuentra nada`);
  }
});

test('deja intacto lo que no hace falta corregir', () => {
  assert.equal(corregir('omeprazol'), null);
  assert.equal(corregir('para la tos'), null);
  assert.equal(corregir('omeprasol 20mg'), 'omeprazol 20mg');
});
