import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ParteAltaFicha } from './AppCatalogo.jsx';
import { iniciarAvisos } from './catalogo/avisos.js';
import { iniciarBuscador } from './catalogo/buscar.js';
import { iniciarDictado } from './catalogo/dictado.js';
import { iniciarEstantes } from './catalogo/estantes.js';
import { iniciarListaConsulta } from './catalogo/lista-consulta.js';
import { iniciarRecordatorio } from './catalogo/recordatorio.js';
import { Footer } from './components/Footer.jsx';
import { FICHAS } from './data/negocio.js';
import { estadoTienda } from './hooks/useEstadoTienda.js';
import './index.css';

/* Las páginas de cada categoría (/catalogo/…), de cada producto (/producto/…)
   y la 404. Las tres salen de ficha.html; ver catalogo/fichas-html.js.

   Igual que main-catalogo.jsx: en producción el HTML ya viene escrito y se
   hidrata; con `npm run dev` el contenedor está vacío y hay que montar. */
function montar(id, elemento) {
  const nodo = document.getElementById(id);
  if (!nodo) return;
  const arbol = <StrictMode>{elemento}</StrictMode>;
  if (nodo.hasChildNodes()) hydrateRoot(nodo, arbol);
  else createRoot(nodo).render(arbol);
}

/* Solo en `npm run dev`, donde no hay pre-renderizado: /ficha.html?c=<categoría>
   o ?p=<producto>, con la dirección de la página (lo que va después de
   /catalogo/ o /producto/), arma esa página con las mismas funciones que el
   build. Sin nada, la 404. Va detrás de import.meta.env.DEV y con imports
   dinámicos por lo mismo que en main-catalogo.jsx: así los 2.860 nombres no
   llegan ni a existir dentro de dist. */
async function armarEnDesarrollo(contenedor) {
  const [{ paginasDeFichas, paginaNoEncontrada }, { CATEGORIAS_CATALOGO, CREDITOS_FOTOS }, { PRODUCTOS }] =
    await Promise.all([
      import('./catalogo/fichas-html.js'),
      import('./data/catalogo-categorias.js'),
      import('./data/catalogo-productos.js'),
    ]);
  const pedido = new URLSearchParams(window.location.search);
  const ruta = pedido.has('c') ? `/catalogo/${pedido.get('c')}` : `/producto/${pedido.get('p')}`;
  const pagina =
    paginasDeFichas(CATEGORIAS_CATALOGO, PRODUCTOS, CREDITOS_FOTOS).find((p) => p.ruta === ruta) ??
    paginaNoEncontrada(CATEGORIAS_CATALOGO, PRODUCTOS);
  contenedor.innerHTML = pagina.contenido;
  document.title = pagina.cabeza.match(/<title>(.*?)<\/title>/)?.[1] ?? document.title;
}

/* En la 404, el buscador arranca con lo que traía la dirección:
   /producto/pedialyte-coco-500-ml → "pedialyte coco 500 ml". Casi siempre es
   un producto que se renombró en el panel, y así se encuentra con un toque. */
function completarBusqueda404(contenedor) {
  const campo = contenedor.querySelector('.ficha-404 input[name="q"]');
  const pedida = window.location.pathname.match(/^\/(?:producto|catalogo)\/([a-z0-9-]+)\/?$/);
  if (campo && pedida && !campo.value) campo.value = pedida[1].replace(/-/g, ' ');
}

/* En una categoría, los chips son una fila que se desliza en el teléfono, y
   el de la categoría en la que se está puede quedar fuera de la vista (el de
   "Vitaminas" es el duodécimo). Se corre la fila, sin mover la página, para
   que se vea dónde se está. */
function mostrarChipActual() {
  const fila = document.getElementById('cat-chips');
  const actual = fila?.querySelector('[aria-current="page"]');
  if (!actual || fila.scrollWidth <= fila.clientWidth) return;
  fila.scrollLeft = actual.offsetLeft - fila.offsetLeft - 16;
}

/* En la página de un producto, la repisa de vecinos va en orden alfabético y
   arranca donde estaría este producto en el estante: el último de antes a la
   vista y después sus otras presentaciones ("Pedialyte Cereza", "Pedialyte
   Fresa"…). Empezando por la punta, en la de Pedialyte Coco se veían pañales.
   Mismo orden que fichas-html.js; se corre la repisa, no la página. */
function mostrarVecinosCercanos(contenedor) {
  const lista = contenedor.querySelector('.ficha-vecinos:not(.ficha-equivalentes) .cat-lista');
  const nombre = contenedor.querySelector('.ficha-texto h1')?.textContent.trim();
  if (!lista || !nombre) return;
  const orden = new Intl.Collator('es', { sensitivity: 'base' });
  const siguiente = [...lista.children].find((li) => orden.compare(li.textContent.trim(), nombre) > 0);
  const desde = siguiente?.previousElementSibling ?? (siguiente ? null : lista.lastElementChild);
  if (!desde) return;
  lista.scrollLeft = desde.offsetLeft - lista.firstElementChild.offsetLeft;
}

