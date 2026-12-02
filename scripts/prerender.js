/* Último paso de `npm run build`.
 *
 * Toma cada App ya compilada para Node (.ssr/…), la renderiza a texto y la
 * escribe dentro de los contenedores vacíos de su HTML en dist/. Después arma,
 * con la plantilla ficha.html, una página por cada categoría y por cada
 * producto, y la 404. Por último escribe el sitemap con todas.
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
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { CATEGORIAS_CATALOGO, TOTAL_PRODUCTOS } from '../src/data/catalogo-categorias.js';
import { DESDE_AFUERA, DOMICILIO, GENERICOS, NECESIDADES, NEGOCIO, PREGUNTAS } from '../src/data/negocio.js';
import { textoLlms } from '../src/catalogo/llms.js';
import { rutaCategoria, rutaNecesidad } from '../src/catalogo/rutas.js';

const raiz = process.cwd();
const dist = path.join(raiz, 'dist');
const SITIO = NEGOCIO.url.replace(/\/$/, '');
const SSR_CATALOGO = '.ssr-catalogo/entry-server-catalogo.js';
/* A qué número dijo la API que van los botones de WhatsApp en esta compilación
   (scripts/traer-catalogo.js). Vacío, al de la farmacia. Un botón que sigue en el
   bot sin mensajes no se nota mirando el sitio: por eso se controla abajo. */
const WHATSAPP = (await readFile(path.join(raiz, 'src/data/whatsapp-sitio.txt'), 'utf8')).trim() || NEGOCIO.whatsapp.numero;

/* Un enlace de verdad: un <a> con la dirección en su href, escrito en el HTML.
 * Es lo único que Google sigue para llegar a otra página. Un botón que lleve a
 * otra página con JavaScript (un onClick con location.href, o el router.push
 * de otros frameworks) no le abre ningún camino, y buscar `href="/catalogo"`
 * como texto suelto no alcanza: también aparece dentro de un data-href.
 *
 * Como en los controles de texto, la comilla decide: '/catalogo"' es esa
 * dirección y '/catalogo/' cualquiera que empiece así. */
function enlaceA(direccion) {
  return new RegExp(`<a\\s(?:[^>]*\\s)?href="${direccion}`);
}

/* Las dos páginas del sitio que tienen su propio HTML de entrada.
 *
 * `huecos` empareja cada contenedor vacío del HTML con la parte del render que
 * le toca. La portada tiene uno solo y su render() devuelve una cadena; el
 * catálogo tiene tres y devuelve un objeto, porque su lista de productos va
 * entre el buscador y el footer sin pasar por React (ver src/AppCatalogo.jsx).
 *
 * `controles` es lo que tiene que aparecer sí o sí en el HTML final. Si algo
 * falta, la compilación se cae a propósito: no aflojar estos controles para
 * "que pase el build", porque si fallan es que algo se rompió de verdad.
 *
 * `sitemap` es lo que va en su <url>, además de la dirección.
 */
