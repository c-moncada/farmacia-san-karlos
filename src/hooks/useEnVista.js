import { useEffect, useRef, useState } from 'react';

/* Un solo IntersectionObserver para toda la página, compartido por los ~25
   elementos que se revelan. Se crea la primera vez que alguien lo pide, así
   que en el render del servidor nunca se toca. */
let observador = null;
const alEntrar = new WeakMap();

function conseguirObservador() {
  if (observador) return observador;
  observador = new IntersectionObserver(
    (entradas) => {
      for (const entrada of entradas) {
        if (!entrada.isIntersecting) continue;
        const avisar = alEntrar.get(entrada.target);
        observador.unobserve(entrada.target);
        alEntrar.delete(entrada.target);
        if (avisar) avisar();
      }
    },
    /* El margen de abajo es POSITIVO: agranda la caja de observación 14% más
       allá del borde inferior de la pantalla, así el bloque empieza a entrar
       cuando todavía viene subiendo y para cuando se lo ve ya está puesto o
       casi. Antes era -8% con threshold 0.08, o sea que había que meterlo bien
       adentro de la pantalla para que arrancara: en teléfono, donde todo va en
       una sola columna, eso se sentía como scrollear sobre huecos en blanco que
       recién después se llenaban. */
    { rootMargin: '0px 0px 14% 0px', threshold: 0 }
  );
  return observador;
}

/* Devuelve [ref, visible]. Arranca en false tanto en el servidor como en el
   primer render del cliente —si no, la hidratación no coincidiría— y pasa a
   true cuando el elemento entra en pantalla. Con "reducir movimiento" o sin
   IntersectionObserver, se pone visible de una. */
export function useEnVista() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const quieto = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (quieto || !('IntersectionObserver' in window)) {
      setVisible(true);
      return undefined;
    }

    alEntrar.set(el, () => setVisible(true));
    conseguirObservador().observe(el);

    return () => {
      alEntrar.delete(el);
      observador?.unobserve(el);
    };
  }, []);

  return [ref, visible];
}
