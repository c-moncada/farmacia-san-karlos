/* Las páginas de cada categoría (/catalogo/…) y de cada producto (/producto/…),
 * armadas como texto HTML, igual que la lista de /catalogo.
 *
 * POR QUÉ EXISTEN
 * Con los 2.860 productos en una sola página, para Google había una página:
 * "Catálogo de Farmacia San Karlos". Quien buscaba "Pedialyte en Tegucigalpa"
 * no tenía un resultado al que llegar. Ahora cada producto tiene su dirección,
 * su título ("Pedialyte Coco 500ml: precio en Tegucigalpa, Honduras — Farmacia San Karlos"), su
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
 * - Cuántas unidades hay. Desde el 8 de noviembre de 2026 sí van el precio y
 *   "Disponible" o "No disponible": los de a2, que la PC de la farmacia manda
 *   cada hora (pc-farmacia/). Sin ese dato, "Posiblemente agotado" en los que
 *   el inventario de agosto daba en 0 (src/data/agotados.txt). Nada de eso
 *   saca el WhatsApp.
 * - Marcado `Product` sin precio: Google lo exige con `offers` (precio) o
 *   reseñas, y uno sin eso es un error en Search Console por página. Desde el
 *   11 de noviembre de 2026 lo llevan, con su `Offer`, los que tienen precio
 *   de a2 y no son controlados (ver paginaDeProducto). Todas llevan las migas
 *   (`BreadcrumbList`), que también aparecen en el resultado.
 */
import {
  BOTON_RECETA,
  CATALOGO,
  CLAVES_CATEGORIAS,
  COMPONENTES,
  conMayuscula,
  DESDE_AFUERA,
  DOMICILIO,
  enlaceWhatsApp,
  FICHAS,
  GENERICOS,
  introCategoria,
  mensajeDesdeAfuera,
  mensajeDomicilio,
  mensajeAvisame,
  mensajeComponente,
  mensajeGeneral,
  mensajeGenerico,
  mensajeProducto,
  mensajeReceta,
  NECESIDAD_PAGINA,
  NEGOCIO,
  NO_EN_VITRINA,
  VITRINA,
} from '../data/negocio.js';
import {
  escapar,
  fotoGrande,
  htmlDeAvisos,
  htmlDeBandeja,
  htmlDeBuscador,
  htmlDeFormularioBuscar,
  htmlDeFotoEstantes,
  htmlDeGrupo,
  htmlDeProducto,
  htmlDeSugerencias,
  htmlDeVacio,
  icono,
  ICONO_CALENDARIO,
  ICONO_WHATSAPP,
  marcaDe,
  miles,
  precioEscrito,
  tipoDeCategoria,
} from './lista-html.js';
import { rutaCategoria, rutaComponente, rutaNecesidad, rutaProducto } from './rutas.js';
import { claveDe, necesidadesPorProducto, productosPorNecesidad } from './vitrina-html.js';
import {
  componentesPorProducto,
  equivalentesPorProducto,
  falta,
  gruposDeEquivalentes,
  productosPorComponente,
} from './equivalentes.js';
import { activosDe } from './activos.js';
import { FOTOS } from '../data/fotos.js';

/* Sin la barra del final: NEGOCIO.url termina en "/" y las rutas empiezan con
   "/". La canónica tiene que ser exactamente la dirección que sirve Vercel
   (cleanUrls, sin barra final), o Google las cuenta como dos páginas. */
const SITIO = NEGOCIO.url.replace(/\/$/, '');

/* La miniatura al compartir por WhatsApp o Facebook: la fachada, salvo en los
   productos con foto propia (public/img/productos/), que muestran la caja.
   Una de Open Food Facts no: pide crédito y la vista previa no lo muestra. */
const FACHADA = { src: `${SITIO}${FOTOS.fachada.src}`, alt: FOTOS.fachada.alt };

/* Cuántos vecinos se muestran en la página de un producto. */
const VECINOS = 12;

/* La parte de FICHAS.productoHorario que, en cada producto, es el enlace a
   /domicilio. scripts/prerender.js controla que el enlace esté, por si un
   día cambia la frase. */
const FRASE_DOMICILIO = 'Llevamos pedidos a domicilio';

/* JSON dentro de un <script>: un nombre de producto con "</script>" adentro
   cerraría la etiqueta antes de tiempo. Con < escrito como < el JSON
   dice lo mismo y el HTML no se entera. */
function jsonEnScript(datos) {
  return JSON.stringify(datos, null, 2).replace(/</g, '\\u003c');
}

/* Lo que va en el <head> de cada página: lo único del head que cambia de una
   a otra. El resto (la tipografía, el favicon, Analytics) está fijo en
   ficha.html. */
function cabeza({ titulo, descripcion, ruta, jsonld, imagen = FACHADA }) {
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
  lineas.push(`<meta property="og:image" content="${escapar(imagen.src)}">`);
  lineas.push(`<meta property="og:image:alt" content="${escapar(imagen.alt)}">`);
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

/* Las fotos que aparecen en una página son de una fuente o de la otra; el
   crédito nombra solo las que de verdad se ven. Se reconoce por el dominio de
   la foto (images.openfoodfacts.org → world.openfoodfacts.org). Si alguna no
   coincide con ninguna fuente conocida, se nombran todas: sobra un crédito
   antes que faltar uno. Las propias (/img/productos/…, del mismo sitio) las
   sacó la farmacia y no le deben crédito a nadie. */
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
    if (!foto || foto.startsWith('/')) continue;
    const credito = creditos.find((c) => dominio(c.url) === dominio(foto));
    if (!credito) return creditos;
    usados.add(credito);
  }
  return creditos.filter((c) => usados.has(c));
}

/* Los vecinos de un producto en su categoría, en orden alfabético aunque la
   lista de la categoría vaya por ventas: así los más cercanos casi siempre
   son el mismo producto en otra presentación ("Pedialyte Coco", "Pedialyte
   Fresa"…). Seis antes y seis después; en las puntas, todos del lado que hay.

   De paso, cada producto queda enlazado desde los doce de al lado: Google
   puede recorrer la categoría entera de página en página aunque no pase por
   el sitemap. El orden es el mismo que tenía la API antes de ir por ventas:
   los vecinos de cada página no cambiaron. */
