/* El bot en marcha: recibe de Meta lo que escribe el cliente, le contesta y
 * guarda por dónde va la conversación. La conversación en sí está en bot.js.
 *
 * Inactivo mientras falte alguna de las cuatro variables (backend/LEEME-bot.md):
 * /webhook/whatsapp da 404 y la API sigue como siempre. Nada de acá puede tumbar
 * el servidor: de él depende cada compilación del sitio.
 */
import { createHash, timingSafeEqual } from 'node:crypto';
import { DISCULPA, crearCatalogo, responder, sinCupo } from './bot.js';
import { consulta } from './db.js';
import { PUEDE_PUBLICAR, pedirCompilacion } from './publicar.js';
import { cuerpoDeMensaje, firmaValida, mensajesDe } from './whatsapp.js';

const {
  WHATSAPP_TOKEN: TOKEN,
  WHATSAPP_PHONE_ID: NUMERO_ID,
  WHATSAPP_APP_SECRET: SECRETO,
  WHATSAPP_VERIFY_TOKEN: VERIFICACION,
  WHATSAPP_NUMERO: NUMERO = '',
} = process.env;

export const BOT_ACTIVO = Boolean(TOKEN && NUMERO_ID && SECRETO && VERIFICACION);

/* El número del bot, con código de país. Sin esto el bot contesta igual, pero el
   sitio no le manda a nadie: es para probarlo antes de abrirlo a la gente. */
const NUMERO_BOT = NUMERO.replace(/\D/g, '');

const API_META = 'https://graph.facebook.com/v26.0';
const HORA_MS = 60 * 60_000;

/* Desde octubre de 2026 Meta regala 1.000 mensajes por número y por mes y, sin
   forma de pago cargada, después no entrega ninguno: ni siquiera un aviso. Por eso
   los últimos 50 mandan a la farmacia en vez de atender, uno por cliente al día
   (con uno por mensaje, "hola", "hola?" y "hay alguien?" gastarían tres), y el
   sitio deja de mandar gente al bot. Al llegar a 1.000 el bot se calla hasta el
   mes siguiente. Si un día se carga una tarjeta, se sube este número. */
const CUPO_MES = 1000;
const AVISO_MES = CUPO_MES - 50;
/* Otro bot contestándole a este gastaría el cupo del mes en minutos.
   shortcut: se cuenta en memoria y un reinicio lo pone en cero; alcanza mientras
   el servicio sea uno solo. */
const MAX_POR_DIA = 40;

/* El mes en la hora de la farmacia; lo usa también el resumen del panel. */
export const MES_ACTUAL = "to_char(now() at time zone 'America/Tegucigalpa', 'YYYY-MM')";

/* ---------------------------------------------------------------------------
   El catálogo con precios, y lo que se guarda de cada conversación
--------------------------------------------------------------------------- */
let catalogo = null;
let cargado = 0;

/* Los precios cambian como mucho cada hora: los escribe el proceso de la PC de
   la farmacia. */
async function catalogoAlDia() {
  if (catalogo && Date.now() - cargado < HORA_MS) return catalogo;
  const { rows } = await consulta(
    `select p.nombre, pr.precio, pr.hay
       from productos p left join precios pr on pr.clave = p.clave
      where p.visible
      order by p.vendidas desc, p.nombre`,
  );
  catalogo = crearCatalogo(rows);
  cargado = Date.now();
  /* De paso se borra lo viejo: son nombres y direcciones de personas, y una
     conversación de ayer ya no sirve. */
  await consulta(`delete from conversaciones where actualizado < now() - interval '1 day'`);
  return catalogo;
}

async function estadoDe(cliente) {
  const { rows } = await consulta(
    `select estado from conversaciones where cliente = $1 and actualizado > now() - interval '1 day'`,
    [cliente],
  );
  return rows[0]?.estado ?? null;
}

