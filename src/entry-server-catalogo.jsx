import { renderToString } from 'react-dom/server';
import { ParteAlta, ParteAltaFicha } from './AppCatalogo.jsx';
import {
  htmlDeNecesidades,
  htmlDeSugerenciasCatalogo,
  paginaDesdeAfuera,
  paginaDomicilio,
  paginaGenericos,
  paginaNoEncontrada,
  paginasDeComponentes,
  paginasDeFichas,
  paginasDeNecesidades,
} from './catalogo/fichas-html.js';
import { htmlDeLista } from './catalogo/lista-html.js';
import { Footer } from './components/Footer.jsx';
import { CATEGORIAS_CATALOGO, CREDITOS_FOTOS } from './data/catalogo-categorias.js';
import { PRODUCTOS } from './data/catalogo-productos.js';
import { CATALOGO } from './data/negocio.js';

/* Punto de entrada del pre-renderizado de /catalogo. Corre en Node al
   compilar, nunca en el navegador.
 *
 * Devuelve las tres partes por separado porque en catalogo.html van en tres
 * contenedores distintos, con la lista en el medio. Ver el comentario de
 * AppCatalogo.jsx sobre por qué la página está partida así.
 *
 * `lista` es la única que no pasa por React: son 2.860 productos y armarlos
 * como JSX obligaría a mandar los nombres otra vez dentro del bundle para
 * poder hidratarlos. Acá se arma como texto y del otro lado nadie lo hidrata.
 */
export function render() {
  return {
    arriba: renderToString(<ParteAlta />),
    lista: htmlDeLista(
      CATEGORIAS_CATALOGO,
      PRODUCTOS,
      CATALOGO,
      CREDITOS_FOTOS,
      htmlDeNecesidades(CATEGORIAS_CATALOGO, PRODUCTOS),
      htmlDeSugerenciasCatalogo(CATEGORIAS_CATALOGO, PRODUCTOS),
    ),
    pie: renderToString(<Footer />),
  };
}

/* Las páginas de cada categoría y de cada producto, y la 404. Usan las tres
   la plantilla ficha.html, con los mismos tres contenedores que catalogo.html.

   El header y el footer se renderizan una sola vez: son idénticos en todas
   (ver ParteAltaFicha). Lo que cambia de página en página —el <head> y el
   contenido— lo arma catalogo/fichas-html.js como texto. */
export function renderFichas() {
  return {
    arriba: renderToString(<ParteAltaFicha />),
    pie: renderToString(<Footer />),
    paginas: paginasDeFichas(CATEGORIAS_CATALOGO, PRODUCTOS, CREDITOS_FOTOS),
    noEncontrada: paginaNoEncontrada(CATEGORIAS_CATALOGO, PRODUCTOS),
    /* Las páginas con la misma plantilla que no son de una categoría ni de
       un producto: /domicilio, /desde-afuera y la de cada necesidad de la
       vitrina (/para/…). */
    otras: [
      paginaDomicilio(CATEGORIAS_CATALOGO, PRODUCTOS),
      paginaDesdeAfuera(CATEGORIAS_CATALOGO, PRODUCTOS),
      paginaGenericos(CATEGORIAS_CATALOGO, PRODUCTOS),
      ...paginasDeNecesidades(CATEGORIAS_CATALOGO, PRODUCTOS),
      /* Y la de cada principio activo (/componente/…). */
      ...paginasDeComponentes(CATEGORIAS_CATALOGO, PRODUCTOS),
    ],
  };
}
