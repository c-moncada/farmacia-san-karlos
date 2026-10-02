/* Las páginas de cada categoría (/catalogo/…) y de cada producto (/producto/…),
 * armadas como texto HTML, igual que la lista de /catalogo.
 *
 * POR QUÉ EXISTEN
 * Con los 2.860 productos en una sola página, para Google había una página:
 * "Catálogo de Farmacia San Karlos". Quien buscaba "Pedialyte en Tegucigalpa"
 * no tenía un resultado al que llegar. Ahora cada producto tiene su dirección,
 * su título ("Pedialyte Coco 500ml en Tegucigalpa — Farmacia San Karlos"), su
 * descripción y sus migas de pan, y cada categoría es una página que los
 * enlaza a todos.
 *
 * POR QUÉ NO PASAN POR REACT
 * Por lo mismo que la lista: nadie las hidrata. El header y el footer sí son
 * React (los mismos de /catalogo, hidratados por main-ficha.jsx), pero lo del
 * medio es texto fijo, y escribirlo como texto evita tener que mandar los datos
 * de cada página al navegador para que React los vuelva a dibujar.
 *
 * Corre en dos lugares, como lista-html.js: al compilar (desde
 * entry-server-catalogo.jsx → scripts/prerender.js) y en `npm run dev` (desde
 * main-ficha.jsx, con ?c=… o ?p=… en la dirección).
 *
 * LO QUE NO TIENEN, A PROPÓSITO
 * - Precio ni existencia: no están en la base y los da la farmacia.
 * - Marcado `Product`: Google lo exige con `offers` (precio) o reseñas, y uno
 *   sin eso es un error en Search Console por cada una de las 2.860 páginas.
 *   Llevan las migas (`BreadcrumbList`), que sí aparecen en el resultado.
 */
import {
  CATALOGO,
  enlaceWhatsApp,
  FICHAS,
  introCategoria,
  mensajeGeneral,
  mensajeProducto,
  NEGOCIO,
} from '../data/negocio.js';
import {
  escapar,
  htmlDeAvisos,
  htmlDeBandeja,
  htmlDeBuscador,
  htmlDeFotoEstantes,
  htmlDeGrupo,
  htmlDeMiniatura,
  htmlDeVacio,
  icono,
  ICONO_WHATSAPP,
  miles,
  tipoDeCategoria,
} from './lista-html.js';
import { rutaCategoria, rutaProducto } from './rutas.js';

/* Sin la barra del final: NEGOCIO.url termina en "/" y las rutas empiezan con
   "/". La canónica tiene que ser exactamente la dirección que sirve Vercel
   (cleanUrls, sin barra final), o Google las cuenta como dos páginas. */
const SITIO = NEGOCIO.url.replace(/\/$/, '');

/* Cuántos vecinos se muestran en la página de un producto. */
const VECINOS = 12;

/* JSON dentro de un <script>: un nombre de producto con "</script>" adentro
   cerraría la etiqueta antes de tiempo. Con < escrito como < el JSON
   dice lo mismo y el HTML no se entera. */
function jsonEnScript(datos) {
  return JSON.stringify(datos, null, 2).replace(/</g, '\\u003c');
}

/* Lo que va en el <head> de cada página: lo único del head que cambia de una
   a otra. El resto (la tipografía, el favicon, Analytics, la imagen al
   compartir) está fijo en ficha.html. */
function cabeza({ titulo, descripcion, ruta, jsonld }) {
  const lineas = [`<title>${escapar(titulo)}</title>`, `<meta name="description" content="${escapar(descripcion)}">`];
  if (ruta) {
    lineas.push(`<link rel="canonical" href="${SITIO}${ruta}">`);
    lineas.push(`<meta property="og:url" content="${SITIO}${ruta}">`);
  } else {
    /* La 404 no tiene dirección propia: no se indexa. */
    lineas.push('<meta name="robots" content="noindex">');
  }
  lineas.push(`<meta property="og:title" content="${escapar(titulo)}">`);
  lineas.push(`<meta property="og:description" content="${escapar(descripcion)}">`);
  if (jsonld) lineas.push(`<script type="application/ld+json">${jsonEnScript(jsonld)}</script>`);
  return lineas.join('\n');
}

/* La farmacia, con el mismo @id que la portada y /catalogo: es el mismo
   negocio visto desde otra página. */
const FARMACIA = {
  '@type': 'Pharmacy',
  '@id': `${NEGOCIO.url}#farmacia`,
  name: NEGOCIO.nombre,
  url: NEGOCIO.url,
  telephone: NEGOCIO.telefono.tel,
};

function migasJsonld(pasos) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: pasos.map(([nombre, ruta], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: nombre,
      item: `${SITIO}${ruta}`,
    })),
  };
}

/* Las migas visibles. La última es la página en la que se está y no va: es
   el titular que viene justo abajo. */
