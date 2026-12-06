/* Cómo se entiende lo que escribe la gente al buscar un producto.
 *
 * Lo usan el buscador del catálogo (src/catalogo/buscar.js) y el bot
 * (bot.js). Vive en backend/ porque Render solo ve esta carpeta, y el sitio
 * sí puede importar desde acá: Vite lo empaqueta al compilar.
 */
import { normalizar } from './normalizar.js';

/* Cómo escribe la gente contra cómo está cargado en el sistema de la
   farmacia. Contado sobre el catálogo real: 180 jarabes dicen "Jbe" y solo 27
   "Jarabe"; 533 productos dicen "Tab." y 5 "Tableta"; "Susp" aparece 92 veces
   y "suspensión" ninguna. Sin esto, quien buscaba "jarabe" veía 27 resultados
   y se iba creyendo que no había.

   Las `palabras` se reconocen desde la cuarta letra ("jara" ya busca "Jbe") y
   en plural ("tabletas"). La `abreviatura` se busca como palabra entera y no
   como pedazo: "UNG" suelto encontraría "FUNGICIDA" al buscar "ungüento". */
const EQUIVALENCIAS = [
  { palabras: ['JARABE'], abreviatura: 'JBE' },
  /* "Pastillas" es como se pide en el mostrador; en el sistema son "Tab." o
     "Comp.", y ninguna dice "pastilla". */
  { palabras: ['TABLETA', 'PASTILLA'], abreviatura: 'TAB' },
  { palabras: ['COMPRIMIDO', 'PASTILLA'], abreviatura: 'COMP' },
  { palabras: ['CAPSULA'], abreviatura: 'CAP' },
  { palabras: ['SUSPENSION'], abreviatura: 'SUSP' },
  /* Los inyectables dicen "Amp." (112) o "Vial" (39); "inyección", ninguno. */
  { palabras: ['AMPOLLA', 'INYECCION', 'INYECTABLE'], abreviatura: 'AMP' },
  { palabras: ['VIAL', 'INYECCION', 'INYECTABLE'] },
  { palabras: ['UNGUENTO'], abreviatura: 'UNG' },
  /* "Ovul." en Acromona, Andizol y Sufrexal: "andizol óvulos" no los encontraba (6 de diciembre de 2026). */
  { palabras: ['OVULO'], abreviatura: 'OVUL' },
  { palabras: ['ACETAMINOFEN', 'PARACETAMOL'] },
];

/* Lo que se pide por lo que es y en el sistema está por la marca: ningún nombre
   dice "condón", "pasta dental" ni "toalla sanitaria"; dicen Durex, Colgate
   Pasta y Kotex. Medido en octubre de 2026: esas búsquedas daban cero teniendo
   el producto, y cero se lee como "no lo tienen".

   Va en una sola dirección, al revés que EQUIVALENCIAS: "toalla" trae Kotex,
   pero "kotex" sigue trayendo solo Kotex. `dice` se reconoce entera, en plural
   o desde la quinta letra; `es` se busca como pedazo del nombre y `marcas` como
   palabra entera ("NAN" suelto encontraría "Ranitidina" y compañía).

   Solo productos de consumo. Ni síntomas ni clases de medicamentos ("dolor de
   cabeza", "antibiótico", "laxante"): decidir qué medicamento sirve para qué
   no le toca a un buscador. Eso sigue yendo por WhatsApp. */
