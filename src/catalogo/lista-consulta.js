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
 * Desde el 22 de noviembre de 2026 cada producto lleva cuántos y su precio, y
 * la lista suma el total. El precio es el que ya está escrito en la página
 * (data-p, el de a2 al compilar): la lista no le pregunta nada a nadie, y el
 * mensaje dice que es el total "según la página", porque lo confirma la
 * farmacia. Cuántas unidades hay en la farmacia sigue sin saberse acá.
 */
import { CATALOGO, enlaceWhatsApp, mensajeLista, mensajeListaCompartida } from '../data/negocio.js';

/* La lista se guarda en el navegador de quien la armó, para que recargar la
   página o ir a la portada y volver no la borre. Es una comodidad y nada
   depende de ella: si el navegador no deja guardar (ventana privada, sitio
   bloqueado), la lista funciona igual mientras la página esté abierta. */
const CLAVE_GUARDADO = 'farmacia-san-karlos:lista';
const MAX_CANTIDAD = 99; // el mismo tope que el bot (backend/src/bot.js)

const cantidadValida = (n) => Math.min(MAX_CANTIDAD, Math.max(1, Math.round(Number(n)) || 1));
const precioValido = (p) => (typeof p === 'number' && Number.isFinite(p) && p > 0 ? p : null);

/* Cada elegido es { nombre, cantidad, precio }. Hasta el 22 de noviembre de
   2026 se guardaban solo los nombres: una lista vieja vale uno de cada uno. */
function leerGuardada() {
  try {
    const valor = JSON.parse(localStorage.getItem(CLAVE_GUARDADO) || '[]');
    if (!Array.isArray(valor)) return [];
    return valor
      .map((x) => (typeof x === 'string' ? { nombre: x } : x))
      .filter((x) => x && typeof x.nombre === 'string')
      .map(({ nombre, cantidad, precio }) => ({ nombre, cantidad: cantidadValida(cantidad), precio: precioValido(precio) }));
  } catch {
    return [];
  }
}

