/* Convierte el catálogo real de la farmacia en src/data/catalogo.js.
 *
 * NO corre en cada compilación, y eso es a propósito: el CSV de entrada sale
 * del proyecto de inteligencia comercial (el adaptador de reportes de a2), que
 * no vive en este repositorio ni existe en el servidor de Vercel. El archivo
 * generado se versiona junto al código y se regenera a mano cuando la farmacia
 * manda un inventario nuevo:
 *
 *   node scripts/generar-catalogo.js
 *   node scripts/generar-catalogo.js "C:/ruta/al/catalogo.csv"
 *   node scripts/generar-catalogo.js --otros     ← lista lo que quedó sin categoría
 *
 * Del CSV se usan tres columnas y ninguna más: el nombre del producto, las
 * unidades vendidas y el estado. El costo, la existencia y el margen NO salen
 * de acá: son datos internos del negocio y no tienen por qué viajar al
 * navegador de un visitante. El precio y la disponibilidad los da la farmacia
 * por WhatsApp, que es justamente el punto del catálogo.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const CSV_POR_DEFECTO = path.resolve(
  process.cwd(),
  '../inteligencia-comercial-mvp-v0.3/tools/adaptador-a2-reportes/salida/catalogo.csv',
);
const SALIDA_CATEGORIAS = path.resolve(process.cwd(), 'src/data/catalogo-categorias.js');
const SALIDA_PRODUCTOS = path.resolve(process.cwd(), 'src/data/catalogo-productos.js');

const argumentos = process.argv.slice(2);
const mostrarOtros = argumentos.includes('--otros');
const csv = argumentos.find((a) => !a.startsWith('--')) ?? CSV_POR_DEFECTO;

/* ---------------------------------------------------------------------------
   Lectura del CSV

   Escrito a mano en vez de traer una librería: el proyecto tiene exactamente
   dos dependencias (react y react-dom) y no vale la pena romper eso por un
   archivo de tres columnas. Lo único que hay que respetar son las comillas,
   porque varios nombres las llevan adentro: Aceite Carminativo 25 ml ""G"".
--------------------------------------------------------------------------- */
function leerCsv(texto) {
  const filas = [];
  let fila = [];
  let campo = '';
  let entreComillas = false;

  for (let i = 0; i < texto.length; i++) {
    const caracter = texto[i];
    if (entreComillas) {
      if (caracter !== '"') campo += caracter;
      else if (texto[i + 1] === '"') {
        campo += '"';
        i++;
      } else entreComillas = false;
    } else if (caracter === '"') entreComillas = true;
    else if (caracter === ',') {
      fila.push(campo);
      campo = '';
    } else if (caracter === '\n') {
      fila.push(campo);
      filas.push(fila);
      fila = [];
      campo = '';
    } else if (caracter !== '\r') campo += caracter;
  }
  if (campo || fila.length) {
    fila.push(campo);
    filas.push(fila);
  }
  return filas;
}

/* Sin tildes, en mayúscula y sin puntuación. Tiene que ser IDÉNTICA a la del
   buscador del navegador (src/components/catalogo/buscar.js), porque una arma
   el índice y la otra la consulta: si difieren, hay términos que no encuentran
   nada. Así "jarabe niño" encuentra "Jbe Niño" y "acido borico" encuentra
   "Ácido Bórico".

   Separar el número de la letra que le sigue no es cosmético. Los nombres del
   sistema de la farmacia vienen pegados —"x 1Tab. Uni.", "Jbe 120ml",
   "Crema 20G."— y sin separarlos "1TAB" es una palabra distinta de "TAB":
   cientos de medicamentos se quedaban fuera de su categoría por eso. De paso
   hace que buscar "120 ml" encuentre "120ml". */
function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, ' ')
    .replace(/(\d)([A-Z])/g, '$1 $2')
    .trim();
}

