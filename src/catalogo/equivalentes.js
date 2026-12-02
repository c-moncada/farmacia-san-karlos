/* "Mismo componente y dosis" en la página de cada medicamento (22 de noviembre
 * de 2026): las otras marcas, genéricos y presentaciones que el catálogo tiene
 * con el mismo principio activo, la misma dosis y la misma forma, con su
 * precio. Es lo que la farmacia dice de sí misma en su Perfil de Google
 * ("siempre te mostramos la opción genérica equivalente"), escrito en la página.
 *
 * Se arma al compilar, como texto, con lo que el catálogo ya dice: el nombre y
 * el primer renglón de la nota (la composición aprobada; claveDe, la misma
 * cuenta que la vitrina). No se inventa nada y la regla es estricta, porque es
 * información de salud y un "equivalente" equivocado es peor que ninguno:
 *
 * - El mismo conjunto de principios activos (de ACTIVOS, más abajo). Una
 *   combinación solo va con la misma combinación.
 * - La misma dosis: los números con mg, mcg, g, UI o % del nombre (o, si el
 *   nombre no tiene, del primer renglón de la nota). "Por ml" la vuelve una
 *   concentración, que no es lo mismo que la dosis suelta. El peso del envase
 *   (el tubo de 30 g) no es una dosis. Sin dosis, no entra.
 * - La misma categoría, que en los medicamentos es la forma (tabletas, jarabes,
 *   cremas, inyectables, óvulos…), y liberación prolongada solo con
 *   liberación prolongada. "Otros productos" y "Vitaminas y suplementos" no
 *   entran: ahí la categoría no dice la forma y las fórmulas llevan de todo.
 * - Un producto en el que se reconoce un solo principio activo pero que tiene
 *   señas de llevar algo más ("+", "/", "con", "plus", "compuesto", vitaminas,
 *   cafeína…) no entra: lo otro puede no estar en la lista.
 * - Ningún controlado (NO_EN_VITRINA), ni de un lado ni del otro.
 */
import { NO_EN_VITRINA } from '../data/negocio.js';
import { normalizar } from './normalizar.js';
import { claveDe } from './vitrina-html.js';

/* Los principios activos que se reconocen: el primero de cada renglón es como
   se muestra, los demás son otros nombres del mismo (acetaminofén y
   paracetamol son lo mismo). También van los que suelen venir combinados
   (trimebutina, hierro, B12, cafeína, relajantes musculares): así una
   combinación no se confunde con el principio activo suelto. */
