/* Notificaciones del navegador (Web Push), sin dependencias: el protocolo con
 * node:crypto (22 de noviembre de 2026, para "Avisame cuando llegue").
 *
 * - La firma VAPID (RFC 8292): le dice al servicio de notificaciones del
 *   navegador (el de Google, Mozilla, Apple o Microsoft) que el aviso viene de
 *   esta farmacia. Es un JWT firmado con ES256.
 * - El cifrado del contenido (RFC 8291, "aes128gcm"): solo lo puede leer el
 *   teléfono que se suscribió, con sus dos claves (p256dh y auth).
 */
import { createCipheriv, createECDH, createPrivateKey, hkdfSync, randomBytes, sign } from 'node:crypto';

export const b64u = (datos) => Buffer.from(datos).toString('base64url');
const desdeB64u = (texto) => Buffer.from(texto, 'base64url');
const hkdf = (ikm, sal, info, largo) => Buffer.from(hkdfSync('sha256', ikm, sal, Buffer.from(info), largo));

/* El contenido cifrado para un teléfono, en un solo registro: la cabecera (sal,
   tamaño de registro y la clave pública efímera) y el texto cifrado. */
export function cifrar(texto, p256dh, auth, sal = randomBytes(16)) {
  const telefono = desdeB64u(p256dh);
  const efimera = createECDH('prime256v1');
  efimera.generateKeys();
  const nuestra = efimera.getPublicKey();
  const compartido = efimera.computeSecret(telefono);
  const ikm = hkdf(compartido, desdeB64u(auth), Buffer.concat([Buffer.from('WebPush: info\0'), telefono, nuestra]), 32);
  const cek = hkdf(ikm, sal, 'Content-Encoding: aes128gcm\0', 16);
  const nonce = hkdf(ikm, sal, 'Content-Encoding: nonce\0', 12);
  const cifrador = createCipheriv('aes-128-gcm', cek, nonce);
  const cifrado = Buffer.concat([cifrador.update(Buffer.concat([Buffer.from(texto, 'utf8'), Buffer.from([2])])), cifrador.final(), cifrador.getAuthTag()]);
  const tamano = Buffer.alloc(4);
  tamano.writeUInt32BE(4096);
  return Buffer.concat([sal, tamano, Buffer.from([nuestra.length]), nuestra, cifrado]);
}

/* La cabecera Authorization: un JWT para el servicio de esa suscripción, que
   vence en 12 horas, y la clave pública con la que se verifica. */
export function firmaVapid(endpoint, { publica, privada, sujeto }, ahora = Date.now()) {
  const cabecera = b64u(JSON.stringify({ typ: 'JWT', alg: 'ES256' }));
  const datos = b64u(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(ahora / 1000) + 12 * 3600, sub: sujeto }));
  const punto = desdeB64u(publica);
  const clave = createPrivateKey({
    key: { kty: 'EC', crv: 'P-256', d: privada, x: b64u(punto.subarray(1, 33)), y: b64u(punto.subarray(33, 65)) },
    format: 'jwk',
  });
  const firma = sign('sha256', Buffer.from(`${cabecera}.${datos}`), { key: clave, dsaEncoding: 'ieee-p1363' });
  return `vapid t=${cabecera}.${datos}.${b64u(firma)}, k=${publica}`;
}

/* Manda un aviso y devuelve el código del servicio: 201 es entregado; 404 y
   410, que esa suscripción ya no existe. Vive 7 días si el teléfono está
   apagado. */
export async function enviarPush(suscripcion, contenido, vapid) {
  const respuesta = await fetch(suscripcion.endpoint, {
    method: 'POST',
    headers: {
      TTL: '604800',
      Urgency: 'normal',
      'Content-Encoding': 'aes128gcm',
      'Content-Type': 'application/octet-stream',
      Authorization: firmaVapid(suscripcion.endpoint, vapid),
    },
    body: cifrar(JSON.stringify(contenido), suscripcion.keys.p256dh, suscripcion.keys.auth),
    signal: AbortSignal.timeout(15000),
  });
  return respuesta.status;
}
