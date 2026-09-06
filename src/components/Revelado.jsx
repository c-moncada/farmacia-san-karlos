import { Children, cloneElement, isValidElement, useEffect, useState } from 'react';
import { useEnVista } from '../hooks/useEnVista.js';

function juntar(...clases) {
  return clases.filter(Boolean).join(' ');
}

/* Cuántos hermanos se escalonan antes de que todos entren juntos. Sin tope,
   una lista de seis tarjetas hacía esperar a la última 5 pasos: casi medio
   segundo de atraso ANTES de empezar a aparecer. En escritorio, con las
   tarjetas en tres columnas, eso se lee como una ola; en teléfono, con todo
   en una columna, se lee como que la página va trabada. */
const TOPE_ESCALON = 3;

/* Bloque que entra desde abajo cuando aparece en pantalla.
   `i` es la posición dentro de su grupo: escalona la entrada un paso por
   hermano (--i y --rev-paso en el CSS). En la versión estática esto lo
   adivinaba el JS mirando el DOM; acá se pasa explícito, que es lo que hay
   que hacer. */
export function Rev({ as: Tag = 'div', i = 0, className, style, children, ...resto }) {
  const [ref, visible] = useEnVista();
  return (
    <Tag
      ref={ref}
      className={juntar('rev', visible && 'visible', className)}
      style={{ '--i': Math.min(i, TOPE_ESCALON), ...style }}
      {...resto}
    >
      {children}
    </Tag>
  );
}

/* Revela lo de adentro con una cortina (clip-path de abajo hacia arriba). */
export function Cortina({ as: Tag = 'div', className, children, ...resto }) {
  const [ref, visible] = useEnVista();
  return (
    <Tag ref={ref} className={juntar('cortina', visible && 'visible', className)} {...resto}>
      {children}
    </Tag>
  );
}

/* Envuelve cada palabra en un <span class="palabra"> con overflow:hidden y un
   <i> adentro que sube desde abajo, escalonado 42 ms.

   Es recursivo a propósito: si el titular trae un <span class="destaca">, hay
   que partir las palabras DE ADENTRO y conservar el span con su clase, no
   tratarlo como una sola palabra. */
function partir(nodo, cuenta) {
  if (typeof nodo === 'string') {
    return nodo.split(/(\s+)/).map((trozo, indice) => {
      if (!trozo) return null;
      if (!trozo.trim()) return trozo; // los espacios van tal cual
      return (
        <span className="palabra" key={indice}>
          <i style={{ '--w': cuenta.n++ }}>{trozo}</i>
        </span>
      );
    });
  }
  if (isValidElement(nodo)) {
    return cloneElement(nodo, undefined, partirHijos(nodo.props.children, cuenta));
  }
  return nodo;
}

function partirHijos(hijos, cuenta) {
  return Children.map(hijos, (hijo) => partir(hijo, cuenta));
}

/* El titular se parte SOLO en el cliente, después de montar.

   Esto no es un detalle: el HTML pre-renderizado que recibe Google lleva el
   titular como texto corrido, igual que lo llevaba el sitio estático. Si se
   partiera al renderizar en el servidor, la frase quedaría troceada en un
   <span> por palabra dentro del archivo. Un rastreador la reconstruye bien,
   pero no hay ninguna razón para hacerle ese trabajo de más.

   Partir en un efecto tampoco rompe la animación: el efecto corre antes de
   que el IntersectionObserver entregue su primera notificación, así que las
   palabras se pintan en su estado escondido y recién después suben. */
export function Split({ as: Tag = 'h2', className, children }) {
  const [ref, visible] = useEnVista();
  const [partido, setPartido] = useState(false);

  useEffect(() => setPartido(true), []);

  const cuenta = { n: 0 };
  return (
    <Tag ref={ref} className={juntar('split', visible && 'visible', className)}>
      {partido ? partirHijos(children, cuenta) : children}
    </Tag>
  );
}