const alfabetico = new Intl.Collator('es', { sensitivity: 'base' });
function vecinos(grupo, indice) {
  let desde = Math.max(0, indice - VECINOS / 2);
  const hasta = Math.min(grupo.length, desde + VECINOS + 1);
  desde = Math.max(0, hasta - VECINOS - 1);
  return grupo.slice(desde, hasta).filter((_, i) => desde + i !== indice);
}

/* La foto grande del producto. En la base se guarda la miniatura de 200px
   (image_front_small_url de Open Food Facts); la de 400 es la misma dirección
   con .400. en vez de .200., y esas bases generan siempre los dos tamaños.
   Las fotos propias (public/img/productos/) se guardan con la misma forma.
   Acá va siempre la de 400: la foto se ve de 240 a 360px de ancho (en el
   teléfono, todo el ancho), y la de 200 se veía borrosa hasta en una
   pantalla común. La de 200 queda para las listas. Si la dirección no tiene
   esa forma, va la que hay.

   Con foto, el recuadro es un enlace a la misma foto: con JavaScript la abre
   en grande en el visor (ampliarFoto, main-ficha.jsx); sin él, la foto sola. */
function htmlDeFotoGrande(nombre, foto, tipo) {
  if (!foto) return `<div class="ficha-foto" data-tipo="${tipo}"></div>`;
  const grande = escapar(fotoGrande(foto));
  return (
    `<a class="ficha-foto" data-tipo="${tipo}" href="${grande}" aria-label="${escapar(FICHAS.verFotoGrande)}">` +
    `<img src="${grande}" alt="${escapar(nombre)}" width="400" height="400" fetchpriority="high" decoding="async"></a>`
  );
}

/**
 * Todas las páginas de categoría y de producto.
 *
 * @param {{nombre: string, cuenta: number}[]} categorias
 * @param {[string, number, string|null, string|null][]} productos  [nombre, categoría, miniatura, nota]
 * @param {{fuente: string, licencia: string, url: string}[]} creditos
 * @returns {{tipo: 'categoria'|'producto', ruta: string, nombre: string, cuantos?: number,
 *            cabeza: string, contenido: string}[]}
 */
export function paginasDeFichas(categorias, productos, creditos = []) {
  const porCategoria = categorias.map(() => []);
  for (const [nombre, categoria, foto, nota, agotado, hay, precio] of productos) {
    porCategoria[categoria]?.push([nombre, foto, nota, agotado, hay, precio]);
  }
  /* Las necesidades con página (/para/…): las enlaza cada categoría, y cada
     producto las suyas. */
  const necesidades = necesidadesConPagina(categorias, productos);
  const necesidadesDe = necesidadesPorProducto(categorias, productos, necesidades);
  /* Mismo principio activo, dosis y forma (equivalentes.js). */
  const equivalentesDe = equivalentesPorProducto(categorias, productos);
  /* Los principios activos con página (/componente/…). */
  const componentesDe = componentesPorProducto(productos);

  const paginas = [];
  categorias.forEach((categoria, i) => {
    const grupo = porCategoria[i];
    if (!grupo.length) return;
    paginas.push(paginaDeCategoria(categorias, i, grupo, creditos, necesidades));
    /* La categoría va por ventas; los vecinos de cada producto, por nombre
       (ver vecinos()). */
    const porNombre = grupo.toSorted((a, b) => alfabetico.compare(a[0], b[0]));
    porNombre.forEach((_, j) =>
      paginas.push(paginaDeProducto(categoria, porNombre, j, creditos, necesidadesDe, equivalentesDe, componentesDe)),
    );
  });
  return paginas;
}

/* Si la caja de un producto de las fichas ([nombre, foto, nota, agotado, hay,
   precio]) dice "No disponible" o "Posiblemente agotado" (existencia, en
   lista-html.js). */
const faltaEnFicha = ([, , , agotado, hay]) => hay === false || (hay !== true && agotado);

function paginaDeCategoria(categorias, indice, grupo, creditos, necesidades) {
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
  /* cat-con-marca: acá cada caja sin foto lleva su marca en el frente (en
     /catalogo, solo las de las repisas: ver htmlDeLista). */
  html += '<div class="wrap cat-con-marca">';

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

  html += `<p id="cat-conteo" class="cat-conteo" aria-live="polite">${escapar(CATALOGO.conteo(cuantos))}</p>`;
  html += sugerenciasDe(necesidades, categorias);

  html += htmlDeGrupo({
    nombre,
    titulo: escapar(nombre),
    cuantos: grupo.length,
    /* Por ventas, con lo que no hay al final (1 de diciembre de 2026): siguen
       en la página, para Google y para quien los busque, pero la primera
       pantalla muestra lo que se puede pedir hoy. Sin data-orden, el buscador
       de la categoría ordena por el orden de la página, así que también. */
    items: [...grupo.filter((p) => !faltaEnFicha(p)), ...grupo.filter(faltaEnFicha)]
      .map(([producto, foto, nota, agotado, hay, precio]) =>
        htmlDeProducto(producto, foto, CATALOGO, agotado, { conMarca: true, hay, precio, activos: activosDe(producto, nota) }),
      )
      .join(''),
  });

  /* Si no está acá, puede estar en otra categoría: el buscador escribe la
     dirección del catálogo con lo que se buscó y prende el enlace. */
  html += htmlDeVacio(CATALOGO, '<a class="cat-vacio-todo" href="/catalogo" hidden></a>');
  html += `<div class="nec-enlaces">${navDeNecesidades(necesidades, 'cat-nec', NECESIDAD_PAGINA.porNecesidad)}</div>`;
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

  /* Al compartirla, la foto propia del más vendido que la tiene, como en las
     páginas por necesidad. */
  const [conFoto, foto] = grupo.find(([, f]) => f?.startsWith('/img/productos/')) ?? [];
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
      imagen: foto ? { src: SITIO + fotoGrande(foto), alt: conFoto } : undefined,
    }),
    contenido: html,
  };
}

