import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ParteAltaFicha } from './AppCatalogo.jsx';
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
    paginaNoEncontrada();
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
   Tegucigalpa), un renglón debajo de los botones: cuándo contestan. Debajo y
   no arriba, para no correr el de WhatsApp de la primera pantalla. */
function avisarSiCerrado(contenedor) {
  const acciones = contenedor?.querySelector('.ficha-acciones');
  const estado = acciones && estadoTienda();
  if (!estado || estado.abierta) return;
  const aviso = document.createElement('p');
  aviso.className = 'ficha-cerrado';
  aviso.textContent = FICHAS.cerradoAhora(estado.cuando);
  acciones.after(aviso);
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
  });
}

arrancar();
