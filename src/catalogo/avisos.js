/* "Avisame cuando llegue" automático (22 de noviembre de 2026), en la página de
 * un producto que no hay. Donde el navegador puede recibir notificaciones
 * (Chrome en Android y en la computadora; en el iPhone, con la página
 * instalada), el enlace de WhatsApp se cambia por un botón que suscribe el
 * teléfono: pide el permiso, registra public/sw.js, pide la clave pública al
 * servidor y le manda la suscripción con el producto (backend/src/avisos.js).
 * Cuando a2 dice que volvió a haber, el servidor manda el aviso.
 *
 * Si algo falla (sin permiso, sin red, el servidor dormido más de 90 s),
 * vuelve el enlace de WhatsApp: siempre queda una forma de pedirlo. Es lo único
 * del sitio que llama a la API desde el navegador, y solo al tocar el botón:
 * nada de lo que lee Google depende de esto.
 */
import { FICHAS } from '../data/negocio.js';

/* La API solo acepta pedidos de la página en línea (CORS): en `npm run
   preview` el botón aparece, pero vuelve al enlace de WhatsApp. */
const API = 'https://farmacia-san-karlos-api.onrender.com';

const ICONO_CAMPANA =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"' +
  ' stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15Z"/>' +
  '<path d="M10 20.5a2 2 0 0 0 4 0"/></svg>';

const bytesDe = (b64u) => Uint8Array.from(atob(b64u.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
/* El servidor (Render, plan gratis) duerme: despertarlo puede tardar un minuto. */
const pedir = (ruta, opciones = {}) =>
  fetch(`${API}${ruta}`, { ...opciones, signal: AbortSignal.timeout(90000) }).then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  });

export function iniciarAvisos(contenedor) {
  const enlace = contenedor?.querySelector('.ficha-avisame');
  const nombre = contenedor?.querySelector('.ficha-texto h1')?.textContent.trim();
  const puede =
    'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window &&
    Notification.permission !== 'denied';
  if (!enlace || !nombre || !puede) return () => {};
  const boton = document.createElement('button');
  boton.type = 'button';
  boton.className = 'ficha-avisar';
  boton.innerHTML = ICONO_CAMPANA;
  const texto = document.createElement('span');
  texto.setAttribute('aria-live', 'polite');
  texto.textContent = FICHAS.productoAvisame;
  boton.append(texto);
  enlace.replaceWith(boton);

  async function alTocar() {
    boton.disabled = true;
    texto.textContent = FICHAS.avisoGuardando;
    try {
      if ((await Notification.requestPermission()) !== 'granted') throw new Error('sin permiso');
      const { clavePublica } = await pedir('/api/avisos');
      const registro = await navigator.serviceWorker.register('/sw.js');
      await navigator.serviceWorker.ready;
      const suscripcion =
        (await registro.pushManager.getSubscription()) ??
        (await registro.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytesDe(clavePublica) }));
      const { ok } = await pedir('/api/avisos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ suscripcion, producto: nombre }),
      });
      if (!ok) throw new Error('no se guardó');
      texto.textContent = FICHAS.avisoListo;
    } catch {
      /* El enlace vuelve con su icono de WhatsApp y un texto que dice qué hacer. */
      enlace.lastChild.textContent = FICHAS.avisoFallo;
      boton.replaceWith(enlace);
    }
  }

  boton.addEventListener('click', alTocar);
  return () => boton.removeEventListener('click', alTocar);
}
