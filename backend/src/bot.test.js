/* `npm test` en backend/. La conversación con un catálogo inventado; contra el
 * catálogo real, src/catalogo/buscar.test.js. */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { NEGOCIO, mensajeLista, mensajeProducto } from '../../src/data/negocio.js';
import { DIRECCION, DISCULPA, HORARIO, MAPA, NUMERO_FARMACIA, crearCatalogo, responder, sinCupo } from './bot.js';

const CATALOGO = crearCatalogo([
  { nombre: 'Acetaminofen 500 mg x 1 Tab. Uni.', precio: '2.00', hay: true },
  { nombre: 'Acetaminofen Jbe 120ml', precio: '45.50', hay: true },
  { nombre: 'Omeprazol 20 mg x 1 Cap.', precio: '19.99', hay: false },
  { nombre: 'Panadol Noche x 1 Caja', precio: '1234.50', hay: true },
  { nombre: 'Pedialyte Coco 500ml', precio: null, hay: null },
  { nombre: 'Naipes x 1 Caja', precio: '0.00', hay: false },
]);

/* Le escribe al bot una cosa tras otra. El estado pasa por JSON, como en la base. */
function conversar(...entradas) {
  let estado = null;
  let ultima;
  for (const entrada of entradas) {
    ultima = responder(estado, typeof entrada === 'string' ? { texto: entrada } : entrada, CATALOGO);
    estado = ultima.estado && JSON.parse(JSON.stringify(ultima.estado));
  }
  return { ...ultima, estado };
}
const texto = (respuesta) => respuesta.mensajes.map((m) => m.texto).join('\n');
const escrito = (mensaje) => new URL(mensaje.url).searchParams.get('text');

test('un pedido completo: busca, corrige, suma, pide los datos y saca el total', () => {
  const r = conversar(
    'Hola buenas tardes, tienen acetaminofen?',
    '2',
    '3',
    'omeprasol',
    '1',
    'dos',
    'listo',
    'Ana Pérez',
    'Col. Kennedy, bloque 3',
  );
  assert.equal(r.estado, null, 'terminó: no se guarda nada');
  assert.match(r.mensajes[0].texto, /Total: L\. 176\.48/);
  assert.ok(r.mensajes[1].url.startsWith(`https://wa.me/${NUMERO_FARMACIA}?text=`));
  assert.equal(
    escrito(r.mensajes[1]),
    [
      'Hola, soy Ana Pérez. Quiero hacer este pedido:',
      '- 3 x Acetaminofen Jbe 120ml: L. 136.50',
      '- 2 x Omeprazol 20 mg x 1 Cap.: L. 39.98',
      'Total: L. 176.48',
      'Entrega en: Col. Kennedy, bloque 3',
    ].join('\n'),
  );
});

test('la primera respuesta dice que es un asistente y cómo llegar a una persona', () => {
  const primera = conversar('omeprazol');
  assert.match(primera.mensajes[0].texto, /asistente automático/);
  assert.match(primera.mensajes[0].texto, /\*persona\*/);
  assert.doesNotMatch(conversar('omeprazol', 'acetaminofen').mensajes[0].texto, /asistente automático/);
});

test('las cuentas van en centavos y con la coma de los miles', () => {
  assert.match(texto(conversar('omeprazol', '1', '3')), /L\. 59\.97/);
  assert.match(texto(conversar('panadol noche', '1', '2')), /L\. 2,469\.00/);
});

test('sin precio no se inventa uno, y un precio en 0 no es un precio', () => {
  const opciones = texto(conversar('naipes'));
  assert.match(opciones, /precio por confirmar, posiblemente agotado/);
  assert.doesNotMatch(opciones, /L\. 0\.00/);

  const soloSinPrecio = conversar('pedialyte', '1', '2', 'listo');
  assert.doesNotMatch(texto(soloSinPrecio), /L\. 0\.00/);
  const final = conversar('pedialyte', '1', '2', 'listo', 'Ana', 'Kennedy');
  assert.doesNotMatch(escrito(final.mensajes[1]), /Total/);

  const mezcla = conversar('pedialyte', '1', '2', 'omeprazol', '1', '1', 'listo');
  assert.match(texto(mezcla), /Total sin lo que falta por confirmar: L\. 19\.99/);
});

test('lo posiblemente agotado se dice y se puede pedir igual', () => {
  const r = conversar('omeprazol');
  assert.match(texto(r), /L\. 19\.99, posiblemente agotado/);
  assert.equal(conversar('omeprazol', '1').estado.paso, 'cantidad');
});

test('el relleno se ignora, pero "noche" sigue siendo parte de un nombre', () => {
  assert.match(texto(conversar('cuanto cuesta el omeprazol por favor')), /Omeprazol 20 mg/);
  assert.match(texto(conversar('me regala panadol noche')), /Panadol Noche/);
  assert.match(texto(conversar('buenas noches')), /Escribime el nombre de un producto/);
});