const SINONIMOS = [
  { dice: ['SOLAR', 'SUNBLOCK', 'BLOQUEADOR'], es: ['SPF', 'FPS', 'BLOQUEADOR', 'UMBRELLA', 'FILTROSOL', 'NIVEA SUN'] },
  { dice: ['TOALLA', 'SANITARIA'], es: ['KOTEX'], marcas: ['SABA'] },
  { dice: ['DENTAL', 'DIENTE'], es: ['COLGATE', 'SENSODYNE', 'ORAL B', 'LISTERINE', 'DR FRESH'], marcas: ['GUM'] },
  { dice: ['ENJUAGUE'], es: ['LISTERINE'] },
  {
    dice: ['CONDON', 'PRESERVATIVO', 'PROFILACTICO'],
    es: ['DUREX', 'VIVE ORIG', 'VIVE AMOR', 'VIVE FRESA', 'VIVE RETARD', 'VIVE MENTA', 'VIVE UVA', 'VIVE CHICLE', 'VIVE CHOCOLATE', 'PIEL TEXTURIZADO', 'PIEL CLASICO'],
  },
  { dice: ['FORMULA'], es: ['ENFAMIL', 'ENFAGROW', 'NESTOGENO', 'SIMILAC', 'NUTRILON'], marcas: ['NAN', 'NIDO'] },
  { dice: ['PERFUME', 'FRAGANCIA'], es: ['COLONIA', 'AGUA FLORIDA'] },
  { dice: ['RASTRILLO', 'RASURADORA', 'RASURAR', 'AFEITADORA', 'AFEITAR'], es: ['PRESTOBARBA', 'GILLETTE HOJAS', 'SHAVE'] },
  { dice: ['PACHA', 'BIBERON', 'TETERO', 'MAMILA'], es: ['MAMADERA'], marcas: ['PEPE'] },
  { dice: ['CHUPON'], es: ['CHUPETE'] },
  { dice: ['VENDITA'], es: ['CURITA'] },
  { dice: ['CUBREBOCA', 'TAPABOCA'], es: ['MASCARILLA QUIRURGICA'] },
  { dice: ['DESODORANTE', 'ANTITRANSPIRANTE'], es: ['DESOD'] },
  { dice: ['SUERO'], es: ['PEDIALYTE', 'ORALECTRIL'] },
  { dice: ['MAQUILLAJE', 'PINTALABIOS'], es: ['BRILLO LABIAL', 'ESMALTE', 'DELINEADOR'] },
  { dice: ['CHAMPU'], es: ['SHAMPOO'] },
  { dice: ['TINTE'], es: ['KOLESTON', 'BIGEN'] },
  { dice: ['VAPORUB'], es: ['VICK X 1 LATA', 'VICK TARR'] },
  { dice: ['ROZADURA'], es: ['DESITIN'] },
  /* 1 de diciembre de 2026: daban cero teniendo el producto. "Pañitos" es como
     se les dice acá a las toallitas húmedas; "tiritas", en España. */
  { dice: ['PANITO'], es: ['TOALLITA'] },
  { dice: ['TIRITA'], es: ['CURITA'] },
  { dice: ['ELECTROLITO'], es: ['PEDIALYTE', 'ORALECTRIL', 'SUERO'] },
  { dice: ['PANUELO'], es: ['KLEENEX'] },
  { dice: ['MICROPORE'], es: ['ESPARADRAPO'] },
  { dice: ['HUMECTANTE'], es: ['HIDRAT'] },
  { dice: ['BEBE'], es: ['BABY'] },
  { dice: ['REPELENTE', 'ZANCUDO', 'MOSQUITO'], es: ['REPELENTE'], marcas: ['OFF'] },
  /* Marcas de afuera, o de antes, que acá están con el genérico (1 de
     diciembre de 2026): el mismo principio activo, no una clase ni un
     síntoma. "Zithromax" se corregía a Citrolax, un laxante, y "Epamin" a
     heparina. En la página la clave lleva también el principio activo de la
     nota (data-a), así que la marca trae también las otras marcas. */
  { dice: ['MOTRIN'], es: ['IBUPROFENO'] },
  { dice: ['PRILOSEC', 'LOSEC'], es: ['OMEPRAZOL'] },
  { dice: ['GLUCOPHAGE'], es: ['METFORMINA'] },
  { dice: ['LIPITOR'], es: ['ATORVASTATINA'] },
  { dice: ['ZITHROMAX'], es: ['AZITROMICINA'] },
  { dice: ['FLAGYL'], es: ['METRONIDAZOL'] },
  { dice: ['KEFLEX'], es: ['CEFALEXINA'] },
  { dice: ['SINGULAIR'], es: ['MONTELUKAST'] },
  { dice: ['CIALIS'], es: ['TADALAFIL'] },
  { dice: ['CELEBREX'], es: ['CELECOXIB'] },
  { dice: ['ARCOXIA'], es: ['ETORICOXIB'] },
  { dice: ['MOBIC'], es: ['MELOXICAM'] },
  { dice: ['EPAMIN'], es: ['FENITOINA'] },
  { dice: ['ZYLOPRIM'], es: ['ALOPURINOL'] },
  { dice: ['MYCOSTATIN'], es: ['NISTATINA'] },
  { dice: ['ZOLOFT'], es: ['SERTRALINA'] },
  { dice: ['PROZAC'], es: ['FLUOXETINA'] },
  { dice: ['LEXAPRO'], es: ['ESCITALOPRAM'] },
  /* 6 de diciembre de 2026: el formol es la formalina, y se corregía a "fórmula", la leche de bebé. */
  { dice: ['FORMOL'], es: ['FORMALINA'] },
];