function paginaDeProducto(categoria, grupo, indice, creditos, necesidadesDe, equivalentesDe = new Map(), componentesDe = new Map()) {
  const [nombre, foto, nota, agotado, hay, precio] = grupo[indice];
  const ruta = rutaProducto(nombre);
  const rutaCat = rutaCategoria(categoria.nombre);
  const tipo = tipoDeCategoria(categoria.nombre);
  const cerca = vecinos(grupo, indice);

  let html = '<section class="cat-hero ficha-hero"><div class="wrap">';
  html += migasHtml([...MIGAS_BASE, [categoria.nombre, rutaCat]]);
  html += '<div class="ficha-grid">';
  html += htmlDeFotoGrande(nombre, foto, tipo);
  html += '<div class="ficha-texto">';
  /* El nombre y el precio van juntos en la cabeza: en el teléfono, al lado de
     la foto (o del icono), para que arriba entre todo. */
  html += `<div class="ficha-cabeza"><h1>${escapar(nombre)}</h1>`;
  /* El precio (el que paga el cliente, con ISV) y si hay según a2, en un solo
     renglón: con uno más, en el teléfono el botón de WhatsApp se salía de la
     primera pantalla. La etiqueta es la de las listas. "No disponible" lleva
     además la invitación a preguntar, porque el dato puede tener hasta una
     hora. Sin el dato (a2 no tiene un producto con ese nombre), lo de antes:
     "Posiblemente agotado" si el inventario de agosto lo daba en 0. Los
     botones de abajo no cambian. */
  let estado = '';
  if (hay === true) estado = `<span class="etiqueta-disponible">${escapar(FICHAS.productoDisponible)}</span>`;
  else if (hay === false || agotado) {
    estado =
      `<span class="etiqueta-agotado">${escapar(hay === false ? FICHAS.productoNoDisponible : FICHAS.productoAgotado)}</span>` +
      ` ${escapar(FICHAS.productoAgotadoTexto)}`;
  }
  const precioTexto = precio ? precioEscrito(precio) : '';
  const precioHtml = precio ? `<strong class="ficha-precio">${escapar(precioTexto)}</strong>` : '';
  /* Los botones van pegados al nombre, antes de la nota y del texto de
     siempre. Con la nota arriba, en el teléfono el de WhatsApp quedaba fuera
     de la primera pantalla en 9 de cada 10 páginas con nota (medido el 27 de
     octubre de 2026 en 360×660 y 390×664), y casi todos llegan desde Google
     en el teléfono. Si algo se agrega entre el nombre y los botones, hay que
     volver a medir. Desde el 28 de noviembre de 2026 van en una caja, con los
     accesos abajo, y enseguida la descripción: en el teléfono entra todo en
     la primera pantalla. */
  if (precioHtml || estado) html += `<p class="ficha-existencia">${precioHtml}${estado}</p>`;
  html += '</div><div class="ficha-acciones">';
  /* Un enlace de verdad a WhatsApp, con el producto ya escrito: funciona sin
     JavaScript. Acá sí cabe, porque es uno solo y no 2.860. En el teléfono va
     a media fila y se ve solo la primera palabra ("Preguntar"): el resto
     queda para el lector de pantalla y en el texto de la página. */
  const [preguntar, ...porDonde] = FICHAS.productoPreguntar.split(' ');
  html +=
    `<a class="btn btn-p" href="${escapar(enlaceWhatsApp(mensajeProducto(nombre)))}" target="_blank" rel="noopener">` +
    `${icono('', ICONO_WHATSAPP)}<span>${escapar(preguntar)}<span class="ficha-resto"> ${escapar(porDonde.join(' '))}</span></span></a>`;
  /* Para armar la lista de a varios, como en el catálogo: la guarda el mismo
     lista-consulta.js, en el mismo lugar del navegador. */
  html +=
    `<button type="button" class="btn btn-s ficha-agregar" data-nombre="${escapar(nombre)}"` +
    `${precioTexto ? ` data-p="${escapar(precioTexto)}"` : ''}` +
    ` aria-label="${escapar(CATALOGO.listaAgregar)}"></button>`;
  /* Mandárselo a alguien (wa.me sin número abre la lista de contactos), con
     el precio si es de los que se anuncian, y el recordatorio para volver a
     pedirlo, que necesita JavaScript (catalogo/recordatorio.js) y por eso
     viene escondido. Son los accesos de la caja, debajo de los dos botones:
     al pie de todo, en el teléfono quedaban fuera de la pantalla (28 de
     noviembre de 2026). Después de los botones y no antes, para no bajar el
     de WhatsApp. */
  const compartir = FICHAS.productoCompartirTexto(nombre, NO_EN_VITRINA.test(claveDe(nombre, nota)) ? '' : precioTexto, `${SITIO}${ruta}`);
  html +=
    /* Si no hay: "Avisame cuando llegue" va primero. Escrito, es un mensaje a
       la farmacia y avisa una persona; donde el navegador recibe
       notificaciones, catalogo/avisos.js lo cambia por el aviso automático.
       Solo si el dato es de a2 (`hay === false`): el aviso sale cuando a2 dice
       que volvió a haber, y un "posiblemente agotado" sin dato de a2 no lo
       diría nunca. */
    '<p class="ficha-mas">' +
    (hay === false || agotado
      ? `<a${hay === false ? ' class="ficha-avisame"' : ''} href="${escapar(enlaceWhatsApp(mensajeAvisame(nombre)))}" target="_blank" rel="noopener">` +
        `${icono('', ICONO_WHATSAPP)}${escapar(FICHAS.productoAvisame)}</a>`
      : '') +
    `<a href="https://wa.me/?text=${escapar(encodeURIComponent(compartir))}" target="_blank" rel="noopener">` +
    `${icono('', ICONO_WHATSAPP)}${escapar(FICHAS.productoCompartir)}</a>` +
    `<button type="button" class="ficha-recordar" hidden>${icono('', ICONO_CALENDARIO)}${escapar(FICHAS.productoRecordar)}</button></p>`;
  html += '</div>';
  /* Si no hay y otro con el mismo componente sí (equivalentes.js, que pone
     primero los que hay), el enlace va acá, debajo de los botones: en su
     repisa, más abajo, quien llegó buscando este no lo veía. */
  const alternativa =
    (hay === false || agotado) &&
    equivalentesDe.get(nombre)?.otros.find(([, , , , ag, h]) => !(h === false || (h !== true && ag)));
  if (alternativa) {
    html +=
      `<p class="ficha-alternativa">${escapar(FICHAS.productoAlternativa)} ` +
      `<a href="${rutaProducto(alternativa[0])}">${escapar(alternativa[0])}</a>` +
      `${alternativa[6] ? ` (${escapar(precioEscrito(alternativa[6]))})` : ''}. ${escapar(FICHAS.productoAlternativaAviso)}</p>`;
  }
  /* Lo que la farmacia escribió sobre este producto en el panel, si lo hizo:
     es lo único de la página que no se repite en las otras 2.859. Cada
     renglón de la nota es un párrafo. */
  if (nota) {
    /* Las notas van en un orden fijo (qué es, para qué sirve, cuidados), y 71
       búsquedas de noviembre de 2026 pedían "… para qué sirve" sin un clic:
       el título dice que la página lo contesta. */
    const renglones = nota.split('\n');
    if (renglones.length > 1) {
      html += `<h2 class="ficha-nota-titulo">${escapar(FICHAS.productoNotaTitulo(nombreDeNota(renglones[0], nombre)))}</h2>`;
    }
    html += renglones.map((p) => `<p class="ficha-nota">${escapar(p)}</p>`).join('');
  }
  html += `<p class="lead">${escapar(FICHAS.productoLead(nombre, precioTexto))}</p>`;
  html +=
    `<p class="ficha-horario">${escapar(FICHAS.productoHorario).replace(FRASE_DOMICILIO, `<a href="${DOMICILIO.ruta}">${FRASE_DOMICILIO}</a>`)}` +
    ` <a href="${escapar(NEGOCIO.mapaBusqueda)}" target="_blank" rel="noopener">Cómo llegar</a>` +
    ` <a href="tel:${NEGOCIO.telefono.tel}">${escapar(FICHAS.productoLlamar)}</a>` +
    ` <a href="${DESDE_AFUERA.ruta}">${escapar(FICHAS.productoDesdeAfuera)}</a></p>`;
  /* La página de su necesidad (/para/…) y la de cada principio activo que
     lleva (/componente/…), con las otras opciones: debajo de los botones, así
     no los baja. */
  const suyas = [
    ...(necesidadesDe.get(nombre) ?? []).map((necesidad) => [rutaNecesidad(necesidad), necesidad.frase]),
    ...(componentesDe.get(nombre) ?? []).map((activo) => [rutaComponente(activo), COMPONENTES.enlace(activo.nombre)]),
  ];
  if (suyas.length) {
    html +=
      `<p class="ficha-para">${escapar(FICHAS.productoPara)} ` +
      suyas.map(([destino, texto]) => `<a href="${destino}">${escapar(texto)}</a>`).join(' · ') +
      '</p>';
  }
  html += '</div></div></div></section>';

  html += '<div class="wrap">';
  /* Las otras marcas y presentaciones con el mismo componente, la misma dosis
     y la misma forma, de la más barata a la más cara (equivalentes.js): la
     misma repisa que los vecinos, antes que ellos. */
  const iguales = equivalentesDe.get(nombre);
  if (iguales) {
    html += htmlDeGrupo({
      nombre: categoria.nombre,
      titulo: escapar(FICHAS.equivalentesTitulo(iguales.titulo)),
      cuantos: iguales.otros.length,
      items: iguales.otros
        .map(([otro, , fotoOtro, , agotadoOtro, hayOtro, precioOtro]) =>
          htmlDeProducto(otro, fotoOtro, CATALOGO, agotadoOtro, { conMarca: true, hay: hayOtro, precio: precioOtro }),
        )
        .join(''),
      clase: 'ficha-vecinos ficha-equivalentes',
      contar: false,
      pie:
        `<p class="ficha-todos">${escapar(FICHAS.equivalentesAviso)} ` +
        `<a href="${GENERICOS.ruta}">${escapar(GENERICOS.enlace)}</a></p>`,
    });
  }
  if (cerca.length) {
    /* Una repisa como las de /catalogo, con el color y el icono de la
       categoría: una fila que se desliza, con el título quieto (acá no hay
       buscador debajo del cual pegarse). */
    html += htmlDeGrupo({
      nombre: categoria.nombre,
      titulo: escapar(FICHAS.masEn(categoria.nombre)),
      cuantos: cerca.length,
      items: cerca
        .map(([otro, fotoOtro, , agotadoOtro, hayOtro, precioOtro]) =>
          htmlDeProducto(otro, fotoOtro, CATALOGO, agotadoOtro, { conMarca: true, hay: hayOtro, precio: precioOtro }),
        )
        .join(''),
      clase: 'ficha-vecinos',
      contar: false,
      pie:
        `<p class="ficha-todos"><a href="${rutaCat}">` +
        `${escapar(FICHAS.verTodos(miles(grupo.length), categoria.nombre))}</a></p>`,
    });
  }
  html += htmlDeBuscarOtro();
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

  const propia = foto?.startsWith('/img/productos/') ? { src: SITIO + fotoGrande(foto), alt: nombre } : undefined;

  /* El precio que va a Google (el marcado y la descripción): el de a2, el
     mismo que se ve en la página. El de un controlado no va: su página lo
     dice, pero no se lo anuncia en el resultado (NO_EN_VITRINA, la misma
     lista que los deja fuera de la portada). */
  const precioGoogle = NO_EN_VITRINA.test(claveDe(nombre, nota)) ? '' : precioTexto;
  const url = `${SITIO}${ruta}`;
  const grafo = [FARMACIA, migasJsonld([...MIGAS_BASE, [categoria.nombre, rutaCat], [nombre, ruta]])];
  if (precioGoogle) {
    /* Con esto Google puede escribir el precio y "En stock" en el resultado.
       Solo lo que se sabe: sin marca, envío ni devoluciones inventados, y la
       imagen, solo si es la foto propia de este producto. */
    grafo.push({
      '@type': 'Product',
      '@id': `${url}#producto`,
      name: nombre,
      url,
      category: categoria.nombre,
      ...(propia && { image: propia.src }),
      ...(nota && { description: nota.replace(/\n/g, ' ') }),
      offers: {
        '@type': 'Offer',
        url,
        price: Number(precio).toFixed(2),
        priceCurrency: 'HNL',
        ...(hay != null && { availability: `https://schema.org/${hay ? 'InStock' : 'OutOfStock'}` }),
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@id': FARMACIA['@id'] },
      },
    });
  }
  const jsonld = { '@context': 'https://schema.org', '@graph': grafo };

  return {
    tipo: 'producto',
    ruta,
    nombre,
    /* La foto propia va también al sitemap (prerender.js), para Google Imágenes. */
    imagen: propia?.src,
    cabeza: cabeza({
      titulo: FICHAS.tituloProducto(nombre, precioGoogle),
      descripcion: FICHAS.descripcionProducto(nombre, precioGoogle, hay),
      ruta,
      jsonld,
      imagen: propia,
    }),
    contenido: html,
  };
}

