/* `npm test`: lo que va escrito en el frente de una caja sin foto. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { htmlDeProducto, marcaDe } from './lista-html.js';

test('la caja lleva las unidades de a2 si las hay; si no, lo del inventario de agosto', () => {
  const caja = (agotado, unidades) => htmlDeProducto('Gasa Esteril x 1', null, { listaAgregar: 'Agregar' }, agotado, { unidades });
  assert.match(caja(false, 8), /<a href="\/producto\/gasa-esteril-x-1" data-u="8">/);
  assert.match(caja(true, 0), / data-u="0">/);
  assert.match(caja(false, 1234), / data-u="1,234">/);
  assert.match(caja(false, 2.5), / data-u="2.5">/);
  assert.match(caja(true, null), / data-agotado>/);
  assert.doesNotMatch(caja(false, null), /data-(u|agotado)/);
  /* El número lo escribe el CSS: el texto del enlace sigue siendo el nombre solo. */
  assert.doesNotMatch(caja(false, 8), /unidad/);
});

test('la marca es la primera palabra, y la segunda si la primera es corta', () => {
  for (const [nombre, marca] of [
    ['Fenitoina x 1 Cap. Uni.', 'Fenitoina'],
    ['Gasa Esteril 4"x 4" x 1 Unid.', 'Gasa Esteril'],
    ['Prueba Embarazo ASOL', 'Prueba Embarazo'],
    ['Pañal Niño "P" x 14', 'Pañal Niño'],
    ['Suero Ancal. Frutas x 1 Sobre', 'Suero Ancal'],
    /* La segunda no entra si no es una palabra: ni números ni comillas. */
    ['Vick 44 Jbe 120ml', 'Vick'],
    ['Complejo "B" Pharma Inte x 1 Tab. Uni.', 'Complejo'],
  ]) {
    assert.equal(marcaDe(nombre), marca, nombre);
  }
});