/* Dos palabras que juntas son una cosa y cada una sola es otra: como todas
   tienen que aparecer en el nombre, "protector solar" se quedaba en cero aunque
   "solar" solo encontrara. "Protector" solo sigue trayendo los de lactancia. */
const FRASES = [
  [/\b(PROTECTOR|BLOQUEADOR|FILTRO|CREMA)(E?S)? SOLAR(ES)?\b/g, 'SOLAR'],
  [/\bTOALLAS? (SANITARIA|FEMENINA|HIGIENICA)S?\b/g, 'TOALLA'],
  [/\bCREMAS? (DENTAL(ES)?|DE DIENTES)\b/g, 'PASTA DENTAL'],
  [/\bENJUAGUES? BUCAL(ES)?\b/g, 'ENJUAGUE'],
  [/\bTINTES? (PARA |DE )(EL )?(CABELLO|PELO)\b/g, 'TINTE'],
  [/\b(CREMA|ESPUMA|GEL) (DE |PARA )?AFEITAR\b/g, 'SHAVE'],
  [/\bSUEROS? ORAL(ES)?\b/g, 'SUERO'],
  [/\bFORMULAS? (INFANTIL(ES)?|(PARA |DE )BEBES?)\b/g, 'FORMULA'],
  [/\bLECHE ((PARA |DE )BEBES?|EN POLVO)\b/g, 'FORMULA'],
  /* 1 de diciembre de 2026: cada palabra sola existe, juntas daban cero. */
  [/\b(TOALLAS?|TOALLITAS?|PANITOS?) HUMED[AO]S?\b/g, 'TOALLITA'],
  [/\bLECHE (DE )?MAGNESIA\b/g, 'MAGNESIA'],
  [/\bGOTAS? ((PARA )?(LOS |EL )?OJOS?|OFTALMICAS?)\b/g, 'COLIRIO'],
  [/\bGOTAS? (PARA )?(LOS |EL )?OIDOS?\b/g, 'GOTAS OTICAS'],
  [/\bLAGRIMAS? ARTIFICIAL(ES)?\b/g, 'LAGRIMA'],
  [/\bREPELENTES? (DE |PARA )?(LOS )?(MOSQUITOS?|ZANCUDOS?|INSECTOS?)\b/g, 'REPELENTE'],
  [/\bLECHES? (NAN|NIDO|ENFAMIL|ENFAGROW|NESTOGENO|NUTRILON|SIMILAC|PEDIASURE|ENSURE|GLUCERNA)\b/g, '$1'],
  /* 6 de diciembre de 2026: en el sistema es "Solución Salina". */
  [/\b(AGUA|SUERO)S? (SALIN[AO]|FISIOLOGIC[AO])S?\b/g, 'SOLUCION SALINA'],
];

/* La gente escribe frases: "jarabe para la tos", "crema para quemaduras".
   Como cada palabra tiene que aparecer en el nombre, un "para" dejaba la
   búsqueda en cero. Se ignoran, salvo que sean lo único que se escribió. */
