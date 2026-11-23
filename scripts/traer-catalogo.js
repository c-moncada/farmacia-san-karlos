/* Primer paso de `npm run build`: le pide el catálogo al backend y lo escribe
 * en src/data/catalogo-*.js para que el pre-renderizado lo meta en el HTML.
 *
 * LOS PRODUCTOS VIVEN EN LA BASE (Neon), no en este repositorio. Se editan en
 * el panel del backend (Render, /admin) y el botón "Publicar cambios" de ese
 * panel dispara una compilación nueva en Vercel, que pasa por acá.
 *
 * Se consulta al compilar y NO en cada visita, y eso es lo que mantiene la
 * regla del proyecto: Google recibe el HTML con los 2.860 productos escritos,
 * sin ejecutar JavaScript ni esperar a una API. De paso, el plan gratis de
 * Render duerme el servicio a los 15 minutos sin uso; ese minuto de despertar
 * lo paga la compilación, nunca un cliente.
 *
 * Si la API no responde o devuelve algo raro, la compilación se cae a
 * propósito, igual que en scripts/prerender.js: publicar un catálogo vacío sin
 * enterarse sería peor que no publicar. Vercel deja en línea la versión
 * anterior.
 *
 *   node scripts/traer-catalogo.js             siempre
 *   node scripts/traer-catalogo.js --si-falta  solo si todavía no hay archivos (npm run dev)
 *
 * La URL sale de CATALOGO_API; sin eso, la del servicio en Render.
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { normalizar } from '../src/catalogo/normalizar.js';
import { slug } from '../src/catalogo/rutas.js';

const API = (process.env.CATALOGO_API ?? 'https://farmacia-san-karlos-api.onrender.com').replace(/\/$/, '');
const SALIDA_CATEGORIAS = path.resolve(process.cwd(), 'src/data/catalogo-categorias.js');
const SALIDA_PRODUCTOS = path.resolve(process.cwd(), 'src/data/catalogo-productos.js');
const FOTOS_PROPIAS = path.resolve(process.cwd(), 'public/img/productos');
const AGOTADOS = path.resolve(process.cwd(), 'src/data/agotados.txt');
const SALIDA_WHATSAPP = path.resolve(process.cwd(), 'src/data/whatsapp-sitio.txt');

function morir(mensaje) {
  console.error(`\n  traer-catalogo: ${mensaje}\n`);
  process.exit(1);
}

if (process.argv.includes('--si-falta') && existsSync(SALIDA_CATEGORIAS) && existsSync(SALIDA_PRODUCTOS)) {
  console.log('  traer-catalogo: ya hay catálogo local (npm run catalogo para actualizarlo)');
  process.exit(0);
}

/* Tres intentos de dos minutos: el primero puede encontrar a Render dormido. */
async function traer() {
  let ultimoError;
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const respuesta = await fetch(`${API}/api/catalogo`, { signal: AbortSignal.timeout(120_000) });
      if (respuesta.ok) return await respuesta.json();
      ultimoError = `HTTP ${respuesta.status}`;
    } catch (error) {
      ultimoError = error.message;
    }
    console.log(`  traer-catalogo: intento ${intento} falló (${ultimoError})`);
  }
  morir(`no pude traer el catálogo de ${API}/api/catalogo: ${ultimoError}`);
}

const datos = await traer();

/* Lo mínimo para no escribir un catálogo roto. El conteo final contra el
   HTML lo hace scripts/prerender.js. */
const { categorias, productos, total, creditos = [], whatsapp = null, renombres = [] } = datos;
/* Los nombres viejos de los productos renombrados en el panel: la compilación
   deja en cada dirección vieja una página que lleva a la nueva
   (src/catalogo/renombres.js). Si vienen mal, no hay redirecciones: un
   renglón raro no tiene que tumbar la compilación de casi tres mil páginas. */
const renombresBien = Array.isArray(renombres)
  ? renombres.filter((r) => Array.isArray(r) && r.length === 2 && r.every((x) => typeof x === 'string' && x))
  : [];
