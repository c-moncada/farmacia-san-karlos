/* Último paso de `npm run build`.
 *
 * Toma cada App ya compilada para Node (.ssr/…), la renderiza a texto y la
 * escribe dentro de los contenedores vacíos de su HTML en dist/.
 *
 * POR QUÉ EXISTE ESTE ARCHIVO
 * El objetivo del sitio es que Google entienda que acá hay una farmacia, dónde
 * queda, a qué hora abre y qué vende. Una SPA normal entrega un HTML vacío y
 * deja que el rastreador ejecute JavaScript para enterarse. Con este paso, el
 * HTML sale con todo el texto, la dirección, el JSON-LD y los 2.860 productos
 * del catálogo ya escritos, y el React que se descarga después solo hidrata lo
 * que ya está.
 *
 * Si este paso falla, la compilación falla. Publicar un HTML vacío sin
 * enterarse sería peor que no compilar.
 */
import { readFile, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { TOTAL_PRODUCTOS } from '../src/data/catalogo-categorias.js';

const raiz = process.cwd();

/* Las dos páginas del sitio.
 *
 * `huecos` empareja cada contenedor vacío del HTML con la parte del render que
 * le toca. La portada tiene uno solo y su render() devuelve una cadena; el
 * catálogo tiene tres y devuelve un objeto, porque su lista de productos va
 * entre el buscador y el footer sin pasar por React (ver src/AppCatalogo.jsx).
 *
 * `controles` es lo que tiene que aparecer sí o sí en el HTML final. Si algo
 * falta, la compilación se cae a propósito: no aflojar estos controles para
 * "que pase el build", porque si fallan es que algo se rompió de verdad.
 */
const PAGINAS = [
  {
    nombre: 'portada',
    html: 'index.html',
    ssr: '.ssr/entry-server.js',
    huecos: [['<div id="root"></div>', (render) => render]],
    controles: [
      ['el JSON-LD de la farmacia', '"@type": "Pharmacy"'],
      ['la dirección', 'Avenida Gutemberg'],
      ['el horario de apertura', '"opens": "08:00"'],
      ['el titular del hero', 'farmacia'],
      ['el enlace a Google Maps', 'google.com/maps'],
      ['las preguntas frecuentes', '"@type": "FAQPage"'],
      ['el enlace al catálogo', 'href="/catalogo"'],
    ],
  },
  {
    nombre: 'catálogo',
    html: 'catalogo.html',
    ssr: '.ssr-catalogo/entry-server-catalogo.js',
    huecos: [
      ['<div id="root" class="cat-cabecera"></div>', (render) => render.arriba],
      ['<main id="catalogo"></main>', (render) => render.lista],
      ['<div id="pie"></div>', (render) => render.pie],
    ],
    controles: [
      ['el JSON-LD del catálogo', '"@type": "OfferCatalog"'],
      ['las migas de pan', '"@type": "BreadcrumbList"'],
      ['el titular', 'Todo lo que tenemos'],
      ['el buscador', 'id="cat-buscador"'],
      ['los filtros por categoría', 'id="cat-chips"'],
      ['la lista de productos', 'class="cat-lista"'],
      /* Un producto concreto: que exista la etiqueta <ul> no prueba que
         adentro haya algo. Este se vende cientos de veces al mes; si algún día
         desapareciera del inventario habría que cambiar el control, y ese es
         justamente el momento de revisar que el catálogo siga bien. */
      ['un producto conocido', 'Acetaminofen'],
      ['el aviso de que no es venta en línea', 'no es una venta en línea'],
      ['el footer', 'Barrio Guanacaste'],
    ],
    /* Control aparte, con número: cuenta los productos escritos en el HTML y
       los compara con los que dice el archivo de datos. Es lo que atrapa una
       lista a medias, que los controles de texto no verían. */
    cuenta: ['productos en la lista', /class="cat-item"/g, TOTAL_PRODUCTOS],
  },
];

function morir(mensaje) {
  console.error(`\n  prerender: ${mensaje}\n`);
  process.exit(1);
}

/* Mete `contenido` dentro de un contenedor vacío como <div id="root"></div>,
   sin tocar la etiqueta. Se hace cortando la cadena y no con replace() porque
   un nombre de producto con un "$&" adentro haría cosas raras en el reemplazo
   de una expresión regular. */
function rellenar(vacio, contenido) {
  const corte = vacio.indexOf('></') + 1;
  return vacio.slice(0, corte) + contenido + vacio.slice(corte);
}

for (const pagina of PAGINAS) {
  const archivoHtml = path.join(raiz, 'dist', pagina.html);
  const moduloSsr = pathToFileURL(path.join(raiz, pagina.ssr)).href;

  const { render } = await import(moduloSsr);
  const resultado = render();

  let html = await readFile(archivoHtml, 'utf8');

  for (const [hueco, tomar] of pagina.huecos) {
    if (!html.includes(hueco)) morir(`no encontré ${hueco} en dist/${pagina.html}`);
    const contenido = tomar(resultado);
    if (!contenido) morir(`el render de ${pagina.nombre} no devolvió nada para ${hueco}`);
    html = html.replace(hueco, rellenar(hueco, contenido));
  }

  for (const [nombre, aguja] of pagina.controles) {
    if (!html.includes(aguja)) {
      morir(`falta ${nombre} en el HTML de ${pagina.nombre} (buscaba ${aguja})`);
    }
  }

  if (pagina.cuenta) {
    const [nombre, patron, esperados] = pagina.cuenta;
    const encontrados = (html.match(patron) ?? []).length;
    if (encontrados !== esperados) {
      morir(`${nombre}: el HTML de ${pagina.nombre} trae ${encontrados} y esperaba ${esperados}`);
    }
  }

  await writeFile(archivoHtml, html);

  const kb = (Buffer.byteLength(html) / 1024).toFixed(1);
  console.log(`  prerender: dist/${pagina.html} con la página escrita, ${kb} KB`);
}

/* La fecha del sitemap se sella al compilar, igual que el año del footer.
   Escrita a mano se queda vieja sola: decía 2026-08-29 después de varios
   despliegues, y un <lastmod> viejo es justo lo que le dice a un rastreador
   que no vale la pena volver a pasar. */
const archivoSitemap = path.join(raiz, 'dist', 'sitemap.xml');
const hoy = new Date().toISOString().slice(0, 10);
let sitemap = await readFile(archivoSitemap, 'utf8');
const fechas = sitemap.match(/<lastmod>[^<]*<\/lastmod>/g) ?? [];
/* Una por página. Si alguien agrega una URL al sitemap y se olvida del
   <lastmod>, esto lo dice en vez de dejar publicada una fecha vieja. */
if (fechas.length !== PAGINAS.length) {
  morir(
    `dist/sitemap.xml tiene ${fechas.length} <lastmod> y el sitio tiene ${PAGINAS.length} páginas`,
  );
}
sitemap = sitemap.replace(/<lastmod>[^<]*<\/lastmod>/g, `<lastmod>${hoy}</lastmod>`);
await writeFile(archivoSitemap, sitemap);

await rm(path.join(raiz, '.ssr'), { recursive: true, force: true });
await rm(path.join(raiz, '.ssr-catalogo'), { recursive: true, force: true });

console.log(`  prerender: dist/sitemap.xml con lastmod ${hoy}`);
