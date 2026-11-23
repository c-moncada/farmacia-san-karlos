/* Las direcciones viejas de los productos renombrados (22 de noviembre de 2026).
 *
 * La dirección de un producto sale de su nombre (rutas.js): al renombrarlo en
 * el panel, la vieja daba 404 y se perdía lo que Google ya conocía de esa
 * página. El panel anota cada nombre viejo (tabla `renombres`), la API lo manda
 * (RENOMBRES en catalogo-productos.js) y la compilación (scripts/prerender.js)
 * deja en cada dirección vieja una página que lleva a la nueva: un refresh
 * inmediato, que Google y Bing toman como redirección permanente, con la
 * canónica de la nueva. Vercel no deja escribir redirecciones de verdad desde
 * la compilación sin cambiar cómo se publica el sitio.
 *
 * No se escribe si la dirección vieja es hoy la de otro producto, si la nueva
 * no existe (el producto está oculto) o si las dos son la misma (se corrigió
 * una tilde). Ninguna va al sitemap.
 */
import { escapar } from './lista-html.js';
import { rutaProducto } from './rutas.js';

/* renombres: [[clave o nombre viejo, nombre de hoy]]. existentes: las
   direcciones que tienen página en esta compilación. */
export function redirecciones(renombres, existentes, sitio) {
  const hechas = new Map();
  for (const [viejo, nombre] of renombres) {
    const desde = rutaProducto(viejo);
    const hasta = rutaProducto(nombre);
    if (desde === hasta || existentes.has(desde) || !existentes.has(hasta) || hechas.has(desde)) continue;
    hechas.set(desde, {
      desde,
      hasta,
      html:
        '<!doctype html>\n<html lang="es-HN">\n<head>\n<meta charset="utf-8">\n' +
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
        `<title>${escapar(nombre)} — Farmacia San Karlos</title>\n` +
        `<link rel="canonical" href="${sitio}${hasta}">\n` +
        `<meta http-equiv="refresh" content="0; url=${hasta}">\n` +
        '</head>\n<body>\n' +
        `<p>Este producto ahora está en <a href="${hasta}">${escapar(nombre)}</a>.</p>\n` +
        '</body>\n</html>\n',
    });
  }
  return [...hechas.values()];
}
