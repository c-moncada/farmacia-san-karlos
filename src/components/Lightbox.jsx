import { useEffect, useRef, useState } from 'react';
import { Icono } from './Iconos.jsx';

/* Un pixel transparente. El visor está siempre montado, así que su <img>
   siempre necesita un src válido: con src="" el navegador pide de nuevo la
   página actual. */
const PIXEL = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/* Visor de fotos ampliadas: un <dialog> nativo abierto con showModal().

   El navegador pone lo que antes se escribía a mano: la página de atrás
   inerte (foco atrapado), Escape, el gesto de "Atrás" del teléfono (antes
   sacaba de la página en vez de cerrar la foto) y el foco de vuelta a la
   foto desde la que se abrió. Las flechas del teclado sí son nuestras.
   Nunca se desmonta, y el fundido lo hace el CSS (@starting-style). */
export function Lightbox({ fotos, indice, ir, cerrar }) {
  const abierto = indice !== null && indice < fotos.length;
  const foto = abierto ? fotos[indice] : null;
  const solaUna = fotos.length < 2;

  const refDialogo = useRef(null);
  const refImg = useRef(null);

  /* Al cerrar hay que seguir mostrando la última foto durante el fundido de
     salida, si no se ve el hueco vacío mientras se desvanece. */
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
    const dialogo = refDialogo.current;
    if (abierto && !dialogo.open) dialogo.showModal();
    if (!abierto && dialogo.open) dialogo.close();
  }, [abierto]);

  const alTeclear = (evento) => {
    if (evento.key === 'ArrowRight') mover(1);
    if (evento.key === 'ArrowLeft') mover(-1);
  };

  const alHacerClic = (evento) => {
    if (evento.target === evento.currentTarget || evento.target === refImg.current) cerrar();
  };

  return (
    <dialog
      ref={refDialogo}
      className="lightbox"
      aria-label="Foto ampliada"
      onClose={cerrar}
      onClick={alHacerClic}
      onKeyDown={alTeclear}
    >
      <button className="lb-btn lb-cerrar" type="button" aria-label="Cerrar" onClick={cerrar}>
        <Icono nombre="cerrar" />
      </button>
      <button className="lb-btn lb-prev" type="button" aria-label="Foto anterior" hidden={solaUna} onClick={() => mover(-1)}>
        <Icono nombre="anterior" />
      </button>
      <button className="lb-btn lb-sig" type="button" aria-label="Foto siguiente" hidden={solaUna} onClick={() => mover(1)}>
        <Icono nombre="siguiente" />
      </button>
      <img ref={refImg} src={mostrada?.src ?? PIXEL} alt={mostrada?.alt ?? ''} />
      <p className="lb-pie">{mostrada?.alt ?? ''}</p>
    </dialog>
  );
}
