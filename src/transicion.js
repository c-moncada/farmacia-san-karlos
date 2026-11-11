/* La foto del producto viaja de la lista a su página (ver "La foto viaja" en
   CLAUDE.md).

   Es una transición nativa entre documentos (CSS `@view-transition`): la
   navegación sigue siendo una carga normal de página, así que el script de
   Vercel Analytics corre igual en cada una y las visitas se cuentan igual.
   Nada de router ni de pedir la página con fetch: eso sí cambiaría lo que mide.

   Acá solo se le pone nombre a la foto del producto tocado. La de la página de
   destino lleva su nombre fijo en el CSS (`.ficha-foto img`), que ya está
   cuando el navegador la dibuja por primera vez. El nombre se pone al tocar y
   no en `pageswap`: ahí Chrome captura la página vieja cuando ya la está
   cambiando y, medido, la transición se abortaba desde la portada y el
   catálogo. Sin soporte (Firefox, Safari viejo) o con "reducir movimiento"
   el nombre no hace nada. */
const NOMBRE = 'producto-foto';

function quitarNombres() {
  document.querySelectorAll('img[style*="view-transition-name"]').forEach((img) => (img.style.viewTransitionName = ''));
}

document.addEventListener(
  'click',
  (e) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const enlace = e.target.closest?.('a[href^="/producto/"]');
    const foto = enlace?.querySelector('img');
    if (!foto) return;
    quitarNombres();
    /* Entre dos productos la foto grande de esta página también tiene nombre:
       dos con el mismo cancelan la transición. */
    document.querySelectorAll('.ficha-foto img').forEach((img) => (img.style.viewTransitionName = 'none'));
    foto.style.viewTransitionName = NOMBRE;
  },
  true,
);

/* Cuando el navegador cancela una transición (la página nueva llegó antes que
   la captura, o no tiene el opt-in) rechaza sus promesas y, sin quien las
   atienda, la consola dice "Uncaught (in promise) InvalidStateError". No
   cambia nada: la navegación sigue sola. */
window.addEventListener('pageswap', (e) => {
  const t = e.viewTransition;
  if (t) [t.ready, t.finished, t.updateCallbackDone].forEach((p) => p?.catch(() => {}));
});

/* Volver con "Atrás" puede traer la página de la caché con el nombre puesto. */
window.addEventListener('pageshow', quitarNombres);