const PALABRAS_VACIAS = new Set([
  'A', 'AL', 'CON', 'DE', 'DEL', 'EL', 'EN', 'LA', 'LAS', 'LOS', 'PARA', 'POR', 'UN', 'UNA', 'Y',
  /* 6 de diciembre de 2026: quien llega desde Google escribe "pregabalina precio", y "medicina" se
     corregía a Mesigyna, una inyección anticonceptiva. El bot ya sacaba "precio" (RELLENO, bot.js). */
  'PRECIO', 'PRECIOS', 'COSTO', 'BARATO', 'BARATA', 'BARATOS', 'BARATAS',
  'MEDICINA', 'MEDICINAS', 'MEDICAMENTO', 'MEDICAMENTOS', 'REMEDIO', 'REMEDIOS',
]);

/* En el sistema casi todo está en singular ("Pañal", "Crema", "Gasa") y la
   gente busca en plural: "pañales", "cremas", "vitaminas" y "jabones" daban
   cero, contra 7, 172, 8 y 39 en singular. Se busca también la raíz, que
   como pedazo del nombre encuentra las dos formas. Con cuatro letras como
   mínimo: "bebes" queda en "bebe" y no en "beb", que es "bebible". */
function singular(termino) {
  if (termino.endsWith('ES') && termino.length >= 6) return termino.slice(0, -2);
  if (termino.endsWith('S') && termino.length >= 5) return termino.slice(0, -1);
  return null;
}

/* Las formas en que puede aparecer un término dentro de un nombre. */
function variantes(termino) {
  const salida = [{ texto: termino, entera: false }];
  const raiz = singular(termino);
  if (raiz) salida.push({ texto: raiz, entera: false });
  /* "25000" encuentra "Bioplexin 25,000" y "1200", "Unicil 1,200,000": normalizado, el nombre lleva los
     miles separados ("25 000"). */
  if (/^\d{4,}$/.test(termino)) salida.push({ texto: termino.replace(/\B(?=(\d{3})+$)/g, ' '), entera: false });
  for (const { palabras, abreviatura } of EQUIVALENCIAS) {
    const reconocida =
      termino === abreviatura ||
      palabras.some(
        (palabra) =>
          (termino.length >= 4 && palabra.startsWith(termino)) || termino.startsWith(palabra),
      );
    if (!reconocida) continue;
    for (const palabra of palabras) salida.push({ texto: palabra, entera: false });
    if (abreviatura) salida.push({ texto: abreviatura, entera: true });
  }
  for (const { dice, es, marcas = [] } of SINONIMOS) {
    const reconocida = dice.some(
      (palabra) => (termino.length >= 5 && palabra.startsWith(termino)) || termino.startsWith(palabra),
    );
    if (!reconocida) continue;
    for (const texto of es) salida.push({ texto, entera: false });
    for (const texto of marcas) salida.push({ texto, entera: true });
  }
  return salida;
}

/* De lo que se escribió, la lista de términos con sus variantes. Vacía si no
   hay nada escrito. */
export function armarConsulta(texto) {
  const unida = FRASES.reduce((actual, [frase, una]) => actual.replace(frase, una), normalizar(texto));
  const terminos = unida.split(' ').filter(Boolean);
  const utiles = terminos.filter((termino) => !PALABRAS_VACIAS.has(termino));
  return (utiles.length ? utiles : terminos).map(variantes);
}

/* Lo que se le suma al nombre: la dosis, la forma, para quién, lo que la marca agrega o el laboratorio.
   "traxil 1 mg", "andovical crema", "matricaria bebés", "ulticlox jarabe" y "fenacox arsal" daban cero
   teniendo Traxil, Andovical, Matricaria, Ulticlox y Fenacox en otra presentación (6 de diciembre de
   2026: unas 40 de las búsquedas de Google que daban cero en el sitio eran así). */