async function guardar(cliente, estado) {
  if (!estado) {
    await consulta('delete from conversaciones where cliente = $1', [cliente]);
    return;
  }
  await consulta(
    `insert into conversaciones (cliente, estado) values ($1, $2)
     on conflict (cliente) do update set estado = excluded.estado, actualizado = now()`,
    [cliente, estado],
  );
}

async function enviadosEsteMes() {
  const { rows } = await consulta(`select enviados from mensajes_bot where mes = ${MES_ACTUAL}`);
  return rows[0]?.enviados ?? 0;
}

async function contar(cuantos) {
  await consulta(
    `insert into mensajes_bot (mes, enviados) values (${MES_ACTUAL}, $1)
     on conflict (mes) do update set enviados = mensajes_bot.enviados + excluded.enviados`,
    [cuantos],
  );
}

/* ---------------------------------------------------------------------------
   A qué número manda el sitio a la gente
--------------------------------------------------------------------------- */

/* Lo pregunta el sitio al compilar (/api/catalogo). null es el de la farmacia. */
export async function whatsappDelSitio() {
  if (!BOT_ACTIVO || !NUMERO_BOT) return null;
  return (await enviadosEsteMes()) < AVISO_MES ? NUMERO_BOT : null;
}

/* Llegó al aviso: el sitio tiene que compilar otra vez para enterarse. La vuelta
   al bot, el mes siguiente, la pide una tarea programada (LEEME-bot.md).
   shortcut: se recuerda en memoria y un reinicio pide una compilación de más, que
   no cuesta nada; a cambio, si Vercel falla, lo vuelve a intentar con el próximo
   mensaje. */
let sitioAvisado = false;

function avisarAlSitio(enviados) {
  if (enviados < AVISO_MES) {
    sitioAvisado = false;
    return;
  }
  if (sitioAvisado || !NUMERO_BOT || !PUEDE_PUBLICAR) return;
  sitioAvisado = true;
  /* Sin esperarlo: el cliente no tiene por qué pagar lo que tarde Vercel. */
  pedirCompilacion()
    .then(({ ok, detalle }) => {
      sitioAvisado = ok;
      console.log(`  bot: ${ok ? 'pedí' : 'no pude pedir'} que el sitio pase a la farmacia (${detalle})`);
    })
    .catch((error) => {
      sitioAvisado = false;
      console.error(`  bot: ${error.message}`);
    });
}

/* ---------------------------------------------------------------------------
   Contestar
--------------------------------------------------------------------------- */
async function llamarMeta(cuerpo) {
  const respuesta = await fetch(`${API_META}/${NUMERO_ID}/messages`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cuerpo),
    signal: AbortSignal.timeout(20_000),
  });
  if (respuesta.ok) return;
  /* Solo el código y el motivo: el cuerpo que se mandó lleva datos del cliente. */
  const { error } = await respuesta.json().catch(() => ({}));
  throw new Error(`Meta respondió ${respuesta.status}: ${error?.code ?? ''} ${error?.message ?? ''}`);
}

async function mandar(cliente, mensaje) {
  try {
    await llamarMeta(cuerpoDeMensaje(cliente, mensaje));
  } catch (error) {
    if (!mensaje.url) throw error;
    /* Sin ese botón no le llega el pedido a la farmacia: si Meta lo rechaza (un
       enlace demasiado largo, por ejemplo), va el mismo enlace como texto. */
    console.error(`  bot: el botón no salió, va como texto. ${error.message}`);
    await llamarMeta(cuerpoDeMensaje(cliente, { texto: `${mensaje.texto}\n${mensaje.url}` }));
  }
}

const porCliente = new Map();
const yaAvisados = new Set();
let diaContado = '';

function pasoElTopeDelDia(cliente) {
  const hoy = new Date().toDateString();
  if (hoy !== diaContado) {
    porCliente.clear();
    yaAvisados.clear();
    diaContado = hoy;
  }
  const cuenta = (porCliente.get(cliente) ?? 0) + 1;
  porCliente.set(cliente, cuenta);
  return cuenta > MAX_POR_DIA;
}

