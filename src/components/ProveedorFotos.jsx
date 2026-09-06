import { useCallback, useMemo, useRef, useState } from 'react';
import { ContextoFotos } from './contextoFotos.js';
import { Lightbox } from './Lightbox.jsx';

/* Lleva la cuenta de qué fotos existen de verdad y maneja el visor.

   Mientras no haya archivos en public/img, `cargadas` queda vacío y el visor
   nunca se abre: es exactamente lo que hacía la versión estática al mirar
   solo los .foto.con-foto. */
export function ProveedorFotos({ children }) {
  const [cargadas, setCargadas] = useState([]);
  const [indice, setIndice] = useState(null);
  const disparador = useRef(null);

  const registrar = useCallback((datos) => {
    setCargadas((antes) => {
      if (antes.some((f) => f.orden === datos.orden)) return antes;
      // Ordenadas por `orden`, que es el orden en que se ven en la página:
      // así las flechas del visor avanzan como espera el que mira.
      return [...antes, datos].sort((a, b) => a.orden - b.orden);
    });
  }, []);

  const abrir = useCallback(
    (orden, nodo) => {
      const posicion = cargadas.findIndex((f) => f.orden === orden);
      if (posicion < 0) return;
      disparador.current = nodo ?? null;
      setIndice(posicion);
    },
    [cargadas]
  );

  const cerrar = useCallback(() => {
    setIndice(null);
    const nodo = disparador.current;
    disparador.current = null;
    nodo?.focus(); // el foco vuelve a la foto desde la que se abrió
  }, []);

  const valor = useMemo(() => ({ registrar, abrir }), [registrar, abrir]);

  return (
    <ContextoFotos.Provider value={valor}>
      {children}
      <Lightbox fotos={cargadas} indice={indice} ir={setIndice} cerrar={cerrar} />
    </ContextoFotos.Provider>
  );
}
