/* El bot de pedidos: la conversación con el cliente.
 *
 * QUÉ HACE Y QUÉ NO
 * Busca el producto, dice el precio, anota cantidades, pide el nombre y dónde
 * entregar, saca el total y le pasa el pedido a la farmacia. No sabe de dónde
 * salen los precios (los deja en la tabla `precios` el proceso de la PC de la
 * farmacia) ni cómo se manda un mensaje (atencion.js).
 *
 * Sin IA, a propósito: no cuesta nada y no puede inventar. Es información de
 * salud, y lo que no sea buscar un producto por su nombre lo contesta una
 * persona.
 *
 * La entrega a la farmacia es un botón con el pedido ya escrito, que el cliente
 * le manda al WhatsApp de siempre. Escribirle desde acá al colaborador pediría
 * una plantilla paga de Meta; así no cuesta nada y la conversación sigue donde
 * ya la atienden.
 *
 * Sin base ni red, para poder probarlo (bot.test.js).
 */
import { armarConsulta, coincide, crearCorrector } from './busqueda.js';
import { normalizar } from './normalizar.js';

/* El 3282-8249, el WhatsApp que atiende la gente de la farmacia. Es
   NEGOCIO.telefono de src/data/negocio.js, que Render no ve: bot.test.js los
   compara. */
export const NUMERO_FARMACIA = '50432828249';

const OPCIONES = 5;
const MAX_CANTIDAD = 99;
/* El botón lleva el pedido entero escrito en su enlace: no puede crecer sin fin. */
const MAX_PRODUCTOS = 25;
/* Meta permite 20 caracteres en un botón. */
const BOTON_PEDIDO = 'Enviar a la farmacia';
const BOTON_PERSONA = 'Chat con la farmacia';

/* NEGOCIO.horario, NEGOCIO.direccion y su enlace de Maps; también los compara
   bot.test.js. */
export const HORARIO = 'de lunes a sábado de 8:00 a.m. a 7:00 p.m. y el domingo de 8:00 a.m. a 2:00 p.m.';
export const DIRECCION = 'Avenida Gutemberg, calle principal, frente a banco de Occidente, Barrio Guanacaste, Tegucigalpa';
export const MAPA = 'https://www.google.com/maps/search/?api=1&query=14.1061231%2C-87.1993166&query_place_id=ChIJtzEnbnCjb48RNfKx-dlHFsM';
const PIDE_PERSONA = 'Para una consulta de salud o para hablar con una persona, escribí *persona*.';

/* Lo que se pregunta de la farmacia y no de un producto. */
export const CONSULTAS_DEL_LOCAL = [
  [/\b(HORA|HORARIO|ABREN|ABIERTO|ABIERTA|CIERRAN)\b/, `Atendemos ${HORARIO}.`],
  [/\b(DONDE|DIRECCION|UBICACION|UBICADOS|QUEDAN)\b/, `Estamos en ${DIRECCION}.\n${MAPA}`],
  [
    /\b(DOMICILIO|DELIVERY|ENVIO|ENVIOS|ENTREGAS|LLEVAN)\b/,
    'Sí, llevamos el pedido a domicilio. Escribime el producto y al final me decís dónde entregarlo; la cobertura y el costo del envío te los confirma la farmacia.',
  ],
];

/* ---------------------------------------------------------------------------
   El catálogo que recibe el bot
--------------------------------------------------------------------------- */

/**
 * @param {{nombre: string, precio: string|number|null, hay: boolean|null}[]} filas
 *   en el orden en que se muestran, lo más vendido primero. Sin precio si a2 no
 *   tiene ese producto. Un precio en 0 tampoco es un precio: a2 tiene fichas
 *   muertas con todo en 0, y decir "L. 0.00" sería peor que no decir nada.
 */