const ACTIVOS = [
  ['acetaminofén', 'paracetamol'], ['ibuprofeno'], ['naproxeno'], ['diclofenaco'], ['ketorolaco'], ['metamizol', 'dipirona'],
  ['meloxicam'], ['celecoxib'], ['etoricoxib'], ['piroxicam'], ['nimesulida'], ['dexketoprofeno'], ['ketoprofeno'],
  ['amoxicilina'], ['ácido clavulánico', 'clavulánico', 'clavulanato'], ['ampicilina'], ['dicloxacilina'], ['cefalexina'],
  ['cefadroxilo'], ['cefixima'], ['ceftriaxona'], ['cefuroxima'], ['azitromicina'], ['claritromicina'], ['eritromicina'],
  ['ciprofloxacina'], ['levofloxacina'], ['moxifloxacina'], ['norfloxacina'], ['doxiciclina'], ['tetraciclina'],
  ['clindamicina'], ['metronidazol'], ['tinidazol'], ['secnidazol'], ['nitrofurantoína'], ['trimetoprim', 'trimetoprima'],
  ['sulfametoxazol'], ['gentamicina'], ['cloranfenicol'], ['lincomicina'], ['neomicina'], ['clostebol'], ['mupirocina'],
  ['ácido fusídico', 'fusídico'], ['fluconazol'], ['itraconazol'], ['ketoconazol'], ['clotrimazol'], ['miconazol'],
  ['terbinafina'], ['nistatina'], ['tolnaftato'], ['albendazol'], ['mebendazol'], ['nitazoxanida'], ['ivermectina'],
  ['permetrina'], ['aciclovir'], ['valaciclovir'], ['omeprazol'], ['esomeprazol'], ['pantoprazol'], ['lansoprazol'],
  ['ranitidina'], ['famotidina'], ['metoclopramida'], ['domperidona'], ['loperamida'], ['hioscina', 'butilhioscina', 'butilescopolamina'],
  ['simeticona', 'dimeticona'], ['bisacodilo'], ['lactulosa'], ['ondansetrón'], ['dimenhidrinato'], ['trimebutina'],
  ['loratadina'], ['desloratadina'], ['cetirizina'], ['levocetirizina'], ['fexofenadina'], ['clorfenamina', 'clorfeniramina'],
  ['difenhidramina'], ['hidroxicina'], ['montelukast'], ['salbutamol'], ['budesonida'], ['beclometasona'], ['fluticasona'],
  ['ipratropio'], ['ambroxol'], ['bromhexina'], ['dextrometorfano'], ['guaifenesina'], ['carbocisteína'], ['acetilcisteína'],
  ['fenilefrina'], ['pseudoefedrina'], ['oximetazolina'], ['nafazolina'], ['losartán'], ['irbesartán'], ['valsartán'],
  ['candesartán'], ['telmisartán'], ['olmesartán'], ['enalapril'], ['captopril'], ['lisinopril'], ['ramipril'],
  ['amlodipino', 'amlodipina'], ['nifedipina'], ['atenolol'], ['metoprolol'], ['bisoprolol'], ['carvedilol'], ['propranolol'],
  ['hidroclorotiazida'], ['clortalidona'], ['indapamida'], ['espironolactona'], ['furosemida'], ['atorvastatina'],
  ['rosuvastatina'], ['simvastatina'], ['ezetimiba'], ['fenofibrato'], ['gemfibrozilo'], ['clopidogrel'], ['warfarina'],
  ['digoxina'], ['metformina'], ['glibenclamida'], ['glimepirida'], ['gliclazida'], ['sitagliptina'], ['vildagliptina'],
  ['linagliptina'], ['dapagliflozina'], ['empagliflozina'], ['pioglitazona'], ['levotiroxina'], ['metimazol', 'tiamazol'],
  ['prednisona'], ['prednisolona'], ['dexametasona'], ['betametasona'], ['hidrocortisona'], ['metilprednisolona'],
  ['mometasona'], ['clobetasol'], ['deflazacort'], ['alopurinol'], ['colchicina'], ['tamsulosina'], ['finasterida'],
  ['sildenafil'], ['tadalafilo', 'tadalafil'], ['carbamazepina'], ['fenitoína'], ['ácido valproico', 'valproico', 'valproato'],
  ['gabapentina'], ['pregabalina'], ['sertralina'], ['fluoxetina'], ['escitalopram'], ['ácido fólico'], ['bencidamina'],
  ['lidocaína'], ['óxido de zinc'],
  ['hierro', 'ferroso', 'férrico'], ['vitamina B12', 'metilcobalamina', 'cianocobalamina'], ['cafeína'], ['orfenadrina'],
  ['metocarbamol'], ['carisoprodol'], ['clorzoxazona'], ['tizanidina'], ['pridinol'], ['tiamina'], ['piridoxina'],
  /* 1 de diciembre de 2026. El bicarbonato y el ácido cítrico, para que Alka-Seltzer no se junte con
     una aspirina sola. */
  ['sucralfato'], ['fosfomicina'], ['rupatadina'], ['diosmina'], ['hesperidina'], ['otilonio'], ['flunarizina'],
  ['betahistina'], ['ácido acetilsalicílico', 'acetilsalicílico'], ['tiocolchicósido'], ['bicarbonato'], ['ácido cítrico', 'cítrico'],
  ['ciprofibrato'], ['pancreatina'], ['dobesilato de calcio', 'dobesilato'], ['subsalicilato de bismuto', 'subsalicilato'],
  ['bromfeniramina'],
].map((nombres) => ({
  nombre: nombres[0],
  regla: new RegExp(`\\b(${nombres.map((n) => normalizar(n)).join('|')})\\b`),
}));

const SIN_FORMA = new Set(['Otros productos', 'Vitaminas y suplementos']);
/* Lo que la caja dice "No disponible" o "Posiblemente agotado" (existencia, en
   lista-html.js): [.., agotado, hay, precio]. */
const falta = ([, , , , agotado, hay]) => (hay === false || (hay !== true && agotado) ? 1 : 0);
/* Señas de que lleva algo más que lo que se reconoció. Sobre el texto como
   está escrito: normalizar() borra el "+" y la "/". */
const MEZCLA = /\+|\/|\b(con|plus|compuest[oa]|duo|combi|complejo|vitaminas?|cafe[ií]na)\b/i;
/* Liberación prolongada: la misma dosis no es lo mismo que la común. */
const PROLONGADA = /\b(SR|XR|LP|retard|prolongada|extendida)\b/i;
/* Una dosis: el número, la unidad y, si sigue "por ml" o "por 5 ml", que es
   una concentración. */
const DOSIS = /(\d+(?:[.,]\d+)?)\s*(mg|mcg|µg|g|ui|%)(?![a-z])(\s*(?:por|\/)\s*(\d+(?:[.,]\d+)?)?\s*ml\b)?/gi;