if (!Array.isArray(categorias) || !categorias.length) morir('la API no devolvió categorías');
if (!Array.isArray(productos) || !productos.length) morir('la API no devolvió productos');
if (productos.length !== total) morir(`la API dice ${total} productos y mandó ${productos.length}`);
const fueraDeRango = productos.find(([, c]) => !categorias[c]);
if (fueraDeRango) morir(`"${fueraDeRango[0]}" apunta a una categoría que no existe`);
/* Un número mal escrito rompería el botón de WhatsApp de todas las páginas. */
if (whatsapp !== null && !/^\d{10,15}$/.test(whatsapp)) {
  morir(`la API dice que los botones de WhatsApp van a "${whatsapp}", y eso no es un número con su código de país`);
}

/* Las fotos propias: las que la farmacia le sacó al producto en el local (las
   de sus estados de WhatsApp, por ejemplo). Viven en public/img/productos/ y
   el nombre del archivo es la dirección del producto, en dos tamaños:
   griin-skin-x-14-sobres.200.jpg y griin-skin-x-14-sobres.400.jpg, igual que
   las de Open Food Facts (fichas-html.js arma la 2x cambiando .200. por
   .400.). Le ganan a la foto de la base: son el producto que está en el
   estante, no uno parecido.

   Una foto que no encuentra su producto no tumba la compilación: si alguien
   renombra u oculta el producto en el panel, "Publicar cambios" tiene que
   seguir funcionando. Se avisa en el registro y la foto no sale. */
const propias = new Map();
const sinUsar = [];
if (existsSync(FOTOS_PROPIAS)) {
  const archivos = new Set(readdirSync(FOTOS_PROPIAS));
  for (const archivo of archivos) {
    const [, direccion, lado] = archivo.match(/^(.+)\.(200|400)\.jpg$/) ?? [];
    const otro = `${direccion}.${lado === '200' ? 400 : 200}.jpg`;
    if (!direccion) sinUsar.push(`${archivo} (el nombre tiene que terminar en .200.jpg o .400.jpg)`);
    else if (!archivos.has(otro)) sinUsar.push(`${archivo} (falta ${otro})`);
    else if (lado === '200') propias.set(direccion, `/img/productos/${archivo}`);
  }
}
let conFotoPropia = 0;
for (const producto of productos) {
  const direccion = slug(producto[0]);
  if (!propias.has(direccion)) continue;
  producto[2] = propias.get(direccion);
  propias.delete(direccion);
  conFotoPropia++;
}
for (const direccion of propias.keys()) sinUsar.push(`${direccion}.200.jpg (ningún producto visible tiene esa dirección)`);
for (const archivo of sinUsar) console.warn(`  traer-catalogo: AVISO, foto propia sin usar: public/img/productos/${archivo}`);

/* Si hay, el precio y lo agotado. La API manda como quinto elemento si hay
   según a2 (true o false: la PC de la farmacia lo escribe cada hora), o null
   si a2 no tiene un producto con ese nombre, y como sexto el precio. Quedan
   en el sexto y el séptimo, y el quinto pasa a ser "agotado": con el dato de
   a2, que no haya; sin él, que el inventario de agosto lo diera en 0
   (src/data/agotados.txt, un nombre por renglón). El sitio muestra
   "Disponible", "No disponible" o la etiqueta de agosto sin sacarles el
   WhatsApp ni la lista. Igual que las fotos propias, un nombre de
   agotados.txt que ya no coincide con ningún producto visible se avisa y no
   tumba la compilación. */
const agotados = new Set(
  existsSync(AGOTADOS)
    ? readFileSync(AGOTADOS, 'utf8')
        .split('\n')
        .map((renglon) => renglon.trim())
        .filter((renglon) => renglon && !renglon.startsWith('#'))
        .map(normalizar)
    : [],
);
let conAgotado = 0;
let conDato = 0;
let conPrecio = 0;
for (const producto of productos) {
  const enAgosto = agotados.delete(normalizar(producto[0]));
  const hay = typeof producto[4] === 'boolean' ? producto[4] : null;
  /* En 0 no hay precio: son fichas de a2 sin lote, y "L 0.00" se leería
     como gratis. */
  const precio = Number.isFinite(producto[5]) && producto[5] > 0 ? producto[5] : null;
  producto[4] = hay === null ? enAgosto : !hay;
  producto[5] = hay;
  producto[6] = precio;
  if (hay !== null) conDato++;
  if (precio !== null) conPrecio++;
  if (producto[4]) conAgotado++;
}
if (agotados.size) {
  console.warn(`  traer-catalogo: AVISO, ${agotados.size} de src/data/agotados.txt no coinciden con ningún producto visible`);
}

