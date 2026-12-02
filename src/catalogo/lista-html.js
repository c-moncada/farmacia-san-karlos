/* La lista de 2.860 productos, armada como texto HTML en vez de como JSX.
 *
 * POR QUÉ NO ES UN COMPONENTE DE REACT
 * Porque entonces los 2.860 nombres tendrían que viajar dos veces al
 * navegador: una dentro del HTML pre-renderizado (que es la razón de ser del
 * proyecto: Google tiene que poder leer el catálogo sin ejecutar JavaScript) y
 * otra dentro del bundle, para que React pueda volver a dibujarlos al filtrar.
 * Medido: 26 KB comprimidos se convertían en 52.
 *
 * Así que la lista se escribe una sola vez, en el HTML, y React no la toca. El
 * buscador (catalogo/buscar.js) la filtra escondiendo nodos, que es más rápido
 * que reconciliar un árbol de 2.860 hijos y no necesita los datos otra vez.
 *
 * Esta misma función corre en dos lugares:
 *   - al compilar, desde entry-server-catalogo.jsx → scripts/prerender.js
 *   - en `npm run dev`, desde main-catalogo.jsx, porque ahí no hay prerender
 * Una sola fuente para las dos, o el HTML de desarrollo y el de producción
 * terminarían siendo distintos y las diferencias aparecerían recién al
 * publicar.
 */

import { existe, FOTOS } from '../data/fotos.js';
import { BOTON_RECETA, enlaceWhatsApp, FICHAS, mensajeGeneral, mensajeReceta } from '../data/negocio.js';
import { rutaCategoria, rutaProducto } from './rutas.js';
import { activosDe } from './activos.js';

/* El nombre de un producto sale de la base de datos de la farmacia y lleva
   comillas adentro más de una vez: Aceite Carminativo 25 ml "G". Sin escapar,
   eso rompe el HTML. */
