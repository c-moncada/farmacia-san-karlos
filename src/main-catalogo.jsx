import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { ParteAlta } from './AppCatalogo.jsx';
import { iniciarBuscador } from './catalogo/buscar.js';
import { iniciarDictado } from './catalogo/dictado.js';
import { iniciarEstantes } from './catalogo/estantes.js';
import { iniciarListaConsulta } from './catalogo/lista-consulta.js';
import { Footer } from './components/Footer.jsx';
import { CATALOGO } from './data/negocio.js';
import './index.css';

/* Igual que main.jsx: en producción el HTML ya viene escrito y se hidrata; con
   `npm run dev` el contenedor está vacío y hay que montar de cero. */
function montar(id, elemento) {
  const nodo = document.getElementById(id);
  if (!nodo) return;
  const arbol = <StrictMode>{elemento}</StrictMode>;
  if (nodo.hasChildNodes()) hydrateRoot(nodo, arbol);
  else createRoot(nodo).render(arbol);
}

/* La lista de productos no la maneja React. En producción ya viene escrita en
 * el HTML por scripts/prerender.js; en desarrollo no hay pre-renderizado y hay
 * que armarla acá.
 *
 * Esa rama va detrás de `import.meta.env.DEV` y con imports dinámicos, las dos
 * cosas a la vez y a propósito: la constante es false al compilar, así que
 * Rollup borra el bloque entero y catalogo-productos.js —93 KB, 27 KB
 * comprimido— no llega siquiera a existir dentro de dist. Sin la guarda, Vite
 * igual lo emitía como un trozo aparte que nadie iba a pedir nunca, y 93 KB de
 * peso muerto publicados son 93 KB que alguien un día se pregunta qué son.
 *
 * Va ANTES de montar React porque quien engancha el buscador es un efecto de
 * EncabezadoCatalogo, y para cuando ese efecto corra la lista tiene que existir
 * en la página. El porqué de que sea un efecto y no una línea suelta acá está
 * explicado en ese componente: hydrateRoot no hidrata de inmediato.
 */
async function arrancar() {
  const contenedor = document.getElementById('catalogo');

  if (import.meta.env.DEV && contenedor && !contenedor.hasChildNodes()) {
    const [{ htmlDeLista }, { CATEGORIAS_CATALOGO, CREDITOS_FOTOS }, { PRODUCTOS }] = await Promise.all([
      import('./catalogo/lista-html.js'),
      import('./data/catalogo-categorias.js'),
      import('./data/catalogo-productos.js'),
    ]);
    contenedor.innerHTML = htmlDeLista(CATEGORIAS_CATALOGO, PRODUCTOS, CATALOGO, CREDITOS_FOTOS);
  }

  montar('root', <ParteAlta />);
  montar('pie', <Footer />);

  /* El buscador se engancha acá y no desde un efecto de React porque ya no hay
     un solo nodo suyo dentro de un árbol de React: el campo, los chips, el
     contador y la lista se escriben todos en el HTML. Que el orden esté a la
     vista en una sola función es más fácil de seguir que repartido en un
     efecto de un componente que no dibuja nada de eso. */
  const detenerBuscador = iniciarBuscador(contenedor);
  const detenerLista = iniciarListaConsulta(contenedor);
  const detenerEstantes = iniciarEstantes(contenedor);
  const detenerDictado = iniciarDictado(contenedor);

  /* Solo en desarrollo: sin esto, cada recarga en caliente de Vite deja los
     escuchadores de la versión anterior enganchados y un clic termina sumando
     el producto a la lista y sacándolo en el mismo toque. */
  import.meta.hot?.dispose(() => {
    detenerBuscador();
    detenerLista();
    detenerEstantes();
    detenerDictado();
  });
}

arrancar();