const AVISO = `/* GENERADO POR scripts/traer-catalogo.js AL COMPILAR — NO EDITAR A MANO.
 *
 * Sale de la API del backend (${API}/api/catalogo), que lo lee de la base.
 * Los productos se editan en el panel del backend, no acá: este archivo no se
 * versiona y se vuelve a escribir en cada compilación.
 *
 * Acá no hay costos ni cantidades, y no es un olvido. El precio y si hay o
 * no, sí, desde el 8 de noviembre de 2026: los de a2, que la PC de la
 * farmacia manda cada hora, y la página los muestra. Sin ese dato, la marca
 * de "posiblemente agotado" del inventario de agosto (src/data/agotados.txt).
 */`;

/* Dos archivos, y la división importa: catalogo-categorias.js (los chips, ~2
   KB) lo importa el shell de React y viaja al navegador; catalogo-productos.js
   (los 2.860 nombres) lo usan solo el pre-renderizado y el modo dev. El
   visitante recibe los nombres una sola vez, dentro del HTML: mandarlos
   también en un módulo duplicaba el peso de la página (26 KB → 52). */
const archivoCategorias = `${AVISO}

/* Se llama CATEGORIAS_CATALOGO y no CATEGORIAS porque negocio.js ya exporta
   una CATEGORIAS: la lista de rubros que corre en la marquesina de la portada.

   "nombre" es lo que se ve, "cuenta" va en el chip del filtro y "ancla" es el
   id de la sección en la lista, para que #c0-tabletas-y-capsulas sea un enlace
   que se puede compartir. */
export const CATEGORIAS_CATALOGO = ${JSON.stringify(categorias, null, 2)};

export const TOTAL_PRODUCTOS = ${total};

/* De dónde salen las fotos de producto y cuántas hay de cada fuente. Son
   bases con licencia CC BY-SA: publicarlas exige dar el crédito, que va al
   pie de la lista. */
export const CREDITOS_FOTOS = ${JSON.stringify(creditos, null, 2)};
`;

const archivoProductos = `${AVISO}

/* [nombre, índice en CATEGORIAS_CATALOGO, miniatura o null, nota o null,
   agotado, si hay según a2 (true, false o null), precio con ISV o null].
   Los más vendidos primero (el
   orden lo da la API; las ventas no viajan) y los empates por nombre. La
   miniatura solo existe si alguien la aprobó en el panel o si es una foto
   propia de public/img/productos/; la nota, si alguien la escribió en el
   panel. */
export const PRODUCTOS = [
${productos.map((p) => JSON.stringify(p)).join(',\n')},
];

/* [nombre viejo, nombre de hoy] de los productos renombrados en el panel: sus
   direcciones viejas llevan a la nueva (src/catalogo/renombres.js). */
export const RENOMBRES = ${JSON.stringify(renombresBien)};
`;

writeFileSync(SALIDA_CATEGORIAS, archivoCategorias);
writeFileSync(SALIDA_PRODUCTOS, archivoProductos);
/* A qué número van los botones de WhatsApp: el del bot mientras le queden
   mensajes del mes. Vacío, al de la farmacia. Lo sella vite.config.js. */
writeFileSync(SALIDA_WHATSAPP, whatsapp ?? '');

const conFoto = productos.filter((p) => p[2]).length;
console.log(
  `  traer-catalogo: ${total} productos en ${categorias.length} categorías, ${conFoto} con foto` +
    ` (${conFotoPropia} propias), ${conDato} con dato de a2 (${conPrecio} con precio), ${conAgotado} agotados (de ${API})`,
);
console.log(`  traer-catalogo: los botones de WhatsApp van ${whatsapp ? `al bot (${whatsapp})` : 'a la farmacia'}`);
