/* La vitrina de la portada (#vitrina): los productos del catálogo por
 * necesidad, en seis bloques, armados como texto HTML al compilar, igual que
 * la lista de /catalogo. Los textos y las reglas de cada bloque están en
 * negocio.js (NECESIDADES).
 *
 * POR QUÉ NO ES UN COMPONENTE DE REACT
 * Armarla pide catalogo-productos.js entero (~99 KB), que no puede viajar en
 * el JavaScript de la portada. Así sale escrita en el HTML pre-renderizado y
 * el navegador no recibe un dato de más: App.jsx la mete en su sección con
 * dangerouslySetInnerHTML, y main.jsx, antes de hidratar, le devuelve a React
 * el mismo HTML que ya está en la página.
 *
 * Corre en dos lugares: al compilar (entry-server.jsx → scripts/prerender.js)
 * y en `npm run dev` (main.jsx, con imports dinámicos).
 *
 * En el navegador no necesita JavaScript: cada producto es un enlace a su
 * página, donde está el botón de WhatsApp, y "Ver más" es un <details>.
 */
import {
  BOTON_RECETA,
  CATALOGO,
  enlaceWhatsApp,
  GENERICOS,
  MAS_BUSCADOS,
  mensajeReceta,
  NECESIDAD_PAGINA,
  NECESIDADES,
  NO_EN_VITRINA,
  VITRINA,
} from '../data/negocio.js';
import { escapar, htmlDeFormularioBuscar, htmlDeMiniatura, icono, ICONO_WHATSAPP, marcaDe, tipoDeCategoria } from './lista-html.js';
import { normalizar } from './normalizar.js';
import { rutaCategoria, rutaNecesidad, rutaProducto } from './rutas.js';

/* Los que se ven en cada bloque sin tocar nada (dos filas de tres; en el
   teléfono, tres de dos) y cuántos tiene el bloque como mucho, con los que
   abre "Ver más". Sin tope, "Ver 112 más" desplegaba unos 13.000px en el
   teléfono y empujaba los otros bloques lejísimos: el resto está en el
   catálogo, y la franja dice cuántos son. */
const VISIBLES = 6;
/* Los de "Lo más buscado" que se ven sin abrir el "Ver más". */
const BUSCADOS_A_LA_VISTA = 24;
const MAXIMO = 24;

/**
 * Los productos de cada necesidad: los MAXIMO que se muestran, de todos los
 * que le tocan (`total`), por ventas (el catálogo ya viene así) y sin los
 * posiblemente agotados, que siguen en el catálogo pero no van en una
 * vitrina. Arriba van los que elige elegirArriba().
 *
 * @param {{nombre: string}[]} categorias
 * @param {[string, number, string|null, string|null, boolean?][]} productos  [nombre, categoría, miniatura, nota, agotado]
 * @returns {{necesidad: object, productos: [string, string|null, string][], total: number, todos: [string, string|null, string][]}[]}  [nombre, miniatura, tipo]; `todos`, por ventas, para la página de la necesidad
 */
/* El nombre y el primer renglón de la nota, que es la composición: contra eso
   se prueban las reglas de cada bloque y NO_EN_VITRINA. */
export const claveDe = (nombre, nota) => normalizar(`${nombre} ${(nota ?? '').split('\n')[0]}`);

/**
 * "Lo más buscado": los de MAS_BUSCADOS que hoy están en el catálogo, en ese
 * orden. Uno que se renombró o se ocultó, uno agotado o un controlado que se
 * haya colado en la lista no sale, y no tumba la compilación.
 */
export function masBuscados(productos) {
  const porRuta = new Map(productos.map((producto) => [rutaProducto(producto[0]), producto]));
  return MAS_BUSCADOS.map((direccion) => porRuta.get(`/producto/${direccion}`))
    .filter((producto) => producto && !producto[4] && !NO_EN_VITRINA.test(claveDe(producto[0], producto[3])))
    .map(([nombre]) => nombre);
}

/* Si un producto entra en una necesidad, sin mirar si hay: su nombre o su
   composición nombran algo de la regla, o es de la categoría del bloque, y no
   es un controlado ni uno de los parecidos que saca `excepto`. Con
   `soloNombre`, la regla mira solo el nombre: en la botica, la composición de
   Alka-Seltzer (bicarbonato) o de Vick (alcanfor) la metía adentro. */
function entra(necesidad, categorias, [nombre, cat, , nota]) {
  const clave = claveDe(nombre, nota);
  const categoria = necesidad.categoria ? categorias.findIndex((c) => c.nombre === necesidad.categoria) : -1;
  return (
    !NO_EN_VITRINA.test(clave) &&
    !necesidad.excepto?.test(normalizar(nombre)) &&
    (necesidad.regla.test(necesidad.soloNombre ? normalizar(nombre) : clave) || cat === categoria)
  );
}

