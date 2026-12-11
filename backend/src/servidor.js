/* El backend del catálogo. Corre en Render; la base está en Neon.
 *
 * QUÉ HACE Y QUÉ NO
 * El sitio (Vercel) sigue siendo HTML estático pre-renderizado: Google tiene
 * que leer la dirección, el horario y los 2.860 productos sin ejecutar
 * JavaScript, y eso no cambia. Lo que cambia es de dónde salen los productos:
 * antes de un archivo generado desde un CSV, ahora de esta API. El sitio la
 * consulta UNA vez, al compilar (scripts/traer-catalogo.js del sitio), no en
 * cada visita. Si el plan gratis de Render está dormido, tarda un minuto en
 * despertar la compilación, no la página de un cliente.
 *
 *   GET  /api/catalogo          lo público: lo que el sitio escribe en su HTML
 *   GET  /admin                 el panel
 *   *    /api/admin/...         lo que usa el panel, con la clave
 *   POST /api/a2                precios y unidades desde la PC de la farmacia, con su clave
 *   *    /webhook/whatsapp      el bot (atencion.js), si tiene sus variables
 *
 * Sin framework: son una docena de rutas y la única dependencia es `pg`.
 */
import { createHash, timingSafeEqual } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { CLAVES_CON_ALIAS, filasDeA2, guardarDeA2 } from './a2.js';
import { VAPID, avisarLlegadas, esperanAviso, guardarAviso, validarAviso } from './avisos.js';
import { BOT_ACTIVO, MES_ACTUAL, webhookWhatsApp, whatsappDelSitio } from './atencion.js';
import { CATEGORIAS, SIN_CATEGORIA, categorizar, normalizar } from './categorias.js';
import { consulta, pool } from './db.js';
import { limpiarNota } from './notas.js';
import { PUEDE_PUBLICAR, pedirCompilacion } from './publicar.js';

const PUERTO = Number(process.env.PORT) || 3000;
const CLAVE = process.env.ADMIN_CLAVE ?? '';

if (CLAVE.length < 16) {
  console.error('\n  Falta ADMIN_CLAVE (16 caracteres o más). Sin eso el panel no tiene llave.\n');
  process.exit(1);
}

/* La de la PC de la farmacia (pc-farmacia/a2.ps1): aparte de la del panel, para
   que esa PC solo pueda escribir precios y unidades. Sin ella, /api/a2 no existe. */
const CLAVE_A2 = (process.env.A2_CLAVE ?? '').length >= 16 ? process.env.A2_CLAVE : '';

/* De dónde puede venir una foto y bajo qué licencia se publica. Las dos bases
   piden atribución (CC BY-SA), así que el sitio escribe estos créditos al pie
   del catálogo con lo que devuelve /api/catalogo. */
const FUENTES = {
  'Open Beauty Facts': {
    licencia: 'CC BY-SA 3.0',
    url: 'https://world.openbeautyfacts.org',
  },
  'Open Food Facts': {
    licencia: 'CC BY-SA 3.0',
    url: 'https://world.openfoodfacts.org',
  },
};

const orden = new Intl.Collator('es', { sensitivity: 'base' });

/* ---------------------------------------------------------------------------
   Respuestas
--------------------------------------------------------------------------- */
class Fallo extends Error {
  constructor(estado, mensaje) {
    super(mensaje);
    this.estado = estado;
  }
}

function json(res, estado, datos, extra = {}) {
  const cuerpo = JSON.stringify(datos);
  res.writeHead(estado, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extra,
  });
  res.end(cuerpo);
}

async function leerCuerpo(req, limite = 100_000) {
  let texto = '';
  for await (const trozo of req) {
    texto += trozo;
    if (texto.length > limite) throw new Fallo(413, 'El pedido es demasiado grande.');
  }
  if (!texto) return {};
  try {
    return JSON.parse(texto);
  } catch {
    throw new Fallo(400, 'El pedido no es JSON válido.');
  }
}

