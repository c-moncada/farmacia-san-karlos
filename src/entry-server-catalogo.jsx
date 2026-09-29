import { renderToString } from 'react-dom/server';
import { ParteAlta } from './AppCatalogo.jsx';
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
    lista: htmlDeLista(CATEGORIAS_CATALOGO, PRODUCTOS, CATALOGO, CREDITOS_FOTOS),
    pie: renderToString(<Footer />),
  };
}