function migasHtml(pasos) {
  const items = pasos.map(([nombre, ruta]) => `<li><a href="${ruta}">${escapar(nombre)}</a></li>`);
  return `<nav class="migas" aria-label="Estás en"><ol>${items.join('')}</ol></nav>`;
}

const MIGAS_BASE = [
  ['Inicio', '/'],
  ['Catálogo', '/catalogo'],
];

/* Un producto en la lista de una categoría o entre los vecinos de otro.

   A diferencia de /catalogo, acá el renglón tiene dos blancos: el nombre es
   un enlace a la página del producto, y el botón de la derecha lo suma a la
   lista de consulta. El enlace con el nombre adentro es lo que le dice a
   Google qué hay del otro lado. El botón va vacío: "Agregar" lo pone el CSS,
   como en /catalogo, y lista-consulta.js le agrega el nombre del producto a
   la etiqueta al arrancar. */
function htmlDeEnlace(nombre, foto) {
  return (
    `<li class="cat-item"><a href="${rutaProducto(nombre)}">${htmlDeMiniatura(foto)}${escapar(nombre)}</a>` +
    `<button type="button" class="cat-agregar" aria-label="${escapar(CATALOGO.listaAgregar)}"></button></li>`
  );
}

/* Las fotos que aparecen en una página son de una fuente o de la otra; el
   crédito nombra solo las que de verdad se ven. Se reconoce por el dominio de
   la foto (images.openfoodfacts.org → world.openfoodfacts.org). Si alguna no
   coincide con ninguna fuente conocida, se nombran todas: sobra un crédito
   antes que faltar uno. */
function creditosDe(fotos, creditos) {
  const dominio = (url) => {
    try {
      return new URL(url).hostname.split('.').slice(-2).join('.');
    } catch {
      return '';
    }
  };
  const usados = new Set();
  for (const foto of fotos) {
    if (!foto) continue;
    const credito = creditos.find((c) => dominio(c.url) === dominio(foto));
    if (!credito) return creditos;
    usados.add(credito);
  }
  return creditos.filter((c) => usados.has(c));
}

/* Los vecinos de un producto en su categoría. La lista va en orden
   alfabético, así que los más cercanos casi siempre son el mismo producto en
   otra presentación ("Pedialyte Coco", "Pedialyte Fresa"…). Seis antes y seis
   después; en las puntas, todos del lado que hay.

   De paso, cada producto queda enlazado desde los doce de al lado: Google
   puede recorrer la categoría entera de página en página aunque no pase por
   el sitemap. */
function vecinos(grupo, indice) {
  let desde = Math.max(0, indice - VECINOS / 2);
  const hasta = Math.min(grupo.length, desde + VECINOS + 1);
  desde = Math.max(0, hasta - VECINOS - 1);
  return grupo.slice(desde, hasta).filter((_, i) => desde + i !== indice);
}

/* La foto grande del producto. En la base se guarda la miniatura de 200px
   (image_front_small_url de Open Food Facts); la de 400 es la misma dirección
   con .400. en vez de .200., y esas bases generan siempre los dos tamaños.
   Va como 2x, para pantallas densas. Si la dirección no tiene esa forma, va
   la miniatura sola. */
function htmlDeFotoGrande(nombre, foto, tipo) {
  if (!foto) return `<div class="ficha-foto" data-tipo="${tipo}"></div>`;
  const doble = /\.200\.(jpe?g|png|webp)$/i.test(foto) ? foto.replace(/\.200\.(\w+)$/, '.400.$1') : '';
  const srcset = doble ? ` srcset="${escapar(foto)} 1x, ${escapar(doble)} 2x"` : '';
  return (
    `<div class="ficha-foto" data-tipo="${tipo}"><img src="${escapar(foto)}"${srcset}` +
    ` alt="${escapar(nombre)}" width="200" height="200" decoding="async"></div>`
  );
}

/**
 * Todas las páginas de categoría y de producto.
 *
 * @param {{nombre: string, cuenta: number}[]} categorias
 * @param {[string, number, string|null][]} productos  [nombre, categoría, miniatura]
 * @param {{fuente: string, licencia: string, url: string}[]} creditos
 * @returns {{tipo: 'categoria'|'producto', ruta: string, nombre: string, cuantos?: number,
 *            cabeza: string, contenido: string}[]}
 */
export function paginasDeFichas(categorias, productos, creditos = []) {
  const porCategoria = categorias.map(() => []);
  for (const [nombre, categoria, foto] of productos) porCategoria[categoria]?.push([nombre, foto]);

  const paginas = [];
  categorias.forEach((categoria, i) => {
    const grupo = porCategoria[i];
    if (!grupo.length) return;
    paginas.push(paginaDeCategoria(categorias, i, grupo, creditos));
    grupo.forEach((_, j) => paginas.push(paginaDeProducto(categoria, grupo, j, creditos)));
  });
  return paginas;
}