const PAGINAS = [
  {
    nombre: 'portada',
    ruta: '/',
    html: 'index.html',
    ssr: '.ssr/entry-server.js',
    huecos: [['<div id="root"></div>', (render) => render]],
    controles: [
      ['el JSON-LD de la farmacia', '"@type": "Pharmacy"'],
      ['el nombre del sitio para Google', '"@type": "WebSite"'],
      ['la dirección', 'Avenida Gutemberg'],
      ['el horario de apertura', '"opens": "08:00"'],
      ['el titular del hero', 'farmacia'],
      ['el enlace a Google Maps', 'google.com/maps'],
      ['el botón de WhatsApp', `href="https://wa.me/${WHATSAPP}?`],
      ['las preguntas frecuentes', '"@type": "FAQPage"'],
      ['el enlace al catálogo', enlaceA('/catalogo"')],
      /* La vitrina por necesidad (src/catalogo/vitrina-html.js): sus
         productos llevan a su página y "¿Buscás otra cosa?" a cada
         categoría. Que esas páginas existan se controla más abajo, cuando
         ya están armadas. */
      ['la vitrina', 'id="vitrina"'],
      ['el buscador de la vitrina', 'action="/catalogo"'],
      ['el enlace a la página del servicio a domicilio', enlaceA('/domicilio"')],
      ['el enlace a la página de un producto', enlaceA('/producto/')],
      ['el enlace a la página de una categoría', enlaceA('/catalogo/')],
    ],
    sitemap: { changefreq: 'monthly', priority: '1.0' },
  },
  {
    nombre: 'catálogo',
    ruta: '/catalogo',
    html: 'catalogo.html',
    ssr: SSR_CATALOGO,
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
      /* Los caminos de Google (y de la gente) desde acá hasta la página de
         cada categoría y de cada producto. Que lleven a páginas que existen
         se controla más abajo, cuando ya están armadas. */
      ['el enlace a la página de una categoría', enlaceA('/catalogo/')],
      ['el enlace a la página de un producto', enlaceA('/producto/')],
    ],
    /* Control aparte, con número: cuenta los productos escritos en el HTML y
       los compara con los que dice el archivo de datos. Es lo que atrapa una
       lista a medias, que los controles de texto no verían. */
    cuenta: ['productos en la lista', /class="cat-item"/g, TOTAL_PRODUCTOS],
    /* El catálogo cambia cuando la farmacia edita productos en el panel, que
       es más seguido que la dirección y el horario de la portada. */
    sitemap: { changefreq: 'weekly', priority: '0.9' },
  },
];

function morir(mensaje) {
  console.error(`\n  prerender: ${mensaje}\n`);
  process.exit(1);
}

/* Cambia la primera aparición de `hueco` por `contenido`, cortando y pegando
   la cadena. No con replace(): aunque el patrón sea una cadena, el texto de
   reemplazo interpreta "$&", "$'" y compañía, y un nombre de producto con un
   signo de pesos adentro haría cosas raras. */
function poner(html, hueco, contenido) {
  const donde = html.indexOf(hueco);
  if (donde === -1) return null;
  return html.slice(0, donde) + contenido + html.slice(donde + hueco.length);
}

/* Mete `contenido` dentro de un contenedor vacío como <div id="root"></div>,
   sin tocar la etiqueta. */
function rellenar(vacio, contenido) {
  const corte = vacio.indexOf('></') + 1;
  return vacio.slice(0, corte) + contenido + vacio.slice(corte);
}

function revisar(html, controles, quien) {
  for (const [nombre, aguja] of controles) {
    const esta = typeof aguja === 'string' ? html.includes(aguja) : aguja.test(html);
    if (!esta) morir(`falta ${nombre} en ${quien} (buscaba ${aguja})`);
  }
}

/* Cada producto de una lista (en /catalogo, en la página de su categoría y
   entre los vecinos de otro producto) es un enlace a su página: el renglón
   empieza con un <a href="/producto/…"> (htmlDeProducto, en
   src/catalogo/lista-html.js). Es el camino de Google hasta cada producto. Un
   renglón que llevara a su página con JavaScript seguiría siendo un .cat-item,
   y la cuenta de productos no se enteraría. El <li> puede llevar atributos
   (data-r, los que se ven en la repisa del resumen), pero el enlace tiene
   que ser lo primero adentro. */
const RENGLON = /class="cat-item"/g;
const RENGLON_CON_ENLACE = /<li class="cat-item"(?:\s[^>]*)?><a\s(?:[^>]*\s)?href="\/producto\/[^"]+"/g;
function renglonesSinEnlace(html) {
  return (html.match(RENGLON) ?? []).length - (html.match(RENGLON_CON_ENLACE) ?? []).length;
}

/* Lo mismo que hace escapar() en src/catalogo/lista-html.js, para comparar
   el nombre de un producto con lo que quedó escrito en su página. */
