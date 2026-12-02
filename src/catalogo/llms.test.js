/* /llms.txt: `npm test`. Lighthouse pide un título (# …) y enlaces. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NEGOCIO, PREGUNTAS } from '../data/negocio.js';
import { textoLlms } from './llms.js';

test('llms.txt: título, resumen, datos del negocio, enlaces y preguntas', () => {
  const texto = textoLlms({
    negocio: NEGOCIO,
    whatsapp: '50432828249',
    sitio: 'https://ejemplo.test',
    total: 2796,
    paginas: [['Servicio a domicilio', '/domicilio']],
    necesidades: [['Diabetes', '/para/diabetes', 'Metformina.']],
    componentes: [['Metformina', '/componente/metformina', '12 productos']],
    categorias: [['Inyectables', '/catalogo/inyectables', 90]],
    preguntas: PREGUNTAS,
  });
  assert.match(texto, /^# Farmacia San Karlos\n\n> /);
  assert.match(texto, /frente a banco de Occidente, Barrio Guanacaste, Tegucigalpa/);
  assert.match(texto, /\+504 3282-8249/);
  assert.match(texto, /- \[Catálogo\]\(https:\/\/ejemplo\.test\/catalogo\): los 2,796 productos/);
  assert.match(texto, /- \[Diabetes\]\(https:\/\/ejemplo\.test\/para\/diabetes\): Metformina\./);
  assert.match(texto, /- \[Inyectables\]\(https:\/\/ejemplo\.test\/catalogo\/inyectables\): 90 productos/);
  assert.match(texto, /### ¿A qué hora abren\?/);
  assert.match(texto, /## Por componente\n\n- \[Metformina\]\(https:\/\/ejemplo\.test\/componente\/metformina\): 12 productos/);
  assert.doesNotMatch(texto, /undefined|null/);
});