/* ---------------------------------------------------------------------------
   Categorías

   El reporte de inventario de a2 agrupa los productos en 133 grupos, pero el
   adaptador no guarda el nombre del grupo: el reporte solo repite la fila
   "Descripcion" en cada corte, sin decir de qué grupo se trata. Así que la
   categoría se deduce del nombre del producto, que es lo único que hay.

   Gana la primera regla que coincide, y por eso el ORDEN IMPORTA. Los grupos
   por para quién es el producto (bebé, mujer, higiene) van antes que los
   grupos por forma farmacéutica (jarabe, tableta, crema): "Crema Facial Nivea"
   tiene que caer en cosméticos y no en "cremas y ungüentos", y "Shampoo Johnson
   Bebé" en cuidado del bebé y no en higiene.

   Esto no va a ser perfecto nunca — son 2.862 nombres escritos a mano en el
   sistema de la farmacia a lo largo de años. Por eso la categoría es un filtro
   secundario y el buscador es lo primero que ve el visitante. Para ver qué
   quedó afuera: node scripts/generar-catalogo.js --otros
--------------------------------------------------------------------------- */
const REGLAS = [
  [
    'Cuidado del bebé',
    /\b(PANAL|PANALES|MAMADERA|MAMILA|TETERO|TETERA|CHUPON|SACA LECHE|PEZONERA|TOALLITAS|HUGGIES|PAMPERS|JOHNSON|JOHNSONS|BEBE|BABY|INFANTIL|PEDIATRIC|PEDIATRICO|PEDIALYTE|PEDIASURE|ENFAMIL|SIMILAC|NUTRAMIGEN|NESTOGENO|GERBER|NIDO|FORMULA|CEREAL)\b/,
  ],
  [
    'Cuidado femenino',
    /\b(TOALLA|TOALLAS|KOTEX|ALWAYS|NOSOTRAS|PROTECTOR DIARIO|PROTECTORES|TAMPON|TAMPONES|EMBARAZO|COPA MENSTRUAL|INTIMA|OVULACION)\b/,
  ],
  [
    'Higiene y cuidado personal',
    /\b(PASTA|CEPILLO|COLGATE|ORAL B|ORALB|ENJUAGUE|HILO DENTAL|DENTAL|DENTADURA|FLOSS|DESODORANTE|ANTITRANSPIRANTE|TALCO|JABON|SHAMPOO|CHAMPU|ACONDICIONADOR|ACONDI|RASTRILLO|PRESTOBARBA|AFEITAR|GILLETTE|PAPEL HIGIENICO|COLONIA|PERFUME|DESENREDANTE|HISOPO|COTONETE|CORTAUNAS|CORTA UNAS|PANUELO|ACETONA|TINTE|KOLESTON|TRESEMME|LOREAL|PANTENE|SEDAL|SAVILE|AGUA FLORIDA|SHINOLA|REPELENTE|VINAGRE|GLICERINA)\b/,
  ],
  [
    'Cosméticos y cuidado de la piel',
    /\b(MAQUILLAJE|LABIAL|ESMALTE|RIMEL|RIMMEL|BASE LIQUIDA|POLVO COMPACTO|RUBOR|SOMBRA|DELINEADOR|CEJAS|BLOQUEADOR|PROTECTOR SOLAR|SOLAR|SPF|BRONCEA|HUMECTANTE|ANTIARRUGAS|EXFOLIANTE|FACIAL|NIVEA|PONDS|EUCERIN|CETAPHIL|VASELINA|DERMATOLOG|DERMACARE|ACNE|ANTIACNE|AZUFRE)\b/,
  ],
  [
    'Vitaminas y suplementos',
    /\b(VITAMIN|VITAMINA|VITAMINAS|CALCIO|HIERRO|OMEGA|COMPLEJO B|MULTIVIT|POLIVIT|ZINC|MAGNESIO|COLAGENO|ACIDO FOLICO|SUPLEMENTO|PROTEINA|ENSURE|GLUCERNA|CENTRUM|SUPRADYN|BIOTINA|GINKGO|GINSENG|MELATONINA|PROBIOTIC|LACTOBACIL|ELECTROLIT|SUERO ORAL|ORALECTRIL)\b/,
  ],
  [
    'Primeros auxilios y material médico',
    /\b(VENDA|VENDAS|GASA|GASAS|ALCOHOL|ALGODON|CURITA|CURITAS|ESPARADRAPO|MICROPORE|AGUA OXIGENADA|TERMOMETRO|JERINGA|JERINGAS|AGUJA|GUANTE|GUANTES|MASCARILLA|TAPABOCA|YODO|MERTHIOLATE|CATETER|GLUCOMETRO|TIRAS|LANCETA|BAJALENGUA|AEROCAMARA|NEBULIZADOR|NEBULIZACION|TENSIOMETRO|OXIMETRO|BOTIQUIN|SUTURA|APOSITO|SONDA|COMPRESA|CURACION|ENEMA|TIJERA|PINZA|PASTILLERO|COLLARIN|FERULA|RODILLERA|TOBILLERA|MUNEQUERA|FAJA|BASTON|ANDADERA)\b/,
  ],
  [
    'Inyectables',
    /\b(AMP|AMPS|AMPOLLA|AMPOLLAS|INY|INYECT|INYECTABLE|VIAL|VIALES|I M|IM|IV)\b/,
  ],
  [
    'Jarabes y suspensiones',
    /\b(JBE|JARABE|SUSP|SUSPENSION|ELIXIR|EMULSION|EXPECTORANTE|SOLUCION ORAL)\b/,
  ],
  ['Gotas y colirios', /\b(GOTAS|GTS|GOTERO|COLIRIO|OFTENO|OFTALMIC|OTICO|OTICA|NASAL)\b/],
  ['Sprays e inhaladores', /\b(SPRAY|AEROSOL|INHALADOR|INHALA|ATOMIZADOR)\b/],
  [
    'Cremas, ungüentos y geles',
    /\b(CREMA|UNGUENTO|GEL|POMADA|BALSAMO|LINIMENTO|LOCION)\b/,
  ],
  ['Óvulos y supositorios', /\b(OVUL|OVULO|OVULOS|SUPOSIT|SUPOSITORIO)\b/],
  ['Sobres y polvos', /\b(SOBRE|SOBRES|POLVO|GRANULADO|EFERVESC)\b/],
  [
    'Tabletas y cápsulas',
    /\b(TAB|TABS|TABLET|TABLETA|TABLETAS|CAP|CAPS|CAPSULA|CAPSULAS|COMP|COMPR|COMPRIMIDO|GRAGEA|PERLA|PERLAS|PASTILLA|GELCAP|GELCAPS|CAPLET|SELLO|SELLOS|OBLEA)\b/,
  ],
];