const DESCRIPTORES = new Set([
  'NINO', 'NINA', 'BEBE', 'INFANTIL', 'PEDIATRICO', 'PEDIATRICA', 'ADULTO', 'ADULTA',
  'CREMA', 'GEL', 'GELES', 'POMADA', 'UNGUENTO', 'JARABE', 'JARABES', 'SUSPENSION', 'GOTA', 'SPRAY', 'INHALADOR',
  'AEROSOL', 'OVULO', 'SOBRE', 'SOBRES', 'TABLETA', 'PASTILLA', 'CAPSULA', 'COMPRIMIDO', 'INYECTABLE',
  'INYECTABLES', 'INYECCION', 'AMPOLLA', 'VIAL', 'BEBIBLE', 'BEBIBLES', 'LOCION', 'COLIRIO', 'POLVO',
  'EFERVESCENTE', 'EFERVESCENTES', 'ORAL', 'VAGINAL', 'IV', 'IM',
  'MG', 'G', 'GR', 'GRAMO', 'ML', 'MCG', 'UI', 'OZ',
  'FORTE', 'FUERTE', 'PLUS', 'COMPUESTO', 'COMPUESTA', 'COMPLEX', 'RAPID', 'DUO',
  'ARSAL', 'ASOL', 'CALOX', 'DENK', 'FINLAY', 'MK', 'PAILL', 'SOLFARMA',
]);
const esDescriptor = (termino) => /^\d+$/.test(termino) || DESCRIPTORES.has(termino) || DESCRIPTORES.has(singular(termino));

/* Lo escrito sin esas palabras, para cuando da cero: buscar.js muestra las otras presentaciones de lo
   mismo y avisa ("No encontramos «traxil 1 mg». Te mostramos 1 resultado de «traxil»"). Null si no hay
   nada que sacar o si no queda un nombre: "crema 30 g" no se vuelve todas las cremas. */
export function relajar(texto) {
  const palabras = texto.trim().split(/\s+/);
  const terminosDe = (cruda) => normalizar(cruda).split(' ').filter(Boolean);
  const quedan = palabras.filter((cruda) => !terminosDe(cruda).every(esDescriptor));
  const conNombre = quedan.some((cruda) => terminosDe(cruda).some((t) => /^[A-Z]{4,}$/.test(t) && !PALABRAS_VACIAS.has(t)));
  return conNombre && quedan.length < palabras.length ? quedan.join(' ') : null;
}

/* Todos los términos tienen que aparecer, en cualquier orden y en cualquier
   parte del nombre: "jbe niño" encuentra "Ambroxol Jbe Niño 120ml", y "amox"
   encuentra "Amoxicilina" sin que haya que escribirla entera. */
export function coincide(item, consulta) {
  return consulta.every((opciones) =>
    opciones.some((opcion) =>
      opcion.entera ? item.palabras.includes(` ${opcion.texto} `) : item.clave.includes(opcion.texto),
    ),
  );
}

/* Qué tanto se parece a lo buscado un nombre que ya coincide, para ordenar
   los resultados: 0 es lo más parecido. Cada término suma 0 si está como
   palabra entera, 1 si está al principio de una palabra y 2 si está en el
   medio de una, y se suma 1 si el nombre no arranca con ninguno. Así
   «alcohol» pone primero «Alcohol Clinico» y al final «Antialcoholicas», y
   «vitamina c» pone «Vitamina "C"» antes que «Vitamina "E"… Cap». Entre dos
   igual de parecidos, el que llama desempata por ventas. */
export function parecido(item, consulta) {
  let puntos = 0;
  let arranca = false;
  for (const opciones of consulta) {
    let mejor = 2;
    for (const { texto } of opciones) {
      if (item.palabras.startsWith(` ${texto}`)) arranca = true;
      if (item.palabras.includes(` ${texto} `)) mejor = 0;
      else if (mejor === 2 && item.palabras.includes(` ${texto}`)) mejor = 1;
    }
    puntos += mejor;
  }
  return puntos * 2 + (arranca ? 0 : 1);
}

