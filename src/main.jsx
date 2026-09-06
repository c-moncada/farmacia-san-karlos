import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.jsx';
import './index.css';

const raiz = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

/* En producción el HTML ya viene pre-renderizado (scripts/prerender.js), así
   que se hidrata. Con `npm run dev` el contenedor está vacío y hay que
   montar de cero: hidratar sobre un div vacío tira advertencias y termina
   re-renderizando todo igual. */
if (raiz.hasChildNodes()) {
  hydrateRoot(raiz, app);
} else {
  createRoot(raiz).render(app);
}