/* Va al final de la lista de categorías, no en orden alfabético: es el cajón
   de lo que no se pudo clasificar, no una categoría más. */
const SIN_CATEGORIA = 'Otros productos';

function categorizar(nombreNormalizado) {
  for (let i = 0; i < REGLAS.length; i++) {
    if (REGLAS[i][1].test(nombreNormalizado)) return REGLAS[i][0];
  }
  return SIN_CATEGORIA;
}

/* ---------------------------------------------------------------------------
   Generación
--------------------------------------------------------------------------- */
function morir(mensaje) {
  console.error(`\n  generar-catalogo: ${mensaje}\n`);
  process.exit(1);
}

let texto;
try {
  texto = readFileSync(csv, 'utf8').replace(/^\uFEFF/, '');
} catch {
  morir(
    `no pude leer ${csv}\n  Sale del adaptador de a2: python tools/adaptador-a2-reportes/adaptador.py`,
  );
}

const filas = leerCsv(texto);
const encabezado = filas.shift();
const columna = (nombre) => {
  const i = encabezado.indexOf(nombre);
  if (i === -1) morir(`al CSV le falta la columna "${nombre}". Trae: ${encabezado.join(', ')}`);
  return i;
};
const iNombre = columna('producto');
const iVendidas = columna('unidades_vendidas');

const productos = [];
const vistos = new Set();
let repetidos = 0;

for (const fila of filas) {
  const nombre = (fila[iNombre] ?? '').trim().replace(/\s+/g, ' ');
  if (!nombre) continue;

  /* El mismo producto puede venir dos veces con distinto código: el reporte de
     inventario no trae código y el adaptador lo recupera cruzando por
     descripción. En el catálogo un nombre repetido se ve como un error. */
  const clave = normalizar(nombre);
  if (!clave || vistos.has(clave)) {
    repetidos++;
    continue;
  }
  vistos.add(clave);

  const vendidas = Math.round(Number(fila[iVendidas]) || 0);
  productos.push({ nombre, clave, categoria: categorizar(clave), vendidas });
}

if (mostrarOtros) {
  const otros = productos.filter((p) => p.categoria === SIN_CATEGORIA);
  console.log(`\n  ${otros.length} productos sin categoría, de ${productos.length}:\n`);
  for (const p of otros) console.log('   ', p.nombre);
  process.exit(0);
}

/* El orden dentro de cada categoría es alfabético, que es como se recorre una
   lista de productos. Las unidades vendidas no ordenan nada hoy: se guardan
   porque el archivo de productos no llega nunca al navegador (ver abajo), así
   que no cuestan un solo byte al visitante, y son lo que haría falta el día
   que se quiera armar un "lo que más nos piden". */
const coleccion = new Intl.Collator('es', { sensitivity: 'base' });
productos.sort((a, b) => coleccion.compare(a.nombre, b.nombre));

/* Las categorías se ordenan por cuántos productos tienen, con "Otros
   productos" siempre al final. Un chip de 11 productos arriba de uno de 807
   solo alarga el camino hasta lo que se está buscando. */