function paginaDeCategoria(categorias, indice, grupo, creditos) {
  const { nombre } = categorias[indice];
  const ruta = rutaCategoria(nombre);
  const intro = introCategoria(nombre);
  const cuantos = miles(grupo.length);

  let html = '<section class="cat-hero"><div class="wrap cat-hero-grid"><div>';
  html += migasHtml(MIGAS_BASE);
  html += `<h1>${escapar(nombre)} <span class="destaca">en ${escapar(NEGOCIO.direccion.ciudad)}</span></h1>`;
  html +=
    `<p class="lead">${escapar(intro)} Son ${cuantos} productos en ${escapar(NEGOCIO.nombre)},` +
    ` ${escapar(NEGOCIO.direccion.barrio)}. ${escapar(FICHAS.categoriaComoPedir)}</p>`;
  html += '</div>';
  html += htmlDeFotoEstantes();
  html += '</div></section>';

  /* El buscador de siempre, sobre esta categoría sola: "Tabletas y cápsulas"
     son 807 renglones. */
  html += htmlDeBuscador(FICHAS.placeholderCategoria, `Buscar en ${nombre}`);
  html += '<div class="wrap">';

  /* Los chips, acá, son enlaces a las otras categorías y no filtros: cada
     una es su propia página. Sin JavaScript funcionan igual, así que no los
     esconde el <noscript>. */
  html += '<nav id="cat-chips" class="cat-chips" aria-label="Categorías">';
  html += `<a href="/catalogo">${escapar(CATALOGO.todas)}</a>`;
  categorias.forEach((otra, i) => {
    if (!otra.cuenta) return;
    const actual = i === indice ? ' aria-current="page"' : '';
    html +=
      `<a href="${rutaCategoria(otra.nombre)}"${actual}>` +
      `${escapar(otra.nombre)} <span>${miles(otra.cuenta)}</span></a>`;
  });
  html += '</nav>';

  html += `<p id="cat-conteo" class="cat-conteo" aria-live="polite">${cuantos} productos</p>`;

  html += htmlDeGrupo({
    nombre,
    titulo: escapar(nombre),
    cuantos: grupo.length,
    items: grupo.map(([producto, foto]) => htmlDeEnlace(producto, foto)).join(''),
  });

  /* Si no está acá, puede estar en otra categoría: el buscador escribe la
     dirección del catálogo con lo que se buscó y prende el enlace. */
  html += htmlDeVacio(CATALOGO, '<a class="cat-vacio-todo" href="/catalogo" hidden></a>');
  html += htmlDeAvisos(
    CATALOGO,
    creditosDe(
      grupo.map(([, foto]) => foto),
      creditos,
    ),
  );
  html += '</div>';
  html += `<p id="cat-ayuda" class="sr">${escapar(CATALOGO.ayudaProducto)}</p>`;
  html += htmlDeBandeja(CATALOGO);

  const titulo = FICHAS.tituloCategoria(nombre);
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      FARMACIA,
      {
        /* Una sección del catálogo de /catalogo, que tiene el mismo tipo. Sin
           la lista de productos adentro: ya está escrita en la página, y
           repetirla en JSON duplicaría el peso para no decir nada nuevo. */
        '@type': 'OfferCatalog',
        '@id': `${SITIO}${ruta}#catalogo`,
        name: `${nombre} en ${NEGOCIO.nombre}`,
        description: intro,
        url: `${SITIO}${ruta}`,
        numberOfItems: grupo.length,
        provider: { '@id': FARMACIA['@id'] },
      },
      migasJsonld([...MIGAS_BASE, [nombre, ruta]]),
    ],
  };

  return {
    tipo: 'categoria',
    ruta,
    nombre,
    cuantos: grupo.length,
    cabeza: cabeza({
      titulo,
      descripcion: FICHAS.descripcionCategoria(nombre, cuantos, intro),
      ruta,
      jsonld,
    }),
    contenido: html,
  };
}

