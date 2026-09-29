/* Busca fotos candidatas para los productos del catálogo en bases abiertas.
 *
 *   npm run imagenes                  las categorías de consumo, los más vendidos primero
 *   npm run imagenes -- --limite 50   solo 50 productos
 *   npm run imagenes -- --todas       también tabletas, jarabes, inyectables...
 *
 * DE DÓNDE: Open Beauty Facts y Open Food Facts. Son bases colaborativas con
 * licencia libre (CC BY-SA): se pueden publicar con atribución, que el sitio
 * escribe al pie del catálogo. No se buscan fotos en Google ni en sitios de
 * fabricantes: esas tienen derechos de autor.
 *
 * NADA SE PUBLICA SOLO. Lo que se encuentra queda como candidato "pendiente"
 * y alguien lo aprueba o lo rechaza en el panel. Un medicamento con la foto de
 * otra presentación (otros mg, otro laboratorio) es peor que uno sin foto.
 *
 * RITMO: esas bases permiten 10 búsquedas por minuto. Se consultan las dos en
 * paralelo y se espera 6,5 s entre producto y producto, así que son unos 9
 * productos por minuto. Se puede cortar con Ctrl+C y retomar: cada producto
 * queda marcado como buscado.
 */
import { CATEGORIAS_CON_BUSQUEDA, normalizar } from '../src/categorias.js';
import { pool } from '../src/db.js';

const argumentos = process.argv.slice(2);
const todas = argumentos.includes('--todas');
const iLimite = argumentos.indexOf('--limite');
const limite = iLimite >= 0 ? Number(argumentos[iLimite + 1]) : null;

/* Identificarse es lo que piden esas bases a quien usa su API. */
const AGENTE = 'FarmaciaSanKarlos-Catalogo/1.0 (+https://farmacia-san-karlos.vercel.app)';
const PAUSA_MS = 6500;

/* Open Food Facts tiene dos buscadores y el viejo (/cgi/search.pl) responde
   503 casi siempre: ahí se usa el nuevo (search.openfoodfacts.org), que no
   devuelve la foto, y la foto se pide después a la ficha de cada candidato
   que pasó el filtro. Open Beauty Facts no tiene el nuevo y el viejo anda. */
const FUENTES = [
  {
    nombre: 'Open Beauty Facts',
    base: 'https://world.openbeautyfacts.org',
    buscar: (q) =>
      `https://world.openbeautyfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(q)}` +
      '&search_simple=1&action=process&json=1&page_size=8' +
      '&fields=code,product_name,brands,quantity,image_front_url,image_front_small_url',
    lista: (datos) => datos.products ?? [],
  },
  {
    nombre: 'Open Food Facts',
    base: 'https://world.openfoodfacts.org',
    buscar: (q) =>
      `https://search.openfoodfacts.org/search?q=${encodeURIComponent(q)}` +
      '&page_size=8&fields=code,product_name,brands,quantity',
    lista: (datos) =>
      (datos.hits ?? []).map((h) => ({
        ...h,
        brands: Array.isArray(h.brands) ? h.brands.join(', ') : h.brands,
      })),
    ficha: (codigo) =>
      `https://world.openfoodfacts.org/api/v2/product/${codigo}?fields=image_front_url,image_front_small_url`,
  },
];

/* Una fuente que falla cinco veces seguidas se deja de consultar por el
   resto de la corrida: esperar un minuto por producto a un servidor caído
   convierte una hora de trabajo en diez. */
const fallosSeguidos = new Map();

/* Palabras que no identifican al producto: presentaciones, unidades y
   abreviaturas del sistema de la farmacia ("x 1 Tab. Uni."). */
const RELLENO = new Set(
  `X UNI UND UNID UNIDAD UNIDADES ML MG G GR GRS KG LT LTS L OZ ONZ ONZA ONZAS CC MCG UI
   TAB TABS CAP CAPS JBE SUSP AMP FCO BOTE CAJA SOBRE SOBRES PAQ PAQUETE PQT DE DEL LA
   EL LOS LAS CON SIN PARA Y EN POR ECONO ECON G1 G2`.split(/\s+/),
);

function palabrasClave(nombre) {
  return normalizar(nombre)
    .split(' ')
    .filter((p) => p.length >= 3 && !/^\d/.test(p) && !RELLENO.has(p));
}

/* Qué tanto del nombre del producto aparece en el del candidato. */
function puntaje(palabras, candidato) {
  const suyas = new Set(normalizar(`${candidato.brands ?? ''} ${candidato.product_name ?? ''}`).split(' '));
  const comunes = palabras.filter((p) => suyas.has(p));
  return {
    valor: palabras.length ? comunes.length / palabras.length : 0,
    /* Dos palabras en común como mínimo (una, si el nombre tiene una sola) y
       alguna que no sea una sigla corta. Con una palabra suelta alcanzaba
       para que "Curitas Larga" encontrara "Semita Larga", que es un pan. */
    fuerte: comunes.length >= Math.min(2, palabras.length) && comunes.some((p) => p.length >= 4),
  };
}

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