/* ---------------------------------------------------------------------------
   La llave del panel

   Una sola clave, en ADMIN_CLAVE (Render la genera sola al crear el servicio).
   Se compara en tiempo constante, y una IP que falla 10 veces queda afuera 15
   minutos: el panel es público en internet y la clave es lo único que lo
   protege.
--------------------------------------------------------------------------- */
const huellaClave = createHash('sha256').update(CLAVE).digest();
/* Cada tanto se borran las IP cuyo bloqueo ya venció: sin eso el registro
   crecía con cada IP que alguna vez falló, hasta reiniciar el servicio. */
function limpiarVencidos(registro) {
  const ahora = Date.now();
  for (const [ip, { hasta }] of registro) if (hasta <= ahora) registro.delete(ip);
}
setInterval(() => {
  limpiarVencidos(intentos);
  limpiarVencidos(avisosPorIp);
}, 5 * 60_000).unref();

/* "Avisame cuando llegue" es público: hasta 20 avisos por IP y por hora, para
   que nadie llene la tabla con suscripciones inventadas. */
const avisosPorIp = new Map();
function limitarAvisos(req) {
  const ip = ipDe(req);
  const ahora = Date.now();
  const registro = avisosPorIp.get(ip);
  const vigente = registro && registro.hasta > ahora;
  if (vigente && registro.cuenta >= 20) throw new Fallo(429, 'Demasiados avisos. Probá más tarde.');
  avisosPorIp.set(ip, vigente ? { ...registro, cuenta: registro.cuenta + 1 } : { cuenta: 1, hasta: ahora + 60 * 60_000 });
}

const huellaA2 = createHash('sha256').update(CLAVE_A2).digest();
const intentos = new Map();
const VENTANA_MS = 15 * 60_000;

/* La última dirección de X-Forwarded-For y no la primera: la primera la puede
   escribir cualquiera en su pedido, la última la agrega el proxy de Render. */
function ipDe(req) {
  const cadena = String(req.headers['x-forwarded-for'] ?? '').split(',');
  return (cadena.at(-1).trim() || req.socket.remoteAddress) ?? '';
}

function exigirClave(req, esperada = huellaClave) {
  const ip = ipDe(req);
  const ahora = Date.now();
  const registro = intentos.get(ip);
  if (registro && registro.hasta > ahora && registro.fallos >= 10) {
    throw new Fallo(429, 'Demasiados intentos. Probá de nuevo en 15 minutos.');
  }

  const dada = String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, '');
  const huella = createHash('sha256').update(dada).digest();
  if (dada && timingSafeEqual(huella, esperada)) {
    intentos.delete(ip);
    return;
  }

  const vigente = registro && registro.hasta > ahora;
  intentos.set(ip, { fallos: vigente ? registro.fallos + 1 : 1, hasta: ahora + VENTANA_MS });
  throw new Fallo(401, 'Clave incorrecta.');
}

/* ---------------------------------------------------------------------------
   Público: el catálogo que el sitio escribe en su HTML
--------------------------------------------------------------------------- */
/* Lo pesado de /api/catalogo, guardado unos minutos (11 de diciembre de 2026).
   Es público y sin clave: sin esto, cualquiera que lo pidiera en un bucle
   mantendría despierta la base y gastaría las horas gratis de Neon, y con la
   base suspendida se caen las compilaciones, el panel y el bot. Todo lo que
   escribe en la base desde acá (el panel, a2, "Publicar cambios") lo tira, así
   que la compilación que piden siempre lee lo de ahora. A qué número van los
   botones (`whatsapp`) se pregunta cada vez: cambia solo con el cupo del bot.
   Un cambio hecho directo en la base tarda como mucho CATALOGO_MS en verse. */
const CATALOGO_MS = 2 * 60_000;
let catalogoGuardado = null;

function olvidarCatalogo() {
  catalogoGuardado = null;
}

async function catalogo() {
  const ahora = Date.now();
  if (!catalogoGuardado || ahora - catalogoGuardado.desde > CATALOGO_MS) {
    const pedido = armarCatalogo();
    catalogoGuardado = { desde: ahora, pedido };
    /* Si falla, que el próximo pedido lo intente de nuevo. */
    pedido.catch(() => {
      if (catalogoGuardado?.pedido === pedido) catalogoGuardado = null;
    });
  }
  return { ...(await catalogoGuardado.pedido), whatsapp: await whatsappDelSitio() };
}

