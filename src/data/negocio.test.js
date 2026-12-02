import { test } from 'node:test';
import assert from 'node:assert/strict';

/* Una pregunta con fecha (`hasta`) sale hasta ese día y después no. __HOY__ es
   la fecha que sella vite.config.js al compilar; acá se simula, y cada import
   con otra dirección es otro módulo, con su propio __HOY__. */
async function preguntasEl(hoy) {
  globalThis.__HOY__ = hoy;
  try {
    return (await import(`./negocio.js?hoy=${hoy}`)).PREGUNTAS.map((pregunta) => pregunta.q);
  } finally {
    delete globalThis.__HOY__;
  }
}

test('la pregunta de fin de año sale hasta el 1 de enero y después no', async () => {
  const finDeAnio = '¿Abren en Navidad y en Año Nuevo?';
  assert.ok((await preguntasEl('2026-12-01')).includes(finDeAnio));
  assert.ok((await preguntasEl('2027-01-01')).includes(finDeAnio));
  const despues = await preguntasEl('2027-01-02');
  assert.ok(!despues.includes(finDeAnio));
  assert.ok(despues.includes('¿Puedo pagar con tarjeta?'), 'las que no tienen fecha siguen');
});

test('la lista para mandársela a alguien: los productos, el total y cómo pedirla desde afuera', async () => {
  const { mensajeLista, mensajeListaCompartida } = await import('./negocio.js');
  const lista = [{ nombre: 'Pedialyte Coco 500ml', cantidad: 2 }, { nombre: 'Gasa Esteril x 1', cantidad: 1 }];
  const texto = mensajeListaCompartida(lista, 'Total según la página: L 220.00');
  assert.match(texto, /^Te paso mi lista de Farmacia San Karlos \(Barrio Guanacaste, Tegucigalpa\):/);
  assert.match(texto, /\n- 2 x Pedialyte Coco 500ml\n- Gasa Esteril x 1\n\nTotal según la página: L 220\.00\n/);
  assert.match(texto, /\+504 3282-8249/);
  assert.match(texto, /https:\/\/farmacia-san-karlos\.vercel\.app\/catalogo$/);
  /* El mensaje a la farmacia no cambió: el bot lo lee por su forma. */
  assert.equal(
    mensajeLista(lista),
    'Hola, les escribo desde el catálogo de la página.\n\n*Quisiera pedir:*\n- 2 x Pedialyte Coco 500ml\n- Gasa Esteril x 1\n\nGracias.',
  );
});
