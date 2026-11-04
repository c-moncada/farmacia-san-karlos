/* La lista de consulta del catálogo.
 *
 * Antes, tocar un producto abría WhatsApp con ese producto y nada más. Quien
 * venía con una receta de tres medicamentos tenía que mandar tres mensajes, y
 * volver a buscar en la lista entre uno y otro. Ahora el "Agregar" de cada
 * producto lo suma a una lista, la barra de abajo la muestra, y "Enviar por
 * WhatsApp" manda todo junto en un mensaje, un producto por renglón.
 *
 * Como el buscador, trabaja sobre el HTML que ya está en la página y no pasa
 * por React: los botones de los productos y la barra los escribe
 * catalogo/lista-html.js al compilar.
 *
 * Corre en /catalogo, en la página de cada categoría y en la de cada producto
 * (catalogo/fichas-html.js). En las listas, el nombre del producto es un
 * enlace a su página y el botón va aparte, a la derecha (.cat-agregar); en la
 * página de un producto, además, el botón grande lleva el nombre en
 * data-nombre. La lista es la misma en todas: se guarda en el mismo lugar del
 * navegador.
 *
 * No hay precios ni existencias en ningún lado: la lista es solo de nombres,
 * y lo demás lo contesta la farmacia.
 */
import { enlaceWhatsApp, mensajeLista } from '../data/negocio.js';

/* La lista se guarda en el navegador de quien la armó, para que recargar la
   página o ir a la portada y volver no la borre. Es una comodidad y nada
   depende de ella: si el navegador no deja guardar (ventana privada, sitio
   bloqueado), la lista funciona igual mientras la página esté abierta. */
const CLAVE_GUARDADO = 'farmacia-san-karlos:lista';

function leerGuardada() {
  try {
    const valor = JSON.parse(localStorage.getItem(CLAVE_GUARDADO) || '[]');
    return Array.isArray(valor) ? valor.filter((nombre) => typeof nombre === 'string') : [];
  } catch {
    return [];
  }
}

function guardar(nombres) {
  try {
    if (nombres.length) localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(nombres));
    else localStorage.removeItem(CLAVE_GUARDADO);
  } catch {
    /* Sin dónde guardar, la lista vive lo que viva la página. */
  }
}

/* Los botones que suman o quitan un producto: el "Agregar" de cada renglón
   y el botón grande de la página de un producto. */
const BOTONES = '.cat-agregar, .ficha-agregar';

/* El nombre del producto de cada botón: el del enlace que va al lado en el
   renglón, o el que trae escrito el botón grande. El botón del renglón va
   vacío ("Agregar" lo pone el CSS) para no repetir el nombre 2.860 veces. */
function nombreDe(boton) {
  if (boton.dataset.nombre) return boton.dataset.nombre;
  return boton.closest('.cat-item').querySelector('a').textContent.trim();
}

const ICONO_QUITAR =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"' +
  ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
  '<path d="M6 6l12 12M18 6 6 18"/></svg>';

/* `descartar`: si los nombres guardados que no aparecen en la página se
   sacan de la lista. Solo en /catalogo, que los tiene todos; la página de una
   categoría no tiene los de las demás, y no por eso dejaron de existir. */