/* ---------------------------------------------------------------------------
   Errores de tipeo

   En el teléfono y con nombres de medicamento, la gente escribe como suena:
   "omeprasol", "acitromicina", "setirizina", "jarave", "pedialite". Todas
   daban cero, y cero se lee como "no lo tienen". Cuando una búsqueda no
   encuentra nada, cada palabra que no aparece en ningún nombre se cambia por
   la más parecida del catálogo y se muestra eso, avisando qué se cambió.

   "Parecida" es: igual una vez plegados los sonidos que el español escribe
   de dos maneras (s/z/c, b/v, y/ll/i, la h muda, c/qu/k, g/j), o a una
   letra de distancia (dos, en palabras de 8 o más) contando una letra de
   más, de menos, cambiada o dos letras dadas vuelta. También contra el
   principio de cada palabra, porque se busca mientras se escribe: "omepras"
   ya encuentra "omeprazol". Entre dos igual de parecidas gana la que está en
   más productos.

   Sin DOM, para que se pueda probar en Node (buscar.test.js).
--------------------------------------------------------------------------- */

/* Palabras de verdad que no están en ningún nombre: no son errores de tipeo, y
   estaban a una o dos letras de otra cosa. "Quemadura" llevaba a la levadura de
   cerveza, "infección" a 166 inyectables, "antibiótico" a un jabón, "laxante" a
   un medicamento para el colesterol y "dolor" a los colorantes. En salud, un
   producto equivocado es peor que el vacío, que ofrece preguntar por WhatsApp.
   Desde el 1 de diciembre de 2026, también los nombres de necesidades con su
   página: "sarna" llevaba a Sartax, un medicamento para la presión. Y
   síntomas que caían en otra cosa: "flujo" en fluconazol, "canas" en Canesten,
   "covid" en Povidine, "cólico" en ácido fólico, "depresión" en una pinza de
   cejas. */
const SIN_CORREGIR = new Set([
  'ANTIBIOTICO', 'ARTRITIS', 'CABEZA', 'CASPA', 'DOLOR', 'HONGO', 'INFECCION', 'INSOMNIO', 'LAXANTE', 'MAQUINA', 'QUEMADURA',
  'ACIDEZ', 'ALMORRANA', 'COLESTEROL', 'DIABETES', 'DIARREA', 'FIEBRE', 'GASTRITIS', 'HEMORROIDE', 'LOMBRIZ', 'LOMBRICES',
  'PARASITO', 'PIOJO', 'PRESION', 'SARNA', 'TIROIDES', 'VARICES', 'LANCETA',
  'CANAS', 'COLICO', 'COLITIS', 'CORTADA', 'CORTADURA', 'COVID', 'DEPRESION', 'ERECCION', 'ESPINILLA', 'FLUJO', 'GASES',
  'GOLPE', 'MEMORIA', 'NAUSEA', 'RINON', 'ZIKA', 'MOBIC', 'ZITHROMAX', 'EPAMIN',
  /* 6 de diciembre de 2026, con las búsquedas de Google y palabras comunes: "silla" iba a Cialis,
     "oxímetro" a un antibiótico, "proteína" a Proternal, "horarios" a un Chapstick, "mejor" a Menorobis y
     "reumavit", que no está, a Reumapirin. */
  'ABIERTO', 'ABIERTA', 'CERRADO', 'CERRADA', 'HORA', 'HORARIO', 'MEJOR', 'OFERTA', 'PROMOCION', 'DESCUENTO',
  'DORMIR', 'RASPADURA', 'HUESO', 'CINTURA', 'PROTEINA', 'OXIMETRO', 'SILLA', 'COLLARIN', 'REUMAVIT',
]);

function plegar(palabra) {
  return palabra
    .replace(/CH/g, '#')
    .replace(/H/g, '')
    .replace(/QU([EI])/g, 'K$1')
    .replace(/C([EI])/g, 'S$1')
    .replace(/C/g, 'K')
    .replace(/Z/g, 'S')
    .replace(/G([EI])/g, 'J$1')
    .replace(/V/g, 'B')
    .replace(/LL|Y/g, 'I')
    .replace(/(.)\1+/g, '$1')
    .replace(/#/g, 'CH');
}

/* Distancia entre dos palabras (letras de más, de menos, cambiadas o dos
   vecinas dadas vuelta), cortando apenas pasa del tope. */
function distancia(a, b, tope) {
  if (Math.abs(a.length - b.length) > tope) return tope + 1;
  let antes = [];
  let fila = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const nueva = [i];
    let minimo = i;
    for (let j = 1; j <= b.length; j++) {
      const costo = a[i - 1] === b[j - 1] ? 0 : 1;
      let d = Math.min(fila[j] + 1, nueva[j - 1] + 1, fila[j - 1] + costo);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, antes[j - 2] + 1);
      nueva.push(d);
      minimo = Math.min(minimo, d);
    }
    if (minimo > tope) return tope + 1;
    antes = fila;
    fila = nueva;
  }
  return fila[b.length];
}

