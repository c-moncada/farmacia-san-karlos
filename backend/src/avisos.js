/* "Avisame cuando llegue", automático (22 de noviembre de 2026). En la página
 * de un producto que no hay, el teléfono se suscribe a las notificaciones del
 * navegador y la suscripción se guarda acá con el producto (tabla `avisos`).
 * Cuando la PC de la farmacia manda que volvió a haber (guardarDeA2 →
 * `llegaron`), se le manda el aviso y la suscripción se borra: es una vez.
 *
 * La clave VAPID no la escribe nadie: Render genera VAPID_PRIVADA
 * (generateValue en render.yaml) y de ahí sale la privada (su SHA-256) y la
 * pública, que la página pide a GET /api/avisos antes de suscribirse.
 */
import { createECDH, createHash } from 'node:crypto';
import { normalizar } from './normalizar.js';
import { b64u, enviarPush } from './push.js';

const SITIO = 'https://farmacia-san-karlos.vercel.app';

function vapidDe(semilla) {
  if (!semilla) return null;
  const claves = createECDH('prime256v1');
  claves.setPrivateKey(createHash('sha256').update(semilla).digest());
  return { publica: b64u(claves.getPublicKey()), privada: b64u(claves.getPrivateKey()), sujeto: SITIO };
}
export const VAPID = vapidDe(process.env.VAPID_PRIVADA);

/* Solo los servicios de notificaciones de los navegadores: el servidor le va a
   mandar un POST a esa dirección, y no puede ser una cualquiera. */
const SERVICIOS = /^https:\/\/([a-z0-9-]+\.)*(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)\//;
const MAX_POR_TELEFONO = 30;
/* Tope de la tabla entera: aunque alguien invente suscripciones desde muchas
   IP, la base (el espacio gratis de Neon) no se llena. Hoy esperan decenas. */
const MAX_AVISOS = 20_000;

/* Lo que manda la página, revisado: null si algo no cuadra. */
export function validarAviso(cuerpo) {
  const endpoint = cuerpo?.suscripcion?.endpoint;
  const { p256dh, auth } = cuerpo?.suscripcion?.keys ?? {};
  const producto = cuerpo?.producto;
  if (typeof endpoint !== 'string' || endpoint.length > 1000 || !SERVICIOS.test(endpoint)) return null;
  if (typeof p256dh !== 'string' || !/^[A-Za-z0-9_-]{80,100}$/.test(p256dh)) return null;
  if (typeof auth !== 'string' || !/^[A-Za-z0-9_-]{16,32}$/.test(auth)) return null;
  if (typeof producto !== 'string' || !producto.trim() || producto.length > 200) return null;
  return { endpoint, p256dh, auth, clave: normalizar(producto) };
}

/* Solo para un producto visible, y hasta 30 por teléfono. Los que esperan hace
   más de 90 días se borran: nadie espera tanto un aviso. */
export async function guardarAviso(aviso, consulta) {
  await consulta(`delete from avisos where creado < now() - interval '90 days'`);
  const { rows } = await consulta(
    `insert into avisos (endpoint, p256dh, auth, clave)
     select $1, $2, $3, p.clave from productos p
      where p.clave = $4 and p.visible
        and (select count(*) from avisos where endpoint = $1) < $5
        and (select count(*) from avisos) < $6
     on conflict (endpoint, clave) do update set p256dh = excluded.p256dh, auth = excluded.auth
     returning clave`,
    [aviso.endpoint, aviso.p256dh, aviso.auth, aviso.clave, MAX_POR_TELEFONO, MAX_AVISOS],
  );
  return { ok: rows.length === 1 };
}

/* La dirección de la página del producto, como en el sitio (rutas.js). */
export const paginaDe = (nombre) => `${SITIO}/producto/${normalizar(nombre).toLowerCase().replace(/ /g, '-')}`;

/* Para el panel: qué productos que no hay espera la gente y desde cuándo. Le
   dice a la farmacia qué conviene volver a pedir. Solo nombres y cuentas. */
export async function esperanAviso(consulta) {
  const { rows } = await consulta(
    `select p.nombre, count(*)::int as personas, min(a.creado) as desde
       from avisos a join productos p on p.clave = a.clave
      group by p.nombre order by personas desc, desde limit 300`,
  );
  return { productos: rows.map((fila) => ({ ...fila, url: paginaDe(fila.nombre) })) };
}

/* Los que volvieron a haber: se borran sus avisos y se manda cada uno, una vez. */
export async function avisarLlegadas(claves, consulta) {
  if (!VAPID || !claves?.length) return 0;
  const { rows } = await consulta(
    `delete from avisos a using productos p
      where a.clave = any($1::text[]) and p.clave = a.clave
     returning a.endpoint, a.p256dh, a.auth, p.nombre`,
    [claves],
  );
  const enviados = await Promise.allSettled(
    rows.map((fila) =>
      enviarPush(
        { endpoint: fila.endpoint, keys: { p256dh: fila.p256dh, auth: fila.auth } },
        {
          titulo: 'Ya llegó',
          cuerpo: `${fila.nombre} ya está en Farmacia San Karlos. Tocá para ver el precio y pedirlo.`,
          url: paginaDe(fila.nombre),
        },
        VAPID,
      ),
    ),
  );
  const fallas = enviados.filter((e) => e.status === 'rejected' || e.value >= 300).length;
  if (fallas) console.log(`avisos: ${fallas} de ${rows.length} no se pudieron entregar`);
  return rows.length - fallas;
}
