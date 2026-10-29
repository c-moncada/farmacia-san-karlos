/* `npm test` en backend/. Un reporte inventado con las mañas del de a2: la
 * primera fila vacía, títulos con espacios de más que se repiten en cada
 * grupo, filas de grupo y de total, comillas y miles con coma. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { decodificar, leerTabla, ventasPorClave } from './ventas.js';

const REPORTE = [
  ',,,',
  'Descripción  , Costo,Cant. Vendida, Total',
  'Acromona x 1 Ovul. Uni.,29.88,25,747.00',
  '"Aceite Carminativo 25 ml ""G""",10.5,"1,950",20475',
  'Descripción  , Costo,Cant. Vendida, Total',
  'Grupo 2,,,',
  'Acromona  x 1 Ovul.  Uni.,29.88,5,149.40',
  'Total Block FPS 50,300,2,600',
  ',,,',
  'Total general,,"1,982",',
  '',
].join('\r\n');

test('lee el reporte de a2: suma repetidos, saltea títulos, grupos y totales', () => {
  const { porClave, columnas, salteadas } = ventasPorClave(leerTabla(REPORTE));
  assert.deepEqual(columnas, ['Descripción', 'Cant. Vendida']);
  assert.deepEqual(Object.fromEntries([...porClave].map(([clave, v]) => [clave, v.unidades])), {
    'ACROMONA X 1 OVUL UNI': 30,
    'ACEITE CARMINATIVO 25 ML G': 1950,
    'TOTAL BLOCK FPS 50': 2,
  });
  assert.equal(porClave.get('ACEITE CARMINATIVO 25 ML G').nombre, 'Aceite Carminativo 25 ml "G"');
  assert.equal(salteadas, 4);
});

test('el CSV común de Excel (Windows-1252, punto y coma) se lee igual', () => {
  const texto = decodificar(Buffer.from('Descripción;Vendidas\r\nPañal Niño "P" x 14;7\r\n', 'latin1'));
  assert.ok(texto.startsWith('Descripción;'));
  assert.equal(ventasPorClave(leerTabla(texto)).porClave.get('PANAL NINO P X 14').unidades, 7);
});

test('sin una columna de ventas que reconozca, la pide en vez de adivinar', () => {
  const inventario = 'Descripción,Costo,Existencia\nAcromona x 1 Ovul. Uni.,29.88,25\n';
  assert.throws(() => ventasPorClave(leerTabla(inventario)), /Existencia.*--ventas/);
  const forzada = ventasPorClave(leerTabla(inventario), { ventas: 'existencia' });
  assert.equal(forzada.porClave.get('ACROMONA X 1 OVUL UNI').unidades, 25);
});