test('un agradecimiento sin pedido no gasta un mensaje', () => {
  assert.deepEqual(conversar('gracias').mensajes, []);
  assert.deepEqual(conversar('muchas gracias!').mensajes, []);
});

test('lo que no encuentra lo pasa a una persona, con lo que buscó', () => {
  const r = conversar('xilofono');
  assert.equal(r.mensajes[0].boton, 'Chat con la farmacia');
  assert.match(escrito(r.mensajes[0]), /Pregunté "xilofono"/);
});

test('contesta lo que se pregunta del local, sin perder lo anotado', () => {
  assert.match(texto(conversar('a que hora abren?')), /lunes a sábado/);
  assert.match(texto(conversar('donde quedan')), /Barrio Guanacaste/);
  assert.match(texto(conversar('tienen servicio a domicilio?')), /llevamos el pedido/);
  const r = conversar('omeprazol', '1', '2', 'a que hora cierran');
  assert.equal(r.estado.carrito.length, 1);
});

test('una pregunta de salud no se busca: la contesta una persona', () => {
  for (const pregunta of ['me duele la cabeza', 'para que sirve el omeprazol', 'que me recomienda para la gripe', 'omeprazol lleva receta?']) {
    const r = conversar(pregunta);
    assert.equal(r.mensajes[0].boton, 'Chat con la farmacia', pregunta);
    assert.doesNotMatch(r.mensajes[0].texto, /Omeprazol 20 mg/, pregunta);
  }
});

test('pedir una persona funciona en cualquier paso y lleva lo anotado', () => {
  const r = conversar('omeprazol', '1', '2', 'quiero hablar con alguien');
  assert.match(escrito(r.mensajes[0]), /2 x Omeprazol/);
  const enLaEntrega = conversar('omeprazol', '1', '2', 'listo', 'Ana', 'persona');
  assert.equal(enLaEntrega.mensajes[0].boton, 'Chat con la farmacia');
  assert.equal(enLaEntrega.estado.paso, 'entrega', 'si vuelve, sigue donde iba');
});

test('una foto o un audio van a una persona', () => {
  const r = conversar('omeprazol', '1', '2', {});
  assert.equal(r.mensajes[0].boton, 'Chat con la farmacia');
  assert.match(escrito(r.mensajes[0]), /2 x Omeprazol/);
});

test('la entrega puede ser una ubicación, o recoger en la farmacia', () => {
  const mapa = 'https://maps.google.com/?q=14.1,-87.2';
  const conMapa = conversar('omeprazol', '1', '1', 'listo', 'Ana', { ubicacion: mapa });
  assert.match(escrito(conMapa.mensajes[1]), /Entrega en: https:\/\/maps\.google\.com/);
  const recoger = conversar('omeprazol', '1', '1', 'listo', 'Ana', 'recoger');
  assert.match(escrito(recoger.mensajes[1]), /Paso a recogerlo/);
  assert.doesNotMatch(recoger.mensajes[0].texto, /envío/);
});

test('el nombre y la dirección se toman tal cual, sin buscarlos', () => {
  const r = conversar('omeprazol', '1', '1', 'listo', 'Omeprazol', 'listo');
  assert.equal(r.estado, null);
  assert.match(escrito(r.mensajes[1]), /soy Omeprazol/);
  assert.match(escrito(r.mensajes[1]), /Entrega en: listo/);
});

test('se puede cambiar una cantidad, quitar un renglón y cancelar', () => {
  const base = ['omeprazol', '1', '2', 'acetaminofen', '1', '1'];
  assert.match(texto(conversar(...base, '1 x 5')), /5 x Omeprazol/);
  const sinUno = conversar(...base, '1 x 0');
  assert.doesNotMatch(texto(sinUno), /Omeprazol/);
  assert.equal(sinUno.estado.carrito.length, 1);
  assert.deepEqual(conversar('omeprazol', '1', '2', '1 x 0').estado.carrito, []);
  assert.equal(conversar(...base, 'cancelar').estado, null);
});

test('un número fuera de la lista se vuelve a pedir, y otra palabra es otro producto', () => {
  assert.match(texto(conversar('acetaminofen', '9')), /del 1 al 2/);
  assert.match(texto(conversar('omeprazol', '1', '500')), /de 1 a 99/);
  assert.match(texto(conversar('omeprazol', '1', 'pedialyte')), /Pedialyte Coco/);
  assert.match(texto(conversar('listo')), /Todavía no anotaste nada/);
});

test('el mismo producto dos veces suma en un renglón', () => {
  const r = conversar('omeprazol', '1', '2', 'omeprazol', '1', '3');
  assert.equal(r.estado.carrito.length, 1);
  assert.equal(r.estado.carrito[0].cantidad, 5);
});

