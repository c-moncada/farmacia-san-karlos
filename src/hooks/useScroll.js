import { useEffect, useState } from 'react';

/* El header se compacta apenas se baja un poco.

   Sin escuchar el scroll: un centinela de 8px pegado al tope del <body> y un
   IntersectionObserver que avisa cuando sale de la pantalla. Es lo mismo que
   preguntar "¿scrollY > 8?", pero el navegador lo contesta una vez por cambio
   y no en cada cuadro del desplazamiento. El <body> no lo maneja React, así
   que meter y sacar el centinela no se pelea con la hidratación. */
export function useHeaderPegado() {
  const [pegado, setPegado] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const centinela = document.createElement('div');
    centinela.setAttribute('aria-hidden', 'true');
    centinela.style.cssText =
      'position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none;visibility:hidden';
    document.body.prepend(centinela);

    const observador = new IntersectionObserver(([entrada]) => setPegado(!entrada.isIntersecting));
    observador.observe(centinela);

    return () => {
      observador.disconnect();
      centinela.remove();
    };
  }, []);

  return pegado;
}

/* Marca <body> como cargado: dispara el trazo amarillo del titular
   (.cargado .destaca). El <body> no lo maneja React, así que se toca por DOM
   sin conflicto. El setTimeout es el plan B por si el evento `load` se demora
   con las fuentes o las fotos. */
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