async function armarCatalogo() {
  /* De `precios`, si hay y el precio: la página muestra "Disponible" o "No
     disponible" y el precio desde el 8 de noviembre de 2026 (pedido del
     usuario). Los escribe la PC de la farmacia leyendo a2, cada hora. Cuántas
     unidades hay no sale de acá: este pedido es público y el usuario no
     quiere mostrarlas. */
  const { rows } = await consulta(
    `select p.nombre, p.categoria, p.vendidas, p.imagen_miniatura, p.imagen_fuente, p.nota,
            pr.hay, pr.precio
       from productos p left join precios pr on pr.clave = p.clave
      where p.visible`,
  );
  /* Lo que más se vende, primero; los empates (casi dos tercios no tienen
     ventas), en orden alfabético. Se manda el orden y no las ventas: este
     pedido es público y las cantidades no se publican. */
  rows.sort((a, b) => b.vendidas - a.vendidas || orden.compare(a.nombre, b.nombre));

  /* Categorías por cantidad de productos, "Otros productos" siempre al final:
     un chip de 11 productos arriba de uno de 807 solo alarga el camino. */
  const cuenta = new Map();
  for (const r of rows) cuenta.set(r.categoria, (cuenta.get(r.categoria) ?? 0) + 1);
  const nombres = [...cuenta.keys()]
    .filter((c) => c !== SIN_CATEGORIA)
    .sort((a, b) => cuenta.get(b) - cuenta.get(a));
  if (cuenta.has(SIN_CATEGORIA)) nombres.push(SIN_CATEGORIA);
  const indice = new Map(nombres.map((c, i) => [c, i]));

  const creditos = new Map();
  for (const r of rows) {
    if (r.imagen_miniatura) creditos.set(r.imagen_fuente, (creditos.get(r.imagen_fuente) ?? 0) + 1);
  }

  /* Los nombres viejos de los visibles: sus direcciones viejas llevan a la nueva. */
  const { rows: renombres } = await consulta(
    `select r.viejo, p.nombre from renombres r join productos p on p.id = r.producto_id
      where p.visible and r.viejo <> p.clave order by r.viejo`,
  );

  return {
    generado: new Date().toISOString(),
    /* A qué número van los botones de WhatsApp del sitio (null: al de la
       farmacia). Lo pone catalogo(), fuera de lo guardado. */
    whatsapp: null,
    total: rows.length,
    categorias: nombres.map((nombre, i) => ({
      nombre,
      cuenta: cuenta.get(nombre),
      /* El id de la sección en la página, para que #c0-tabletas-y-capsulas
         sea un enlace que se puede compartir. */
      ancla: `c${i}-${normalizar(nombre).toLowerCase().replace(/ /g, '-')}`,
    })),
    /* [nombre, índice de categoría, miniatura o null, nota o null, si hay
       (true o false) o null, precio o null], en orden de ventas. Si hay y el
       precio (el que paga el cliente, con ISV) son los de a2, que manda la PC
       de la farmacia; null, si a2 no lo tiene con ese nombre. Arreglos y no
       objetos: repetir las claves 2.860 veces no dice nada nuevo. */
    productos: rows.map((r) => [
      r.nombre,
      indice.get(r.categoria),
      r.imagen_miniatura ?? null,
      r.nota ?? null,
      r.hay ?? null,
      r.precio === null ? null : Number(r.precio),
    ]),
    creditos: [...creditos].map(([fuente, n]) => ({ fuente, cuenta: n, ...FUENTES[fuente] })),
    /* [clave vieja, nombre de hoy] (src/catalogo/renombres.js del sitio). */
    renombres: renombres.map((r) => [r.viejo, r.nombre]),
  };
}

/* ---------------------------------------------------------------------------
   Panel: productos
--------------------------------------------------------------------------- */
const POR_PAGINA = 50;

