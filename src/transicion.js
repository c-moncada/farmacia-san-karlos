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

/* Si en la consola sale "Uncaught (in promise) InvalidStateError: Transition
   was aborted…", la transición NO se vio: Chrome la canceló porque la página
   nueva no tenía `@view-transition{navigation:auto}` al llegar a <body>. Por
   eso esa regla va en un <style> del <head> de los tres HTML y no en
   index.css (ver el comentario de allá). */

/* Volver con "Atrás" puede traer la página de la caché con el nombre puesto. */
window.addEventListener('pageshow', quitarNombres);

/* El viaje de vuelta (de un producto a la lista, con "Atrás" o por las migas)
   NO va acá: un módulo corre tarde, después del `pagereveal` de una página
   que se carga de nuevo. Va en un <script> del <head> de los tres HTML, al
   lado del <style> de `@view-transition`. */
