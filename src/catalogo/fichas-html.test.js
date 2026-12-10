/* Lo que cada página de producto le dice a Google del precio: `npm test`.
 * Con productos inventados: importa la regla, no el catálogo.
 */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { paginaGenericos, paginasDeComponentes, paginasDeFichas, paginasDeNecesidades } from './fichas-html.js';
import { rutaProducto } from './rutas.js';

/* Lo sella vite.config.js al compilar; acá no hay compilación. */
globalThis.__FOTOS_DISPONIBLES__ = [];

/* [nombre, categoría, miniatura, nota, agotado, hay, precio] */
const productos = [
  ['Tartarosal x 1 Sobre', 0, null, null, false, true, 5],
  ['Kemicol Shampoo 120ml', 0, null, 'Shampoo con ketoconazol.\nFrasco de 120 ml.', true, false, 1496.5],
  ['Rivotril 2mg x 30 Tab.', 0, null, null, false, true, 300],
  ['Calmante x 30 Tab.', 0, null, 'Tabletas de clonazepam.', false, true, 300],
  ['Alcohol Isopropilico 480ml', 0, null, null, false, null, null],
];
const cabezas = Object.fromEntries(
  paginasDeFichas([{ nombre: 'Otros productos', cuenta: productos.length }], productos)
    .filter((pagina) => pagina.tipo === 'producto')
    .map((pagina) => [pagina.nombre, pagina.cabeza]),
);
const marcado = (nombre) =>
  JSON.parse(cabezas[nombre].match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'].find(
    (nodo) => nodo['@type'] === 'Product',
  );

test('"Avisame cuando llegue" solo en los que no hay', () => {
  const contenido = Object.fromEntries(
    paginasDeFichas([{ nombre: 'Otros productos', cuenta: productos.length }], productos)
      .filter((pagina) => pagina.tipo === 'producto')
      .map((pagina) => [pagina.nombre, pagina.contenido]),
  );
  assert.match(contenido['Kemicol Shampoo 120ml'], /Avisame cuando llegue/);
  assert.match(contenido['Kemicol Shampoo 120ml'], /Me%20avisan%20cuando%20les%20llegue%20Kemicol%20Shampoo%20120ml/);
  assert.doesNotMatch(contenido['Tartarosal x 1 Sobre'], /Avisame cuando llegue/);
});

test('con precio de a2: Product con su Offer, y el precio en la descripción', () => {
  const { offers, image } = marcado('Tartarosal x 1 Sobre');
  assert.deepEqual([offers.price, offers.priceCurrency], ['5.00', 'HNL']);
  assert.match(offers.availability, /InStock$/);
  assert.equal(image, undefined, 'sin foto propia no se inventa una imagen');
  assert.match(cabezas['Tartarosal x 1 Sobre'], /name="description" content="Precio de Tartarosal x 1 Sobre: L 5\.00\. Disponible en /);
  assert.match(cabezas['Tartarosal x 1 Sobre'], /<title>Tartarosal x 1 Sobre: precio L 5\.00 en Tegucigalpa, Honduras — /);

  const kemicol = marcado('Kemicol Shampoo 120ml');
  assert.equal(kemicol.offers.price, '1496.50', 'sin la coma de los miles');
  assert.match(kemicol.offers.availability, /OutOfStock$/);
  assert.equal(kemicol.description, 'Shampoo con ketoconazol. Frasco de 120 ml.');
  assert.match(cabezas['Kemicol Shampoo 120ml'], /L 1,496\.50\. Por ahora no disponible en /);
});

test('sin precio, o controlado: ni Product ni el precio en la descripción', () => {
  for (const nombre of ['Rivotril 2mg x 30 Tab.', 'Calmante x 30 Tab.', 'Alcohol Isopropilico 480ml']) {
    assert.equal(marcado(nombre), undefined, nombre);
    assert.match(cabezas[nombre], /name="description" content="[^"]*preguntá el precio/, nombre);
    assert.doesNotMatch(cabezas[nombre], /content="[^"]*L 300/, nombre);
    assert.match(cabezas[nombre], /<title>[^<]*: precio en Tegucigalpa/, nombre);
  }
});

