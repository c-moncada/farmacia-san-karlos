import { CATEGORIAS } from '../data/negocio.js';

/* Marquesina. La lista va DUPLICADA a propósito: la animación desplaza la
   pista un -50%, así que la segunda copia es la que entra por la derecha
   justo cuando la primera termina de salir. Sin duplicar se vería el corte.

   aria-hidden porque es decoración: las mismas categorías ya están escritas
   como texto en la sección de abajo.

   Las dos clases son para el modo sin movimiento, donde la cinta deja de
   correr y se acomoda como una lista quieta: `copia` es el duplicado, que
   ahí sobra, y `fin` es el último de la primera copia, al que hay que
   quitarle el separador porque queda al final de todo. */
export function Cinta() {
  const ultimo = CATEGORIAS.length - 1;

  return (
    <div className="cinta" aria-hidden="true">
      <div className="cinta-pista">
        {[0, 1].map((copia) =>
          CATEGORIAS.map((categoria, indice) => (
            <span
              key={`${copia}-${categoria}`}
              className={copia === 1 ? 'copia' : indice === ultimo ? 'fin' : undefined}
            >
              {categoria}
            </span>
          ))
        )}
      </div>
    </div>
  );
}