/* La firma de la dosis, para comparar ("850mg", "15mg/5ml"), y cómo se lee
   ("850 mg", "15 mg por 5 ml"). "1 g" y "1000 mg" dan lo mismo. Los gramos de
   5 para arriba son el peso del envase (el tubo de 30 g), no una dosis. */
export function dosisDe(texto) {
  const dosis = new Map();
  for (const [, numero, unidad, sufijo, cada] of texto.matchAll(DOSIS)) {
    let valor = Number(numero.replace(',', '.'));
    let u = unidad.toLowerCase();
    if (u === 'g') {
      if (valor >= 5 && !sufijo) continue;
      valor *= 1000;
      u = 'mg';
    }
    if (u === 'µg') u = 'mcg';
    const cantidad = u === 'mg' && valor >= 1000 && valor % 1000 === 0
      ? `${valor / 1000} g`
      : `${String(valor).replace('.', ',')} ${u === 'ui' ? 'UI' : u}`;
    dosis.set(`${valor}${u}${sufijo ? `/${cada ?? ''}ml` : ''}`, sufijo ? `${cantidad} por ${cada ? `${cada} ` : ''}ml` : cantidad);
  }
  const firmas = [...dosis.keys()].sort();
  return { firma: firmas.join('+'), legible: firmas.map((f) => dosis.get(f)).join(' + ') };
}

/**
 * Los grupos de dos o más productos equivalentes: { titulo, productos }, con
 * los que hay primero y, entre ellos, del más barato al más caro (sin precio,
 * al final). Los usan la repisa de cada producto y la página /genericos.
 * Desde el 1 de diciembre de 2026 los que faltan ("No disponible" o
 * "Posiblemente agotado") van al final: la alternativa que sirve es la que se
 * puede pedir hoy.
 *
 * @param {{nombre: string}[]} categorias
 * @param {[string, number, string|null, string|null, boolean?, boolean|null?, number|null?][]} productos
 */
export function gruposDeEquivalentes(categorias, productos) {
  const grupos = new Map();
  for (const producto of productos) {
    const [nombre, cat, , nota] = producto;
    if (SIN_FORMA.has(categorias[cat]?.nombre)) continue;
    const clave = claveDe(nombre, nota);
    if (NO_EN_VITRINA.test(clave)) continue;
    const activos = ACTIVOS.filter(({ regla }) => regla.test(clave)).map(({ nombre: n }) => n);
    if (!activos.length) continue;
    const primer = (nota ?? '').split('\n')[0];
    if (activos.length === 1 && MEZCLA.test(`${nombre} ${primer}`)) continue;
    const delNombre = dosisDe(nombre);
    const dosis = delNombre.firma ? delNombre : dosisDe(primer);
    if (!dosis.firma) continue;
    const prolongada = PROLONGADA.test(`${nombre} ${primer}`);
    const llave = `${activos.join('+')}|${dosis.firma}|${cat}|${prolongada}`;
    if (!grupos.has(llave)) grupos.set(llave, { activos, dosis, prolongada, productos: [] });
    grupos.get(llave).productos.push(producto);
  }

  return [...grupos.values()]
    .filter(({ productos: grupo }) => grupo.length >= 2)
    .map(({ activos, dosis, prolongada, productos: grupo }) => ({
      titulo: (activos.length === 1
        ? `${activos[0]} ${dosis.legible}`
        : `${activos.slice(0, -1).join(', ')} y ${activos.at(-1)}, en la misma dosis`) +
        (prolongada ? ', de liberación prolongada' : ''),
      productos: [...grupo].sort((a, b) => falta(a) - falta(b) || (a[6] ?? Infinity) - (b[6] ?? Infinity)),
    }));
}

/**
 * Producto → { titulo, otros } para cada uno que tiene al menos un
 * equivalente. `titulo` dice el componente y la dosis ("metformina 850 mg"; en
 * una combinación, los componentes y "en la misma dosis", porque el orden de
 * las dosis no se sabe) y `otros`, los demás productos del grupo, del más
 * barato al más caro (sin precio, al final).
 *
 * @param {{nombre: string}[]} categorias
 * @param {[string, number, string|null, string|null, boolean?, boolean|null?, number|null?][]} productos
 */
export function equivalentesPorProducto(categorias, productos) {
  const mapa = new Map();
  for (const { titulo, productos: ordenados } of gruposDeEquivalentes(categorias, productos)) {
    for (const producto of ordenados) mapa.set(producto[0], { titulo, otros: ordenados.filter((p) => p !== producto) });
  }
  return mapa;
}
