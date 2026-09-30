import { useEffect, useRef, useState } from 'react';
import { Icono } from './Iconos.jsx';

/* Un pixel transparente. El visor está siempre montado, así que su <img>
   siempre necesita un src válido: con src="" el navegador pide de nuevo la
   página actual. */
const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/* Visor de fotos ampliadas.

   Nunca se desmonta: cerrado queda en visibility:hidden, o sea fuera del
   árbol de accesibilidad y sin recibir clics. Abrirlo solo le agrega la clase
   .abierto, y como el nodo ya existía con los estilos de cerrado, la
   transición arranca sola. La versión estática montaba y desmontaba el nodo
   y necesitaba forzar un reflujo para que la animación no se saltara; acá esa
   maña sobra. */
export function Lightbox({ fotos, indice, ir, cerrar }) {
  const abierto = indice !== null && indice < fotos.length;
  const foto = abierto ? fotos[indice] : null;
  const solaUna = fotos.length < 2;

  const refCerrar = useRef(null);
  const refPrev = useRef(null);
  const refSig = useRef(null);
  const refImg = useRef(null);

  /* Al cerrar hay que seguir mostrando la última foto durante los 340 ms del
     fundido de salida, si no se ve el hueco vacío mientras se desvanece. */
  const [ultima, setUltima] = useState(null);
  useEffect(() => {
    if (foto) setUltima(foto);
  }, [foto]);
  const mostrada = foto ?? ultima;

  const mover = (paso) => {
    if (!fotos.length) return;
    ir((actual) => (actual + paso + fotos.length) % fotos.length);
  };

  useEffect(() => {
    if (!abierto) return undefined;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [abierto]);

  /* El botón ya está en visibility:visible cuando corre este efecto (la clase
     .abierto se aplicó en el mismo commit), así que el foco entra de verdad. */
  useEffect(() => {
    if (abierto) refCerrar.current?.focus();
  }, [abierto]);

  useEffect(() => {
    if (!abierto) return undefined;

    const alTeclear = (evento) => {
      if (evento.key === 'Escape') {
        cerrar();
        return;
      }
      if (evento.key === 'ArrowRight') {
        mover(1);
        return;
      }
      if (evento.key === 'ArrowLeft') {
        mover(-1);
        return;
      }
      if (evento.key !== 'Tab') return;

      // Foco atrapado: solo los botones visibles del visor.
      const foco = [refCerrar.current, refPrev.current, refSig.current].filter(
        (boton) => boton && !boton.hidden
      );
      if (!foco.length) return;
      evento.preventDefault();
      const pos = foco.indexOf(document.activeElement);
      foco[(pos + (evento.shiftKey ? -1 : 1) + foco.length) % foco.length].focus();
    };

    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, [abierto, fotos.length, ir, cerrar]);

  const alHacerClic = (evento) => {
    if (evento.target === evento.currentTarget || evento.target === refImg.current) cerrar();
  };

  return (
    <div
      className={abierto ? 'lightbox abierto' : 'lightbox'}
      role="dialog"
      aria-modal="true"
      aria-label="Foto ampliada"
      aria-hidden={!abierto}
      onClick={alHacerClic}
    >
      <button ref={refCerrar} className="lb-btn lb-cerrar" type="button" aria-label="Cerrar" onClick={cerrar}>
        <Icono nombre="cerrar" />
      </button>
      <button
        ref={refPrev}
        className="lb-btn lb-prev"
        type="button"
        aria-label="Foto anterior"
        hidden={solaUna}
        onClick={() => mover(-1)}
      >
        <Icono nombre="anterior" />
      </button>
      <button
        ref={refSig}
        className="lb-btn lb-sig"
        type="button"
        aria-label="Foto siguiente"
        hidden={solaUna}
        onClick={() => mover(1)}
      >
        <Icono nombre="siguiente" />
      </button>
      <img ref={refImg} src={mostrada?.src ?? PIXEL} alt={mostrada?.alt ?? ''} />
      <p className="lb-pie">{mostrada?.alt ?? ''}</p>
    </div>
  );
}