export function crearCatalogo(filas) {
  const items = filas.map(({ nombre, precio, hay }) => {
    const clave = normalizar(nombre);
    return {
      nombre,
      clave,
      palabras: ` ${clave} `,
      centavos: Number(precio) > 0 ? Math.round(Number(precio) * 100) : null,
      hay,
    };
  });
  const porClave = new Map(items.map((item) => [item.clave, item]));
  const encontrar = (texto) => {
    const consulta = armarConsulta(texto);
    return consulta.length ? items.filter((item) => coincide(item, consulta)) : [];
  };

  /* Se arma la primera vez que algo da cero, igual que en el sitio. */
  let corregir = null;
  return {
    porNombre: (nombre) => porClave.get(normalizar(nombre)),
    buscar(texto) {
      const encontrados = encontrar(texto);
      if (encontrados.length) return { encontrados };
      corregir ??= crearCorrector(items.map((item) => item.nombre));
      const corregida = corregir(texto);
      if (!corregida) return { encontrados };
      return { encontrados: encontrar(corregida), corregida: corregida.toLocaleLowerCase('es') };
    },
  };
}

/* ---------------------------------------------------------------------------
   Cómo se escribe cada cosa
--------------------------------------------------------------------------- */

/* En centavos y enteros, para que 3 x 19.99 dé 59.97 y no 59.970000000000006. */
function lempiras(centavos) {
  const [enteros, decimales] = (centavos / 100).toFixed(2).split('.');
  return `L. ${enteros.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}.${decimales}`;
}

function precioDe({ centavos, hay }) {
  const precio = centavos == null ? 'precio por confirmar' : lempiras(centavos);
  return hay === false ? `${precio}, posiblemente agotado` : precio;
}

function renglon({ nombre, centavos, cantidad }) {
  const subtotal = centavos == null ? 'precio por confirmar' : lempiras(centavos * cantidad);
  return `${cantidad} x ${nombre}: ${subtotal}`;
}

/* Vacío si no hay ningún precio: "Total: L. 0.00" se leería como gratis. */
function lineaTotal(carrito) {
  const suma = carrito.reduce((total, item) => total + (item.centavos ?? 0) * item.cantidad, 0);
  if (!suma) return '';
  return carrito.some((item) => item.centavos == null)
    ? `Total sin lo que falta por confirmar: ${lempiras(suma)}`
    : `Total: ${lempiras(suma)}`;
}

const unir = (...renglones) => renglones.filter((linea) => linea !== null).join('\n');

function resumenCarrito(carrito) {
  const total = lineaTotal(carrito);
  return unir(...carrito.map((item, i) => `${i + 1}. ${renglon(item)}`), total || null);
}

/* wa.me con el mensaje ya escrito, para el botón. */
const enlace = (mensaje) => `https://wa.me/${NUMERO_FARMACIA}?text=${encodeURIComponent(mensaje)}`;

/* ---------------------------------------------------------------------------
   Cómo se lee lo que escribe el cliente
--------------------------------------------------------------------------- */

/* Lo que rodea al nombre del producto en una frase. busqueda.js ya ignora
   "para", "de" y "la", pero en el sitio se escribe un nombre y acá se escribe
   "hola buenas, tienen acetaminofen?", y como cada palabra tiene que aparecer
   en el nombre, eso daba cero. */
const RELLENO = new Set([
  'ALGO', 'CUANTO', 'CUESTA', 'CUESTAN', 'DAME', 'DEME', 'DISCULPA', 'DISCULPE', 'FAVOR', 'GRACIAS', 'HAY', 'HOLA', 'ME',
  'MUCHAS', 'NECESITO', 'OCUPO', 'OK', 'PORFA', 'PORFAVOR', 'PRECIO', 'QUE', 'QUIERO', 'QUISIERA', 'REGALA', 'REGALAN',
  'REGALE', 'SALE', 'SI', 'TENDRA', 'TENDRAN', 'TENES', 'TIENE', 'TIENEN', 'USTEDES', 'VALE', 'VENDE', 'VENDEN',
]);

