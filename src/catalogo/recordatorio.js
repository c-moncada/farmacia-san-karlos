/* "Recordármelo en un mes", en la página de cada producto (22 de noviembre de
 * 2026): un evento en el calendario del teléfono para volver a pedirlo, con el
 * enlace de WhatsApp ya escrito adentro. Para lo que se compra todos los meses
 * (la metformina, la presión, las vitaminas, el anticonceptivo).
 *
 * Sin servidor, sin cuenta y sin guardar nada en ningún lado: en el iPhone (y
 * en la Mac) baja un .ics, que el calendario ofrece agregar; en los demás abre
 * Google Calendar con el evento ya escrito, y la persona lo guarda o no. El
 * botón viene escondido en el HTML: sin JavaScript no hace nada.
 */
import { FICHAS, NEGOCIO, enlaceWhatsApp, mensajeProducto } from '../data/negocio.js';

const DIAS = 30;

/* A las 9:00 a.m. de Tegucigalpa (UTC−6 todo el año, sin horario de verano),
   dentro de 30 días, 15 minutos. En el formato de los calendarios:
   20261222T150000Z. */
export function fechasRecordatorio(desde = new Date()) {
  const ini = new Date(Date.UTC(desde.getUTCFullYear(), desde.getUTCMonth(), desde.getUTCDate() + DIAS, 15, 0, 0));
  const fin = new Date(ini.getTime() + 15 * 60 * 1000);
  const escrito = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  return [escrito(ini), escrito(fin)];
}

const donde = () => `${NEGOCIO.nombre}, ${NEGOCIO.direccion.calle}, ${NEGOCIO.direccion.barrio}, ${NEGOCIO.direccion.ciudad}`;

/* Google Calendar con el evento escrito. */
export function enlaceCalendario(nombre, url, desde) {
  const [ini, fin] = fechasRecordatorio(desde);
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: FICHAS.recordatorioTitulo(nombre),
    dates: `${ini}/${fin}`,
    details: FICHAS.recordatorioDetalle(enlaceWhatsApp(mensajeProducto(nombre)), url),
    location: donde(),
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

/* El texto de un .ics: comas, punto y coma y barras se escapan y los saltos de
   renglón se escriben \n. Cada renglón se parte antes de los 75 bytes que pide
   el formato (una tilde ocupa dos); los que siguen empiezan con un espacio. */
const escaparIcs = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const bytesDe = (c) => { const p = c.codePointAt(0); return p < 0x80 ? 1 : p < 0x800 ? 2 : p < 0x10000 ? 3 : 4; };
function plegar(renglon) {
  const partes = [];
  let actual = '';
  let bytes = 0;
  for (const c of renglon) {
    if (bytes + bytesDe(c) > (partes.length ? 74 : 75)) {
      partes.push(actual);
      actual = '';
      bytes = 0;
    }
    actual += c;
    bytes += bytesDe(c);
  }
  partes.push(actual);
  return partes.join('\r\n ');
}

export function armarIcs(nombre, url, desde = new Date()) {
  const [ini, fin] = fechasRecordatorio(desde);
  const ahora = desde.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const titulo = escaparIcs(FICHAS.recordatorioTitulo(nombre));
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Farmacia San Karlos//Recordatorio//ES',
    'BEGIN:VEVENT',
    `UID:${ini}-${ahora}@farmacia-san-karlos.vercel.app`,
    `DTSTAMP:${ahora}`,
    `DTSTART:${ini}`,
    `DTEND:${fin}`,
    `SUMMARY:${titulo}`,
    `DESCRIPTION:${escaparIcs(FICHAS.recordatorioDetalle(enlaceWhatsApp(mensajeProducto(nombre)), url))}`,
    `LOCATION:${escaparIcs(donde())}`,
    'BEGIN:VALARM',
    'ACTION:DISPLAY',
    `DESCRIPTION:${titulo}`,
    'TRIGGER:PT0M',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ]
    .map(plegar)
    .join('\r\n');
}

export function iniciarRecordatorio(contenedor) {
  const boton = contenedor?.querySelector('.ficha-recordar');
  const nombre = contenedor?.querySelector('.ficha-texto h1')?.textContent.trim();
  if (!boton || !nombre) return () => {};
  boton.hidden = false;
  const url = document.querySelector('link[rel="canonical"]')?.href ?? window.location.href.split('?')[0];

  function alTocar() {
    if (/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent)) {
      const archivo = URL.createObjectURL(new Blob([armarIcs(nombre, url)], { type: 'text/calendar;charset=utf-8' }));
      const a = Object.assign(document.createElement('a'), { href: archivo, download: 'recordatorio-farmacia-san-karlos.ics' });
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(archivo), 10000);
    } else {
      window.open(enlaceCalendario(nombre, url), '_blank', 'noopener');
    }
  }

  boton.addEventListener('click', alTocar);
  return () => boton.removeEventListener('click', alTocar);
}
