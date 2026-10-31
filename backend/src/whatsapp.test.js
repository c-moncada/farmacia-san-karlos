/* `npm test` en backend/. El idioma de Meta, con avisos como los de su
 * documentación. */
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { test } from 'node:test';
import { cuerpoDeMensaje, firmaValida, mensajesDe } from './whatsapp.js';

test('la firma: acepta la de Meta y rechaza cualquier otra', () => {
  const cuerpo = Buffer.from('{"entry":[{"texto":"ñandú"}]}');
  const firma = `sha256=${createHmac('sha256', 'secreto').update(cuerpo).digest('hex')}`;
  assert.equal(firmaValida(cuerpo, firma, 'secreto'), true);
  assert.equal(firmaValida(cuerpo, firma, 'otro secreto'), false);
  assert.equal(firmaValida(Buffer.from('{"entry":[]}'), firma, 'secreto'), false);
  assert.equal(firmaValida(cuerpo, 'sha256=corta', 'secreto'), false);
  assert.equal(firmaValida(cuerpo, undefined, 'secreto'), false);
});

const aviso = (...messages) => ({ entry: [{ changes: [{ value: { messaging_product: 'whatsapp', messages } }] }] });

test('saca los mensajes de un aviso', () => {
  assert.deepEqual(
    mensajesDe(
      aviso(
        { id: 'a', from: '50499990000', type: 'text', text: { body: 'hola' } },
        { id: 'b', from: '50499990000', type: 'location', location: { latitude: 14.1, longitude: -87.2 } },
        { id: 'c', from: '50499990000', type: 'image', image: { id: 'x' } },
        { id: 'd', from_user_id: 'HN.123', type: 'text', text: { body: 'sin teléfono' } },
      ),
    ),
    [
      { id: 'a', cliente: '50499990000', texto: 'hola' },
      { id: 'b', cliente: '50499990000', ubicacion: 'https://maps.google.com/?q=14.1,-87.2' },
      { id: 'c', cliente: '50499990000' },
      { id: 'd', cliente: 'HN.123', texto: 'sin teléfono' },
    ],
  );
});

test('lo que no pide respuesta no es un mensaje', () => {
  assert.deepEqual(mensajesDe(aviso({ id: 'a', from: '504', type: 'reaction' }, { id: 'b', from: '504', type: 'sticker' })), []);
  assert.deepEqual(mensajesDe({ entry: [{ changes: [{ value: { statuses: [{ status: 'delivered' }] } }] }] }), []);
  assert.deepEqual(mensajesDe({}), []);
});

test('escribe el mensaje de vuelta: a un teléfono, a un id y con botón', () => {
  assert.deepEqual(cuerpoDeMensaje('50499990000', { texto: 'hola' }), {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: '50499990000',
    type: 'text',
    text: { body: 'hola' },
  });
  assert.equal(cuerpoDeMensaje('HN.123', { texto: 'hola' }).recipient, 'HN.123');
  assert.equal(cuerpoDeMensaje('HN.123', { texto: 'hola' }).to, undefined);

  const conBoton = cuerpoDeMensaje('504', { texto: 'tocá', boton: 'Enviar', url: 'https://wa.me/504' });
  assert.equal(conBoton.type, 'interactive');
  assert.deepEqual(conBoton.interactive, {
    type: 'cta_url',
    body: { text: 'tocá' },
    action: { name: 'cta_url', parameters: { display_text: 'Enviar', url: 'https://wa.me/504' } },
  });
});
