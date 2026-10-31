/* La normalización del catálogo: la consulta del buscador (catalogo/buscar.js)
 * y la dirección de cada página (catalogo/rutas.js). La definición es una sola,
 * en el backend, que la necesita para armar la clave de cada producto.
 *
 * Va aparte del buscador porque la portada también la usa, para los enlaces de
 * los rubros a su categoría. Importada desde buscar.js, el bundle de la
 * portada se llevaba el buscador entero, que ahí no se usa.
 */
export { normalizar } from '../../backend/src/normalizar.js';