test('la página de cada necesidad: sus productos, sin agotados ni controlados', () => {
  const lista = [
    ['Metformina Denk 850mg x 30 Tab.', 0, null, null, false, true, 120],
    ['Glucometro Accu-Chek Instant', 0, null, null, true, false, 900],
    ['Losartan Calox 50mg x 30 Tab.', 0, null, null, false, null, null],
    ['Calmante x 30 Tab.', 0, null, 'Tabletas de clonazepam y losartán.', false, true, 300],
    ['Tartarosal x 1 Sobre', 0, null, null, false, true, 5],
  ];
  const paginas = paginasDeNecesidades([{ nombre: 'Otros productos', cuenta: lista.length }], lista);
  assert.deepEqual(
    paginas.map((pagina) => [pagina.ruta, pagina.cuantos]),
    [
      ['/para/diabetes', 1],
      ['/para/presion-y-corazon', 1],
    ],
    'una necesidad sin productos no tiene página, y el agotado y el controlado no cuentan',
  );
  const [diabetes, corazon] = paginas;
  assert.ok(diabetes.contenido.includes(`<a href="${rutaProducto('Metformina Denk 850mg x 30 Tab.')}"`));
  assert.ok(!diabetes.contenido.includes('Glucometro'), 'el agotado no va');
  assert.ok(!corazon.contenido.includes('Calmante'), 'el controlado no va aunque nombre losartán');
  assert.ok(diabetes.contenido.includes('href="/para/presion-y-corazon"'), 'enlaza a las otras necesidades');
  assert.match(diabetes.cabeza, /<title>Medicamentos para la diabetes: precios en Tegucigalpa, Honduras — /);
});

test('cada producto enlaza a la página de su necesidad, también si no hay', () => {
  const lista = [
    ['Metformina Denk 850mg x 30 Tab.', 0, null, null, false, true, 120],
    ['Glucometro Accu-Chek Instant', 0, null, null, true, false, 900],
    ['Losartan Calox 50mg x 30 Tab.', 0, null, null, false, null, null],
    ['Calmante x 30 Tab.', 0, null, 'Tabletas de clonazepam y losartán.', false, true, 300],
    ['Tartarosal x 1 Sobre', 0, null, null, false, true, 5],
  ];
  const paginas = paginasDeFichas([{ nombre: 'Otros productos', cuenta: lista.length }], lista);
  const de = (nombre) => paginas.find((pagina) => pagina.nombre === nombre && pagina.tipo === 'producto').contenido;
  assert.ok(de('Metformina Denk 850mg x 30 Tab.').includes('<a href="/para/diabetes">'));
  assert.ok(de('Glucometro Accu-Chek Instant').includes('<a href="/para/diabetes">'), 'el que no hay, más que nunca');
  assert.ok(!de('Calmante x 30 Tab.').includes('class="ficha-para"'), 'el controlado no');
  assert.ok(!de('Tartarosal x 1 Sobre').includes('class="ficha-para"'));
  const categoria = paginas.find((pagina) => pagina.tipo === 'categoria').contenido;
  assert.ok(categoria.includes('href="/para/presion-y-corazon"'), 'la categoría enlaza a las necesidades');
});