/* En la página de un producto, si la farmacia está cerrada ahora (en hora de
   Tegucigalpa), un renglón antes del horario: cuándo contestan. Va ahí,
   debajo de la descripción, y no pegado a los botones: de noche, ahí bajaba
   la descripción fuera de la primera pantalla del teléfono (28 de noviembre
   de 2026). */
function avisarSiCerrado(contenedor) {
  const horario = contenedor?.querySelector('.ficha-horario');
  const estado = horario && estadoTienda();
  if (!estado || estado.abierta) return;
  const aviso = document.createElement('p');
  aviso.className = 'ficha-cerrado';
  aviso.textContent = FICHAS.cerradoAhora(estado.cuando);
  horario.before(aviso);
}

/* "Instalar la app" (public/manifest.webmanifest): cuando el navegador ofrece
   instalar la página (Chrome en Android), un botón más en la fila de
   "Mandáselo a alguien", en vez del aviso del navegador. En el iPhone no hay
   aviso: se instala desde Compartir › Agregar a inicio. */
const ICONO_INSTALAR =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"' +
  ' stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/></svg>';
function ofrecerInstalar(contenedor) {
  const fila = contenedor?.querySelector('.ficha-mas');
  if (!fila) return () => {};
  const alOfrecer = (evento) => {
    evento.preventDefault();
    if (fila.querySelector('.ficha-instalar')) return;
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'ficha-instalar';
    boton.innerHTML = ICONO_INSTALAR;
    boton.append(FICHAS.instalarApp);
    boton.addEventListener('click', async () => {
      evento.prompt();
      await evento.userChoice.catch(() => null);
      boton.remove();
    });
    fila.append(boton);
  };
  window.addEventListener('beforeinstallprompt', alOfrecer);
  return () => window.removeEventListener('beforeinstallprompt', alOfrecer);
}

/* La foto del producto en grande: un toque en la foto la abre en el visor de
   la galería de la portada (los estilos .lightbox de Lightbox.jsx), con la
   misma foto de 400 que ya está cargada. El <dialog> pone Escape, el "Atrás"
   del teléfono y la vuelta del foco; cualquier toque adentro lo cierra. Sin
   JavaScript, el enlace abre la foto sola. */
const ICONO_CERRAR =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"' +
  ' stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>';
function ampliarFoto(contenedor) {
  const enlace = contenedor?.querySelector('a.ficha-foto');
  if (!enlace) return () => {};
  let visor;
  const abrir = (evento) => {
    /* Con Ctrl, Shift o la rueda del mouse, que la abra en otra pestaña. */
    if (evento.button || evento.ctrlKey || evento.metaKey || evento.shiftKey) return;
    evento.preventDefault();
    if (!visor) {
      visor = document.createElement('dialog');
      visor.className = 'lightbox lb-producto';
      visor.setAttribute('aria-label', 'Foto ampliada');
      visor.innerHTML = `<button class="lb-btn lb-cerrar" type="button" aria-label="Cerrar">${ICONO_CERRAR}</button><img>`;
      const foto = visor.querySelector('img');
      foto.src = enlace.href;
      foto.alt = enlace.querySelector('img').alt;
      visor.addEventListener('click', () => visor.close());
      document.body.append(visor);
    }
    visor.showModal();
  };
  enlace.addEventListener('click', abrir);
  return () => {
    enlace.removeEventListener('click', abrir);
    visor?.remove();
  };
}

async function arrancar() {
  const contenedor = document.getElementById('catalogo');

  if (import.meta.env.DEV && contenedor && !contenedor.hasChildNodes()) {
    await armarEnDesarrollo(contenedor);
  }

  montar('root', <ParteAltaFicha />);
  montar('pie', <Footer />);

  /* El buscador solo existe en las páginas de categoría; en las demás,
     iniciarBuscador no encuentra el campo y no hace nada. La lista de
     consulta, en todas: es la misma que la de /catalogo, guardada en el mismo
     lugar, pero sin descartar lo que no está en esta página. */
  const detenerBuscador = iniciarBuscador(contenedor);
  const detenerLista = iniciarListaConsulta(contenedor, { descartar: false });
  /* Las flechas de la repisa de vecinos, en la página de un producto. */
  const detenerEstantes = iniciarEstantes(contenedor);
  /* El micrófono del buscador (categorías y 404) y el recordatorio de la
     página de un producto: cada uno no hace nada donde no está lo suyo. */
  const detenerDictado = iniciarDictado(contenedor);
  const detenerRecordatorio = iniciarRecordatorio(contenedor);
  const detenerInstalar = ofrecerInstalar(contenedor);
  /* "Avisame cuando llegue" automático, en los productos que no hay. */
  const detenerAvisos = iniciarAvisos(contenedor);
  const detenerFoto = ampliarFoto(contenedor);
  completarBusqueda404(contenedor);
  avisarSiCerrado(contenedor);
  mostrarChipActual();
  mostrarVecinosCercanos(contenedor);

  import.meta.hot?.dispose(() => {
    detenerBuscador();
    detenerLista();
    detenerEstantes();
    detenerDictado();
    detenerRecordatorio();
    detenerInstalar();
    detenerAvisos();
    detenerFoto();
  });
}

arrancar();