/* Las necesidades de cada producto, entre las que tienen página (`conPagina`),
   también de los agotados: la página de un producto que no hay enlaza a las
   otras opciones de su necesidad. */
export function necesidadesPorProducto(categorias, productos, conPagina) {
  const mapa = new Map();
  for (const producto of productos) {
    const suyas = conPagina.filter((necesidad) => entra(necesidad, categorias, producto));
    if (suyas.length) mapa.set(producto[0], suyas);
  }
  return mapa;
}

export function productosPorNecesidad(categorias, productos) {
  const tipos = categorias.map((categoria) => tipoDeCategoria(categoria.nombre));
  const arriba = new Set();
  return NECESIDADES.map((necesidad) => {
    const elegidos = productos
      .filter((producto) => !producto[4] && entra(necesidad, categorias, producto))
      .map(([nombre, cat, foto]) => [nombre, foto, tipos[cat] ?? 'otros']);
    const ordenados = [...elegidos.filter(([, foto]) => foto), ...elegidos.filter(([, foto]) => !foto)];
    const primeros = elegirArriba(ordenados, arriba);
    for (const [nombre] of primeros) arriba.add(nombre);
    const lista = [...primeros, ...ordenados.filter((producto) => !primeros.includes(producto))];
    return { necesidad, productos: lista.slice(0, MAXIMO), total: lista.length, todos: elegidos };
  });
}

/* Los VISIBLES de arriba de un bloque, en el orden de `ordenados` (los que
   tienen foto propia primero, después por ventas): nunca uno que ya esté
   arriba de un bloque anterior (el mismo Pedialyte salía en Niños y en
   Estómago) ni dos con la misma primera palabra (tres diclofenacos dicen
   menos que tres productos distintos). Si no alcanza, se completa soltando
   esas reglas, de a una. Los que quedan afuera siguen en "Ver más". */
function elegirArriba(ordenados, arriba) {
  const primeros = [];
  const marcas = new Set();
  const marca = ([nombre]) => normalizar(nombre).split(' ')[0];
  const reglas = [(p) => !arriba.has(p[0]) && !marcas.has(marca(p)), (p) => !arriba.has(p[0]), () => true];
  for (const regla of reglas) {
    for (const producto of ordenados) {
      if (primeros.length === VISIBLES) return primeros;
      if (!primeros.includes(producto) && regla(producto)) {
        primeros.push(producto);
        marcas.add(marca(producto));
      }
    }
  }
  return primeros;
}

/* Un producto: el frente (la foto propia, o la marca escrita en el tono del
   bloque con el icono de su tipo, como la cara de la caja) y el nombre
   entero, todo un enlace a su página. La marca y el icono los pinta el CSS
   (content: attr(data-marca) y [data-tipo]), así el texto del enlace es el
   nombre solo. */
function htmlDeCaja([nombre, foto, tipo]) {
  const frente = foto ? '' : ` data-marca="${escapar(marcaDe(nombre))}" data-tipo="${tipo}"`;
  return (
    `<li><a class="vit-p" href="${rutaProducto(nombre)}"><span class="vit-f"${frente}>${htmlDeMiniatura(foto)}</span>` +
    `<span class="vit-n">${escapar(nombre)}</span></a></li>`
  );
}

function htmlDeBloque({ necesidad, productos, total }) {
  const { id, titulo, texto, tono } = necesidad;
  const resto = productos.slice(VISIBLES);
  let html = `<section class="vit-bloque" data-tono="${tono}" aria-labelledby="vit-${id}">`;
  html +=
    `<div class="vit-rotulo"><h3 id="vit-${id}"><a href="${rutaNecesidad(necesidad)}">${escapar(titulo)}</a></h3>` +
    `<p class="vit-cuenta">${escapar(VITRINA.cuantos(total))}</p><p>${escapar(texto)}</p></div>`;
  html += `<ul class="vit-grilla">${productos.slice(0, VISIBLES).map(htmlDeCaja).join('')}</ul>`;
  if (resto.length) {
    html +=
      `<details class="vit-mas"><summary><span class="vit-abrir">${escapar(VITRINA.verMas(resto.length))}</span>` +
      `<span class="vit-cerrar">${escapar(VITRINA.verMenos)}</span></summary>` +
      `<ul class="vit-grilla">${resto.map(htmlDeCaja).join('')}</ul>`;
    /* Lo que no entra en la vitrina está en la página de la necesidad. */
    if (total > productos.length) {
      html +=
        `<p class="vit-resto">${escapar(VITRINA.resto(total - productos.length))} ` +
        `<a href="${rutaNecesidad(necesidad)}">${escapar(VITRINA.todos(total, titulo))}</a></p>`;
    }
    html += '</details>';
  }
  return `${html}</section>`;
}

