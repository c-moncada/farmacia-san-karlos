/* El sitio es HTML estático: un cambio en la base no se ve hasta que Vercel
 * vuelve a compilar. El "deploy hook" de Vercel es una URL que dispara esa
 * compilación; la compilación, a su vez, le pide el catálogo a esta API.
 *
 * Lo usan el botón "Publicar cambios" del panel y el bot, cuando se le acaba el
 * cupo del mes.
 */
import { consulta } from './db.js';

const GANCHO_VERCEL = process.env.VERCEL_DEPLOY_HOOK ?? '';

export const PUEDE_PUBLICAR = Boolean(GANCHO_VERCEL);

export async function pedirCompilacion() {
  let ok = false;
  let detalle;
  try {
    const respuesta = await fetch(GANCHO_VERCEL, { method: 'POST', signal: AbortSignal.timeout(30_000) });
    ok = respuesta.ok;
    detalle = `HTTP ${respuesta.status}`;
  } catch (error) {
    detalle = error.message;
  }
  await consulta('insert into publicaciones (ok, detalle) values ($1, $2)', [ok, detalle]);
  return { ok, detalle };
}
