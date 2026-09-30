/* La lista de consulta del catálogo.
 *
 * Antes, tocar un producto abría WhatsApp con ese producto y nada más. Quien
 * venía con una receta de tres medicamentos tenía que mandar tres mensajes, y
 * volver a buscar en la lista entre uno y otro. Ahora tocar un producto lo
 * suma a una lista, la barra de abajo la muestra, y "Enviar por WhatsApp"
 * manda todo junto en un mensaje, un producto por renglón.
 *
 * Como el buscador, trabaja sobre el HTML que ya está en la página y no pasa
 * por React: los botones de los productos y la barra los escribe
 * catalogo/lista-html.js al compilar.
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

const ICONO_QUITAR =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"' +
  ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
  '<path d="M6 6l12 12M18 6 6 18"/></svg>';

export function iniciarListaConsulta(contenedor) {
  const bandeja = document.getElementById('cat-bandeja');
  if (!contenedor || !bandeja) return () => {};

  const detalle = document.getElementById('cat-bandeja-detalle');
  const itemsLista = bandeja.querySelector('.cat-bandeja-items');
  const ver = bandeja.querySelector('.cat-bandeja-ver');
  const cuenta = bandeja.querySelector('.cat-bandeja-num');
  const enviar = bandeja.querySelector('.cat-bandeja-enviar');
  const vaciar = bandeja.querySelector('.cat-bandeja-vaciar');
  const buscador = document.getElementById('cat-buscador');

  /* Nombre → botones. Casi siempre es uno, pero el inventario tiene algún
     nombre repetido en dos categorías, y los dos tienen que marcarse. */
  const botones = new Map();
  for (const boton of contenedor.querySelectorAll('.cat-item button')) {
    const nombre = boton.textContent.trim();
    if (!botones.has(nombre)) botones.set(nombre, []);
    botones.get(nombre).push(boton);
    /* Sin JavaScript el botón no hace nada, así que hasta acá no dice que se
       puede apretar. aria-pressed lo vuelve un interruptor: el lector de
       pantalla dice el nombre del producto y si está en la lista o no. */
    boton.setAttribute('aria-pressed', 'false');
    boton.setAttribute('aria-describedby', 'cat-ayuda');
  }

  /* En el orden en que se eligieron: así sale en el mensaje. Los nombres que
     ya no están en el catálogo (se ocultó el producto desde el panel y se
     publicó) se descartan al leer. */
  let elegidos = leerGuardada().filter((nombre) => botones.has(nombre));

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
    const boton = evento.target.closest('.cat-item button');
    if (!boton) return;
    const nombre = boton.textContent.trim();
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
    (siguiente ?? buscador)?.focus();
  }

  function alVaciar() {
    for (const nombre of elegidos) marcar(nombre, false);
    elegidos = [];
    actualizar();
    buscador?.focus();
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

  for (const nombre of elegidos) marcar(nombre, true);
  actualizar();

  return function detener() {
    contenedor.removeEventListener('click', alTocarProducto);
    itemsLista.removeEventListener('click', alQuitar);
    vaciar.removeEventListener('click', alVaciar);
    ver.removeEventListener('click', alVer);
    bandeja.removeEventListener('keydown', alTeclear);
  };
}
