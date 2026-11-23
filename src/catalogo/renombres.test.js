// `npm test`: las páginas que llevan de la dirección vieja de un producto
// renombrado a la nueva (renombres.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import { redirecciones } from './renombres.js';

const SITIO = 'https://farmacia-san-karlos.vercel.app';

test('la dirección vieja lleva a la nueva, con su canónica', () => {
  const [r, ...resto] = redirecciones(
    [['ALGODON BOLSA 50 G 36 00', 'Algodon Bolsa 50 G.']],
    new Set(['/producto/algodon-bolsa-50-g']),
    SITIO,
  );
  assert.equal(resto.length, 0);
  assert.equal(r.desde, '/producto/algodon-bolsa-50-g-36-00');
  assert.equal(r.hasta, '/producto/algodon-bolsa-50-g');
  assert.ok(r.html.includes('<meta http-equiv="refresh" content="0; url=/producto/algodon-bolsa-50-g">'));
  assert.ok(r.html.includes(`<link rel="canonical" href="${SITIO}/producto/algodon-bolsa-50-g">`));
});

test('no pisa la página de otro producto, no lleva a uno oculto y no repite', () => {
  const existentes = new Set(['/producto/vick-tarrito-50-g', '/producto/vick-44-jbe-120-ml']);
  assert.deepEqual(
    redirecciones(
      [
        ['Vick 44 Jbe 120ml', 'Vick Tarrito 50G.'], // la vieja es hoy otro producto
        ['Producto Oculto', 'Otro Oculto'], // la nueva no tiene página
        ['Vick Tarrito 50 G', 'Vick Tarrito 50G.'], // misma dirección: se corrigió un espacio
      ],
      existentes,
      SITIO,
    ),
    [],
  );
  assert.equal(
    redirecciones([['VIEJO', 'Vick Tarrito 50G.'], ['Viejo', 'Vick 44 Jbe 120ml']], existentes, SITIO).length,
    1,
  );
});

test('el nombre va escapado', () => {
  const [r] = redirecciones([['VIEJO', 'Crema <b>Rara</b> & Fina']], new Set(['/producto/crema-b-rara-b-fina']), SITIO);
  assert.ok(!r.html.includes('<b>'));
  assert.ok(r.html.includes('&lt;b&gt;'));
});