test('/genericos: cada grupo de "Mismo componente", del más barato al más caro, y nada de controlados', async () => {
  const { paginaGenericos } = await import('./fichas-html.js');
  const categorias = [{ nombre: 'Tabletas y cápsulas', cuenta: 5 }];
  const inventados = [
    ['Glucofage 850mg x 30 Tab.', 0, null, 'Tabletas de metformina 850 mg.', false, true, 250],
    ['Metformina ASOL 850mg x 1 Tab. Uni.', 0, null, null, false, true, 3],
    ['Metformina MK 500mg x 1 Tab. Uni.', 0, null, null, false, true, 2],
    ['Rivotril 2mg x 30 Tab.', 0, null, 'Tabletas de clonazepam 2 mg.', false, true, 300],
    ['Clonazepam ASOL 2mg x 1 Tab.', 0, null, null, false, true, 5],
  ];
  const pagina = paginaGenericos(categorias, inventados);
  assert.equal(pagina.ruta, '/genericos');
  assert.equal(pagina.grupos, 1, 'la de 500 mg va sola y el clonazepam es controlado');
  assert.equal(pagina.cuantos, 2);
  assert.equal((pagina.contenido.match(/class="cat-item"/g) ?? []).length, 2);
  assert.match(pagina.contenido, /Metformina 850 mg/);
  assert.ok(pagina.contenido.indexOf('Metformina ASOL') < pagina.contenido.indexOf('Glucofage'), 'el más barato primero');
  assert.doesNotMatch(pagina.contenido, /Rivotril|Clonazepam/);
  const producto = paginasDeFichas(categorias, inventados).find((p) => p.nombre === 'Glucofage 850mg x 30 Tab.');
  assert.match(producto.contenido, /<a href="\/genericos">/);
});

test('el buscador de cada categoría trae, escondidos, los enlaces a las necesidades y a los genéricos', () => {
  const categorias = [{ nombre: 'Tabletas y cápsulas', cuenta: 2 }];
  const inventados = [
    ['Metformina ASOL 850mg x 1 Tab. Uni.', 0, null, null, false, true, 3],
    ['Glucofage 850mg x 30 Tab.', 0, null, 'Tabletas de metformina 850 mg.', false, true, 250],
  ];
  const categoria = paginasDeFichas(categorias, inventados).find((p) => p.tipo === 'categoria');
  assert.match(categoria.contenido, /<nav class="vit-categorias cat-sugerencias"[^>]* hidden>/);
  assert.match(categoria.contenido, /<a href="\/para\/diabetes" data-claves="[^"]*\bAZUCAR\b[^"]*" hidden>/);
  assert.match(categoria.contenido, /<a href="\/genericos" data-claves="GENERICO GENERICOS" hidden>/);
});

test('si no hay, la alternativa con el mismo componente que sí hay va debajo de los botones', () => {
  const categorias = [{ nombre: 'Tabletas y cápsulas', cuenta: 3 }];
  const inventados = [
    ['Viagra 100mg x 1 Tab.', 0, null, 'Tabletas de sildenafil 100 mg.', true, false, 280],
    ['Sildenafil Finlay 100mg x 1 Tab. Uni.', 0, null, null, false, true, 42],
    ['Sildenafil MK 100mg x 2 Tab.', 0, null, null, true, false, 60],
  ];
  const paginas = paginasDeFichas(categorias, inventados);
  const viagra = paginas.find((p) => p.nombre === 'Viagra 100mg x 1 Tab.').contenido;
  assert.match(viagra, /<p class="ficha-alternativa">[^<]*<a href="\/producto\/sildenafil-finlay-100-mg-x-1-tab-uni">Sildenafil Finlay 100mg x 1 Tab\. Uni\.<\/a> \(L 42\.00\)/);
  const finlay = paginas.find((p) => p.nombre === 'Sildenafil Finlay 100mg x 1 Tab. Uni.').contenido;
  assert.doesNotMatch(finlay, /ficha-alternativa/, 'el que hay no la lleva');
});