async function listarProductos(parametros) {
  const donde = [];
  const valores = [];
  const agregar = (condicion, valor) => {
    valores.push(valor);
    donde.push(condicion.replace('?', `$${valores.length}`));
  };

  /* Todas las palabras, en cualquier orden, sobre la clave normalizada: la
     misma lógica que el buscador del sitio. */
  const palabras = normalizar(parametros.get('q') ?? '').split(' ').filter(Boolean);
  if (palabras.length) agregar('clave like all(?)', palabras.map((p) => `%${p}%`));

  const categoria = parametros.get('categoria');
  if (categoria) agregar('categoria = ?', categoria);

  const visibilidad = parametros.get('visibilidad');
  if (visibilidad === 'visibles') donde.push('visible');
  if (visibilidad === 'ocultos') donde.push('not visible');

  const foto = parametros.get('foto');
  if (foto === 'con') donde.push('imagen_url is not null');
  if (foto === 'sin') donde.push('imagen_url is null');

  const filtro = donde.length ? `where ${donde.join(' and ')}` : '';
  const pagina = Math.max(1, Number(parametros.get('pagina')) || 1);

  const [{ rows }, { rows: total }] = await Promise.all([
    consulta(
      `select id, nombre, categoria, visible, imagen_miniatura, imagen_fuente, nota
         from productos ${filtro}
        order by clave
        limit ${POR_PAGINA} offset ${(pagina - 1) * POR_PAGINA}`,
      valores,
    ),
    consulta(`select count(*)::int as n from productos ${filtro}`, valores),
  ]);
  return { productos: rows, total: total[0].n, pagina, porPagina: POR_PAGINA };
}

function validarNombre(nombre) {
  const limpio = String(nombre ?? '').trim().replace(/\s+/g, ' ');
  if (!limpio) throw new Fallo(400, 'El nombre no puede quedar vacío.');
  if (limpio.length > 160) throw new Fallo(400, 'El nombre es demasiado largo.');
  return limpio;
}

function validarCategoria(categoria) {
  if (!CATEGORIAS.includes(categoria)) throw new Fallo(400, 'Esa categoría no existe.');
  return categoria;
}

/* Vacía queda en null: el producto vuelve a no tener nota. Las reglas (500
   caracteres, sin precios) están en notas.js, porque la carga desde el
   repositorio (scripts/migrar.js) tiene que cumplir las mismas. */
function validarNota(nota) {
  try {
    return limpiarNota(nota);
  } catch (error) {
    throw new Fallo(400, error.message);
  }
}

/* Postgres avisa con el código 23505 cuando la clave ya existe. */
function repetido(error) {
  if (error.code === '23505') throw new Fallo(409, 'Ya hay un producto con ese nombre.');
  throw error;
}

async function crearProducto(datos) {
  const nombre = validarNombre(datos.nombre);
  const categoria = datos.categoria ? validarCategoria(datos.categoria) : categorizar(nombre);
  const { rows } = await consulta(
    `insert into productos (nombre, clave, categoria) values ($1, $2, $3)
     returning id, nombre, categoria, visible, imagen_miniatura, imagen_fuente, nota`,
    [nombre, normalizar(nombre), categoria],
  ).catch(repetido);
  return rows[0];
}

async function editarProducto(id, datos) {
  const cambios = [];
  const valores = [];
  const poner = (columna, valor) => {
    valores.push(valor);
    cambios.push(`${columna} = $${valores.length}`);
  };

  if ('nombre' in datos) {
    const nombre = validarNombre(datos.nombre);
    poner('nombre', nombre);
    poner('clave', normalizar(nombre));
  }
  if ('categoria' in datos) poner('categoria', validarCategoria(datos.categoria));
  if ('visible' in datos) poner('visible', Boolean(datos.visible));
  if ('nota' in datos) poner('nota', validarNota(datos.nota));
  if (!cambios.length) throw new Fallo(400, 'No hay nada que cambiar.');
  /* La clave de antes, para que la dirección vieja lleve a la nueva. */
  const previo = 'nombre' in datos
    ? (await consulta('select clave from productos where id = $1', [id])).rows[0]
    : null;

  valores.push(id);
  const { rows } = await consulta(
    `update productos set ${cambios.join(', ')}, actualizado = now()
      where id = $${valores.length}
      returning id, nombre, categoria, visible, imagen_miniatura, imagen_fuente, nota`,
    valores,
  ).catch(repetido);
  if (!rows.length) throw new Fallo(404, 'Ese producto no existe.');
  const nueva = normalizar(rows[0].nombre);
  if (previo && previo.clave !== nueva) {
    /* Si el nombre nuevo es uno que tuvo antes, esa redirección sobra: sería la
       de su propia página. Si esto falla, el renombre ya está hecho: se avisa
       en el registro y el panel no muestra un error que no es. */
    await consulta(
      `with sobra as (delete from renombres where viejo = $2)
       insert into renombres (viejo, producto_id) values ($1, $3)
       on conflict (viejo) do update set producto_id = excluded.producto_id, creado = now()`,
      [previo.clave, nueva, id],
    ).catch((error) => console.error(`renombres: no se anotó "${previo.clave}": ${error.message}`));
  }
  return rows[0];
}