/* "Noche" no va en la lista: "Panadol Noche" es un producto. Solo el saludo. */
export function sinRelleno(texto) {
  return normalizar(texto)
    .replace(/\bBUEN(AS|OS)?( (DIAS?|TARDES?|NOCHES?))?\b/g, ' ')
    .split(' ')
    .filter((palabra) => palabra && !RELLENO.has(palabra))
    .join(' ');
}

/* Una pregunta de salud no se busca: la contesta una persona. Lo prueba contra
   el catálogo real src/catalogo/buscar.test.js: ningún producto dice esto. */
export const PREGUNTA_DE_SALUD =
  /\b(DUELE|DUELEN|DOLOR|RECOMIENDA|RECOMIENDAN|RECOMIENDAS|SIRVE|SIRVEN|RECETA|ALERGICO|ALERGICA|EMBARAZADA|TOMAR|TOMO|PARA QUE|QUE (ME|LE|PUEDO))\b/;
const PIDE_HUMANO = /\b(PERSONA|HUMANO|ASESOR|ASESORA|ALGUIEN)\b/;
const TERMINA = /^(LISTO|LISTA|YA|YA ES TODO|ES TODO|SERIA TODO|SOLO ESO|ESO ES TODO|NADA MAS|NO|TERMINAR)$/;
const CANCELA = /^(CANCELAR|CANCELA|BORRAR|BORRA|EMPEZAR DE NUEVO)$/;
const AGRADECE = /^(MUCHAS )?GRACIAS\b|^OK\b/;

const EN_LETRAS = { UN: 1, UNA: 1, UNO: 1, DOS: 2, TRES: 3, CUATRO: 4, CINCO: 5, SEIS: 6, SIETE: 7, OCHO: 8, NUEVE: 9, DIEZ: 10 };

/* "2", "dos", "2 cajas", "quiero 3". Con más palabras ya es otro producto. */
function leerCantidad(texto) {
  const [primera, ...resto] = sinRelleno(texto).split(' ');
  if (resto.length > 1) return null;
  const cantidad = EN_LETRAS[primera] ?? (/^\d+$/.test(primera) ? Number(primera) : null);
  return cantidad >= 1 && cantidad <= MAX_CANTIDAD ? cantidad : null;
}

/* Lo que manda el catálogo del sitio ya trae los nombres exactos
   (mensajeProducto y mensajeLista en src/data/negocio.js; bot.test.js prueba
   que se sigan entendiendo). Desde el 22 de noviembre de 2026 la lista del
   sitio lleva cantidades: "- 2 x Nombre" (ningún nombre del catálogo empieza
   así; uno solo va sin el "1 x"). */
function nombresDelSitio(texto) {
  return texto
    .split('\n')
    .filter((linea) => linea.startsWith('- '))
    .map((linea) => {
      const renglon = linea.slice(2).trim();
      const con = renglon.match(/^(\d{1,2}) x (.+)$/);
      return con
        ? { nombre: con[2].trim(), cantidad: Math.min(Math.max(Number(con[1]), 1), MAX_CANTIDAD) }
        : { nombre: renglon, cantidad: 1 };
    });
}

/* ---------------------------------------------------------------------------
   La conversación
--------------------------------------------------------------------------- */

function sumar(carrito, { nombre, centavos }, cantidad) {
  const ya = carrito.some((item) => item.nombre === nombre);
  if (!ya) return [...carrito, { nombre, centavos, cantidad }];
  return carrito.map((item) =>
    item.nombre === nombre ? { ...item, cantidad: Math.min(item.cantidad + cantidad, MAX_CANTIDAD) } : item,
  );
}

function aPersona(estado, texto, consulta) {
  const lleva = estado.carrito.length ? `\nEsto es lo que llevo:\n${estado.carrito.map((i) => `- ${renglon(i)}`).join('\n')}` : '';
  return {
    estado,
    mensajes: [{ texto, boton: BOTON_PERSONA, url: enlace(`Hola, vengo del asistente. ${consulta}${lleva}`) }],
  };
}