test('entiende lo que manda el catálogo del sitio', () => {
  const uno = conversar(mensajeProducto('Pedialyte Coco 500ml'));
  assert.equal(uno.estado.paso, 'cantidad');
  assert.match(texto(uno), /Pedialyte Coco 500ml: precio por confirmar/);

  const varios = conversar(mensajeLista(['Omeprazol 20 mg x 1 Cap.', 'Producto Renombrado 10ml']));
  assert.deepEqual(varios.estado.carrito, [
    { nombre: 'Omeprazol 20 mg x 1 Cap.', centavos: 1999, cantidad: 1 },
    { nombre: 'Producto Renombrado 10ml', centavos: null, cantidad: 1 },
  ]);

  // La lista con cantidades y el renglón del total (desde el 22 de noviembre de 2026).
  const conCantidades = conversar(
    mensajeLista([{ nombre: 'Omeprazol 20 mg x 1 Cap.', cantidad: 3 }, 'Producto Renombrado 10ml'], 'Total según la página: L 59.97'),
  );
  assert.deepEqual(conCantidades.estado.carrito, [
    { nombre: 'Omeprazol 20 mg x 1 Cap.', centavos: 1999, cantidad: 3 },
    { nombre: 'Producto Renombrado 10ml', centavos: null, cantidad: 1 },
  ]);
  assert.match(texto(conCantidades), /Te anoté tu lista/);

  // Uno solo con cantidad: va directo al pedido, sin preguntar cuántos.
  const unoConCantidad = conversar(mensajeLista([{ nombre: 'Omeprazol 20 mg x 1 Cap.', cantidad: 2 }]));
  assert.equal(unoConCantidad.estado.paso, 'buscar');
  assert.deepEqual(unoConCantidad.estado.carrito, [{ nombre: 'Omeprazol 20 mg x 1 Cap.', centavos: 1999, cantidad: 2 }]);
});

test('una lista demasiado larga va a una persona, y el enlace no crece sin fin', () => {
  const lista = Array.from({ length: 26 }, (_, i) => `Producto ${i}`);
  assert.equal(conversar(mensajeLista(lista)).mensajes[0].boton, 'Chat con la farmacia');
});

test('sin cupo: el botón lleva lo anotado y lo que preguntó, y la conversación termina', () => {
  const r = sinCupo(conversar('omeprazol', '1', '2').estado, 'tienen pedialyte?');
  assert.equal(r.estado, null);
  assert.equal(r.mensajes.length, 1);
  assert.equal(r.mensajes[0].texto, DISCULPA.texto);
  assert.equal(r.mensajes[0].boton, DISCULPA.boton);
  assert.equal(
    escrito(r.mensajes[0]),
    'Hola, vengo del asistente. Tengo una consulta: tienen pedialyte?\nEsto es lo que llevo:\n- 2 x Omeprazol 20 mg x 1 Cap.: L. 39.98',
  );

  const lista = sinCupo(null, mensajeLista(['Omeprazol 20 mg x 1 Cap.', 'Naipes x 1 Caja']));
  assert.match(escrito(lista.mensajes[0]), /- Omeprazol 20 mg x 1 Cap\.\n- Naipes x 1 Caja/);
  assert.match(escrito(sinCupo(null, undefined).mensajes[0]), /Quiero hacer una consulta\.$/);
});

test('sin cupo: una cantidad, un nombre o una dirección no son una pregunta', () => {
  for (const [estado, texto] of [
    [conversar('omeprazol', '1', '1', 'acetaminofen', '1').estado, '2'],
    [conversar('omeprazol', '1', '1', 'listo').estado, 'Ana Pérez'],
    [conversar('omeprazol', '1', '1', 'listo', 'Ana').estado, 'Col. Kennedy'],
  ]) {
    const pedido = escrito(sinCupo(estado, texto).mensajes[0]);
    assert.match(pedido, /Quiero hacer un pedido\.\nEsto es lo que llevo:\n- 1 x Omeprazol/, texto);
    assert.ok(!pedido.includes(`consulta: ${texto}`), texto);
  }
});

test('lo que tiene que coincidir con el sitio y con los límites de Meta', () => {
  assert.equal(NUMERO_FARMACIA, NEGOCIO.telefono.tel.replace(/\D/g, ''));
  /* Sin el número que sella la compilación, los botones del sitio van a la farmacia. */
  assert.equal(NEGOCIO.whatsapp.numero, NUMERO_FARMACIA);
  for (const [, horas] of NEGOCIO.horario.filas) assert.ok(HORARIO.includes(horas), horas);
  const { calle, referencia, barrio, ciudad } = NEGOCIO.direccion;
  assert.equal(DIRECCION, `${calle}, ${referencia}, ${barrio}, ${ciudad}`);
  assert.equal(MAPA, NEGOCIO.mapaBusqueda);

  const final = conversar('omeprazol', '1', '1', 'listo', 'Ana', 'Kennedy');
  for (const mensaje of [final.mensajes[1], DISCULPA, conversar('persona').mensajes[0], sinCupo(null, 'hola').mensajes[0]]) {
    assert.ok(mensaje.boton.length <= 20, mensaje.boton);
    assert.ok(mensaje.texto.length <= 1024, mensaje.texto);
  }
});