const conteo = new Map();
for (const p of productos) conteo.set(p.categoria, (conteo.get(p.categoria) || 0) + 1);
const categorias = [...conteo.keys()]
  .filter((c) => c !== SIN_CATEGORIA)
  .sort((a, b) => conteo.get(b) - conteo.get(a));
if (conteo.has(SIN_CATEGORIA)) categorias.push(SIN_CATEGORIA);

const indice = new Map(categorias.map((c, i) => [c, i]));

const AVISO = `/* GENERADO POR scripts/generar-catalogo.js — NO EDITAR A MANO.
 *
 * Sale del inventario real que la farmacia exportó de a2, pasado por el
 * adaptador de reportes del proyecto de inteligencia comercial.
 * Regenerar: node scripts/generar-catalogo.js
 *
 * Acá no hay precios, existencias ni costos, y no es un olvido: los da la
 * farmacia por WhatsApp. Un precio publicado se queda viejo solo, y el corte
 * de inventario del que sale esta lista es de un mes puntual: decir "hay 3"
 * en la página sería mentir a los pocos días.
 */`;

/* ---------------------------------------------------------------------------
   Dos archivos, y la división importa.

   catalogo-categorias.js son 15 nombres con su cuenta: lo importa el shell de
   React para dibujar los filtros, así que viaja al navegador. Pesa ~1 KB.

   catalogo-productos.js son los 2.860 nombres, 94 KB. NO viaja al navegador:
   lo usan el pre-renderizado (que escribe la lista dentro del HTML) y el modo
   dev (que la arma en el momento, con un import dinámico). El visitante recibe
   los nombres una sola vez, dentro del HTML, y el buscador los lee de ahí.
   Mandarlos otra vez en un módulo de JavaScript duplicaría el peso de la
   página: medido, 26 KB comprimidos se convertían en 52.
--------------------------------------------------------------------------- */
const anclas = categorias.map(
  (c, i) => `c${i}-${normalizar(c).toLowerCase().replace(/ /g, '-')}`,
);

const archivoCategorias = `${AVISO}

/* Se llama CATEGORIAS_CATALOGO y no CATEGORIAS porque negocio.js ya exporta
   una CATEGORIAS: la lista de rubros que corre en la marquesina de la portada.
   Son dos cosas distintas y en algún archivo iban a encontrarse.

   "nombre" es lo que se ve, "cuenta" va en el chip del filtro y "ancla" es el
   id de la sección en la lista, para que #c0-tabletas-y-capsulas sea un enlace
   que se puede compartir. */
export const CATEGORIAS_CATALOGO = [
${categorias
  .map(
    (c, i) =>
      `  { nombre: ${JSON.stringify(c)}, cuenta: ${conteo.get(c)}, ancla: ${JSON.stringify(anclas[i])} },`,
  )
  .join('\n')}
];

export const TOTAL_PRODUCTOS = ${productos.length};
`;

/* Una lista de arreglos y no de objetos: repetir las claves "nombre",
   "categoria" y "vendidas" 2.860 veces son 60 KB de más en el repositorio y en
   la memoria del proceso que compila, para decir siempre lo mismo. */
const archivoProductos = `${AVISO}

/* [nombre, índice en CATEGORIAS, unidades vendidas en el período medido].
   Ordenados alfabéticamente. Las unidades vendidas no se muestran: ver el
   comentario en scripts/generar-catalogo.js. */
export const PRODUCTOS = [
${productos.map((p) => `[${JSON.stringify(p.nombre)},${indice.get(p.categoria)},${p.vendidas}]`).join(',\n')},
];
`;

writeFileSync(SALIDA_CATEGORIAS, archivoCategorias);
writeFileSync(SALIDA_PRODUCTOS, archivoProductos);

const kb = (x) => `${(Buffer.byteLength(x) / 1024).toFixed(0)} KB`;
console.log(`  generar-catalogo: ${productos.length} productos en ${categorias.length} categorías`);
console.log(`  generar-catalogo: catalogo-categorias.js ${kb(archivoCategorias)} (va al navegador)`);
console.log(`  generar-catalogo: catalogo-productos.js  ${kb(archivoProductos)} (solo al compilar)`);
if (repetidos) console.log(`  generar-catalogo: ${repetidos} nombres repetidos descartados`);
for (let i = 0; i < categorias.length; i++) {
  console.log(`    ${String(conteo.get(categorias[i])).padStart(5)}  ${categorias[i]}`);
}