function paginaDeProducto(categoria, grupo, indice, creditos) {
  const [nombre, foto] = grupo[indice];
  const ruta = rutaProducto(nombre);
  const rutaCat = rutaCategoria(categoria.nombre);
  const tipo = tipoDeCategoria(categoria.nombre);
  const cerca = vecinos(grupo, indice);

  let html = '<section class="cat-hero ficha-hero"><div class="wrap">';
  html += migasHtml([...MIGAS_BASE, [categoria.nombre, rutaCat]]);
  html += '<div class="ficha-grid">';
  html += htmlDeFotoGrande(nombre, foto, tipo);
  html += '<div class="ficha-texto">';
  html += `<h1>${escapar(nombre)}</h1>`;
  html += `<p class="lead">${escapar(FICHAS.productoLead)}</p>`;
  html += '<div class="ficha-acciones">';
  /* Un enlace de verdad a WhatsApp, con el producto ya escrito: funciona sin
     JavaScript. Acá sí cabe, porque es uno solo y no 2.860. */
  html +=
    `<a class="btn btn-p" href="${escapar(enlaceWhatsApp(mensajeProducto(nombre)))}" target="_blank" rel="noopener">` +
    `${icono('', ICONO_WHATSAPP)}${escapar(FICHAS.productoPreguntar)}</a>`;
  /* Para armar la lista de a varios, como en el catálogo: la guarda el mismo
     lista-consulta.js, en el mismo lugar del navegador. */
  html +=
    `<button type="button" class="btn btn-s ficha-agregar" data-nombre="${escapar(nombre)}"` +
    ` aria-label="${escapar(CATALOGO.listaAgregar)}"></button>`;
  html += '</div>';
  html +=
    `<p class="ficha-horario">${escapar(FICHAS.productoHorario)}` +
    ` <a href="${escapar(NEGOCIO.mapaBusqueda)}" target="_blank" rel="noopener">Cómo llegar</a></p>`;
  html += '</div></div></div></section>';

  html += '<div class="wrap">';
  if (cerca.length) {
    /* La placa de /catalogo, con el color y el icono de la categoría, pero
       con el título quieto: acá no hay buscador debajo del cual pegarse. */
    html += htmlDeGrupo({
      nombre: categoria.nombre,
      titulo: escapar(FICHAS.masEn(categoria.nombre)),
      cuantos: cerca.length,
      items: cerca.map(([otro, fotoOtro]) => htmlDeEnlace(otro, fotoOtro)).join(''),
      clase: 'ficha-vecinos',
      contar: false,
      pie:
        `<p class="ficha-todos"><a href="${rutaCat}">` +
        `${escapar(FICHAS.verTodos(miles(grupo.length), categoria.nombre))}</a></p>`,
    });
  }
  html += htmlDeAvisos(
    CATALOGO,
    creditosDe(
      [foto, ...cerca.map(([, f]) => f)],
      creditos,
    ),
  );
  html += '</div>';
  html += `<p id="cat-ayuda" class="sr">${escapar(CATALOGO.ayudaProducto)}</p>`;
  html += htmlDeBandeja(CATALOGO);

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [FARMACIA, migasJsonld([...MIGAS_BASE, [categoria.nombre, rutaCat], [nombre, ruta]])],
  };

  return {
    tipo: 'producto',
    ruta,
    nombre,
    cabeza: cabeza({
      titulo: FICHAS.tituloProducto(nombre),
      descripcion: FICHAS.descripcionProducto(nombre),
      ruta,
      jsonld,
    }),
    contenido: html,
  };
}

/* La 404 (dist/404.html, que Vercel sirve para cualquier dirección que no
   existe). Lo primero es un buscador de verdad —un formulario que va a
   /catalogo?q=…—, que funciona sin JavaScript; con JavaScript, main-ficha.jsx
   le escribe el nombre que traía la dirección. */
export function paginaNoEncontrada() {
  let html = '<section class="cat-hero"><div class="wrap">';
  html += `<h1>${escapar(FICHAS.noEncontradaH1)} <span class="destaca">${escapar(FICHAS.noEncontradaDestacado)}</span></h1>`;
  html += `<p class="lead">${escapar(FICHAS.noEncontradaTexto)}</p>`;
  html += '</div></section>';
  html += '<div class="wrap ficha-404">';
  html += '<form class="cat-caja" action="/catalogo" method="get" role="search">';
  html +=
    '<svg class="cat-caja-lupa" viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
    ' stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' +
    ' focusable="false"><circle cx="11" cy="11" r="7"/><path d="M16.3 16.3 21 21"/></svg>';
  html +=
    `<input name="q" type="search" autocomplete="off" spellcheck="false" enterkeyhint="search"` +
    ` placeholder="${escapar(CATALOGO.placeholder)}" aria-label="${escapar(CATALOGO.etiquetaBuscador)}">`;
  html += `<button class="btn btn-p" type="submit">${escapar(FICHAS.noEncontradaBoton)}</button>`;
  html += '</form>';
  html +=
    `<p class="ficha-salidas"><a href="/catalogo">Ver todo el catálogo</a>` +
    ` <a href="/">Volver al inicio</a>` +
    ` <a href="${escapar(enlaceWhatsApp(mensajeGeneral()))}" target="_blank" rel="noopener">Escribinos por WhatsApp</a></p>`;
  html += '</div>';

  return {
    cabeza: cabeza({ titulo: FICHAS.noEncontradaTitulo, descripcion: FICHAS.noEncontradaTexto }),
    contenido: html,
  };
}
