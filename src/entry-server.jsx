import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';
import { htmlDeVitrina } from './catalogo/vitrina-html.js';
import { CATEGORIAS_CATALOGO } from './data/catalogo-categorias.js';
import { PRODUCTOS } from './data/catalogo-productos.js';

/* Punto de entrada del pre-renderizado. Corre en Node al compilar, no en el
   navegador: lo usa scripts/prerender.js para meter el HTML ya armado dentro
   de dist/index.html.

   Nada de esto se envía al visitante; es lo que hace que Google reciba la
   página escrita en vez de un <div> vacío que tenga que ejecutar. */
export function render() {
  /* La vitrina se arma acá, con el catálogo entero, y entra escrita al HTML
     (ver App.jsx). */
  return renderToString(<App vitrina={htmlDeVitrina(CATEGORIAS_CATALOGO, PRODUCTOS)} />);
}