/* La repisa de los más vendidos que hay, sin controlados (1 de diciembre de
   2026), para armar la lista sin ir al catálogo: en /domicilio, /desde-afuera
   y la 404. Cada caja con el color de su categoría. Devuelve el HTML y cuántos
   lleva (prerender.js los cuenta). */
function htmlDeMasPedidos(categorias, productos, titulo) {
  const pedidos = productos
    .filter(([nombre, , , nota, agotado]) => !agotado && !NO_EN_VITRINA.test(claveDe(nombre, nota)))
    .slice(0, VECINOS);
  if (!pedidos.length) return ['', 0];
  const html = htmlDeGrupo({
    nombre: titulo,
    titulo: escapar(titulo),
    cuantos: pedidos.length,
    items: pedidos
      .map(([nombre, cat, foto, , agotado, hay, precio]) =>
        htmlDeProducto(nombre, foto, CATALOGO, agotado, { conMarca: true, hay, precio, tipo: tipoDeCategoria(categorias[cat].nombre) }),
      )
      .join(''),
    clase: 'ficha-vecinos',
    contar: false,
  });
  return [html, pedidos.length];
}

/* "¿Buscás otro producto?": un formulario de verdad que manda a
   /catalogo?q=…, sin JavaScript. No filtra lo de la página: buscar.js solo
   engancha #cat-buscador. El micrófono se lo pone dictado.js, como a la 404.
   En cada producto, y desde el 1 de diciembre de 2026 al pie de cada
   necesidad y de /genericos. */
