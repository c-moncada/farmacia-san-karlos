/* `npm test`: lo que va escrito en el frente de una caja sin foto. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { htmlDeProducto, marcaDe } from './lista-html.js';

test('la caja dice si hay según a2 y su precio; sin el dato, lo del inventario de agosto', () => {
  const caja = (agotado, hay, precio = null) =>
    htmlDeProducto('Gasa Esteril x 1', null, { listaAgregar: 'Agregar' }, agotado, { hay, precio });
  assert.match(caja(false, true), /<a href="\/producto\/gasa-esteril-x-1" data-hay>/);
  assert.match(caja(true, false), / data-nohay>/);
  assert.match(caja(true, null), / data-agotado>/);
  assert.doesNotMatch(caja(false, null), /data-(hay|nohay|agotado)/);
  assert.match(caja(false, true, 160), /<li class="cat-item" data-p="L 160\.00"><a href=/);
  assert.match(caja(false, true, 1234.5), / data-p="L 1,234\.50"/);
  assert.doesNotMatch(caja(false, true), /data-p/);
  /* El precio y la etiqueta los escribe el CSS: el texto del renglón sigue
     siendo el nombre solo, que es lo que indexa el buscador. */
  assert.equal(caja(false, true, 160).replace(/<[^>]+>/g, ''), 'Gasa Esteril x 1');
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
