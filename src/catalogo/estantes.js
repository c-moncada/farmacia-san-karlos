/* Las flechas de las repisas del catálogo.
 *
 * En el teléfono la repisa se desliza con el dedo y las flechas ni se
 * dibujan (.cat-flecha en index.css, solo con mouse). Con mouse, deslizar de
 * costado no lo sabe hacer casi nadie: la flecha corre la repisa una tanda.
 * Se agregan acá y no en el HTML porque sin JavaScript no harían nada, y
 * van en la repisa (.cat-fila) y no en la lista, que es la que se mueve.
 *
 * Solo en las repisas: "Lo más vendido", las del resumen de /catalogo y los
 * vecinos de un producto. En la página de una categoría la lista es una
 * grilla y no hay nada que correr.
 */
const FLECHA =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"' +
  ' stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>';

export function iniciarEstantes(contenedor) {
  /* Sin mouse las flechas no se ven, y medir las repisas (scrollWidth) al
     cargar obligaba a calcular la página entera: 200 a 280 ms en un teléfono
     lento, en /catalogo (1 de diciembre de 2026). La misma condición que el
     CSS de .cat-flecha.
     shortcut: si se conecta un mouse con la página abierta, las flechas
     aparecen recién al recargar; si hiciera falta, escuchar el change del
     matchMedia. */
  if (!contenedor || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return () => {};
  const filas = contenedor.querySelectorAll('.cat-vitrina .cat-fila, .cat-resumen .cat-fila, .ficha-vecinos .cat-fila');
  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  const alCambiar = new Map();

  for (const fila of filas) {
    const lista = fila.querySelector('.cat-lista');
    const titulo = fila.closest('section')?.querySelector('.cat-titulo')?.textContent.trim() ?? '';
    const [antes, despues] = [-1, 1].map((sentido) => {
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.className = 'cat-flecha';
      boton.dataset.sentido = String(sentido);
      boton.setAttribute('aria-label', `${sentido < 0 ? 'Anteriores' : 'Siguientes'}: ${titulo}`);
      boton.innerHTML = FLECHA;
      /* Una tanda es lo que se ve menos una caja: la última de antes queda a
         la vista y se sabe dónde se estaba. */
      boton.addEventListener('click', () =>
        lista.scrollBy({ left: sentido * lista.clientWidth * 0.8, behavior: quieto.matches ? 'auto' : 'smooth' }),
      );
      fila.append(boton);
      return boton;
    });

    /* En la punta, la flecha de ese lado se apaga (y el CSS la esconde). */
    let pendiente = false;
    const actualizar = () => {
      pendiente = false;
      antes.disabled = lista.scrollLeft < 4;
      despues.disabled = lista.scrollLeft + lista.clientWidth > lista.scrollWidth - 4;
    };
    const pedir = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(actualizar);
    };
    lista.addEventListener('scroll', pedir, { passive: true });
    alCambiar.set(lista, pedir);
  }

  /* Una repisa fuera de pantalla no tiene medidas (content-visibility) y una
     escondida tampoco: se recalcula cuando aparece o cambia de ancho. */
  const avisar = (entradas) => {
    for (const { target } of entradas) alCambiar.get(target)?.();
  };
  const vista = new IntersectionObserver(avisar);
  const tamano = new ResizeObserver(avisar);
  for (const lista of alCambiar.keys()) {
    vista.observe(lista);
    tamano.observe(lista);
  }

  return function detener() {
    vista.disconnect();
    tamano.disconnect();
    for (const [lista, pedir] of alCambiar) lista.removeEventListener('scroll', pedir);
    for (const boton of contenedor.querySelectorAll('.cat-flecha')) boton.remove();
  };
}