function htmlDeBuscarOtro() {
  return (
    `<section class="ficha-buscar"><h2>${escapar(FICHAS.buscarOtro)}</h2>` +
    `${htmlDeFormularioBuscar(CATALOGO, FICHAS.noEncontradaBoton)}</section>`
  );
}

/* /domicilio y /desde-afuera: texto fijo con la plantilla de las fichas (el
   header, el footer y la barra de la lista son los mismos); los textos y el
   porqué están en DOMICILIO y DESDE_AFUERA (negocio.js), que tienen la misma
   forma. Sin FAQPage: varias de sus preguntas ya van marcadas en la portada. */
function paginaDeServicio(categorias, textos, mensaje, productos = []) {
  const { ruta } = textos;
  const migas = [['Inicio', '/']];
  const whatsapp =
    `<a class="btn btn-p" href="${escapar(enlaceWhatsApp(mensaje))}" target="_blank" rel="noopener">` +
    `${icono('', ICONO_WHATSAPP)}${escapar(textos.boton)}</a>`;

  let html = '<section class="cat-hero"><div class="wrap cat-hero-grid"><div>';
  html += migasHtml(migas);
  html += `<h1>${escapar(textos.h1)} <span class="destaca">${escapar(textos.h1Destacado)}</span></h1>`;
  html += `<p class="lead">${escapar(textos.lead)}</p>`;
  html += `<div class="cta dom-cta">${whatsapp}<a class="btn btn-s" href="/catalogo">${escapar(textos.catalogo)}</a></div>`;
  html += '</div>';
  html += htmlDeFotoEstantes();
  html += '</div></section>';

  html += '<div class="wrap dom-cuerpo">';
  html += `<h2>${escapar(textos.pasosTitulo)}</h2><ol class="dom-pasos">`;
  html += textos.pasos
    .map(([paso, texto]) => `<li><strong>${escapar(paso)}</strong><span>${escapar(texto)}</span></li>`)
    .join('');
  html += '</ol>';
  html += `<h2>${escapar(textos.pedirTitulo)}</h2><p>${escapar(textos.pedirTexto)}</p>`;
  const [masPedidos, cuantos] = htmlDeMasPedidos(categorias, productos, textos.masPedidos);
  html += masPedidos;
  html += `<nav class="vit-categorias" aria-labelledby="dom-cat"><p id="dom-cat">${escapar(textos.categorias)}</p>`;
  html += categorias
    .filter((categoria) => categoria.cuenta > 0)
    .map((categoria) => `<a href="${rutaCategoria(categoria.nombre)}">${escapar(categoria.nombre)}</a>`)
    .join('');
  html += '</nav>';
  html += `<h2>${escapar(textos.preguntasTitulo)}</h2><dl class="faq">`;
  html += textos.preguntas
    .map(({ q, r, enlace }) => {
      /* El enlace de la pregunta (PREGUNTAS), salvo el que lleva a esta misma página. */
      const mas = enlace && enlace[0] !== ruta ? ` <a href="${enlace[0]}">${escapar(enlace[1])}</a>` : '';
      return `<div class="faq-par"><dt>${escapar(q)}</dt><dd>${escapar(r)}${mas}</dd></div>`;
    })
    .join('');
  html += '</dl>';
  html += `<div class="cta dom-cta">${whatsapp}</div>`;
  html += '</div>';
  html += `<p id="cat-ayuda" class="sr">${escapar(CATALOGO.ayudaProducto)}</p>`;
  html += htmlDeBandeja(CATALOGO);

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [FARMACIA, migasJsonld([...migas, [textos.miga, ruta]])],
  };

  return {
    ruta,
    cuantos,
    cabeza: cabeza({ titulo: textos.titulo, descripcion: textos.descripcion, ruta, jsonld }),
    contenido: html,
  };
}

export const paginaDomicilio = (categorias, productos) =>
  paginaDeServicio(categorias, DOMICILIO, mensajeDomicilio(), productos);