export function escapar(texto) {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* El tipo de producto de una categoría, deducido de su nombre como deduce el
   backend la categoría de un producto (backend/src/categorias.js): por reglas,
   gana la primera que coincide. Le da a cada sección su color y su icono en
   las miniaturas sin foto ([data-tipo] en index.css), para que la
   lista tenga ritmo y se recorra a ojo. Una categoría nueva que no coincida
   con ninguna cae en "otros" y se ve igual de bien. */
const TIPOS = [
  [/tableta|c[aá]psula/i, 'tableta'],
  [/jarabe|suspensi/i, 'jarabe'],
  [/crema|ung[uü]ento|gel/i, 'crema'],
  [/higiene|aseo/i, 'higiene'],
  [/inyectable|ampolla/i, 'inyectable'],
  [/gota|colirio/i, 'gota'],
  [/auxilio|material m[eé]dico|curaci/i, 'auxilio'],
  [/beb[eé]/i, 'bebe'],
  [/sobre|polvo/i, 'sobre'],
  [/spray|inhalador/i, 'spray'],
  [/cosm[eé]tic|piel/i, 'cosmetico'],
  [/vitamina|suplemento/i, 'vitamina'],
  [/[oó]vulo|supositorio/i, 'ovulo'],
  [/femenin/i, 'femenino'],
];
export function tipoDeCategoria(nombre) {
  for (const [regla, tipo] of TIPOS) if (regla.test(nombre)) return tipo;
  return 'otros';
}

/* Separador de miles escrito a mano; el mismo criterio que en buscar.js.
   Honduras usa la coma: 2,860. */
export function miles(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/* Los iconos de la barra de la lista, con el mismo trazo que Iconos.jsx
   (rejilla 24, grosor 1.75, currentColor). Van como texto porque esta parte
   de la página no pasa por React. */
export function icono(clase, trazos) {
  return (
    `<svg class="${clase}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"` +
    ` stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${trazos}</svg>`
  );
}
export const ICONO_WHATSAPP =
  '<path d="M20.5 12a8.5 8.5 0 0 1-12.8 7.3L3.5 20.5l1.2-4.1A8.5 8.5 0 1 1 20.5 12Z"/>' +
  '<path d="M9.4 8.9c.6-.2 1 0 1.2.5l.4 1.2c.1.3 0 .5-.2.7l-.4.4c-.2.2-.2.4 0 .6.5.8 1.2 1.5 2 2 .2.2.4.2.6 0l.4-.4c.2-.2.4-.3.7-.2l1.2.5c.5.2.7.5.5 1-.2.7-.9 1.2-1.7 1.1a7.7 7.7 0 0 1-6.3-6.3c-.1-.7.3-1.5 1-1.7Z"/>';
const ICONO_SUBIR = '<path d="m6 15 6-6 6 6"/>';
/* El recordatorio de la página de un producto: una hoja de calendario. */
export const ICONO_CALENDARIO =
  '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9 14.5h2M13 14.5h2M9 17.5h2"/>';

/* La barra de la lista de consulta. Arranca vacía y fuera de la vista; la
   llena y la muestra catalogo/lista-consulta.js cuando alguien elige el
   primer producto. Se escribe acá, en el HTML, por lo mismo que el buscador:
   ni un nodo de esta pantalla pertenece a React. */
export function htmlDeBandeja(textos) {
  let html = '<div id="cat-bandeja" class="cat-bandeja" role="region" aria-label="Tu lista de consulta">';
  html += '<div id="cat-bandeja-detalle" class="cat-bandeja-detalle" hidden>';
  html += `<div class="cat-bandeja-cabeza"><strong>${escapar(textos.listaTitulo)}</strong>`;
  html += `<button type="button" class="cat-bandeja-vaciar">${escapar(textos.listaVaciar)}</button></div>`;
  html += '<ul class="cat-bandeja-items"></ul></div>';
  html += '<div class="cat-bandeja-barra">';
  html +=
    '<button type="button" class="cat-bandeja-ver" aria-expanded="false" aria-controls="cat-bandeja-detalle">' +
    '<span class="cat-bandeja-num" aria-live="polite"></span>' +
    icono('cat-bandeja-flecha', ICONO_SUBIR) +
    '</button>';
  html +=
    '<a class="btn btn-claro cat-bandeja-enviar" href="#" target="_blank" rel="noopener">' +
    `${icono('', ICONO_WHATSAPP)}${escapar(textos.listaEnviar)}</a>`;
  html += '</div></div>';
  return html;
}

/* La foto de un producto, si alguien la aprobó en el panel.

   Va DENTRO del enlace con el nombre y con alt vacío. Adentro, porque así el
   textContent sigue siendo exactamente el nombre (una <img> no aporta texto),
   que es lo que indexa el buscador y lo que se manda por WhatsApp. Alt
   vacío, porque el nombre ya está escrito al lado: un lector de pantalla lo
   leería dos veces.

   loading="lazy" no es opcional: son hasta 2.860 fotos y en pantalla entran
   diez. width/height reservan el lugar, así la lista no salta cuando llegan.
   En la caja se ve de unos 150px de ancho: el srcset le da la de 400 a las
   pantallas que la necesitan, y la de 200 se veía borrosa en un teléfono.
   Sin foto aprobada no hay <img>: el CSS dibuja el recuadro del tipo (ver
   .cat-lista>li>a::before). */
export function htmlDeMiniatura(foto) {
  if (!foto) return '';
  const grande = fotoGrande(foto);
  const srcset =
    grande === foto ? '' : ` srcset="${escapar(foto)} 200w, ${escapar(grande)} 400w" sizes="(min-width:640px) 200px, 40vw"`;
  return `<img src="${escapar(foto)}"${srcset} alt="" width="200" height="200" loading="lazy" decoding="async">`;
}

/* La foto de 400 de una miniatura de 200: la misma dirección con .400. en
   vez de .200. (Open Food Facts genera siempre los dos tamaños, y las fotos
   propias de public/img/productos/ van igual). Si no tiene esa forma, la
   misma. */
export function fotoGrande(foto) {
  return foto.replace(/\.200\.(jpe?g|png|webp)$/i, '.400.$1');
}

/* Un producto en cualquier lista del sitio: /catalogo, la página de una
   categoría o los vecinos en la página de un producto. Como en las tiendas
   en línea, el renglón tiene dos blancos: la foto y el nombre son un enlace a
   la página del producto (/producto/…), y el botón de la derecha lo suma a la
   lista de consulta sin salir de donde se está.

   El botón va vacío: "Agregar" lo pone el CSS con ::after, porque repetir la
   palabra 2.860 veces son 20 KB para decir siempre lo mismo.
   lista-consulta.js le completa la etiqueta con el nombre del producto al
   arrancar.

   Cada renglón es un enlace y no solo un botón desde octubre de 2026. Cuesta
   peso —/catalogo pasó de 32 a 53 KB comprimidos—, pero así se llega a cada
   producto desde la lista, como en cualquier tienda, y Google encuentra las
   2.860 páginas desde la página más fuerte del sitio. Lo que sigue sin ir es
   el enlace de WhatsApp de cada producto: con el mensaje entero codificado,
   el HTML pasaba de 178 KB a 674 KB. Se arma recién al enviar la lista. */
/* El precio como se escribe: con la L de lempira, dos decimales y la coma de
   los miles. Es el que paga el cliente, con ISV. */
export function precioEscrito(precio) {
  return `L ${miles(precio.toFixed(2))}`;
}

/* La etiqueta de una caja, debajo del nombre. Con el dato de a2 (la PC de la
   farmacia lo manda cada hora), "Disponible" (data-hay) o "No disponible"
   (data-nohay): cuántas unidades hay no se muestra. Sin el dato,
   "Posiblemente agotado" si el inventario de agosto lo daba en 0
   (data-agotado, de src/data/agotados.txt). Las escribe el CSS, como el
   "Agregar": así el textContent sigue siendo solo el nombre, que es lo que
   indexa el buscador y lo que va a WhatsApp. */
function existencia(agotado, hay) {
  if (hay === true) return ' data-hay';
  if (hay === false) return ' data-nohay';
  return agotado ? ' data-agotado' : '';
}

/* El precio va en el <li> (data-p, ya escrito) y lo pinta el CSS entre el
   nombre y "Agregar": como texto entraría en el textContent del renglón, y
   buscar "160" traería productos por el precio. */
function precioDe(precio) {
  return precio ? ` data-p="${precioEscrito(precio)}"` : '';
}

/* `agotado` y `hay`: ver existencia(); `precio`: ver precioDe(). El botón
   queda igual: que pregunten. `enRepisa` (data-r): está entre los que se ven
   en la repisa del resumen de /catalogo; los demás los esconde el CSS hasta
   que se busca. `conMarca`: si no tiene foto, el frente de la caja lleva su
   marca escrita (data-marca, ver marcaDe). */
export function htmlDeProducto(
  nombre,
  foto,
  textos,
  agotado,
  { enRepisa = false, conMarca = false, hay = null, precio = null, tipo = null, activos = [] } = {},
) {
  /* `tipo` (data-tipo): el color y el icono de su categoría, para una lista
     que junta productos de varias, como la de cada necesidad. `activos`
     (data-a): los principios activos de la nota que el nombre no dice
     (activosDe), para que el buscador encuentre Diflucan al buscar
     "fluconazol"; el textContent sigue siendo el nombre solo. */
  const a = activos.length ? ` data-a="${activos.join(' ')}"` : '';
  return (
    `<li class="cat-item"${enRepisa ? ' data-r' : ''}${tipo ? ` data-tipo="${tipo}"` : ''}${a}${precioDe(precio)}><a href="${rutaProducto(nombre)}"` +
    `${existencia(agotado, hay)}${conMarca && !foto ? ` data-marca="${escapar(marcaDe(nombre))}"` : ''}>` +
    `${htmlDeMiniatura(foto)}${escapar(nombre)}</a>` +
    `<button type="button" class="cat-agregar" aria-label="${escapar(textos.listaAgregar)}"></button></li>`
  );
}

/* Lo que va grande en el frente de una caja sin foto, como en la cara de la
   caja: la primera palabra del nombre, y la segunda si la primera es corta
   ("Gasa Esteril", "Prueba Embarazo", "Pañal Niño"). Sale del nombre y no se
   inventa nada; lo pinta el CSS (content: attr(data-marca)), así el
   textContent del enlace sigue siendo el nombre solo. Con el mismo icono en
   todas las cajas de una repisa, el catálogo parecía vacío. */
export function marcaDe(nombre) {
  const [primera, segunda] = nombre.split(/\s+/).map((palabra) => palabra.replace(/[.,;:]+$/, ''));
  return primera.length < 7 && /^\p{L}{3,}$/u.test(segunda ?? '') ? `${primera} ${segunda}` : primera;
}

/* Cuántos se ven en cada repisa del resumen, y en la de lo más vendido. */
const POR_REPISA = 12;

/* El orden de ventas de todo el catálogo, para el buscador (data-orden): un
   carácter por producto, del más vendido al menos, que dice en qué categoría
   de la página está (0-9 y a-z). Al buscar, los resultados van todos juntos,
   y entre dos igual de parecidos va primero el que más se vende, sea de la
   categoría que sea; la página los tiene por ventas solo adentro de cada
   categoría. Un número por producto eran ~30 KB más; así son ~2.900 letras.
   Viaja el orden y nunca la cantidad, como en la API. Con más de 36
   categorías no alcanza un carácter: sin el atributo, el buscador desempata
   por el orden de la página. */
export function ordenDeVentas(categorias, productos) {
  let siguiente = 0;
  const enPagina = categorias.map((_, i) => (productos.some(([, c]) => c === i) ? siguiente++ : -1));
  if (siguiente > 36) return '';
  return productos
    .filter(([, c]) => enPagina[c] >= 0)
    .map(([, c]) => enPagina[c].toString(36))
    .join('');
}

/* "Lo más vendido", la primera repisa de /catalogo: los más vendidos de todo
   el catálogo (la API los manda primero), con su puesto. Son una copia: cada
   uno sigue en su categoría como .cat-item, que es lo que cuenta prerender.js
   y lo que recorre el buscador, así que acá van como .cat-destacado y el
   nombre viaja en el botón (data-nombre) para la lista de consulta. Va fuera
   de las .cat-grupo, que el buscador empareja una a una con los chips, y
   solo se ve en el resumen. */
function htmlDeVitrina(categorias, productos, textos) {
  const items = productos.slice(0, POR_REPISA).map(
    ([nombre, categoria, foto, , agotado, hay, precio], i) =>
      `<li class="cat-destacado" data-tipo="${tipoDeCategoria(categorias[categoria].nombre)}" data-puesto="${i + 1}"` +
      `${precioDe(precio)}><a href="${rutaProducto(nombre)}"${existencia(agotado, hay)}` +
      `${foto ? '' : ` data-marca="${escapar(marcaDe(nombre))}"`}>${htmlDeMiniatura(foto)}${escapar(nombre)}</a>` +
      `<button type="button" class="cat-agregar" data-nombre="${escapar(nombre)}"` +
      ` aria-label="${escapar(textos.listaAgregar)}"></button></li>`,
  );
  /* La salida de la repisa, como la caja "Ver los N" de las demás: acá no hay
     una categoría a la que ir, y lo que sigue es preguntar. Un enlace de
     verdad, que funciona sin JavaScript. */
  items.push(
    `<li class="cat-ver-mas cat-ver-wa"><a href="${escapar(enlaceWhatsApp(mensajeGeneral()))}"` +
      ` target="_blank" rel="noopener">${escapar(textos.vitrinaSalida)}</a></li>`,
  );
  return (
    '<section class="cat-vitrina" data-tipo="destacado" aria-labelledby="cat-vitrina-titulo">' +
    `<h2 class="cat-titulo" id="cat-vitrina-titulo">${escapar(textos.vitrina)}</h2>` +
    `<div class="cat-fila"><ul class="cat-lista">${items.join('')}</ul></div></section>`
  );
}

/* EL BUSCADOR, pegado a la vista mientras se recorre la lista. Va fuera del
   titular por una razón muy concreta: `position:sticky` no puede salirse de
   su contenedor. Cuando el buscador vivía en el hero —un bloque de unos 500px
   dentro de una página de 45.000— se despegaba a los dos scrolls y había que
   volver hasta arriba para cambiar la búsqueda. Como hijo directo de
   #catalogo, su contenedor es la lista entera, así que se queda donde tiene
   que estar sin una sola línea de JavaScript.

   De paso deja de ser un nodo de React, y eso saca de encima el riesgo de que
   el buscador y la hidratación se peleen por los mismos nodos.

   Pegado se queda solo el campo de texto. Los chips y el contador no: los tres
   juntos son ~124px, que en un teléfono de 812px es el 15% de la pantalla
   ocupado de forma permanente. */
export function htmlDeBuscador(placeholder, etiqueta) {
  let html = '<div class="cat-barra"><div class="wrap"><div class="cat-caja" role="search">';
  html +=
    '<svg class="cat-caja-lupa" viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
    ' stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' +
    ' focusable="false"><circle cx="11" cy="11" r="7"/><path d="M16.3 16.3 21 21"/></svg>';
  /* autocorrect y autocapitalize: el teclado del iPhone "corregía" los
     nombres de medicamentos a palabras del diccionario mientras se escribía. */
  html +=
    `<input id="cat-buscador" type="search" autocomplete="off" autocorrect="off" autocapitalize="none"` +
    ` spellcheck="false" enterkeyhint="search" placeholder="${escapar(placeholder)}"` +
    ` aria-label="${escapar(etiqueta)}">`;
  html +=
    '<button id="cat-limpiar" type="button" aria-label="Borrar la búsqueda" hidden>' +
    icono('', '<path d="M6 6l12 12M18 6 6 18"/>') +
    '</button>';
  html += '</div></div></div>';
  return html;
}

/* Las páginas que nombra una búsqueda ("diabetes", "lombrices", "genéricos"),
   arriba de los resultados: van escritas y escondidas, y buscar.js muestra la
   que corresponde a lo escrito. Cada enlace es [ruta, texto, claves], con las
   claves ya normalizadas (NECESIDADES y GENERICOS en negocio.js). */
export function htmlDeSugerencias(enlaces) {
  if (!enlaces.length) return '';
  return (
    '<nav class="vit-categorias cat-sugerencias" aria-labelledby="cat-sug" hidden><p id="cat-sug">Te puede servir:</p>' +
    enlaces
      .map(([ruta, texto, claves]) => `<a href="${ruta}" data-claves="${escapar(claves)}" hidden>${escapar(texto)}</a>`)
      .join('') +
    '</nav>'
  );
}

/* Una categoría: la placa con su título y sus productos.

   content-visibility:auto (en el CSS, sobre .cat-grupo) hace que el navegador
   se saltee el layout y el pintado de las secciones que están fuera de
   pantalla. Medido en esta misma página: un relayout completo pasa de 332 ms
   a 9 ms. Sin eso, 2.860 botones son casi un segundo de hilo principal
   bloqueado en un teléfono de gama media. El HTML los sigue llevando todos:
   Google lee el catálogo completo igual.

   El `--items` es la otra mitad del truco. Mientras una sección está saltada,
   el navegador necesita que alguien le diga cuánto mide, y con un valor fijo
   para todas la cuenta salía disparatada: "Tabletas y cápsulas" mide 49.094px
   y "Cuidado femenino" 1.259. La página decía medir 18.000px y terminaba
   midiendo 215.000, o sea que la barra de desplazamiento cambiaba de tamaño
   todo el tiempo y no se podía calcular dónde soltar. Con la cantidad de
   productos, el CSS estima la altura real de cada una (ver
   contain-intrinsic-size en index.css).

   `titulo` ya viene escrito como HTML. `enlace`, si viene, hace del título
   entero un enlace a esa dirección: en /catalogo, a la página de la
   categoría (el CSS le pone la flechita a la derecha). `clase` y `pie` los
   usa la página de un producto, para sus vecinos (catalogo/fichas-html.js),
   que van sin la cuenta: "Más en Cuidado del bebé 12" se leía como si la
   categoría tuviera doce. */
export function htmlDeGrupo({ ancla, nombre, titulo, enlace, cuantos, items, clase = '', pie = '', contar = true }) {
  const id = ancla ? ` id="${escapar(ancla)}"` : '';
  const clases = clase ? `cat-grupo ${clase}` : 'cat-grupo';
  const cuenta = contar ? ` <span class="cat-cuenta">${cuantos}</span>` : '';
  const cabeza = enlace ? `<a href="${enlace}">${titulo}${cuenta}</a>` : `${titulo}${cuenta}`;
  /* .cat-fila es la repisa: lleva el canto de madera abajo y, en el resumen,
     las flechas (catalogo/estantes.js). Va aparte de la lista porque la
     lista se desliza y el canto no. */
  return (
    `<section class="${clases}"${id} data-tipo="${tipoDeCategoria(nombre)}" style="--items:${cuantos}">` +
    `<h2 class="cat-titulo">${cabeza}</h2>` +
    `<div class="cat-fila"><ul class="cat-lista">${items}</ul></div>${pie}</section>`
  );
}

/* El estado vacío se escribe siempre y arranca escondido. Vive en el HTML, y
   no en un componente de React, porque quien lo muestra es el buscador, que
   trabaja sobre el DOM: si fuera un componente habría que cruzar la frontera
   entre los dos mundos para prender y apagar un cartel.

   `salida` es lo que se ofrece antes del "escribinos": en /catalogo, quitar
   el filtro de categoría; en la página de una categoría, la misma búsqueda en
   el catálogo entero. */
export function htmlDeVacio(textos, salida) {
  let html = '<div class="cat-vacio" hidden>';
  html += `<h2>${escapar(textos.vacioTitulo)}</h2>`;
  html += `<p class="cat-vacio-eco"></p>`;
  html += salida;
  html += `<p>${escapar(textos.vacioTexto)}</p>`;
  html += `<a class="btn btn-p" href="#" target="_blank" rel="noopener">${escapar(textos.vacioBoton)}</a>`;
  html += '</div>';
  return html;
}

/* El aviso de que esto no es una venta en línea, y el crédito de las fotos.
   Las fotos salen de bases con licencia CC BY-SA, que permiten publicarlas a
   cambio de nombrar de dónde son. Sin fotos, no hay línea. */
export function htmlDeAvisos(textos, creditos) {
  let html = `<p class="cat-aviso">${escapar(textos.aviso)}</p>`;
  if (creditos.length) {
    const fuentes = creditos.map(
      (c) =>
        `<a href="${escapar(c.url)}" target="_blank" rel="noopener">${escapar(c.fuente)}</a>` +
        ` (${escapar(c.licencia)})`,
    );
    html += `<p class="cat-creditos">Fotos de productos: ${fuentes.join(' y ')}.</p>`;
  }
  return html;
}

/**
 * @param {{nombre: string, cuenta: number, ancla: string}[]} categorias
 * @param {[string, number, string|null][]} productos  [nombre, categoría, miniatura], los más vendidos primero
 * @param {object} textos  los de CATALOGO en data/negocio.js
 * @param {{fuente: string, licencia: string, url: string}[]} creditos  de dónde son las fotos
 */
/* `pie`: lo que va después de la lista y antes de los avisos (en /catalogo,
   los enlaces a las páginas por necesidad: entry-server-catalogo.jsx).
   `sugerencias`: htmlDeSugerencias, debajo del contador. */
export function htmlDeLista(categorias, productos, textos, creditos = [], pie = '', sugerencias = '') {
  const porCategoria = categorias.map(() => []);
  for (const [nombre, categoria, foto, nota, agotado, hay, precio] of productos) {
    porCategoria[categoria]?.push([nombre, foto, agotado, hay, precio, nota]);
  }

  /* El titular tampoco pasa por React. Es texto fijo —no tiene un solo estado
     ni escuchador— y sacándolo del árbol de React, el contenedor #root queda
     con el header y nada más, que es lo que permite pegarlo arriba durante
     toda la página. Ver el comentario de .cat-cabecera en index.css. */
  let html = '<section class="cat-hero"><div class="wrap cat-hero-grid"><div>';
  html += `<h1>${escapar(textos.titulo)} <span class="destaca">${escapar(textos.tituloDestacado)}</span></h1>`;
  /* La cantidad de productos abre el párrafo y no va en un rótulo en
     mayúsculas sobre el titular: es un dato, se lee mejor como frase. */
  html += `<p class="lead">Son ${miles(productos.length)} productos. ${escapar(textos.comoPedir)}</p>`;
  /* Quien viene con una receta de cuatro medicamentos no tiene por qué
     buscarlos de a uno: manda la foto. */
  html +=
    `<a class="btn btn-s cat-receta" href="${escapar(enlaceWhatsApp(mensajeReceta()))}" target="_blank" rel="noopener">` +
    `${icono('', ICONO_WHATSAPP)}${escapar(BOTON_RECETA)}</a>`;
  html += '</div>';
  html += htmlDeFotoEstantes();
  /* Abajo, el canto de madera del estante: de acá para abajo es el estante.
     Lo dibuja el ::after de .cat-hero. */
  html += '</div></section>';

  /* Escondido por CSS y mostrado por el <noscript> de catalogo.html. Sin
     JavaScript los botones no abren nada, y decirlo es mejor que dejar a
     alguien tocando una lista que no responde. La lista en sí se lee perfecto:
     está escrita en el HTML. */
  html += `<div class="wrap"><p class="cat-sinjs">${escapar(textos.sinJs)}</p></div>`;

  html += htmlDeBuscador(textos.placeholder, textos.etiquetaBuscador);

  /* .cat-resumen: sin búsqueda ni filtro, /catalogo es el estante: arriba la
     repisa de lo más vendido y después una por categoría, cada una con sus
     más vendidos en una fila que se desliza de costado, en vez de 807
     tabletas antes de llegar a la segunda categoría. El HTML los lleva a
     todos igual (Google, el buscador): los demás los esconde el CSS, y
     buscar.js saca la clase apenas se busca o se elige una categoría, y la
     lista pasa a grilla. */
  html += `<div class="wrap cat-resumen" data-orden="${ordenDeVentas(categorias, productos)}">`;

  /* Lo más vendido va primero, pegado al buscador: es lo que tiene que verse
     sin bajar. Los chips vienen después, como índice de las repisas de cada
     categoría; al buscar, la vitrina se esconde y quedan otra vez abajo del
     buscador. */
  html += htmlDeVitrina(categorias, productos, textos);
  const enVitrina = new Set(productos.slice(0, POR_REPISA).map(([nombre]) => nombre));

  /* Los chips arrancan con "Todo el catálogo" apretado; de ahí en adelante el
     estado lo lleva el buscador con aria-pressed. */
  html += '<div id="cat-chips" class="cat-chips">';
  html += `<button type="button" data-cat="todas" aria-pressed="true">${escapar(textos.todas)}</button>`;
  for (let i = 0; i < categorias.length; i++) {
    html +=
      `<button type="button" data-cat="${i}" aria-pressed="false">` +
      `${escapar(categorias[i].nombre)} <span>${miles(categorias[i].cuenta)}</span></button>`;
  }
  html += '</div>';

  /* aria-live: quien navega con lector de pantalla no ve la lista acortarse,
     así que se le dice cuántos resultados quedaron. */
  html += `<p id="cat-conteo" class="cat-conteo" aria-live="polite">${escapar(textos.conteo(miles(productos.length)))}</p>`;
  html += sugerencias;

  for (let i = 0; i < categorias.length; i++) {
    const grupo = porCategoria[i];
    if (!grupo.length) continue;
    const { nombre, ancla } = categorias[i];
    const ruta = rutaCategoria(nombre);

    /* En la repisa van los más vendidos de la categoría que no están ya en
       "Lo más vendido": la de tabletas no repite las nueve de arriba. */
    let enRepisa = 0;
    const items = grupo.map(([producto, foto, agotado, hay, precio, nota]) => {
      const visible = enRepisa < POR_REPISA && !enVitrina.has(producto);
      if (visible) enRepisa++;
      /* La marca solo en los que se ven en la repisa: escrita en los 2.876 son
         ~60 KB más en esta página, y al buscar las cajas van con el icono. */
      return htmlDeProducto(producto, foto, textos, agotado, {
        enRepisa: visible,
        conMarca: visible,
        hay,
        precio,
        activos: activosDe(producto, nota),
      });
    });
    /* Al final de la repisa, la caja que lleva a la categoría entera. Solo en
       el resumen: al buscar, la lista ya muestra todo lo que coincide. */
    items.push(
      `<li class="cat-ver-mas"><a href="${ruta}">${escapar(FICHAS.verTodos(miles(grupo.length), nombre))}</a></li>`,
    );

    /* El título lleva a la página de la categoría (/catalogo/…), con su
       introducción y su propia dirección para Google. */
    html += htmlDeGrupo({
      ancla,
      nombre,
      titulo: escapar(nombre),
      enlace: ruta,
      cuantos: grupo.length,
      items: items.join(''),
    });
  }

  /* Salida cuando la búsqueda no da nada por el filtro de categoría y no
     porque el producto no exista. Sin esto, alguien que filtró por "Tabletas y
     cápsulas" y buscó "crema" leía "no lo tenemos" siendo que sí lo hay, tres
     categorías más abajo. Lo prende y lo escribe el buscador. */
  html += htmlDeVacio(textos, '<button class="cat-vacio-todo" type="button" hidden></button>');
  html += pie;
  html += htmlDeAvisos(textos, creditos);
  html += '</div>';

  /* Lo que un lector de pantalla dice de cada botón "Agregar" además de su
     nombre. Uno solo para los 2.860: cada botón lo apunta con
     aria-describedby. */
  html += `<p id="cat-ayuda" class="sr">${escapar(textos.ayudaProducto)}</p>`;
  html += htmlDeBandeja(textos);

  return html;
}

/* "En el estante", con el estante de verdad al lado: la foto de las
   cartulinas de los laboratorios, como en la portada. Solo si el archivo
   existe (fotos.js, sellado al compilar), y en el teléfono no va: ahí el
   buscador tiene que quedar a la vista sin bajar. */
/* Un buscador que es un formulario de verdad: manda a /catalogo?q=…, que el
   buscador lee al cargar, así que funciona sin JavaScript. Lo usan la 404 y
   la vitrina de la portada. */
export function htmlDeFormularioBuscar(textos, boton, clase = '') {
  return (
    `<form class="cat-caja${clase && ` ${clase}`}" action="/catalogo" method="get" role="search">` +
    '<svg class="cat-caja-lupa" viewBox="0 0 24 24" fill="none" stroke="currentColor"' +
    ' stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' +
    ' focusable="false"><circle cx="11" cy="11" r="7"/><path d="M16.3 16.3 21 21"/></svg>' +
    '<input name="q" type="search" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" enterkeyhint="search"' +
    ` placeholder="${escapar(textos.placeholder)}" aria-label="${escapar(textos.etiquetaBuscador)}">` +
    `<button class="btn btn-p" type="submit">${escapar(boton)}</button></form>`
  );
}

export function htmlDeFotoEstantes() {
  if (!existe(FOTOS.estantes)) return '';
  const { src, alt, w, h } = FOTOS.estantes;
  return (
    `<figure class="cat-hero-foto"><img src="${escapar(src)}" alt="${escapar(alt)}"` +
    ` width="${w}" height="${h}" loading="lazy" decoding="async"></figure>`
  );
}
