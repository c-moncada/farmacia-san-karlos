// El recordatorio de la página de un producto (recordatorio.js): la fecha, el .ics
// del iPhone y el enlace de Google Calendar. node --test, sin navegador.
import test from 'node:test';
import assert from 'node:assert/strict';
import { armarIcs, enlaceCalendario, fechasRecordatorio } from './recordatorio.js';

const DESDE = new Date('2026-11-22T22:30:00Z'); // 4:30 p.m. en Tegucigalpa

test('cae dentro de 30 días, a las 9:00 a.m. de Tegucigalpa, y dura 15 minutos', () => {
  assert.deepEqual(fechasRecordatorio(DESDE), ['20261222T150000Z', '20261222T151500Z']);
});

test('el .ics: renglones de 75 bytes o menos, texto escapado, WhatsApp adentro y la alarma', () => {
  const nombre = 'Metformina Denk 850mg x 30 Tab., la de siempre; ñandú áéíóú';
  const ics = armarIcs(nombre, 'https://farmacia-san-karlos.vercel.app/producto/metformina', DESDE);
  const renglones = ics.split('\r\n');
  assert.equal(renglones[0], 'BEGIN:VCALENDAR');
  assert.equal(renglones.at(-1), 'END:VCALENDAR');
  for (const r of renglones) assert.ok(Buffer.byteLength(r) <= 75, `${Buffer.byteLength(r)} bytes: ${r}`);
  const desplegado = ics.replace(/\r\n /g, '');
  assert.match(desplegado, /\r\nSUMMARY:Comprar Metformina Denk 850mg x 30 Tab\.\\, la de siempre\\; ñandú áéíóú\r\n/);
  assert.match(desplegado, /\r\nDTSTART:20261222T150000Z\r\n/);
  assert.match(desplegado, /DESCRIPTION:.*wa\.me.*\\n\\n.*producto\/metformina/);
  assert.match(desplegado, /BEGIN:VALARM\r\nACTION:DISPLAY/);
});

test('Google Calendar recibe el evento ya escrito', () => {
  const url = new URL(enlaceCalendario('Pedialyte Coco 500ml', 'https://farmacia-san-karlos.vercel.app/producto/p', DESDE));
  assert.equal(url.origin + url.pathname, 'https://calendar.google.com/calendar/render');
  assert.equal(url.searchParams.get('action'), 'TEMPLATE');
  assert.equal(url.searchParams.get('text'), 'Comprar Pedialyte Coco 500ml');
  assert.equal(url.searchParams.get('dates'), '20261222T150000Z/20261222T151500Z');
  assert.match(url.searchParams.get('details'), /wa\.me\/.*Pedialyte/);
  assert.match(url.searchParams.get('location'), /Barrio Guanacaste/);
});