export const paginaDesdeAfuera = (categorias, productos) =>
  paginaDeServicio(categorias, DESDE_AFUERA, mensajeDesdeAfuera(), productos);

/* /genericos: todas las repisas de "Mismo componente" (equivalentes.js)
   juntas, por orden alfabético del componente, cada una con el color de su
   categoría (en un grupo todos tienen la misma: es la forma). La enlazan el
   pie de esa repisa en cada producto y el footer. */
export function paginaGenericos(categorias, productos) {
  const { ruta } = GENERICOS;
  const migas = [['Inicio', '/']];
  const grupos = gruposDeEquivalentes(categorias, productos).sort((a, b) => alfabetico.compare(a.titulo, b.titulo));
  const whatsapp =
    `<a class="btn btn-p" href="${escapar(enlaceWhatsApp(mensajeGenerico()))}" target="_blank" rel="noopener">` +
    `${icono('', ICONO_WHATSAPP)}${escapar(GENERICOS.boton)}</a>`;

  let html = '<section class="cat-hero"><div class="wrap cat-hero-grid"><div>';
  html += migasHtml(migas);
  html += `<h1>${escapar(GENERICOS.h1)} <span class="destaca">${escapar(GENERICOS.h1Destacado)}</span></h1>`;
  html += `<p class="lead">${escapar(GENERICOS.lead)}</p>`;
  html += `<div class="cta dom-cta">${whatsapp}<a class="btn btn-s" href="/catalogo">${escapar(GENERICOS.catalogo)}</a></div>`;
  html += '</div>';
  html += htmlDeFotoEstantes();
  html += '</div></section>';

  html += '<div class="wrap ficha-genericos">';
  /* El mismo componente y dosis en dos formas (tableta e inyectable) da dos
     repisas con el mismo título: ahí el título suma la categoría. */
  const repetidos = new Set(grupos.map(({ titulo }) => titulo).filter((t, i, todos) => todos.indexOf(t) !== i));
  for (const { titulo, productos: grupo } of grupos) {
    const categoria = categorias[grupo[0][1]].nombre;
    const visible = repetidos.has(titulo) ? `${titulo} (${categoria.toLowerCase()})` : titulo;
    html += htmlDeGrupo({
      nombre: categoria,
      titulo: escapar(visible.charAt(0).toUpperCase() + visible.slice(1)),
      cuantos: grupo.length,
      items: grupo
        .map(([nombre, , foto, , agotado, hay, precio]) =>
          htmlDeProducto(nombre, foto, CATALOGO, agotado, { conMarca: true, hay, precio }),
        )
        .join(''),
      clase: 'ficha-vecinos ficha-equivalentes',
      contar: false,
    });
  }
  /* Y lo de cada componente en cualquier dosis y forma (/componente/…): es la
     página que las enlaza a todas. */
  const componentes = productosPorComponente(productos)
    .map(({ activo }) => activo)
    .sort((a, b) => alfabetico.compare(a.nombre, b.nombre));
  if (componentes.length) {
    html +=
      `<div class="nec-pie"><nav class="vit-categorias" aria-labelledby="gen-comp"><p id="gen-comp">${escapar(COMPONENTES.indice)}</p>` +
      componentes.map((activo) => `<a href="${rutaComponente(activo)}">${escapar(conMayuscula(activo.nombre))}</a>`).join('') +
      '</nav></div>';
  }
  html += `<div class="cta dom-cta">${whatsapp}</div>`;
  html += htmlDeBuscarOtro();
  html += '</div>';
  html += `<p id="cat-ayuda" class="sr">${escapar(CATALOGO.ayudaProducto)}</p>`;
  html += htmlDeBandeja(CATALOGO);

  const cuantos = grupos.reduce((suma, { productos: grupo }) => suma + grupo.length, 0);
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      FARMACIA,
      {
        '@type': 'OfferCatalog',
        '@id': `${SITIO}${ruta}#catalogo`,
        name: `${GENERICOS.h1} ${GENERICOS.h1Destacado} en ${NEGOCIO.nombre}`,
        url: `${SITIO}${ruta}`,
        numberOfItems: cuantos,
        provider: { '@id': FARMACIA['@id'] },
      },
      migasJsonld([...migas, [GENERICOS.miga, ruta]]),
    ],
  };

  return {
    ruta,
    cuantos,
    grupos: grupos.length,
    cabeza: cabeza({ titulo: GENERICOS.titulo, descripcion: GENERICOS.descripcion(miles(cuantos)), ruta, jsonld }),
    contenido: html,
  };
}

/* Las necesidades que tienen página (/para/…): las que tienen algún producto
   que hay. */
function necesidadesConPagina(categorias, productos) {
  return productosPorNecesidad(categorias, productos)
    .filter((bloque) => bloque.todos.length)
    .map((bloque) => bloque.necesidad);
}

/* Los enlaces que el buscador muestra cuando lo escrito nombra una
   necesidad con página, o los genéricos (htmlDeSugerencias). */
function sugerenciasDe(necesidades, categorias) {
  return htmlDeSugerencias([
    ...necesidades.filter((n) => n.claves).map((n) => [rutaNecesidad(n), n.frase, n.claves]),
    [GENERICOS.ruta, `${GENERICOS.h1} ${GENERICOS.h1Destacado}`, GENERICOS.claves],
    [DOMICILIO.ruta, DOMICILIO.miga, DOMICILIO.claves],
    ...categorias
      .filter((c) => c.cuenta > 0 && CLAVES_CATEGORIAS[c.nombre])
      .map((c) => [rutaCategoria(c.nombre), `${c.nombre} (${miles(c.cuenta)})`, CLAVES_CATEGORIAS[c.nombre]]),
  ]);
}

/* La de /catalogo (entry-server-catalogo.jsx). */
export function htmlDeSugerenciasCatalogo(categorias, productos) {
  return sugerenciasDe(necesidadesConPagina(categorias, productos), categorias);
}

/* "Por necesidad" al pie de /catalogo (entry-server-catalogo.jsx), como al
   pie de cada categoría. */
