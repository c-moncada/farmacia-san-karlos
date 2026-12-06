// "Mismo componente" (equivalentes.js), con productos inventados: qué se junta y,
// sobre todo, qué no, porque un equivalente equivocado en una página de salud es
// peor que ninguno. node --test.
import test from 'node:test';
import assert from 'node:assert/strict';
import { dosisDe, equivalentesPorProducto } from './equivalentes.js';

const CATEGORIAS = [{ nombre: 'Tabletas y cápsulas' }, { nombre: 'Inyectables' }, { nombre: 'Cremas, ungüentos y geles' }, { nombre: 'Otros productos' }];
const p = (nombre, cat, nota = null, precio = null, hay = true) => [nombre, cat, null, nota, false, hay, precio];

const PRODUCTOS = [
  p('Metformina ASOL 850mg x 1 Tab. Uni.', 0, 'Antidiabético oral en tableta de metformina 850 mg.', 3),
  p('Glisulin 850mg x 30 Tab.', 0, 'Glisulin 850 mg, tabletas de metformina, de Merck. Caja de 30.', 262),
  p('Metformina MK 850mg x 30 Tab.', 0, null, null),
  p('Metformina Denk 500mg x 30 Tab.', 0, null, 308), // otra dosis
  p('Glisulin XR 850mg x 30 Tab.', 0, 'tabletas de metformina de liberación prolongada', 628), // prolongada
  p('Dolo Plus x 1 Tab.', 0, 'Diclofenaco 50 mg con vitaminas B1, B6 y B12.', 20), // lleva algo más
  p('Diclofenac ASOL 50mg x 1 Tab.', 0, null, 3),
  p('Tramadol 50mg x 1 Cap.', 0, null, 9), // controlado
  p('Tramal 50mg x 1 Cap.', 0, 'Tramal, cápsula de tramadol 50 mg.', 30),
  p('Gentamicina A-160 x 3 Viales', 1, 'Gentamicina inyectable de 80 mg por ml.', 152), // concentración
  p('Gentamicina Andi. 80mg x Vial Uni.', 1, null, 32),
  p('Ketoconazol MK Crema 30G.', 2, null, 156), // el tubo no es una dosis
  p('Kemicol Crema 30G.', 2, 'Kemicol crema, ketoconazol, tubo de 30 g.', 256),
  p('Diclofenac Gel 50mg', 3, null, 10), // "Otros productos": la categoría no dice la forma
  p('Diclofenaco Otro 50mg', 3, null, 12),
];

const mapa = equivalentesPorProducto(CATEGORIAS, PRODUCTOS);

test('junta el mismo componente, la misma dosis y la misma forma, del más barato al más caro', () => {
  const metformina = mapa.get('Glisulin 850mg x 30 Tab.');
  assert.equal(metformina.titulo, 'metformina 850 mg');
  assert.deepEqual(metformina.otros.map(([n]) => n), ['Metformina ASOL 850mg x 1 Tab. Uni.', 'Metformina MK 850mg x 30 Tab.']);
  assert.deepEqual(mapa.get('Metformina MK 850mg x 30 Tab.').otros.map(([n]) => n), ['Metformina ASOL 850mg x 1 Tab. Uni.', 'Glisulin 850mg x 30 Tab.']);
});

test('los que faltan van al final, aunque sean más baratos', () => {
  const grupo = equivalentesPorProducto(CATEGORIAS, [
    p('Metformina ASOL 850mg x 1 Tab. Uni.', 0, null, 3, false),
    p('Glisulin 850mg x 30 Tab.', 0, 'Tabletas de metformina 850 mg.', 262),
    p('Metformina MK 850mg x 30 Tab.', 0, null, 248),
  ]).get('Glisulin 850mg x 30 Tab.');
  assert.deepEqual(grupo.otros.map(([n]) => n), ['Metformina MK 850mg x 30 Tab.', 'Metformina ASOL 850mg x 1 Tab. Uni.']);
});