/* Un pedido con un reintento. 429 es "más despacio": ahí sí se espera un
   minuto. Un 5xx o un corte se reintenta una vez a los 5 s y se da por
   perdido. Devuelve null si no hubo respuesta útil. */
async function pedir(url) {
  for (let intento = 0; intento < 2; intento++) {
    try {
      const respuesta = await fetch(url, {
        headers: { 'User-Agent': AGENTE },
        signal: AbortSignal.timeout(20_000),
      });
      if (respuesta.status === 429) {
        await dormir(60_000);
        continue;
      }
      if (respuesta.ok) return await respuesta.json();
    } catch {}
    await dormir(5_000);
  }
  return null;
}

async function buscarEn(fuente, palabras) {
  if ((fallosSeguidos.get(fuente.nombre) ?? 0) >= 5) return [];
  const datos = await pedir(fuente.buscar(palabras.join(' ')));
  if (!datos) {
    const fallos = (fallosSeguidos.get(fuente.nombre) ?? 0) + 1;
    fallosSeguidos.set(fuente.nombre, fallos);
    if (fallos === 5) console.log(`  imagenes: ${fuente.nombre} no responde, se deja de consultar`);
    return [];
  }
  fallosSeguidos.set(fuente.nombre, 0);

  /* El filtro va antes de pedir fichas: solo se piden las de candidatos que
     de verdad se parecen al producto. */
  const parecidos = fuente
    .lista(datos)
    .map((r) => ({ ...r, fuente, p: puntaje(palabras, r) }))
    /* La mitad de las palabras como mínimo: "Crema" sola coincide con medio
       catálogo de Open Beauty Facts. */
    .filter((r) => r.p.valor >= 0.5 && r.p.fuerte)
    .sort((a, b) => b.p.valor - a.p.valor)
    .slice(0, 4);

  if (fuente.ficha) {
    for (const r of parecidos) {
      const ficha = await pedir(fuente.ficha(r.code));
      Object.assign(r, ficha?.product ?? {});
    }
  }
  return parecidos.filter((r) => r.image_front_url && r.image_front_small_url);
}

const categorias = todas ? null : CATEGORIAS_CON_BUSQUEDA;
const { rows: productos } = await pool.query(
  `select id, nombre from productos
    where imagenes_buscadas is null and imagen_url is null and visible
      and ($1::text[] is null or categoria = any($1))
    order by vendidas desc, nombre
    ${limite ? `limit ${Math.floor(limite)}` : ''}`,
  [categorias],
);

console.log(`  imagenes: ${productos.length} productos por buscar (~${Math.ceil((productos.length * PAUSA_MS) / 60000)} min)`);

let conCandidatos = 0;
for (const [i, producto] of productos.entries()) {
  const inicio = Date.now();
  const palabras = palabrasClave(producto.nombre);

  let elegidos = [];
  if (palabras.length) {
    elegidos = (await Promise.all(FUENTES.map((f) => buscarEn(f, palabras))))
      .flat()
      .sort((a, b) => b.p.valor - a.p.valor)
      .slice(0, 4);
  }

  for (const r of elegidos) {
    /* El título lleva la cantidad a propósito: es lo que deja ver en el panel
       si la foto es de 100 ml y el producto de 400. */
    const titulo = [r.brands, r.product_name, r.quantity].filter(Boolean).join(' · ').slice(0, 200);
    await pool.query(
      `insert into candidatos (producto_id, url, miniatura, fuente, pagina, titulo, puntaje)
       values ($1, $2, $3, $4, $5, $6, $7)
       on conflict (producto_id, url) do nothing`,
      [
        producto.id,
        r.image_front_url,
        r.image_front_small_url,
        r.fuente.nombre,
        `${r.fuente.base}/product/${r.code}`,
        titulo,
        r.p.valor,
      ],
    );
  }
  await pool.query('update productos set imagenes_buscadas = now() where id = $1', [producto.id]);

  if (elegidos.length) conCandidatos++;
  console.log(
    `  [${i + 1}/${productos.length}] ${elegidos.length ? `${elegidos.length} candidatos` : 'nada'} · ${producto.nombre}`,
  );

  const resto = PAUSA_MS - (Date.now() - inicio);
  if (resto > 0 && i < productos.length - 1) await dormir(resto);
}

console.log(`  imagenes: listo. ${conCandidatos} de ${productos.length} tienen fotos para revisar en el panel.`);
await pool.end();
