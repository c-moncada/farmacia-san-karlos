import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.jsx';
import './index.css';
import './transicion.js';

const raiz = document.getElementById('root');

/* En producción el HTML ya viene pre-renderizado (scripts/prerender.js), así
   que se hidrata. Con `npm run dev` el contenedor está vacío y hay que
   montar de cero: hidratar sobre un div vacío tira advertencias y termina
   re-renderizando todo igual. */
if (raiz.hasChildNodes()) {
  /* La vitrina vino escrita en el HTML y sus productos no viajan en el
     JavaScript: se le devuelve a React el mismo HTML que ya está en la
     página (ver App.jsx), así hidrata sin diferencias. */
  const vitrina = document.getElementById('vitrina')?.innerHTML ?? '';
  hydrateRoot(
    raiz,
    <StrictMode>
      <App vitrina={vitrina} />
    </StrictMode>,
  );
} else {
  /* Solo en `npm run dev`, donde no hay pre-renderizado: la vitrina se arma
     acá. Va detrás de import.meta.env.DEV y con imports dinámicos, así en la
     compilación esta rama no existe y el catálogo no entra al JavaScript de
     la portada. */
  let vitrina = '';
  if (import.meta.env.DEV) {
    const [{ htmlDeVitrina }, { CATEGORIAS_CATALOGO }, { PRODUCTOS }] = await Promise.all([
      import('./catalogo/vitrina-html.js'),
      import('./data/catalogo-categorias.js'),
      import('./data/catalogo-productos.js'),
    ]);
    vitrina = htmlDeVitrina(CATEGORIAS_CATALOGO, PRODUCTOS);
  }
  createRoot(raiz).render(
    <StrictMode>
      <App vitrina={vitrina} />
    </StrictMode>,
  );
}