/* Para cuando algo falla: que nadie se quede hablándole a la pared. */
export const DISCULPA = {
  texto: 'Ahorita no puedo atenderte. Escribile a la farmacia y te responden por ahí:',
  boton: BOTON_PERSONA,
  url: enlace('Hola, quiero hacer una consulta.'),
};

/* Se acabó el cupo del mes y el bot no sigue: el botón lleva lo anotado y lo que
   acaba de preguntar, para que no tenga que escribirlo otra vez. Si está dando su
   nombre, su dirección o una cantidad, lo que escribió no es una pregunta. */
export function sinCupo(guardado, texto) {
  const estado = guardado ?? { paso: 'buscar', carrito: [] };
  const escrito = estado.paso === 'nombre' || estado.paso === 'entrega' ? '' : (texto ?? '').trim().slice(0, 1000);
  let consulta = estado.carrito.length ? 'Quiero hacer un pedido.' : 'Quiero hacer una consulta.';
  if (/\D/.test(escrito)) consulta = `Tengo una consulta: ${escrito}`;
  return { ...aPersona(estado, DISCULPA.texto, consulta), estado: null };
}

function mostrarCarrito(estado, carrito, encabezado) {
  return {
    estado: { ...estado, paso: 'buscar', carrito, opciones: undefined, elegido: undefined },
    mensajes: [
      {
        texto: `${encabezado} Tu pedido va así:\n${resumenCarrito(carrito)}\n\nEscribí otro producto, o *listo* para terminar.\nPara cambiar una cantidad, escribí el número del renglón y la cantidad nueva: *1 x 3*. Con *1 x 0* se quita.`,
      },
    ],
  };
}

function preguntarCantidad(estado, producto) {
  const { nombre, centavos } = producto;
  return {
    estado: { ...estado, paso: 'cantidad', elegido: { nombre, centavos }, opciones: undefined },
    mensajes: [{ texto: `${nombre}: ${precioDe(producto)}.\n¿Cuántos querés?` }],
  };
}

function mostrarOpciones(estado, escrito, { encontrados, corregida }) {
  if (!encontrados.length) {
    return aPersona(
      { ...estado, paso: 'buscar' },
      `No encontré «${escrito}» entre los productos. Puede estar con otro nombre: probá escribirlo distinto, un producto por mensaje. Si es otra cosa, te responden en la farmacia:`,
      `Pregunté "${escrito}" y no me supo responder.`,
    );
  }
  const opciones = encontrados.slice(0, OPCIONES);
  const mas = encontrados.length - opciones.length;
  return {
    estado: { ...estado, paso: 'elegir', opciones: opciones.map(({ nombre, centavos, hay }) => ({ nombre, centavos, hay })) },
    mensajes: [
      {
        texto: unir(
          corregida ? `No encontré «${escrito}». Te muestro lo que hay de «${corregida}»:` : 'Esto es lo que encontré:',
          ...opciones.map((producto, i) => `${i + 1}. ${producto.nombre}: ${precioDe(producto)}`),
          mas ? `Y ${mas} más. Si no está, escribí también la presentación, por ejemplo jarabe o 500 mg.` : null,
          '',
          'Respondé con el número del que querés.',
        ),
      },
    ],
  };
}

