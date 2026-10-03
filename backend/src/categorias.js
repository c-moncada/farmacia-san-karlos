/* Las categorías del catálogo y cómo se deduce la de un producto nuevo.
 *
 * Vienen del viejo scripts/generar-catalogo.js del sitio, que las aplicaba al
 * CSV del inventario. Ahora los productos viven en la base y la categoría se
 * guarda en cada uno; estas reglas solo sugieren la de un producto recién
 * cargado desde el panel, y ahí se puede cambiar a mano.
 *
 * El sistema de inventario de la farmacia no guarda el grupo del producto,
 * así que la categoría sale del nombre. Gana la primera regla que coincide, y
 * por eso el ORDEN IMPORTA: los grupos por "para quién es" (bebé, mujer,
 * higiene) van antes que los de forma farmacéutica, o "Crema Facial Nivea"
 * cae en cremas en vez de en cosméticos.
 */

/* Sin tildes, en mayúscula, sin puntuación y con el número separado de la
   letra que le sigue ("1Tab" → "1 TAB", "120ml" → "120 ML").

   TIENE QUE SER IDÉNTICA a la de src/catalogo/normalizar.js del sitio: esta
   arma la clave y las reglas, y aquella la consulta del buscador y la
   dirección de cada página. Si difieren, hay búsquedas que no encuentran
   nada. */
export function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, ' ')
    .replace(/(\d)([A-Z])/g, '$1 $2')
    .trim();
}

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
  ['Inyectables', /\b(AMP|AMPS|AMPOLLA|AMPOLLAS|INY|INYECT|INYECTABLE|VIAL|VIALES|I M|IM|IV)\b/],
  [
    'Jarabes y suspensiones',
    /\b(JBE|JARABE|SUSP|SUSPENSION|ELIXIR|EMULSION|EXPECTORANTE|SOLUCION ORAL)\b/,
  ],
  ['Gotas y colirios', /\b(GOTAS|GTS|GOTERO|COLIRIO|OFTENO|OFTALMIC|OTICO|OTICA|NASAL)\b/],
  ['Sprays e inhaladores', /\b(SPRAY|AEROSOL|INHALADOR|INHALA|ATOMIZADOR)\b/],
  ['Cremas, ungüentos y geles', /\b(CREMA|UNGUENTO|GEL|POMADA|BALSAMO|LINIMENTO|LOCION)\b/],
  ['Óvulos y supositorios', /\b(OVUL|OVULO|OVULOS|SUPOSIT|SUPOSITORIO)\b/],
  ['Sobres y polvos', /\b(SOBRE|SOBRES|POLVO|GRANULADO|EFERVESC)\b/],
  [
    'Tabletas y cápsulas',
    /\b(TAB|TABS|TABLET|TABLETA|TABLETAS|CAP|CAPS|CAPSULA|CAPSULAS|COMP|COMPR|COMPRIMIDO|GRAGEA|PERLA|PERLAS|PASTILLA|GELCAP|GELCAPS|CAPLET|SELLO|SELLOS|OBLEA)\b/,
  ],
];

/* El cajón de lo que no se pudo clasificar. Siempre va al final de la lista
   del sitio, no en orden por cantidad: no es una categoría más. */
export const SIN_CATEGORIA = 'Otros productos';

export const CATEGORIAS = [...REGLAS.map(([nombre]) => nombre), SIN_CATEGORIA];

export function categorizar(nombre) {
  const clave = normalizar(nombre);
  for (const [categoria, patron] of REGLAS) if (patron.test(clave)) return categoria;
  return SIN_CATEGORIA;
}

/* Las categorías donde tiene sentido buscar fotos en bases abiertas de
   productos de consumo (Open Beauty Facts, Open Food Facts). En las de forma
   farmacéutica —tabletas, jarabes, inyectables— esas bases no tienen nada, y
   una coincidencia por nombre ahí sería casi seguro una presentación
   equivocada. */
export const CATEGORIAS_CON_BUSQUEDA = [
  'Cuidado del bebé',
  'Cuidado femenino',
  'Higiene y cuidado personal',
  'Cosméticos y cuidado de la piel',
  'Vitaminas y suplementos',
  'Primeros auxilios y material médico',
  SIN_CATEGORIA,
];