test('no junta: otra dosis, liberación prolongada, algo más en la fórmula, controlados, concentraciones, envases ni "Otros"', () => {
  for (const nombre of [
    'Metformina Denk 500mg x 30 Tab.',
    'Glisulin XR 850mg x 30 Tab.',
    'Dolo Plus x 1 Tab.',
    'Diclofenac ASOL 50mg x 1 Tab.',
    'Tramadol 50mg x 1 Cap.',
    'Tramal 50mg x 1 Cap.',
    'Gentamicina A-160 x 3 Viales',
    'Gentamicina Andi. 80mg x Vial Uni.',
    'Ketoconazol MK Crema 30G.',
    'Kemicol Crema 30G.',
    'Diclofenac Gel 50mg',
  ]) {
    assert.equal(mapa.has(nombre), false, nombre);
  }
});

test('la tobramicina con dexametasona es una combinación, y "ciprofloxacino" es ciprofloxacina (6 de diciembre de 2026)', () => {
  const m = equivalentesPorProducto([{ nombre: 'Gotas y colirios' }, { nombre: 'Tabletas y cápsulas' }], [
    p('Tobradex Colirio 5 ml', 0, 'Tobradex, suspensión para los ojos de tobramicina 0,3 % y dexametasona 0,1 %.'),
    p('Todex Colirio 5ml', 0, 'Todex, suspensión para los ojos de tobramicina 0,3 % y dexametasona 0,1 %.'),
    p('Ciproxina 500mg x 1 Tab. Uni.', 1, 'Ciproxina 500 mg, tableta de ciprofloxacino, de Bayer.'),
    p('Ciprofloxacina ASOL 500mg x 1 Tab.', 1),
  ]);
  assert.equal(m.get('Tobradex Colirio 5 ml').titulo, 'tobramicina y dexametasona, en la misma dosis');
  assert.equal(m.get('Ciproxina 500mg x 1 Tab. Uni.').titulo, 'ciprofloxacina 500 mg');
});

test('la dosis: gramos, concentraciones y el peso del envase', () => {
  assert.deepEqual(dosisDe('Tinidazol 1G. x 4 Tab.'), { firma: '1000mg', legible: '1 g' });
  assert.deepEqual(dosisDe('ambroxol 15 mg por 5 ml'), { firma: '15mg/5ml', legible: '15 mg por 5 ml' });
  assert.deepEqual(dosisDe('Crema 30G.'), { firma: '', legible: '' });
  assert.deepEqual(dosisDe('Betametasona 0,05 %'), { firma: '0.05%', legible: '0,05 %' });
  assert.deepEqual(dosisDe('levotiroxina sódica 100 microgramos'), { firma: '100mcg', legible: '100 mcg' });
});

test('si el nombre dice "100mg" y la nota "100 microgramos", el título dice la de la nota', () => {
  const nota = 'Eutirox 100, tabletas de levotiroxina sódica 100 microgramos, de Merck.';
  const grupo = equivalentesPorProducto(CATEGORIAS, [p('Eutirox 100mg x 50 Tab.', 0, nota, 450), p('Eutirox 100mg x 1 Tab. Uni.', 0, nota, 10)]).get('Eutirox 100mg x 50 Tab.');
  assert.equal(grupo.titulo, 'levotiroxina 100 mcg');
});

test('activosDe: lo que la nota dice y el nombre no, para el buscador', async () => {
  const { activosDe } = await import('./activos.js');
  assert.deepEqual(activosDe('Diflucan 150mg x 1 Cap.', 'Diflucan 150 mg, cápsula de fluconazol, de Pfizer.\nPara los hongos.'), ['FLUCONAZOL']);
  assert.deepEqual(activosDe('Fluconazol Calox 150mg x 1 Cap', 'Cápsula de fluconazol 150 mg.'), [], 'si el nombre ya lo dice, no se repite');
  assert.deepEqual(activosDe('Viagra 100mg x 1 Tab.', null), []);
  assert.deepEqual(activosDe('Panadol Ultra x 1 Sobre', 'Panadol Ultra, sobre de acetaminofén 1 g con cafeína.'), ['ACETAMINOFEN', 'PARACETAMOL', 'CAFEINA']);
  assert.deepEqual(activosDe('Rebasin 2mg x 30 Tab.', 'Rebasin 2 mg, tabletas de clonazepam, de Karnel.'), ['CLONAZEPAM'], 'también los que solo son del buscador');
  assert.deepEqual(activosDe('X', 'Primer renglón sin nada.\nSegundo renglón con fluconazol.'), [], 'solo el primer renglón, la composición');
});