/**
 * Lo de adentro de <section id="vitrina">: el encabezado con sus dos botones,
 * los bloques que tengan productos y, al pie, las categorías del catálogo
 * (los enlaces de la portada a cada una, que también van en el JSON-LD).
 */
export function htmlDeVitrina(categorias, productos) {
  let html = '<div class="wrap"><div class="vit-cabeza"><div>';
  html += `<h2 id="vitrina-titulo">${escapar(VITRINA.titulo)}</h2><p>${escapar(VITRINA.texto)}</p>`;
  /* Quien ya sabe qué busca no tiene que pasar por el catálogo: lo escribe
     acá y cae en /catalogo con la búsqueda hecha, el precio y si hay. */
  html += `${htmlDeFormularioBuscar(CATALOGO, VITRINA.buscar, 'vit-buscar')}</div>`;
  html += '<div class="vit-acciones">';
  html +=
    `<a class="btn btn-s" href="${escapar(enlaceWhatsApp(mensajeReceta()))}" target="_blank" rel="noopener">` +
    `${icono('', ICONO_WHATSAPP)}${escapar(BOTON_RECETA)}</a>`;
  html += `<a class="btn btn-p" href="/catalogo">${escapar(VITRINA.catalogo)}</a></div></div>`;
  /* Las de `soloPagina` tienen su página (/para/…) pero no bloque acá. */
  const todos = productosPorNecesidad(categorias, productos).filter((bloque) => bloque.productos.length);
  const bloques = todos.filter((bloque) => !bloque.necesidad.soloPagina);
  html += `<div class="vit-bloques">${bloques.map(htmlDeBloque).join('')}</div>`;
  /* Con el enlace de la portada a la página del servicio a domicilio. */
  html +=
    `<div class="vit-pie"><p class="vit-aviso">${escapar(VITRINA.aviso)} ${escapar(VITRINA.domicilioPregunta)} ` +
    `<a href="/domicilio">${escapar(VITRINA.domicilio)}</a>.</p>`;
  /* Los enlaces de la portada a los productos que Google más muestra (ver
     MAS_BUSCADOS), con el estilo de las categorías de abajo. Con 54, en el
     teléfono eran 1.700 px de enlaces antes de las preguntas: después de los
     primeros, un "Ver más", escritos igual en el HTML. */
  const buscados = masBuscados(productos).map((nombre) => `<a href="${rutaProducto(nombre)}">${escapar(nombre)}</a>`);
  if (buscados.length) {
    html += `<nav class="vit-categorias" aria-labelledby="vit-buscado"><p id="vit-buscado">${escapar(VITRINA.masBuscado)}</p>`;
    html += buscados.slice(0, BUSCADOS_A_LA_VISTA).join('');
    if (buscados.length > BUSCADOS_A_LA_VISTA) {
      html +=
        `<details class="vit-mas"><summary><span class="vit-abrir">${escapar(VITRINA.verMas(buscados.length - BUSCADOS_A_LA_VISTA))}</span>` +
        `<span class="vit-cerrar">${escapar(VITRINA.verMenos)}</span></summary>` +
        `<div class="vit-categorias">${buscados.slice(BUSCADOS_A_LA_VISTA).join('')}</div></details>`;
    }
    html += '</nav>';
  }
  /* Y a las de `soloPagina`: sin esto, la portada no enlazaba a ninguna
     (1 de diciembre de 2026). */
  const soloPagina = todos.filter((bloque) => bloque.necesidad.soloPagina);
  if (soloPagina.length) {
    html += `<nav class="vit-categorias" aria-labelledby="vit-nec"><p id="vit-nec">${escapar(NECESIDAD_PAGINA.porNecesidad)}</p>`;
    html += soloPagina
      .map(({ necesidad }) => `<a href="${rutaNecesidad(necesidad)}">${escapar(necesidad.titulo)}</a>`)
      .join('');
    html += `<a href="${GENERICOS.ruta}">${escapar(GENERICOS.miga)}</a></nav>`;
  }
  html += `<nav class="vit-categorias" aria-labelledby="vit-otra"><p id="vit-otra">${escapar(VITRINA.otraCosa)}</p>`;
  html += categorias
    .filter((categoria) => categoria.cuenta > 0)
    .map((categoria) => `<a href="${rutaCategoria(categoria.nombre)}">${escapar(categoria.nombre)}</a>`)
    .join('');
  return `${html}</nav></div></div>`;
}
