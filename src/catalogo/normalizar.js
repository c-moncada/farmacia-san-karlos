/* La normalización del catálogo, sola en su archivo.
 *
 * TIENE que ser idéntica a la de backend/src/categorias.js: aquella arma la
 * clave de cada producto y las reglas de categoría, y esta la consulta del
 * buscador (catalogo/buscar.js) y la dirección de cada página
 * (catalogo/rutas.js). Se separa el número de la letra ("x 1Tab." → "X 1 TAB")
 * porque los nombres del sistema de la farmacia vienen pegados, y "1TAB" no
 * coincidiría con "TAB".
 *
 * Va aparte del buscador porque la portada también la usa, para los enlaces de
 * los rubros a su categoría. Importada desde buscar.js, el bundle de la
 * portada se llevaba el buscador entero, que ahí no se usa.
 */
export function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, ' ')
    .replace(/(\d)([A-Z])/g, '$1 $2')
    .trim();
}