async function atender({ cliente, texto, ubicacion }) {
  const enviados = await enviadosEsteMes();
  avisarAlSitio(enviados);
  if (enviados >= CUPO_MES) {
    console.warn('  bot: se acabó el cupo del mes, no contesto');
    return;
  }
  if (pasoElTopeDelDia(cliente)) return;
  const avisar = enviados >= AVISO_MES;
  if (avisar && yaAvisados.has(cliente)) return;

  const guardado = await estadoDe(cliente);
  const { estado, mensajes } = avisar
    ? sinCupo(guardado, texto)
    : responder(guardado, { texto, ubicacion }, await catalogoAlDia());

  /* Primero se manda y después se guarda: si Meta falla, el cliente vuelve a
     escribir lo mismo y sigue en el mismo paso. */
  for (const mensaje of mensajes) await mandar(cliente, mensaje);
  if (mensajes.length) await contar(mensajes.length);
  if (avisar) yaAvisados.add(cliente);
  await guardar(cliente, estado);
}

/* De a uno: dos mensajes seguidos del mismo cliente no pueden leer el mismo
   estado. shortcut: hay un solo servicio y poco tráfico; con más de una
   instancia haría falta un candado en la base. */
let cola = Promise.resolve();

function encolar(mensaje) {
  cola = cola
    .then(() => atender(mensaje))
    .catch(async (error) => {
      console.error(`  bot: ${error.message}`);
      await mandar(mensaje.cliente, DISCULPA).catch((otro) => console.error(`  bot: ${otro.message}`));
    });
}

/* Meta reintenta si no recibe un 200 a tiempo (pasa cuando Render está
   despertando), así que el mismo mensaje puede llegar dos veces. */
const vistos = new Set();

function esRepetido(id) {
  if (vistos.has(id)) return true;
  if (vistos.size > 1000) vistos.clear();
  vistos.add(id);
  return false;
}

/* ---------------------------------------------------------------------------
   La ruta
--------------------------------------------------------------------------- */
async function leerCrudo(req) {
  const trozos = [];
  let largo = 0;
  for await (const trozo of req) {
    largo += trozo.length;
    /* Meta dice hasta 3 MB por aviso. */
    if (largo > 3_500_000) return null;
    trozos.push(trozo);
  }
  return Buffer.concat(trozos);
}

/* En tiempo constante: el token de verificación es una contraseña. */
function mismoTexto(dado, esperado) {
  const huella = (texto) => createHash('sha256').update(String(texto ?? '')).digest();
  return Boolean(dado) && timingSafeEqual(huella(dado), huella(esperado));
}

export async function webhookWhatsApp(req, res, url) {
  /* Al configurar el webhook, Meta pide de vuelta el número que manda, si la
     contraseña coincide. */
  if (req.method === 'GET') {
    const correcto =
      url.searchParams.get('hub.mode') === 'subscribe' && mismoTexto(url.searchParams.get('hub.verify_token'), VERIFICACION);
    res.writeHead(correcto ? 200 : 403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end(correcto ? String(url.searchParams.get('hub.challenge') ?? '') : '');
  }
  if (req.method !== 'POST') {
    res.writeHead(405);
    return res.end();
  }

  const cuerpo = await leerCrudo(req);
  if (!cuerpo) {
    res.writeHead(413);
    return res.end();
  }
  if (!firmaValida(cuerpo, req.headers['x-hub-signature-256'], SECRETO)) {
    res.writeHead(401);
    return res.end();
  }

  /* Se contesta enseguida: si Meta no recibe el 200, lo vuelve a mandar. */
  res.writeHead(200);
  res.end();

  try {
    for (const mensaje of mensajesDe(JSON.parse(cuerpo.toString('utf8')))) {
      if (!esRepetido(mensaje.id)) encolar(mensaje);
    }
  } catch (error) {
    console.error(`  bot: aviso de Meta que no entiendo: ${error.message}`);
  }
}
