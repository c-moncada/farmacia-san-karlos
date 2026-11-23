// El protocolo de Web Push (push.js), sin red: el teléfono inventado descifra lo
// que se le manda (RFC 8291) y la firma VAPID se verifica con la clave pública.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createDecipheriv, createECDH, createPublicKey, hkdfSync, randomBytes, verify } from 'node:crypto';
import { b64u, cifrar, firmaVapid } from './push.js';

const hkdf = (ikm, sal, info, largo) => Buffer.from(hkdfSync('sha256', ikm, sal, Buffer.from(info), largo));

test('el teléfono descifra el aviso (aes128gcm, un registro)', () => {
  const telefono = createECDH('prime256v1');
  telefono.generateKeys();
  const auth = randomBytes(16);
  const cuerpo = cifrar('{"titulo":"Ya llegó"}', b64u(telefono.getPublicKey()), b64u(auth));
  const sal = cuerpo.subarray(0, 16);
  assert.equal(cuerpo.readUInt32BE(16), 4096);
  const largo = cuerpo[20];
  const servidor = cuerpo.subarray(21, 21 + largo);
  const cifrado = cuerpo.subarray(21 + largo);
  const compartido = telefono.computeSecret(servidor);
  const ikm = hkdf(compartido, auth, Buffer.concat([Buffer.from('WebPush: info\0'), telefono.getPublicKey(), servidor]), 32);
  const descifrador = createDecipheriv('aes-128-gcm', hkdf(ikm, sal, 'Content-Encoding: aes128gcm\0', 16), hkdf(ikm, sal, 'Content-Encoding: nonce\0', 12));
  descifrador.setAuthTag(cifrado.subarray(-16));
  const claro = Buffer.concat([descifrador.update(cifrado.subarray(0, -16)), descifrador.final()]);
  assert.equal(claro.at(-1), 2, 'termina con el delimitador del último registro');
  assert.equal(claro.subarray(0, -1).toString('utf8'), '{"titulo":"Ya llegó"}');
});

test('la firma VAPID: un JWT ES256 para el servicio, que se verifica con la clave pública', () => {
  const claves = createECDH('prime256v1');
  claves.generateKeys();
  const vapid = { publica: b64u(claves.getPublicKey()), privada: b64u(claves.getPrivateKey()), sujeto: 'https://farmacia-san-karlos.vercel.app' };
  const cabecera = firmaVapid('https://fcm.googleapis.com/fcm/send/abc', vapid, Date.UTC(2026, 10, 22));
  const [, t, k] = cabecera.match(/^vapid t=([^,]+), k=(.+)$/);
  assert.equal(k, vapid.publica);
  const [h, d, firma] = t.split('.');
  assert.deepEqual(JSON.parse(Buffer.from(d, 'base64url')), { aud: 'https://fcm.googleapis.com', exp: Date.UTC(2026, 10, 22) / 1000 + 43200, sub: vapid.sujeto });
  const punto = claves.getPublicKey();
  const publica = createPublicKey({ key: { kty: 'EC', crv: 'P-256', x: b64u(punto.subarray(1, 33)), y: b64u(punto.subarray(33)) }, format: 'jwk' });
  assert.ok(verify('sha256', Buffer.from(`${h}.${d}`), { key: publica, dsaEncoding: 'ieee-p1363' }, Buffer.from(firma, 'base64url')));
});