test('/componente/…: lo que lleva el principio activo, sin controlados ni anticonceptivos, y lo que hay primero', () => {
  const categorias = [
    { nombre: 'Tabletas y cápsulas', cuenta: 10 },
    { nombre: 'Jarabes', cuenta: 1 },
  ];
  const inventados = [
    ['Glucofage 850mg x 30 Tab.', 0, null, 'Tabletas de metformina 850 mg.', true, false, 250],
    ['Metformina ASOL 850mg x 1 Tab. Uni.', 0, null, null, false, true, 3],
    ['Janumet 50/1000 x 28 Tab.', 0, null, 'Tabletas de sitagliptina y metformina.', false, true, 900],
    ['Calmante x 30 Tab.', 0, null, 'Tabletas de clonazepam y metformina.', false, true, 300],
    ['Panadol x 1 Tab.', 0, null, 'Tabletas de acetaminofén y cafeína.', false, true, 2],
    ['Panadol Extra x 1 Tab.', 0, null, 'Tabletas de acetaminofén y cafeína.', false, true, 3],
    ['Cafiaspirina x 1 Tab.', 0, null, 'Tabletas de ácido acetilsalicílico y cafeína.', false, true, 2],
    ['Tempra Jbe 120ml', 1, null, 'Jarabe de paracetamol.', false, true, 150],
    ['Acido Folico MK x 1 Tab.', 0, null, null, false, true, 1],
    ['Acido Folico ASOL x 100 Tab.', 0, null, null, false, true, 60],
    ['Femiplus x 28 Tab.', 0, null, 'Tabletas de etinilestradiol, levonorgestrel y ácido fólico.', false, true, 200],
  ];
  const paginas = paginasDeComponentes(categorias, inventados);
  assert.deepEqual(
    paginas.map((pagina) => [pagina.ruta, pagina.cuantos]),
    [
      ['/componente/acetaminofen', 3],
      ['/componente/metformina', 3],
    ],
    'la cafeína solo acompaña, el ácido fólico sin el anticonceptivo no llega a tres y el controlado no cuenta',
  );
  const [acetaminofen, metformina] = paginas;
  assert.match(metformina.cabeza, /<title>Metformina: precios en Tegucigalpa, Honduras — /);
  assert.match(metformina.cabeza, /desde L 3\.00/, 'el más barato de los que hay');
  assert.ok(!metformina.contenido.includes('Calmante'), 'el controlado no va');
  assert.ok(metformina.contenido.indexOf('Janumet') < metformina.contenido.indexOf('Glucofage'), 'lo que hay, primero');
  assert.match(acetaminofen.contenido, /acetaminofén \(paracetamol\)/, 'dice sus otros nombres');

  const fichas = paginasDeFichas(categorias, inventados);
  const de = (nombre) => fichas.find((pagina) => pagina.tipo === 'producto' && pagina.nombre === nombre).contenido;
  assert.match(de('Glucofage 850mg x 30 Tab.'), /<a href="\/componente\/metformina">Todo con metformina<\/a>/);
  assert.match(de('Janumet 50/1000 x 28 Tab.'), /<a href="\/componente\/metformina">/);
  assert.doesNotMatch(de('Calmante x 30 Tab.'), /\/componente\//, 'el controlado no la enlaza');
  assert.doesNotMatch(de('Femiplus x 28 Tab.'), /\/componente\//);
  assert.match(paginaGenericos(categorias, inventados).contenido, /<a href="\/componente\/acetaminofen">Acetaminofén<\/a>/);
});

test('la nota de varios renglones lleva "¿Qué es y para qué sirve…?" con el nombre que ella usa', () => {
  const contenido = Object.fromEntries(
    paginasDeFichas([{ nombre: 'Otros productos', cuenta: productos.length }], productos)
      .filter((pagina) => pagina.tipo === 'producto')
      .map((pagina) => [pagina.nombre, pagina.contenido]),
  );
  assert.match(contenido['Kemicol Shampoo 120ml'], /<h2 class="ficha-nota-titulo">¿Qué es y para qué sirve Kemicol\?<\/h2>/);
  assert.doesNotMatch(contenido['Calmante x 30 Tab.'], /ficha-nota-titulo/, 'una nota de un renglón no lleva título');
  assert.doesNotMatch(contenido['Tartarosal x 1 Sobre'], /ficha-nota-titulo/);
});
