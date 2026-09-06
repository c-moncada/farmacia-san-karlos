import { useEffect, useState } from 'react';

/* El header se compacta apenas se baja un poco. */
export function useHeaderPegado() {
  const [pegado, setPegado] = useState(false);

  useEffect(() => {
    const alBajar = () => setPegado(window.scrollY > 8);
    alBajar();
    window.addEventListener('scroll', alBajar, { passive: true });
    return () => window.removeEventListener('scroll', alBajar);
  }, []);

  return pegado;
}

/* Parallax suave de la foto del hero. Escribe el transform directo sobre el
   nodo en vez de pasar por el estado de React: es un valor por frame de
   scroll y re-renderizar el árbol en cada uno sería absurdo. Como el
   componente nunca le pasa `style` a ese <figure>, no hay pelea con React. */
export function useParallax(refFoto, refZona) {
  useEffect(() => {
    const foto = refFoto.current;
    const zona = refZona.current;
    if (!foto || !zona) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    /* En teléfono no corre. La foto ocupa todo el ancho y un desplazamiento de
       36px casi no se nota, pero cuesta una lectura de layout
       (getBoundingClientRect) en cada cuadro del scroll, que es justo lo que
       hace que se sienta trabado en un equipo de gama media. */
    if (window.innerWidth <= 760) return undefined;

    let pendiente = false;

    const mover = () => {
      pendiente = false;
      const caja = zona.getBoundingClientRect();
      if (caja.bottom < 0 || caja.top > window.innerHeight) return;
      const y = Math.max(-36, Math.min(36, -caja.top * 0.055));
      foto.style.transform = `translate3d(0,${y.toFixed(1)}px,0)`;
    };

    const alBajar = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(mover);
    };

    mover();
    window.addEventListener('scroll', alBajar, { passive: true });
    return () => {
      window.removeEventListener('scroll', alBajar);
      foto.style.transform = '';
    };
  }, [refFoto, refZona]);
}

/* Marca <body> como cargado: dispara el subrayado del titular del hero
   (.cargado .destaca::after). El <body> no lo maneja React, así que se toca
   por DOM sin conflicto. El setTimeout es el plan B por si el evento `load`
   se demora con las fuentes. */
export function useMarcaCargado() {
  useEffect(() => {
    const marcar = () => document.body.classList.add('cargado');
    if (document.readyState === 'complete') marcar();
    else window.addEventListener('load', marcar);
    const respaldo = setTimeout(marcar, 1100);
    return () => {
      window.removeEventListener('load', marcar);
      clearTimeout(respaldo);
    };
  }, []);
}