async function quitarFoto(id) {
  const { rowCount } = await consulta(
    `update productos set imagen_url = null, imagen_miniatura = null, imagen_fuente = null,
            imagen_pagina = null, actualizado = now()
      where id = $1`,
    [id],
  );
  if (!rowCount) throw new Fallo(404, 'Ese producto no existe.');
  return { ok: true };
}

/* ---------------------------------------------------------------------------
   Panel: revisión de fotos

   La cola son los productos sin foto que tienen candidatos pendientes, los
   más vendidos primero. Para cada uno se elige un candidato o "ninguna
   sirve"; nunca se publica una foto que nadie miró.
--------------------------------------------------------------------------- */
async function colaDeFotos(parametros) {
  const pagina = Math.min(1000, Math.max(1, Math.trunc(Number(parametros.get('pagina'))) || 1));
  const [{ rows }, { rows: total }] = await Promise.all([
    consulta(
      `select p.id, p.nombre, p.categoria,
              json_agg(json_build_object(
                'id', c.id, 'url', c.url, 'miniatura', c.miniatura, 'fuente', c.fuente,
                'pagina', c.pagina, 'titulo', c.titulo
              ) order by c.puntaje desc) as candidatos
         from productos p
         join candidatos c on c.producto_id = p.id and c.estado = 'pendiente'
        where p.imagen_url is null
        group by p.id
        order by p.vendidas desc, p.nombre
        limit 20 offset ${(pagina - 1) * 20}`,
    ),
    consulta(
      `select count(distinct p.id)::int as n
         from productos p
         join candidatos c on c.producto_id = p.id and c.estado = 'pendiente'
        where p.imagen_url is null`,
    ),
  ]);
  return { productos: rows, total: total[0].n, pagina };
}

async function decidirFoto(productoId, datos) {
  const cliente = await pool.connect();
  try {
    await cliente.query('begin');
    if (datos.candidato != null) {
      const { rows } = await cliente.query(
        `select * from candidatos where id = $1 and producto_id = $2`,
        [datos.candidato, productoId],
      );
      if (!rows.length) throw new Fallo(404, 'Ese candidato no es de este producto.');
      const c = rows[0];
      await cliente.query(
        `update productos set imagen_url = $1, imagen_miniatura = $2, imagen_fuente = $3,
                imagen_pagina = $4, actualizado = now()
          where id = $5`,
        [c.url, c.miniatura, c.fuente, c.pagina, productoId],
      );
      await cliente.query(`update candidatos set estado = 'aprobado' where id = $1`, [c.id]);
    }
    /* Lo que no se eligió queda rechazado, así no vuelve a la cola. */
    await cliente.query(
      `update candidatos set estado = 'rechazado'
        where producto_id = $1 and estado = 'pendiente'`,
      [productoId],
    );
    await cliente.query('commit');
    return { ok: true };
  } catch (error) {
    await cliente.query('rollback');
    throw error;
  } finally {
    cliente.release();
  }
}