function escapar(texto) {
  return texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const kb = (texto) => (Buffer.byteLength(texto) / 1024).toFixed(1);

/* ---------------------------------------------------------------------------
   La portada y el catálogo
--------------------------------------------------------------------------- */
for (const pagina of PAGINAS) {
  const archivoHtml = path.join(dist, pagina.html);
  const { render } = await import(pathToFileURL(path.join(raiz, pagina.ssr)).href);
  const resultado = render();

  let html = await readFile(archivoHtml, 'utf8');

  for (const [hueco, tomar] of pagina.huecos) {
    const contenido = tomar(resultado);
    if (!contenido) morir(`el render de ${pagina.nombre} no devolvió nada para ${hueco}`);
    html = poner(html, hueco, rellenar(hueco, contenido)) ?? morir(`no encontré ${hueco} en dist/${pagina.html}`);
  }

  revisar(html, pagina.controles, `el HTML de ${pagina.nombre}`);

  if (pagina.cuenta) {
    const [nombre, patron, esperados] = pagina.cuenta;
    const encontrados = (html.match(patron) ?? []).length;
    if (encontrados !== esperados) {
      morir(`${nombre}: el HTML de ${pagina.nombre} trae ${encontrados} y esperaba ${esperados}`);
    }
  }

  const sinEnlace = renglonesSinEnlace(html);
  if (sinEnlace) morir(`el HTML de ${pagina.nombre} trae ${sinEnlace} productos que no son un enlace a su página`);

  await writeFile(archivoHtml, html);
  console.log(`  prerender: dist/${pagina.html} con la página escrita, ${kb(html)} KB`);
}

/* ---------------------------------------------------------------------------
   Una página por categoría y por producto, y la 404

   Para que Google encuentre la farmacia cuando alguien busca un producto
   concreto ("Pedialyte en Tegucigalpa"). Lo que llevan y por qué está en
   src/catalogo/fichas-html.js. Acá solo se meten en la plantilla y se
   controlan, con el mismo criterio que arriba: si una sale mal, no se publica
   ninguna.
--------------------------------------------------------------------------- */
const { renderFichas } = await import(pathToFileURL(path.join(raiz, SSR_CATALOGO)).href);
const fichas = renderFichas();
const archivoPlantilla = path.join(dist, 'ficha.html');
const plantilla = await readFile(archivoPlantilla, 'utf8');

const HUECO_CABEZA = '<!--ficha:cabeza-->';
const HUECOS_FICHA = [
  ['<div id="root" class="cat-cabecera"></div>', fichas.arriba],
  ['<main id="catalogo"></main>', null],
  ['<div id="pie"></div>', fichas.pie],
];
for (const hueco of [HUECO_CABEZA, ...HUECOS_FICHA.map(([h]) => h)]) {
  if (!plantilla.includes(hueco)) morir(`no encontré ${hueco} en dist/ficha.html`);
}
if (!fichas.arriba || !fichas.pie) morir('el render de las fichas no devolvió el header o el footer');

function armarFicha({ cabeza, contenido }) {
  let html = poner(plantilla, HUECO_CABEZA, cabeza);
  for (const [hueco, fijo] of HUECOS_FICHA) html = poner(html, hueco, rellenar(hueco, fijo ?? contenido));
  return html;
}

/* Lo que tiene que estar en todas. */
const CONTROLES_FICHA = [
  ['el header', 'class="logo"'],
  ['el footer', 'Barrio Guanacaste'],
  ['el titular', '<h1>'],
  ['las migas de pan', '"@type": "BreadcrumbList"'],
  ['el aviso de que no es venta en línea', 'no es una venta en línea'],
  ['la barra de la lista de consulta', 'id="cat-bandeja"'],
];

/* `otras` son las páginas que usan la misma plantilla sin ser de una
   categoría ni de un producto: /domicilio, /desde-afuera y las de cada
   necesidad (/para/…). Se arman más abajo, después de la 404. */
const { paginas, otras } = fichas;
if (!otras?.length) morir('el render de las fichas no devolvió la página del servicio a domicilio');
const rutas = new Set(paginas.map((p) => p.ruta));
if (rutas.size !== paginas.length) {
  /* No puede pasar: la dirección sale de la misma cuenta que la clave única
     de la base (ver src/catalogo/rutas.js). Si pasa, esas dos cuentas dejaron
     de ser iguales, y una página pisaría a otra sin avisar. */
  const vistas = new Set();
  const repetida = paginas.find((p) => (vistas.has(p.ruta) ? true : (vistas.add(p.ruta), false)));
  morir(`dos páginas quieren la misma dirección: ${repetida.ruta} ("${repetida.nombre}")`);
}
const malFormada = paginas.find((p) => !/^\/(catalogo|producto)\/[a-z0-9]+(-[a-z0-9]+)*$/.test(p.ruta));
if (malFormada) morir(`"${malFormada.nombre}" da una dirección que no sirve: "${malFormada.ruta}"`);

/* Toda dirección a la que apunta una página tiene que existir. */
const existentes = new Set(['/', '/catalogo', ...rutas, ...otras.map((p) => p.ruta)]);
const ENLACE_INTERNO = /href="(\/(?:(?:catalogo|producto|para|componente)\/[^"#?]*|genericos))"/g;

let bytes = 0;
const cuenta = { categoria: 0, producto: 0 };
for (const pagina of paginas) {
  const html = armarFicha(pagina);
  const quien = `la página de "${pagina.nombre}" (${pagina.ruta})`;

  revisar(html, CONTROLES_FICHA, quien);
  revisar(html, [['la dirección canónica', `<link rel="canonical" href="${SITIO}${pagina.ruta}">`]], quien);

  const sinEnlace = renglonesSinEnlace(html);
  if (sinEnlace) morir(`${quien} trae ${sinEnlace} productos que no son un enlace a su página`);

  if (pagina.tipo === 'producto') {
    revisar(
      html,
      [
        ['el nombre del producto como titular', `<h1>${escapar(pagina.nombre)}</h1>`],
        ['el enlace a WhatsApp', `href="https://wa.me/${WHATSAPP}?`],
        ['el enlace a la página del servicio a domicilio', '<a href="/domicilio">Llevamos pedidos a domicilio</a>'],
      ],
      quien,
    );
  } else {
    revisar(html, [['el buscador', 'id="cat-buscador"']], quien);
    /* Como en /catalogo: que la lista esté entera. */
    const escritos = (html.match(/class="cat-item"/g) ?? []).length;
    if (escritos !== pagina.cuantos) morir(`${quien} trae ${escritos} productos y esperaba ${pagina.cuantos}`);
  }

  for (const [, destino] of html.matchAll(ENLACE_INTERNO)) {
    if (!existentes.has(destino)) morir(`${quien} enlaza a ${destino}, que no existe`);
  }

  const archivo = path.join(dist, `${pagina.ruta}.html`);
  await mkdir(path.dirname(archivo), { recursive: true });
  await writeFile(archivo, html);
  bytes += Buffer.byteLength(html);
  cuenta[pagina.tipo]++;
}

/* Los de /catalogo también: son 2.860 enlaces a páginas de producto y 15 a
   las de categoría, y se escribieron antes de que esas páginas existieran. */
const htmlCatalogo = await readFile(path.join(dist, 'catalogo.html'), 'utf8');
for (const [, destino] of htmlCatalogo.matchAll(ENLACE_INTERNO)) {
  if (!existentes.has(destino)) morir(`el catálogo enlaza a ${destino}, que no existe`);
}

/* Y los de la portada: la vitrina lleva a la página de cada uno de sus
   productos y de cada categoría, que dejan de existir si el producto se
   oculta o la categoría se queda sin productos visibles. */
const htmlPortada = await readFile(path.join(dist, 'index.html'), 'utf8');
for (const [, destino] of htmlPortada.matchAll(ENLACE_INTERNO)) {
  if (!existentes.has(destino)) morir(`la portada enlaza a ${destino}, que no existe`);
}

/* Una por producto y una por categoría con productos. */
const categoriasConProductos = CATEGORIAS_CATALOGO.filter((c) => c.cuenta > 0).length;
if (cuenta.producto !== TOTAL_PRODUCTOS) {
  morir(`se escribieron ${cuenta.producto} páginas de producto y el catálogo tiene ${TOTAL_PRODUCTOS}`);
}
if (cuenta.categoria !== categoriasConProductos) {
  morir(`se escribieron ${cuenta.categoria} páginas de categoría y hay ${categoriasConProductos}`);
}
/* El mismo producto conocido que se controla en /catalogo. */
if (![...rutas].some((ruta) => ruta.startsWith('/producto/acetaminofen'))) {
  morir('no hay página para ningún Acetaminofen');
}

/* La 404. Vercel sirve dist/404.html para cualquier dirección que no existe:
   es lo que ve quien llega por un producto que se renombró o se ocultó. */
const html404 = armarFicha(fichas.noEncontrada);
revisar(
  html404,
  [
    ['el aviso a Google de que no la indexe', '<meta name="robots" content="noindex">'],
    ['el buscador', 'action="/catalogo"'],
    ['el header', 'class="logo"'],
  ],
  'la 404',
);
await writeFile(path.join(dist, '404.html'), html404);

/* Las páginas de texto (/domicilio): lo mismo que se le pide a cualquier
   ficha, menos lo que es de las listas de productos. */
for (const pagina of otras) {
  const html = armarFicha(pagina);
  const quien = `la página ${pagina.ruta}`;
  revisar(
    html,
    [
      ...CONTROLES_FICHA.slice(0, 4),
      ['la dirección canónica', `<link rel="canonical" href="${SITIO}${pagina.ruta}">`],
      ['el enlace a WhatsApp', `href="https://wa.me/${WHATSAPP}?`],
    ],
    quien,
  );
  for (const [, destino] of html.matchAll(ENLACE_INTERNO)) {
    if (!existentes.has(destino)) morir(`${quien} enlaza a ${destino}, que no existe`);
  }
  /* Las de cada necesidad traen productos: enteros, y cada uno un enlace a
     su página, como en las de categoría. */
  if (pagina.cuantos != null) {
    const escritos = (html.match(/class="cat-item"/g) ?? []).length;
    if (escritos !== pagina.cuantos) morir(`${quien} trae ${escritos} productos y esperaba ${pagina.cuantos}`);
    const sinEnlace = renglonesSinEnlace(html);
    if (sinEnlace) morir(`${quien} trae ${sinEnlace} productos que no son un enlace a su página`);
  }
  const archivo = path.join(dist, `${pagina.ruta}.html`);
  await mkdir(path.dirname(archivo), { recursive: true });
  await writeFile(archivo, html);
}

/* La plantilla no es una página: publicada, se vería en /ficha con el título
   vacío. */
await rm(archivoPlantilla);

console.log(
  `  prerender: ${cuenta.producto} páginas de producto, ${cuenta.categoria} de categoría y la 404,` +
    ` ${(bytes / 1024 / 1024).toFixed(1)} MB`,
);

/* ---------------------------------------------------------------------------
   El sitemap

   Se escribe entero acá y no a mano en public/: son casi tres mil direcciones
   y salen de la base.

   El <lastmod> va solo en la portada y en /catalogo, con la fecha del build
   (escrita a mano se quedaba vieja sola: decía 2026-08-29 después de varios
   despliegues). En las páginas de cada producto no va: la base no dice cuándo
   cambió cada uno, y poner la fecha del build en las casi tres mil en cada
   publicación sería mentirle a Google, que con eso deja de creerle a la fecha
   del sitemap entero.
--------------------------------------------------------------------------- */
const hoy = new Date().toISOString().slice(0, 10);
const urls = [
  ...PAGINAS.map(
    (p) =>
      `  <url><loc>${SITIO}${p.ruta}</loc><lastmod>${hoy}</lastmod>` +
      `<changefreq>${p.sitemap.changefreq}</changefreq><priority>${p.sitemap.priority}</priority></url>`,
  ),
  ...otras.map((p) => `  <url><loc>${SITIO}${p.ruta}</loc></url>`),
  ...paginas.filter((p) => p.tipo === 'categoria').map((p) => `  <url><loc>${SITIO}${p.ruta}</loc></url>`),
  /* Con su foto propia, si la tiene: es como Google Imágenes se entera de que
     esa foto es de ese producto. */
  ...paginas
    .filter((p) => p.tipo === 'producto')
    .map((p) => {
      const foto = p.imagen ? `<image:image><image:loc>${p.imagen}</image:loc></image:image>` : '';
      return `  <url><loc>${SITIO}${p.ruta}</loc>${foto}</url>`;
    }),
];
const esperadas = PAGINAS.length + otras.length + paginas.length;
if (urls.length !== esperadas) morir(`el sitemap tiene ${urls.length} direcciones y el sitio ${esperadas} páginas`);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>
`;
await writeFile(path.join(dist, 'sitemap.xml'), sitemap);

/* /llms.txt, para los buscadores con IA (src/catalogo/llms.js): solo enlaces
   a páginas que esta compilación escribió. Fuera de Vite PREGUNTAS trae
   también las que ya vencieron (`hasta`): se filtran con la fecha de hoy en
   Tegucigalpa, la misma cuenta que __HOY__ en vite.config.js. */
const hoyTegucigalpa = new Intl.DateTimeFormat('en-CA', { timeZone: NEGOCIO.horario.zona }).format(new Date());
const llms = textoLlms({
  negocio: NEGOCIO,
  whatsapp: WHATSAPP,
  sitio: SITIO,
  total: TOTAL_PRODUCTOS,
  paginas: [
    ['Servicio a domicilio', DOMICILIO.ruta],
    ['Pedidos desde afuera de Honduras', DESDE_AFUERA.ruta],
    [`${GENERICOS.h1} ${GENERICOS.h1Destacado}`, GENERICOS.ruta, 'del más barato al más caro'],
  ].filter(([, ruta]) => existentes.has(ruta)),
  necesidades: NECESIDADES.map((n) => [n.titulo, rutaNecesidad(n), n.texto]).filter(([, ruta]) => existentes.has(ruta)),
  componentes: otras
    .filter((pagina) => pagina.ruta.startsWith('/componente/'))
    .map((pagina) => [pagina.titulo, pagina.ruta, `${pagina.cuantos} productos`]),
  categorias: CATEGORIAS_CATALOGO.filter((c) => c.cuenta > 0).map((c) => [c.nombre, rutaCategoria(c.nombre), c.cuenta]),
  preguntas: PREGUNTAS.filter((p) => !p.hasta || p.hasta >= hoyTegucigalpa),
});
await writeFile(path.join(dist, 'llms.txt'), llms);

/* La lista para Google Merchant Center (src/catalogo/merchant.js): solo lo que
   no es medicamento, con foto propia y con el precio de a2. */
const { PRODUCTOS, RENOMBRES = [] } = await import(pathToFileURL(path.join(raiz, 'src/data/catalogo-productos.js')).href);

/* Las direcciones viejas de los productos renombrados en el panel: una página
   que lleva a la nueva (src/catalogo/renombres.js). Solo donde hoy no hay otra
   página y la nueva existe; no van al sitemap. */
const { redirecciones } = await import(pathToFileURL(path.join(raiz, 'src/catalogo/renombres.js')).href);
const viejas = redirecciones(RENOMBRES, existentes, SITIO);
for (const r of viejas) await writeFile(path.join(dist, `${r.desde}.html`), r.html);
console.log(`  prerender: ${viejas.length} direcciones viejas de productos renombrados, que llevan a la nueva`);
const { feedMerchant } = await import(pathToFileURL(path.join(raiz, 'src/catalogo/merchant.js')).href);
const merchant = feedMerchant(CATEGORIAS_CATALOGO, PRODUCTOS, SITIO);
await mkdir(path.join(dist, 'merchant'), { recursive: true });
await writeFile(path.join(dist, 'merchant', 'productos.tsv'), merchant.tsv);
console.log(`  prerender: dist/merchant/productos.tsv con ${merchant.cuantos} productos para Google Merchant Center`);

await rm(path.join(raiz, '.ssr'), { recursive: true, force: true });
await rm(path.join(raiz, '.ssr-catalogo'), { recursive: true, force: true });

console.log(`  prerender: dist/sitemap.xml con ${urls.length} direcciones, lastmod ${hoy}`);