export function htmlDeNecesidades(categorias, productos) {
  const necesidades = necesidadesConPagina(categorias, productos);
  return `<div class="nec-enlaces">${navDeNecesidades(necesidades, 'cat-nec', NECESIDAD_PAGINA.porNecesidad)}</div>`;
}

/* Los enlaces a las páginas de cada necesidad, con el estilo de las
   categorías al pie de la vitrina. */
function navDeNecesidades(necesidades, id, titulo) {
  if (!necesidades.length) return '';
  return (
    `<nav class="vit-categorias" aria-labelledby="${id}"><p id="${id}">${escapar(titulo)}</p>` +
    necesidades.map((necesidad) => `<a href="${rutaNecesidad(necesidad)}">${escapar(necesidad.titulo)}</a>`).join('') +
    /* Y los genéricos, que no son una necesidad pero se buscan igual. */
    `<a href="${GENERICOS.ruta}">${escapar(GENERICOS.miga)}</a>` +
    '</nav>'
  );
}

/* /para/diabetes, /para/presion-y-corazon…: una página por bloque de la
   vitrina de la portada, con todos sus productos (la vitrina muestra 24 como
   mucho) en la grilla de las categorías, con precio, si hay y "Agregar". Son
   los de productosPorNecesidad: la misma regla, sin agotados ni controlados,
   por ventas. Cada caja lleva el color de su categoría (data-tipo). Para
   "medicamentos para la diabetes en Tegucigalpa" no había una página, y así
   cada uno de esos productos queda a dos clics de la portada. */
export function paginasDeNecesidades(categorias, productos) {
  const porNombre = new Map(productos.map((producto) => [producto[0], producto]));
  const bloques = productosPorNecesidad(categorias, productos).filter((bloque) => bloque.todos.length);
  const receta =
    `<a class="btn btn-p" href="${escapar(enlaceWhatsApp(mensajeReceta()))}" target="_blank" rel="noopener">` +
    `${icono('', ICONO_WHATSAPP)}${escapar(BOTON_RECETA)}</a>`;
  const conCategorias = navDeCategorias(categorias);

  return bloques.map(({ necesidad, todos }) => {
    const ruta = rutaNecesidad(necesidad);
    const migas = [['Inicio', '/']];

    let html = '<section class="cat-hero"><div class="wrap cat-hero-grid"><div>';
    html += migasHtml(migas);
    html += `<h1>${escapar(necesidad.frase)} <span class="destaca">en ${escapar(NEGOCIO.direccion.ciudad)}</span></h1>`;
    html += `<p class="lead">${escapar(necesidad.texto)} ${escapar(NECESIDAD_PAGINA.lead)}</p>`;
    html += `<div class="cta dom-cta">${receta}<a class="btn btn-s" href="/catalogo">${escapar(VITRINA.catalogo)}</a></div>`;
    html += '</div>';
    html += htmlDeFotoEstantes();
    html += '</div></section>';

    html += '<div class="wrap cat-con-marca">';
    html += htmlDeGrupo({
      nombre: necesidad.titulo,
      titulo: escapar(necesidad.titulo),
      cuantos: todos.length,
      clase: 'nec-lista',
      items: todos
        .map(([nombre, foto, tipo]) => {
          const [, , , , agotado, hay, precio] = porNombre.get(nombre);
          return htmlDeProducto(nombre, foto, CATALOGO, agotado, { conMarca: true, hay, precio, tipo });
        })
        .join(''),
    });
    const otras = bloques.map((bloque) => bloque.necesidad).filter((otra) => otra !== necesidad);
    html += `<div class="nec-pie">${navDeNecesidades(otras, 'nec-otras', NECESIDAD_PAGINA.otras)}${conCategorias}</div>`;
    html += htmlDeBuscarOtro();
    html += '</div>';
    html += `<p id="cat-ayuda" class="sr">${escapar(CATALOGO.ayudaProducto)}</p>`;
    html += htmlDeBandeja(CATALOGO);

    const jsonld = {
      '@context': 'https://schema.org',
      '@graph': [
        FARMACIA,
        {
          '@type': 'OfferCatalog',
          '@id': `${SITIO}${ruta}#catalogo`,
          name: `${necesidad.frase} en ${NEGOCIO.nombre}`,
          description: necesidad.texto,
          url: `${SITIO}${ruta}`,
          numberOfItems: todos.length,
          provider: { '@id': FARMACIA['@id'] },
        },
        migasJsonld([...migas, [necesidad.titulo, ruta]]),
      ],
    };

    /* Al compartirla, la foto propia del más vendido que la tiene (sin crédito
       que mostrar), en vez de la fachada: se ve qué hay adentro. */
    const [conFoto, foto] = todos.find(([, f]) => f?.startsWith('/img/productos/')) ?? [];
    return {
      ruta,
      cuantos: todos.length,
      cabeza: cabeza({
        titulo: NECESIDAD_PAGINA.titulo(necesidad.frase),
        descripcion: NECESIDAD_PAGINA.descripcion(necesidad.texto, miles(todos.length)),
        ruta,
        jsonld,
        imagen: foto ? { src: SITIO + fotoGrande(foto), alt: conFoto } : undefined,
      }),
      contenido: html,
    };
  });
}

/* "Mirá por categoría": las 15 categorías, al pie de cada necesidad y de cada
   componente. */
function navDeCategorias(categorias) {
  return (
    `<nav class="vit-categorias" aria-labelledby="nec-cat"><p id="nec-cat">${escapar(NECESIDAD_PAGINA.categorias)}</p>` +
    categorias
      .filter((categoria) => categoria.cuenta > 0)
      .map((categoria) => `<a href="${rutaCategoria(categoria.nombre)}">${escapar(categoria.nombre)}</a>`)
      .join('') +
    '</nav>'
  );
}

/* /componente/metformina, /componente/acetaminofen…: todo lo que lleva un
   principio activo, solo o combinado, en cualquier dosis y forma
   (productosPorComponente, en equivalentes.js), lo que hay primero (2 de
   diciembre de 2026). En Search Console se busca mucho el nombre genérico con
   "precio" ("losartan precio honduras"), y para eso solo estaba la página de
   cada marca. No dice que sean equivalentes: eso lo dice "Mismo componente",
   con su regla estricta. Las migas la ponen debajo de /genericos, que las
   enlaza a todas, y cada producto enlaza a las suyas ("Mirá también"). */