/* ---------------------------------------------------------------------------
   Panel: resumen y publicar
--------------------------------------------------------------------------- */
async function resumen() {
  const { rows } = await consulta(`
    select
      (select count(*)::int from productos) as total,
      (select count(*)::int from productos where visible) as visibles,
      (select count(*)::int from productos where imagen_url is not null) as con_foto,
      (select count(distinct producto_id)::int from candidatos c
         join productos p on p.id = c.producto_id
        where c.estado = 'pendiente' and p.imagen_url is null) as fotos_por_revisar,
      (select max(actualizado) from productos) as ultimo_cambio,
      (select max(pedido) from publicaciones where ok) as ultima_publicacion,
      (select enviados from mensajes_bot where mes = ${MES_ACTUAL}) as mensajes_bot,
      (select count(distinct clave)::int from avisos) as esperan_aviso
  `);
  const r = rows[0];
  return {
    ...r,
    categorias: CATEGORIAS,
    sin_publicar: Boolean(
      r.ultimo_cambio && (!r.ultima_publicacion || r.ultimo_cambio > r.ultima_publicacion),
    ),
    puede_publicar: PUEDE_PUBLICAR,
  };
}

async function publicar() {
  if (!PUEDE_PUBLICAR) throw new Fallo(503, 'Falta VERCEL_DEPLOY_HOOK en el servidor.');
  const { ok, detalle } = await pedirCompilacion();
  if (!ok) throw new Fallo(502, `Vercel no aceptó el pedido (${detalle}).`);
  return { ok: true };
}

/* ---------------------------------------------------------------------------
   La PC de la farmacia: precios y unidades leídos de a2 (pc-farmacia/a2.ps1,
   y lo que hace con ellos, en a2.js)
--------------------------------------------------------------------------- */
async function recibirDeA2(cuerpo) {
  /* Los nombres de a2 de alias-a2.js que ya coinciden con un producto (lo
     renombraron en el panel como está en a2): esos van a su propio nombre. */
  const { rows: conProducto } = await consulta(
    'select clave from productos where clave = any($1::text[])',
    [CLAVES_CON_ALIAS],
  );
  let leido;
  try {
    leido = filasDeA2(cuerpo.productos, new Set(conProducto.map((fila) => fila.clave)));
  } catch (error) {
    throw new Fallo(400, error.message);
  }
  const { llegaron, ...guardado } = await guardarDeA2(leido.filas, consulta);
  /* Antes de pedir la compilación, que va a leer /api/catalogo. */
  olvidarCatalogo();
  /* "Avisame cuando llegue": a quien esperaba uno de los que volvieron a haber. */
  const avisados = await avisarLlegadas(llegaron, consulta).catch((error) => {
    console.error('avisos:', error.message);
    return 0;
  });
  /* El sitio es estático: lo nuevo se ve cuando Vercel vuelve a compilar.
     Solo si cambió algo que la página muestra: que un producto visible pase
     a haber o a no haber, o su precio. Vender una de cinco no publica nada.
     Cada compilación publica también lo que haya quedado sin publicar en el
     panel. */
  let publicado = null;
  if (guardado.enElSitio > 0 && PUEDE_PUBLICAR) publicado = (await pedirCompilacion()).ok;
  return {
    recibidos: cuerpo.productos.length,
    productos: leido.filas.length,
    descartados: leido.descartados,
    ...guardado,
    avisados,
    publicado,
  };
}

/* ---------------------------------------------------------------------------
   Rutas
--------------------------------------------------------------------------- */
const paginaAdmin = await readFile(new URL('./admin.html', import.meta.url), 'utf8');

const RUTAS = [
  ['GET', /^\/api\/admin\/resumen$/, () => resumen()],
  ['GET', /^\/api\/admin\/productos$/, ({ url }) => listarProductos(url.searchParams)],
  ['POST', /^\/api\/admin\/productos$/, ({ cuerpo }) => crearProducto(cuerpo)],
  ['PATCH', /^\/api\/admin\/productos\/(\d+)$/, ({ id, cuerpo }) => editarProducto(id, cuerpo)],
  ['DELETE', /^\/api\/admin\/productos\/(\d+)\/foto$/, ({ id }) => quitarFoto(id)],
  ['GET', /^\/api\/admin\/fotos$/, ({ url }) => colaDeFotos(url.searchParams)],
  ['POST', /^\/api\/admin\/fotos\/(\d+)$/, ({ id, cuerpo }) => decidirFoto(id, cuerpo)],
  ['POST', /^\/api\/admin\/publicar$/, () => publicar()],
  ['GET', /^\/api\/admin\/avisos$/, () => esperanAviso(consulta)],
];