export function iniciarListaConsulta(contenedor, { descartar = true } = {}) {
  const bandeja = document.getElementById('cat-bandeja');
  if (!contenedor || !bandeja) return () => {};

  /* Con el teclado abierto, la barra sube y queda a la vista. Chrome en
     Android ya achica la página (interactive-widget en el <meta>), y ahí esto
     da 0; Safari en iPhone no, y el teclado tapaba la barra. */
  const vv = window.visualViewport;
  if (vv) {
    const subir = () => document.documentElement.style.setProperty(
      '--teclado', Math.max(0, window.innerHeight - vv.height - vv.offsetTop) + 'px');
    vv.addEventListener('resize', subir);
    vv.addEventListener('scroll', subir);
  }

  const detalle = document.getElementById('cat-bandeja-detalle');
  const itemsLista = bandeja.querySelector('.cat-bandeja-items');
  const ver = bandeja.querySelector('.cat-bandeja-ver');
  const cuenta = bandeja.querySelector('.cat-bandeja-num');
  const enviar = bandeja.querySelector('.cat-bandeja-enviar');
  const vaciar = bandeja.querySelector('.cat-bandeja-vaciar');
  /* Adónde va el foco cuando la lista se vacía: al buscador, o al botón
     grande en la página de un producto, que no tiene buscador. */
  const vuelta = document.getElementById('cat-buscador') ?? contenedor.querySelector('.ficha-agregar');

  /* Nombre → botones. Casi siempre es uno, pero el inventario tiene algún
     nombre repetido en dos categorías, y los dos tienen que marcarse. */
  const botones = new Map();
  for (const boton of contenedor.querySelectorAll(BOTONES)) {
    const nombre = nombreDe(boton);
    if (!botones.has(nombre)) botones.set(nombre, []);
    botones.get(nombre).push(boton);
    /* Sin JavaScript el botón no hace nada (el <noscript> lo esconde), así
       que hasta acá no dice que se puede apretar. aria-pressed lo vuelve un
       interruptor: el lector de pantalla dice si está en la lista o no. */
    boton.setAttribute('aria-pressed', 'false');
    boton.setAttribute('aria-describedby', 'cat-ayuda');
    /* La etiqueta del botón del renglón dice de qué producto es: si no, el
       lector de pantalla repite "Agregar a tu lista" en cada renglón sin decir
       de cuál. */
    if (boton.matches('.cat-agregar')) boton.setAttribute('aria-label', `Agregar ${nombre} a tu lista`);
  }

  /* En el orden en que se eligieron: así sale en el mensaje. Los nombres que
     ya no están en el catálogo (se ocultó el producto desde el panel y se
     publicó) se descartan al leer, en /catalogo. */
  let elegidos = leerGuardada();
  if (descartar) elegidos = elegidos.filter((nombre) => botones.has(nombre));

  function marcar(nombre, elegido) {
    for (const boton of botones.get(nombre) ?? []) {
      boton.setAttribute('aria-pressed', String(elegido));
    }
  }

  function abrirDetalle(abrir) {
    detalle.hidden = !abrir;
    ver.setAttribute('aria-expanded', String(abrir));
  }

  function pintarCuenta(n) {
    /* "3 productos en tu lista". En un teléfono angosto la palabra
       "productos" se esconde por CSS y queda "3 en tu lista", que entra en la
       misma fila que el botón de enviar. */
    const numero = document.createElement('b');
    numero.textContent = String(n);
    const largo = document.createElement('span');
    largo.className = 'cat-bandeja-largo';
    largo.textContent = n === 1 ? ' producto' : ' productos';
    cuenta.replaceChildren(numero, largo, ' en tu lista');
  }

  function pintarDetalle() {
    /* Los nombres vienen de la base de la farmacia: van como texto, nunca
       como HTML. El icono sí es una cadena fija de este archivo. */
    itemsLista.replaceChildren(
      ...elegidos.map((nombre) => {
        const li = document.createElement('li');
        const texto = document.createElement('span');
        texto.textContent = nombre;
        const quitar = document.createElement('button');
        quitar.type = 'button';
        quitar.className = 'cat-bandeja-quitar';
        quitar.dataset.nombre = nombre;
        quitar.setAttribute('aria-label', `Quitar ${nombre}`);
        quitar.innerHTML = ICONO_QUITAR;
        li.append(texto, quitar);
        return li;
      }),
    );
  }

  function actualizar() {
    const n = elegidos.length;
    bandeja.classList.toggle('visible', n > 0);
    /* Con la barra a la vista, la página reserva abajo su alto: si no, tapaba
       los últimos productos y el pie. */
    document.documentElement.classList.toggle('con-lista', n > 0);
    pintarCuenta(n);
    pintarDetalle();
    enviar.href = n ? enlaceWhatsApp(mensajeLista(elegidos)) : '#';
    if (!n) abrirDetalle(false);
    guardar(elegidos);
  }

  function alTocarProducto(evento) {
    const boton = evento.target.closest(BOTONES);
    if (!boton) return;
    const nombre = nombreDe(boton);
    const posicion = elegidos.indexOf(nombre);
    if (posicion === -1) elegidos.push(nombre);
    else elegidos.splice(posicion, 1);
    marcar(nombre, posicion === -1);
    actualizar();
  }

  function alQuitar(evento) {
    const quitar = evento.target.closest('.cat-bandeja-quitar');
    if (!quitar) return;
    const nombre = quitar.dataset.nombre;
    const posicion = elegidos.indexOf(nombre);
    if (posicion === -1) return;
    elegidos.splice(posicion, 1);
    marcar(nombre, false);
    actualizar();
    /* El botón que tenía el foco ya no existe. Pasa al "quitar" que quedó en
       su lugar, o al buscador si la lista se vació. */
    const siguiente = itemsLista.querySelectorAll('.cat-bandeja-quitar')[
      Math.min(posicion, elegidos.length - 1)
    ];
    (siguiente ?? vuelta)?.focus();
  }

  function alVaciar() {
    for (const nombre of elegidos) marcar(nombre, false);
    elegidos = [];
    actualizar();
    vuelta?.focus();
  }

  /* La lista vuelve a leerse de lo guardado cuando pudo cambiar desde otra
     página. Pasa sobre todo al volver con "Atrás": el navegador restaura la
     página de su caché tal como estaba, con la lista de antes en memoria, y
     el próximo toque guardaría esa lista vieja encima de lo que se agregó en
     la página de un producto. También cuando cambia en otra pestaña. */
  function releer() {
    for (const nombre of elegidos) marcar(nombre, false);
    elegidos = leerGuardada();
    if (descartar) elegidos = elegidos.filter((nombre) => botones.has(nombre));
    for (const nombre of elegidos) marcar(nombre, true);
    actualizar();
  }

  function alVolver(evento) {
    if (evento.persisted) releer();
  }

  function alCambiarGuardado(evento) {
    if (evento.key === CLAVE_GUARDADO) releer();
  }

  function alVer() {
    abrirDetalle(detalle.hidden);
  }

  function alTeclear(evento) {
    if (evento.key === 'Escape' && !detalle.hidden) {
      abrirDetalle(false);
      ver.focus();
    }
  }

  contenedor.addEventListener('click', alTocarProducto);
  itemsLista.addEventListener('click', alQuitar);
  vaciar.addEventListener('click', alVaciar);
  ver.addEventListener('click', alVer);
  bandeja.addEventListener('keydown', alTeclear);
  window.addEventListener('pageshow', alVolver);
  window.addEventListener('storage', alCambiarGuardado);

  for (const nombre of elegidos) marcar(nombre, true);
  actualizar();

  return function detener() {
    contenedor.removeEventListener('click', alTocarProducto);
    itemsLista.removeEventListener('click', alQuitar);
    vaciar.removeEventListener('click', alVaciar);
    ver.removeEventListener('click', alVer);
    bandeja.removeEventListener('keydown', alTeclear);
    window.removeEventListener('pageshow', alVolver);
    window.removeEventListener('storage', alCambiarGuardado);
  };
}
