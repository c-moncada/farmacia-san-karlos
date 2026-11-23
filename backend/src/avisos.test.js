// Lo que manda la página para "Avisame cuando llegue" (avisos.js): solo
// suscripciones de los servicios de notificaciones de los navegadores, porque el
// servidor después le manda un POST a esa dirección.
import test from 'node:test';
import assert from 'node:assert/strict';
import { paginaDe, validarAviso } from './avisos.js';

test('la dirección del producto es la del sitio (rutas.js)', () => {
  assert.equal(paginaDe('Pedialyte Coco 500ml'), 'https://farmacia-san-karlos.vercel.app/producto/pedialyte-coco-500-ml');
  assert.equal(paginaDe('Ácido Bórico x 1 Sobre'), 'https://farmacia-san-karlos.vercel.app/producto/acido-borico-x-1-sobre');
});

const keys = { p256dh: 'B'.repeat(87), auth: 'a'.repeat(22) };
const con = (endpoint, extra = {}) => ({ suscripcion: { endpoint, keys }, producto: 'Mentis x 24 Cap.', ...extra });

test('acepta los servicios de Google, Mozilla, Apple y Microsoft', () => {
  for (const endpoint of [
    'https://fcm.googleapis.com/fcm/send/abc123',
    'https://updates.push.services.mozilla.com/wpush/v2/abc',
    'https://web.push.apple.com/QGuQyavXutnMH',
    'https://wns2-par02p.notify.windows.com/w/?token=abc',
  ]) {
    assert.deepEqual(validarAviso(con(endpoint)), { endpoint, ...keys, clave: 'MENTIS X 24 CAP' }, endpoint);
  }
});

test('rechaza cualquier otra dirección y lo que no cuadra', () => {
  for (const endpoint of [
    'http://fcm.googleapis.com/fcm/send/abc',
    'https://fcm.googleapis.com.evil.com/x',
    'https://evil.com/fcm.googleapis.com/x',
    'https://localhost/x',
    'https://169.254.169.254/latest',
  ]) {
    assert.equal(validarAviso(con(endpoint)), null, endpoint);
  }
  assert.equal(validarAviso(con('https://fcm.googleapis.com/fcm/send/a', { producto: '' })), null);
  assert.equal(validarAviso({ suscripcion: { endpoint: 'https://fcm.googleapis.com/fcm/send/a', keys: { p256dh: 'x', auth: 'y' } }, producto: 'X' }), null);
  assert.equal(validarAviso(null), null);
});