const servidor = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  try {
    /* Sin tocar la base: Render pregunta acá todo el tiempo que el servicio está
       despierto y, si cada pregunta fuera una consulta, Neon no se dormiría
       nunca y gastaría sus 100 horas gratis del mes. `migrar` ya comprueba la
       base en cada arranque. */
    if (req.method === 'GET' && url.pathname === '/salud') {
      return json(res, 200, { ok: true });
    }

    if (BOT_ACTIVO && url.pathname === '/webhook/whatsapp') {
      return await webhookWhatsApp(req, res, url);
    }

    /* Público y sin clave. Lo lee el sitio al compilar, desde el servidor de
       Vercel; el CORS abierto es por si algún día se consulta desde otro
       lado, y no expone nada que no esté ya en el HTML publicado. */
    if (req.method === 'GET' && url.pathname === '/api/catalogo') {
      return json(res, 200, await catalogo(), { 'Access-Control-Allow-Origin': '*' });
    }

    /* "Avisame cuando llegue" (avisos.js): la página de un producto pide la
       clave pública y después guarda la suscripción del teléfono. Desde el
       navegador, y solo desde el sitio. */
    if (VAPID && url.pathname === '/api/avisos') {
      const cors = {
        'Access-Control-Allow-Origin': 'https://farmacia-san-karlos.vercel.app',
        'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Max-Age': '86400',
        Vary: 'Origin',
      };
      if (req.method === 'OPTIONS') {
        res.writeHead(204, cors);
        return res.end();
      }
      if (req.method === 'GET') return json(res, 200, { clavePublica: VAPID.publica }, cors);
      if (req.method === 'POST') {
        limitarAvisos(req);
        const aviso = validarAviso(await leerCuerpo(req, 4000));
        if (!aviso) return json(res, 400, { error: 'Aviso inválido.' }, cors);
        return json(res, 200, await guardarAviso(aviso, consulta), cors);
      }
    }

    /* Unas tres mil filas: no entran en los 100 KB del panel. */
    if (CLAVE_A2 && req.method === 'POST' && url.pathname === '/api/a2') {
      exigirClave(req, huellaA2);
      return json(res, 200, await recibirDeA2(await leerCuerpo(req, 2_000_000)));
    }

    if (req.method === 'GET' && (url.pathname === '/admin' || url.pathname === '/')) {
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'Content-Security-Policy':
          "default-src 'self'; img-src 'self' https: data:; style-src 'self' 'unsafe-inline'; " +
          "script-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'",
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer',
      });
      return res.end(paginaAdmin);
    }

    if (url.pathname.startsWith('/api/admin/')) {
      exigirClave(req);
      for (const [metodo, patron, manejar] of RUTAS) {
        const encontrado = req.method === metodo && url.pathname.match(patron);
        if (!encontrado) continue;
        const cuerpo = ['POST', 'PATCH'].includes(req.method) ? await leerCuerpo(req) : {};
        const id = encontrado[1] ? Number(encontrado[1]) : undefined;
        /* Lo que no es GET cambia la base (o publica): lo guardado del catálogo
           queda viejo. */
        if (req.method !== 'GET') olvidarCatalogo();
        const respuesta = await manejar({ url, cuerpo, id });
        if (req.method !== 'GET') olvidarCatalogo();
        return json(res, 200, respuesta);
      }
    }

    json(res, 404, { error: 'No existe.' });
  } catch (error) {
    if (error instanceof Fallo) return json(res, error.estado, { error: error.message });
    console.error(error);
    json(res, 500, { error: 'Algo falló en el servidor.' });
  }
});

servidor.listen(PUERTO, () => {
  console.log(`  api: escuchando en http://localhost:${PUERTO}`);
});