/**
 * @param {string[]} nombres  los nombres de los productos de la página
 * @returns {(texto: string) => string|null}  lo buscado con las palabras
 *   corregidas, o null si no hay nada que corregir
 */
export function crearCorrector(nombres) {
  const items = nombres.map((nombre) => {
    const clave = normalizar(nombre);
    return { clave, palabras: ` ${clave} ` };
  });

  /* Las palabras del catálogo, cada una con cómo se escribe en el nombre (para
     mostrarla con su tilde o su eñe) y en cuántos productos aparece. */
  const vocabulario = new Map();
  for (const nombre of nombres) {
    const vistas = new Set();
    for (const cruda of nombre.split(/[^\p{L}]+/u)) {
      const palabra = normalizar(cruda);
      if (!/^[A-Z]{4,}$/.test(palabra) || vistas.has(palabra)) continue;
      vistas.add(palabra);
      const entrada = vocabulario.get(palabra);
      if (entrada) entrada.cuantos++;
      else vocabulario.set(palabra, { escrita: cruda.toLocaleLowerCase('es'), plegada: plegar(palabra), cuantos: 1 });
    }
  }
  /* "Jarabe" o "condón" casi no están escritas, pero se buscan bien por sus
     equivalencias: "jarave" tiene que llevar a "jarabe" y de ahí a los Jbe. */
  for (const palabras of [...EQUIVALENCIAS.map((e) => e.palabras), ...SINONIMOS.map((s) => s.dice)]) {
    for (const palabra of palabras) {
      if (vocabulario.has(palabra)) continue;
      const cuantos = items.filter((item) => coincide(item, [variantes(palabra)])).length;
      if (cuantos) vocabulario.set(palabra, { escrita: palabra.toLowerCase(), plegada: plegar(palabra), cuantos });
    }
  }

  const aparece = (termino) => items.some((item) => coincide(item, [variantes(termino)]));

  const recordadas = new Map();
  function masParecida(termino) {
    if (recordadas.has(termino)) return recordadas.get(termino);
    const tope = termino.length >= 8 ? 2 : termino.length >= 5 ? 1 : 0;
    const buscada = plegar(termino);
    let mejor = null;
    for (const [, palabra] of vocabulario) {
      const entera = distancia(buscada, palabra.plegada, tope);
      const principio =
        palabra.plegada.length > buscada.length
          ? distancia(buscada, palabra.plegada.slice(0, buscada.length), tope)
          : entera;
      const d = Math.min(entera, principio);
      if (d > tope) continue;
      if (!mejor || d < mejor.d || (d === mejor.d && palabra.cuantos > mejor.palabra.cuantos)) {
        mejor = { d, palabra };
      }
    }
    const resultado = mejor ? mejor.palabra.escrita : null;
    recordadas.set(termino, resultado);
    return resultado;
  }

  return function corregir(texto) {
    let cambio = false;
    /* Palabra por palabra de lo que se escribió, para devolver intacto lo que
       no hacía falta tocar ("500mg", las palabras de relleno, lo que sí está). */
    const salida = texto
      .trim()
      .split(/\s+/)
      .map((cruda) => {
        const termino = normalizar(cruda);
        if (!/^[A-Z]{4,}$/.test(termino) || PALABRAS_VACIAS.has(termino) || aparece(termino)) return cruda;
        if (SIN_CORREGIR.has(termino) || SIN_CORREGIR.has(singular(termino))) return cruda;
        const parecida = masParecida(termino);
        if (!parecida) return cruda;
        cambio = true;
        return parecida;
      });
    return cambio ? salida.join(' ') : null;
  };
}
