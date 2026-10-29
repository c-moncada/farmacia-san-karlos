/* `npm test`: lo que va escrito en el frente de una caja sin foto. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { marcaDe } from './lista-html.js';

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
