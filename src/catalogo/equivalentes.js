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
import { ACTIVOS } from './activos.js';

/* ACTIVOS (activos.js): los principios activos que se reconocen. */

const SIN_FORMA = new Set(['Otros productos', 'Vitaminas y suplementos']);
/* Lo que la caja dice "No disponible" o "Posiblemente agotado" (existencia, en
   lista-html.js): [.., agotado, hay, precio]. Lo usan también las páginas por componente (fichas-html.js). */
export const falta =([, , , , agotado, hay]) => (hay === false || (hay !== true && agotado) ? 1 : 0);
/* Señas de que lleva algo más que lo que se reconoció. Sobre el texto como
   está escrito: normalizar() borra el "+" y la "/". */
const MEZCLA = /\+|\/|\b(con|plus|compuest[oa]|duo|combi|complejo|vitaminas?|cafe[ií]na)\b/i;
/* Liberación prolongada: la misma dosis no es lo mismo que la común. */
const PROLONGADA = /\b(SR|XR|LP|retard|prolongada|extendida)\b/i;
/* Una dosis: el número, la unidad y, si sigue "por ml" o "por 5 ml", que es
   una concentración. */
const DOSIS = /(\d+(?:[.,]\d+)?)\s*(mg|mcg|µg|microgramos?|g|ui|%)(?![a-z])(\s*(?:por|\/)\s*(\d+(?:[.,]\d+)?)?\s*ml\b)?/gi;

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
    if (u === 'µg' || u.startsWith('microgramo')) u = 'mcg';
    const cantidad = u === 'mg' && valor >= 1000 && valor % 1000 === 0
      ? `${valor / 1000} g`
      : `${String(valor).replace('.', ',')} ${u === 'ui' ? 'UI' : u}`;
    dosis.set(`${valor}${u}${sufijo ? `/${cada ?? ''}ml` : ''}`, sufijo ? `${cantidad} por ${cada ? `${cada} ` : ''}ml` : cantidad);
  }
  const firmas = [...dosis.keys()].sort();
  return { firma: firmas.join('+'), legible: firmas.map((f) => dosis.get(f)).join(' + ') };
}

const numeros = (firma) => (firma.match(/\d+(?:\.\d+)?/g) ?? []).join('+');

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
    const deLaNota = dosisDe(primer);
    /* "Eutirox 100mg" y, en la nota, "100 microgramos": con los mismos números
       y otra unidad, manda la nota, que es la composición aprobada. */
    const otraUnidad = deLaNota.firma && deLaNota.firma !== delNombre.firma && numeros(deLaNota.firma) === numeros(delNombre.firma);
    const dosis = delNombre.firma && !otraUnidad ? delNombre : deLaNota;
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

/* La página de cada principio activo (/componente/…, 2 de diciembre de 2026):
   todo lo que lo lleva, solo o combinado, con cualquier dosis y forma. No dice
   que sean equivalentes, solo qué llevan, así que la regla es la de la vitrina
   (claveDe: el nombre y la composición de la nota), sin los controlados. Los
   que solo van acompañando a otro (la cafeína del Panadol Extra, el ácido
   clavulánico de la amoxicilina, el bicarbonato del Alka-Seltzer) no tienen
   página, y los anticonceptivos no entran: el Perla, con sus tabletas de
   hierro, salía entre los suplementos de hierro. Con menos de tres productos,
   la página diría lo mismo que la de cada uno. */
const ACOMPANANTES = new Set(['cafeína', 'bicarbonato', 'ácido cítrico', 'tiamina', 'piridoxina', 'hesperidina', 'ácido clavulánico']);
const HORMONAL =
  /\b(ANTICONCEPTIV\w*|ETINILESTRADIOL|ESTRADIOL|NORGESTREL|LEVONORGESTREL|DROSPIRENONA|DESOGESTREL|GESTODENO|DIENOGEST|NORETISTERONA|CIPROTERONA|MEDROXIPROGESTERONA)\b/;
const MINIMO_POR_COMPONENTE = 3;

/**
 * [{ activo, productos }] para cada principio activo con página, en el orden
 * de ACTIVOS; los productos, los que hay primero y, entre ellos, en el orden
 * del catálogo (por ventas).
 *
 * @param {[string, number, string|null, string|null, boolean?, boolean|null?, number|null?][]} productos
 */
export function productosPorComponente(productos) {
  const claves = productos.map(([nombre, , , nota]) => claveDe(nombre, nota));
  const sirve = claves.map((clave) => !NO_EN_VITRINA.test(clave) && !HORMONAL.test(clave));
  return ACTIVOS.filter(({ nombre }) => !ACOMPANANTES.has(nombre))
    .map((activo) => ({
      activo,
      productos: productos.filter((_, i) => sirve[i] && activo.regla.test(claves[i])).sort((a, b) => falta(a) - falta(b)),
    }))
    .filter(({ productos: lista }) => lista.length >= MINIMO_POR_COMPONENTE);
}

/* Producto → los principios activos suyos que tienen página. */
export function componentesPorProducto(productos) {
  const mapa = new Map();
  for (const { activo, productos: lista } of productosPorComponente(productos)) {
    for (const [nombre] of lista) mapa.set(nombre, [...(mapa.get(nombre) ?? []), activo]);
  }
  return mapa;
}