function guardar(elegidos) {
  try {
    if (elegidos.length) localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(elegidos));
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

/* El precio que la página muestra al lado del botón: "L 1,234.50" en el
   data-p del renglón, o en el del botón grande de la página del producto. */
function precioDe(boton) {
  const escrito = boton.dataset.p ?? boton.closest('li')?.dataset.p;
  return escrito ? precioValido(Number(escrito.replace(/[^\d.]/g, ''))) : null;
}

/* Como lo escribe el sitio (precioEscrito, en lista-html.js): "L 1,234.50". */
const lempiras = (centavos) =>
  `L ${(centavos / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/* En centavos, para que la suma no arrastre decimales de más. */
function sumar(elegidos) {
  let centavos = 0;
  let sinPrecio = 0;
  for (const { cantidad, precio } of elegidos) {
    if (precio == null) sinPrecio++;
    else centavos += Math.round(precio * 100) * cantidad;
  }
  return { centavos, sinPrecio };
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
  /* El total va al pie del detalle. Lo agrega este archivo y no el HTML: sin
     JavaScript no hay lista. */
  const pieTotal = document.createElement('div');
  pieTotal.className = 'cat-bandeja-total';
  itemsLista.after(pieTotal);
  /* Adónde va el foco cuando la lista se vacía: al buscador, o al botón
     grande en la página de un producto, que no tiene buscador. */
  const vuelta = document.getElementById('cat-buscador') ?? contenedor.querySelector('.ficha-agregar');

  /* Nombre → botones. Casi siempre es uno, pero el inventario tiene algún
     nombre repetido en dos categorías, y los dos tienen que marcarse. Y
     nombre → precio, el que dice esta página. */
  const botones = new Map();
  const precios = new Map();
  for (const boton of contenedor.querySelectorAll(BOTONES)) {
    const nombre = nombreDe(boton);
    if (!botones.has(nombre)) botones.set(nombre, []);
    botones.get(nombre).push(boton);
    if (!precios.has(nombre)) precios.set(nombre, precioDe(boton));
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

  /* Lo guardado, con el precio al día donde esta página lo tiene (el
     guardado puede ser de hace días). Los nombres que ya no están en el
     catálogo (se ocultó el producto desde el panel y se publicó) se
     descartan, en /catalogo. */
  function leer() {
    let lista = leerGuardada();
    if (descartar) lista = lista.filter(({ nombre }) => botones.has(nombre));
    return lista.map((x) => (botones.has(x.nombre) ? { ...x, precio: precios.get(x.nombre) } : x));
  }

  /* En el orden en que se eligieron: así sale en el mensaje. */
  let elegidos = leer();
  const posicionDe = (nombre) => elegidos.findIndex((x) => x.nombre === nombre);

  function marcar(nombre, elegido) {
    for (const boton of botones.get(nombre) ?? []) {
      boton.setAttribute('aria-pressed', String(elegido));
    }
  }

  function abrirDetalle(abrir) {
    detalle.hidden = !abrir;
    ver.setAttribute('aria-expanded', String(abrir));
  }

  function pintarCuenta(n, { centavos }) {
    /* "3 productos en tu lista · L 345.50". En un teléfono angosto
       "productos" y después "en tu lista" se esconden por CSS, y queda
       "3 · L 345.50" en la misma fila que el botón de enviar. */
    const numero = document.createElement('b');
    numero.textContent = String(n);
    const largo = document.createElement('span');
    largo.className = 'cat-bandeja-largo';
    largo.textContent = n === 1 ? ' producto' : ' productos';
    const en = document.createElement('span');
    en.className = 'cat-bandeja-en';
    en.textContent = ' en tu lista';
    const partes = [numero, largo, en];
    if (centavos) {
      const suma = document.createElement('span');
      suma.className = 'cat-bandeja-suma';
      suma.textContent = lempiras(centavos);
      partes.push(suma);
    }
    cuenta.replaceChildren(...partes);
  }

  function boton(clase, nombre, etiqueta, contenido) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = clase;
    b.dataset.nombre = nombre;
    b.setAttribute('aria-label', etiqueta);
    b.innerHTML = contenido;
    return b;
  }

  function pintarDetalle(total) {
    /* Los nombres vienen de la base de la farmacia: van como texto, nunca
       como HTML. Los iconos y los signos sí son cadenas fijas de este archivo. */
    itemsLista.replaceChildren(
      ...elegidos.map(({ nombre, cantidad, precio }) => {
        const li = document.createElement('li');
        const datos = document.createElement('span');
        datos.className = 'cat-bandeja-dato';
        const texto = document.createElement('span');
        texto.textContent = nombre;
        const cuesta = document.createElement('small');
        cuesta.textContent = precio == null
          ? CATALOGO.listaSinPrecio
          : cantidad > 1
            ? `${lempiras(Math.round(precio * 100))} c/u · ${lempiras(Math.round(precio * 100) * cantidad)}`
            : lempiras(Math.round(precio * 100));
        datos.append(texto, cuesta);
        const cant = document.createElement('span');
        cant.className = 'cat-bandeja-cant';
        const menos = boton('cat-bandeja-menos', nombre, `Uno menos de ${nombre}`, '−');
        menos.disabled = cantidad <= 1;
        const cuantos = document.createElement('output');
        cuantos.textContent = String(cantidad);
        cuantos.setAttribute('aria-label', `Cantidad de ${nombre}`);
        const mas = boton('cat-bandeja-mas', nombre, `Uno más de ${nombre}`, '+');
        mas.disabled = cantidad >= MAX_CANTIDAD;
        cant.append(menos, cuantos, mas);
        li.append(datos, cant, boton('cat-bandeja-quitar', nombre, `Quitar ${nombre}`, ICONO_QUITAR));
        return li;
      }),
    );
    /* El total de lo que tiene precio, y cuántos quedan para que diga la
       farmacia. Sin ningún precio no se muestra: "L 0.00" se leería como
       gratis. */
    pieTotal.replaceChildren();
    if (!elegidos.length) return;
    /* Para quien la paga o la retira: la lista por WhatsApp a cualquier
       contacto (wa.me sin número abre los contactos), también sin precios. */
    const compartir = document.createElement('a');
    compartir.className = 'cat-bandeja-compartir';
    compartir.target = '_blank';
    compartir.rel = 'noopener';
    compartir.href = `https://wa.me/?text=${encodeURIComponent(mensajeListaCompartida(elegidos, totalDelMensaje(total)))}`;
    compartir.textContent = CATALOGO.listaCompartir;
    if (!total.centavos) {
      pieTotal.append(compartir);
      return;
    }
    const fila = document.createElement('p');
    const rotulo = document.createElement('span');
    rotulo.textContent = total.sinPrecio ? CATALOGO.listaTotalParcial : CATALOGO.listaTotal;
    const suma = document.createElement('strong');
    suma.textContent = lempiras(total.centavos);
    fila.append(rotulo, suma);
    const aviso = document.createElement('small');
    aviso.textContent = CATALOGO.listaTotalAviso(total.sinPrecio);
    pieTotal.append(fila, aviso, compartir);
  }

  function totalDelMensaje(total) {
    return total.centavos ? CATALOGO.listaTotalMensaje(lempiras(total.centavos), total.sinPrecio) : '';
  }

  function actualizar() {
    const n = elegidos.length;
    const total = sumar(elegidos);
    bandeja.classList.toggle('visible', n > 0);
    /* Con la barra a la vista, la página reserva abajo su alto: si no, tapaba
       los últimos productos y el pie. */
    document.documentElement.classList.toggle('con-lista', n > 0);
    pintarCuenta(n, total);
    pintarDetalle(total);
    enviar.href = n ? enlaceWhatsApp(mensajeLista(elegidos, totalDelMensaje(total))) : '#';
    if (!n) abrirDetalle(false);
    guardar(elegidos);
  }

  function alTocarProducto(evento) {
    const b = evento.target.closest(BOTONES);
    if (!b) return;
    const nombre = nombreDe(b);
    const posicion = posicionDe(nombre);
    if (posicion === -1) elegidos.push({ nombre, cantidad: 1, precio: precios.get(nombre) ?? precioDe(b) });
    else elegidos.splice(posicion, 1);
    marcar(nombre, posicion === -1);
    actualizar();
  }

  /* Los botones del detalle: uno más, uno menos y quitar. */
  function alTocarDetalle(evento) {
    const b = evento.target.closest('button[data-nombre]');
    if (!b) return;
    const nombre = b.dataset.nombre;
    const posicion = posicionDe(nombre);
    if (posicion === -1) return;
    if (b.matches('.cat-bandeja-quitar')) {
      elegidos.splice(posicion, 1);
      marcar(nombre, false);
      actualizar();
      /* El botón que tenía el foco ya no existe. Pasa al "quitar" que quedó en
         su lugar, o al buscador si la lista se vació. */
      const siguiente = itemsLista.querySelectorAll('.cat-bandeja-quitar')[
        Math.min(posicion, elegidos.length - 1)
      ];
      (siguiente ?? vuelta)?.focus();
      return;
    }
    const paso = b.matches('.cat-bandeja-mas') ? 1 : -1;
    const item = elegidos[posicion];
    elegidos[posicion] = { ...item, cantidad: cantidadValida(item.cantidad + paso) };
    actualizar();
    /* El detalle se vuelve a dibujar: el foco vuelve al mismo botón, o al de
       al lado si este quedó deshabilitado (llegó a 1 o al tope). */
    const fila = itemsLista.children[posicion];
    const mismo = fila?.querySelector(`.${b.classList[0]}`);
    (mismo && !mismo.disabled ? mismo : fila?.querySelector('.cat-bandeja-cant button:not(:disabled)'))?.focus();
  }

  function alVaciar() {
    for (const { nombre } of elegidos) marcar(nombre, false);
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
    for (const { nombre } of elegidos) marcar(nombre, false);
    elegidos = leer();
    for (const { nombre } of elegidos) marcar(nombre, true);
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
  itemsLista.addEventListener('click', alTocarDetalle);
  vaciar.addEventListener('click', alVaciar);
  ver.addEventListener('click', alVer);
  bandeja.addEventListener('keydown', alTeclear);
  window.addEventListener('pageshow', alVolver);
  window.addEventListener('storage', alCambiarGuardado);

  for (const { nombre } of elegidos) marcar(nombre, true);
  actualizar();

  return function detener() {
    contenedor.removeEventListener('click', alTocarProducto);
    itemsLista.removeEventListener('click', alTocarDetalle);
    vaciar.removeEventListener('click', alVaciar);
    ver.removeEventListener('click', alVer);
    bandeja.removeEventListener('keydown', alTeclear);
    window.removeEventListener('pageshow', alVolver);
    window.removeEventListener('storage', alCambiarGuardado);
    pieTotal.remove();
  };
}
