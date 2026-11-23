/* La lista de productos para Google Merchant Center (22 de noviembre de 2026):
 * dist/merchant/productos.tsv, que la cuenta de Merchant Center de la farmacia
 * vuelve a leer sola cada día. Con eso los productos pueden salir gratis en la
 * pestaña Shopping y en Google Imágenes con su precio.
 *
 * Solo lo que no es medicamento: Google restringe los de receta y, con muchos
 * rechazados, la cuenta entera puede quedar suspendida. Por eso no se deja que
 * Google lea el sitio entero (vería el Product de cada medicamento) y va esta
 * lista: cosméticos, higiene, bebé y primeros auxilios, sin jeringas ni agujas,
 * con foto propia (Google exige imagen) y con el precio y si hay de a2 (los que
 * a2 no tiene, no van). La descripción es la nota de la farmacia o, si no hay,
 * una frase que no dice nada que no se sepa.
 */
import { NO_EN_VITRINA } from '../data/negocio.js';
import { normalizar } from './normalizar.js';
import { rutaProducto } from './rutas.js';

export const CATEGORIAS_MERCHANT = new Set([
  'Cosméticos y cuidado de la piel',
  'Higiene y cuidado personal',
  'Cuidado del bebé',
  'Primeros auxilios y material médico',
]);
const SIN_ESTOS = /\b(JERINGAS?|AGUJAS?|INSULINA|LANCETAS?|BISTURI|CATETER|SONDA)\b/;

/* Un campo de TSV no puede llevar tabuladores ni saltos de renglón. */
const campo = (texto) => String(texto).replace(/[\t\r\n]+/g, ' ').trim();

export function feedMerchant(categorias, productos, sitio) {
  const encabezado = ['id', 'title', 'description', 'link', 'image_link', 'availability', 'price', 'condition', 'identifier_exists', 'product_type'];
  const filas = [];
  for (const [nombre, cat, foto, nota, , hay, precio] of productos) {
    const categoria = categorias[cat]?.nombre;
    if (!CATEGORIAS_MERCHANT.has(categoria)) continue;
    if (!foto?.startsWith('/img/productos/') || !precio || hay == null) continue;
    const clave = normalizar(`${nombre} ${(nota ?? '').split('\n')[0]}`);
    if (NO_EN_VITRINA.test(clave) || SIN_ESTOS.test(clave)) continue;
    const ruta = rutaProducto(nombre);
    filas.push([
      ruta.replace('/producto/', ''),
      nombre.slice(0, 150),
      nota ? nota.replace(/\n/g, ' ') : `${nombre}. ${categoria} en Farmacia San Karlos, Barrio Guanacaste, Tegucigalpa.`,
      `${sitio}${ruta}`,
      // La de 400 px, la misma cuenta que fotoGrande (lista-html.js).
      `${sitio}${foto.replace(/\.200\.(jpe?g|png|webp)$/i, '.400.$1')}`,
      hay ? 'in_stock' : 'out_of_stock',
      `${Number(precio).toFixed(2)} HNL`,
      'new',
      'no',
      categoria,
    ].map(campo));
  }
  return { cuantos: filas.length, tsv: [encabezado, ...filas].map((f) => f.join('\t')).join('\n') + '\n' };
}