export function paginasDeComponentes(categorias, productos) {
  const necesidades = necesidadesConPagina(categorias, productos);
  const pie = `${navDeNecesidades(necesidades, 'comp-nec', NECESIDAD_PAGINA.porNecesidad)}${navDeCategorias(categorias)}`;
  const migas = [['Inicio', '/'], [GENERICOS.miga, GENERICOS.ruta]];

  return productosPorComponente(productos).map(({ activo, productos: lista }) => {
    const ruta = rutaComponente(activo);
    const titulo = conMayuscula(activo.nombre);
    const cuantos = miles(lista.length);
    /* "Desde": el más barato de los que hay hoy. */
    const precios = lista.filter((producto) => !falta(producto) && producto[6]).map((producto) => producto[6]);
    const desde = precios.length ? precioEscrito(Math.min(...precios)) : '';
    const whatsapp =
      `<a class="btn btn-p" href="${escapar(enlaceWhatsApp(mensajeComponente(activo.nombre)))}" target="_blank" rel="noopener">` +
      `${icono('', ICONO_WHATSAPP)}${escapar(COMPONENTES.boton)}</a>`;

    let html = '<section class="cat-hero"><div class="wrap cat-hero-grid"><div>';
    html += migasHtml(migas);
    html += `<h1>${escapar(titulo)} <span class="destaca">en ${escapar(NEGOCIO.direccion.ciudad)}</span></h1>`;
    html += `<p class="lead">${escapar(COMPONENTES.lead(activo.nombre, activo.nombres.slice(1).join(', '), cuantos, desde))}</p>`;
    html += `<div class="cta dom-cta">${whatsapp}<a class="btn btn-s" href="${GENERICOS.ruta}">${escapar(COMPONENTES.genericos)}</a></div>`;
    html += '</div>';
    html += htmlDeFotoEstantes();
    html += '</div></section>';

    html += '<div class="wrap cat-con-marca">';
    html += htmlDeGrupo({
      nombre: categorias[lista[0][1]].nombre,
      titulo: escapar(conMayuscula(COMPONENTES.enlace(activo.nombre))),
      cuantos: lista.length,
      clase: 'nec-lista',
      items: lista
        .map(([nombre, cat, foto, , agotado, hay, precio]) =>
          htmlDeProducto(nombre, foto, CATALOGO, agotado, { conMarca: true, hay, precio, tipo: tipoDeCategoria(categorias[cat].nombre) }),
        )
        .join(''),
    });
    html += `<div class="nec-pie">${pie}</div>`;
    html += htmlDeBuscarOtro();
    html += '</div>';
    html += `<p id="cat-ayuda" class="sr">${escapar(CATALOGO.ayudaProducto)}</p>`;
    html += htmlDeBandeja(CATALOGO);

    const jsonld = {
      '@context': 'https://schema.org',
      '@graph': [
        FARMACIA,
        {
          '@type': 'OfferCatalog',
          '@id': `${SITIO}${ruta}#catalogo`,
          name: `${titulo} en ${NEGOCIO.nombre}`,
          url: `${SITIO}${ruta}`,
          numberOfItems: lista.length,
          provider: { '@id': FARMACIA['@id'] },
        },
        migasJsonld([...migas, [titulo, ruta]]),
      ],
    };

    /* Al compartirla, la foto propia del primero que la tiene, como en las de
       cada necesidad. */
    const [conFoto, , foto] = lista.find(([, , f]) => f?.startsWith('/img/productos/')) ?? [];
    return {
      ruta,
      titulo,
      cuantos: lista.length,
      cabeza: cabeza({
        titulo: COMPONENTES.titulo(activo.nombre),
        descripcion: COMPONENTES.descripcion(activo.nombre, cuantos, desde),
        ruta,
        jsonld,
        imagen: foto ? { src: SITIO + fotoGrande(foto), alt: conFoto } : undefined,
      }),
      contenido: html,
    };
  });
}

/* La 404 (dist/404.html, que Vercel sirve para cualquier dirección que no
   existe). Lo primero es un buscador de verdad —un formulario que va a
   /catalogo?q=…—, que funciona sin JavaScript; con JavaScript, main-ficha.jsx
   le escribe el nombre que traía la dirección. */
export function paginaNoEncontrada(categorias = [], productos = []) {
  let html = '<section class="cat-hero"><div class="wrap">';
  html += `<h1>${escapar(FICHAS.noEncontradaH1)} <span class="destaca">${escapar(FICHAS.noEncontradaDestacado)}</span></h1>`;
  html += `<p class="lead">${escapar(FICHAS.noEncontradaTexto)}</p>`;
  html += '</div></section>';
  html += '<div class="wrap ficha-404">';
  html += htmlDeFormularioBuscar(CATALOGO, FICHAS.noEncontradaBoton);
  html +=
    `<p class="ficha-salidas"><a href="/catalogo">Ver todo el catálogo</a>` +
    ` <a href="/">Volver al inicio</a>` +
    ` <a href="${escapar(enlaceWhatsApp(mensajeGeneral()))}" target="_blank" rel="noopener">Escribinos por WhatsApp</a></p>`;
  /* Quien llega por un producto renombrado u oculto puede seguir de acá. */
  html += htmlDeMasPedidos(categorias, productos, DOMICILIO.masPedidos)[0];
  html += '</div>';
  html += `<p id="cat-ayuda" class="sr">${escapar(CATALOGO.ayudaProducto)}</p>`;
  html += htmlDeBandeja(CATALOGO);

  return {
    cabeza: cabeza({ titulo: FICHAS.noEncontradaTitulo, descripcion: FICHAS.noEncontradaTexto }),
    contenido: html,
  };
}

/* El nombre con que la nota presenta al producto: lo de antes de la primera
   coma ("Liposan Plus 20/10, comprimidos de…"), si es corto; si no, la marca
   del nombre del catálogo. */
export function nombreDeNota(primerRenglon, nombre) {
  const antes = primerRenglon.split(',')[0].trim();
  return antes.length >= 3 && antes.length <= 40 && antes !== primerRenglon.trim() ? antes : marcaDe(nombre);
}