function cerrar({ carrito, nombre }, lugar) {
  const total = lineaTotal(carrito) || null;
  return {
    estado: null,
    mensajes: [
      {
        texto: unir(
          `Gracias, ${nombre}. Este es tu pedido:`,
          ...carrito.map(renglon),
          total,
          lugar ? `Entrega: ${lugar}` : 'Lo recogés en la farmacia.',
          '',
          `La farmacia te confirma ${lugar ? 'si hay todo, el total y el envío' : 'si hay todo y el total'}.`,
        ),
      },
      {
        texto: `Falta un paso: tocá el botón y mandá el mensaje que ya va escrito. Así le llega tu pedido a la farmacia y te contestan por ahí. Si algo lleva receta, te la piden ahí mismo.\n\nAtienden ${HORARIO}`,
        boton: BOTON_PEDIDO,
        url: enlace(
          unir(
            `Hola, soy ${nombre}. Quiero hacer este pedido:`,
            ...carrito.map((item) => `- ${renglon(item)}`),
            total,
            lugar ? `Entrega en: ${lugar}` : 'Paso a recogerlo a la farmacia.',
          ),
        ),
      },
    ],
  };
}

/**
 * @param {object|null} guardado  el estado que devolvió la vez anterior, o null
 * @param {{texto?: string, ubicacion?: string}} mensaje  sin ninguno de los dos es una foto, un audio o un documento
 * @param {ReturnType<typeof crearCatalogo>} catalogo
 * @returns {{estado: object|null, mensajes: {texto: string, boton?: string, url?: string}[]}}
 *   con `estado` en null, la conversación terminó y no hay nada que guardar
 */
