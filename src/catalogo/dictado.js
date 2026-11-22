/* Buscar con la voz (22 de noviembre de 2026): un micrófono en el buscador del
 * catálogo, de cada categoría y de la 404. Para quien no se sabe escribir
 * "acetaminofén" o "loratadina" en el teléfono, o no ve bien las letras chicas:
 * lo dice, y queda escrito en el buscador, que hace lo de siempre (equivalencias,
 * plurales, errores de tipeo).
 *
 * Usa el reconocimiento de voz del navegador (Chrome en Android, Safari desde iOS
 * 14.5), en español de Honduras. Sin dependencias y sin servidor nuestro: el
 * navegador pide permiso para el micrófono la primera vez. Donde no existe
 * (Firefox) el botón no aparece, por eso lo agrega este archivo y no el HTML.
 */
const ICONO_MICROFONO =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"' +
  ' stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="9" y="3" width="6" height="11" rx="3"/>' +
  '<path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/></svg>';

const ESCUCHANDO = 'Te escucho…';

export function iniciarDictado(raiz) {
  const Reconocimiento = window.SpeechRecognition || window.webkitSpeechRecognition;
  const cajas = raiz ? [...raiz.querySelectorAll('.cat-caja')] : [];
  if (!Reconocimiento || !cajas.length) return () => {};
  const quitar = [];

  for (const caja of cajas) {
    const campo = caja.querySelector('input[type="search"]');
    if (!campo) continue;
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'cat-microfono';
    boton.setAttribute('aria-label', 'Buscar con la voz');
    boton.setAttribute('aria-pressed', 'false');
    boton.innerHTML = ICONO_MICROFONO;
    /* Antes de la cruz de borrar, si está: así la cruz queda en la punta. */
    caja.insertBefore(boton, caja.querySelector('#cat-limpiar, button[type="submit"]'));

    let escucha = null;
    const placeholder = campo.placeholder;
    const terminar = () => {
      escucha = null;
      boton.setAttribute('aria-pressed', 'false');
      boton.classList.remove('escuchando');
      campo.placeholder = placeholder;
    };

    function alTocar() {
      if (escucha) {
        escucha.stop();
        return;
      }
      escucha = new Reconocimiento();
      escucha.lang = 'es-HN';
      escucha.interimResults = false;
      escucha.maxAlternatives = 1;
      escucha.onresult = (evento) => {
        const dicho = evento.results[0]?.[0]?.transcript?.trim().replace(/[.¿?¡!]+$/u, '');
        if (!dicho) return;
        campo.value = dicho;
        /* El buscador escucha "input"; un formulario (la 404, la portada) se manda. */
        campo.dispatchEvent(new Event('input', { bubbles: true }));
        campo.form?.requestSubmit?.();
      };
      escucha.onerror = (evento) => {
        /* Sin permiso para el micrófono no tiene sentido seguir ofreciéndolo. */
        if (evento.error === 'not-allowed' || evento.error === 'service-not-allowed') boton.hidden = true;
      };
      escucha.onend = terminar;
      boton.setAttribute('aria-pressed', 'true');
      boton.classList.add('escuchando');
      campo.placeholder = ESCUCHANDO;
      try {
        escucha.start();
      } catch {
        terminar();
      }
    }

    boton.addEventListener('click', alTocar);
    quitar.push(() => {
      escucha?.abort();
      boton.removeEventListener('click', alTocar);
      boton.remove();
    });
  }

  return () => quitar.forEach((f) => f());
}