export function responder(guardado, { texto: crudo, ubicacion }, catalogo) {
  const estado = guardado ?? { paso: 'buscar', carrito: [] };
  const { paso, carrito } = estado;

  if (paso === 'entrega' && ubicacion) return cerrar(estado, ubicacion);

  const texto = crudo?.trim();
  if (!texto) {
    return aPersona(estado, 'Las fotos de recetas, los audios y la ubicación los ve una persona. Mandáselos a la farmacia:', 'Tengo una consulta.');
  }

  const clave = normalizar(texto);
  if (CANCELA.test(clave)) {
    return { estado: null, mensajes: [{ texto: 'Listo, borré tu pedido. Cuando querás, escribime otro producto.' }] };
  }
  if (clave === 'PERSONA') return aPersona(estado, 'Con gusto. Te atienden por acá:', 'Quiero hablar con una persona.');

  /* Estos dos pasos toman lo que venga, tal cual: es lo que el cliente dijo de
     sí mismo, y un nombre no se busca en el catálogo. */
  if (paso === 'nombre') {
    const nombre = texto.replace(/\s+/g, ' ').slice(0, 60);
    return {
      estado: { ...estado, paso: 'entrega', nombre },
      mensajes: [
        {
          texto: `Gracias, ${nombre}. ¿Dónde te lo llevamos? Escribí la dirección con alguna referencia o mandá tu ubicación.\nSi preferís pasar por la farmacia, escribí *recoger*.`,
        },
      ],
    };
  }
  if (paso === 'entrega') return cerrar(estado, /^(RECOGER|RECOJO|PASO)\b/.test(clave) ? null : texto.slice(0, 300));

  if (paso === 'elegir' && /^\d+$/.test(texto)) {
    const elegido = estado.opciones[Number(texto) - 1];
    if (elegido) return preguntarCantidad(estado, elegido);
    return { estado, mensajes: [{ texto: `Elegí un número de la lista, del 1 al ${estado.opciones.length}, o escribí otro producto.` }] };
  }
  if (paso === 'cantidad') {
    const cantidad = leerCantidad(texto);
    if (cantidad) {
      if (carrito.length >= MAX_PRODUCTOS) {
        return aPersona(estado, 'Tu pedido ya es largo para mí. Seguilo con la farmacia:', 'Quiero hacer un pedido.');
      }
      return mostrarCarrito(estado, sumar(carrito, estado.elegido, cantidad), 'Anotado.');
    }
    if (/^\d+$/.test(texto)) {
      return { estado, mensajes: [{ texto: `Puedo anotar de 1 a ${MAX_CANTIDAD}. ¿Cuántos querés?` }] };
    }
    /* Cualquier otra cosa es otro producto: no se traba preguntando lo mismo. */
  }

  /* De acá en adelante, el cliente está buscando. */
  const cambio = texto.match(/^(\d{1,2})\s*[xX*]\s*(\d{1,2})$/);
  if (cambio && carrito[Number(cambio[1]) - 1]) {
    const i = Number(cambio[1]) - 1;
    const cuantos = Number(cambio[2]);
    const nuevo = cuantos ? carrito.map((item, j) => (j === i ? { ...item, cantidad: cuantos } : item)) : carrito.filter((_, j) => j !== i);
    if (nuevo.length) return mostrarCarrito(estado, nuevo, cuantos ? 'Cambiado.' : 'Lo quité.');
    return { estado: { paso: 'buscar', carrito: [] }, mensajes: [{ texto: 'Lo quité y tu pedido quedó vacío. Escribime otro producto.' }] };
  }

  const delSitio = nombresDelSitio(texto);
  /* Uno solo y sin cantidad (el botón de la página de un producto): se pregunta cuántos. */
  if (delSitio.length === 1 && delSitio[0].cantidad === 1) {
    return preguntarCantidad(estado, catalogo.porNombre(delSitio[0].nombre) ?? { nombre: delSitio[0].nombre, centavos: null });
  }
  if (delSitio.length) {
    if (carrito.length + delSitio.length > MAX_PRODUCTOS) {
      return aPersona(estado, 'Esa lista es larga para mí. Mandásela a la farmacia:', 'Quiero hacer un pedido con varios productos.');
    }
    const nuevo = delSitio.reduce(
      (lleva, { nombre, cantidad }) => sumar(lleva, catalogo.porNombre(nombre) ?? { nombre, centavos: null }, cantidad),
      carrito,
    );
    return mostrarCarrito(estado, nuevo, delSitio.every(({ cantidad }) => cantidad === 1) ? 'Te anoté uno de cada uno.' : 'Te anoté tu lista.');
  }

  if (PIDE_HUMANO.test(clave)) return aPersona(estado, 'Con gusto. Te atienden por acá:', 'Quiero hablar con una persona.');
  if (PREGUNTA_DE_SALUD.test(clave)) {
    return aPersona(estado, 'Eso te lo tiene que contestar una persona de la farmacia. Escribiles por acá:', `Tengo una consulta: ${texto.slice(0, 300)}`);
  }
  const delLocal = CONSULTAS_DEL_LOCAL.find(([pregunta]) => pregunta.test(clave));
  if (delLocal) return { estado, mensajes: [{ texto: delLocal[1] }] };

  const pedido = sinRelleno(texto.slice(0, 200));
  if (TERMINA.test(pedido)) {
    if (!carrito.length) return { estado, mensajes: [{ texto: 'Todavía no anotaste nada. Escribime el nombre de un producto.' }] };
    const total = lineaTotal(carrito) || null;
    return {
      estado: { ...estado, paso: 'nombre', opciones: undefined, elegido: undefined },
      mensajes: [{ texto: unir(total, '¿A nombre de quién va el pedido?') }],
    };
  }

  if (pedido.length < 3) {
    if (carrito.length) return mostrarCarrito(estado, carrito, 'Seguimos.');
    if (AGRADECE.test(clave)) return { estado: guardado, mensajes: [] };
    return {
      estado,
      mensajes: [
        {
          texto: `¡Hola! Soy el asistente automático de Farmacia San Karlos.\n\nEscribime el nombre de un producto y te digo el precio. Cuando tengás todo, te ayudo a dejar listo el pedido para la farmacia.\n\n${PIDE_PERSONA}`,
        },
      ],
    };
  }

  const respuesta = mostrarOpciones(estado, texto.slice(0, 80), catalogo.buscar(pedido));
  /* La primera vez dice quién es: nadie tiene que creer que le contesta una persona. */
  if (!guardado) {
    respuesta.mensajes[0].texto = `Soy el asistente automático de Farmacia San Karlos. ${PIDE_PERSONA}\n\n${respuesta.mensajes[0].texto}`;
  }
  return respuesta;
}
