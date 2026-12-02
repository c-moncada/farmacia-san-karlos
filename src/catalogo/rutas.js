/* La dirección de cada página del catálogo.
 *
 *   /catalogo                        todo, con el buscador
 *   /catalogo/vitaminas-y-suplementos una categoría
 *   /producto/pedialyte-coco-500-ml   un producto
 *
 * POR QUÉ LA DIRECCIÓN SALE DEL NOMBRE NORMALIZADO
 * Es la misma cuenta que arma la `clave` de cada producto en la base
 * (backend/src/categorias.js), y esa columna es `unique`: dos productos no
 * pueden dar la misma dirección, porque la base no los deja existir. De paso,
 * corregir una tilde o escribir "500 ml" en vez de "500ml" no cambia la
 * dirección: las dos dan la misma clave.
 *
 * Lo que sí la cambia es renombrar el producto de verdad. Si se renombra en
 * el panel, la dirección vieja lleva a la nueva (renombres.js); si no, da 404
 * (la página 404 ofrece buscarlo por nombre). Por eso el producto va en /producto/… y no
 * dentro de su categoría: cambiarlo de categoría en el panel no le mueve la
 * dirección.
 *
 * Los dos lados —el pre-renderizado y el sitemap— la sacan de acá. Si cada uno
 * la armara a su manera, un día el sitemap apuntaría a páginas que no existen.
 */
import { normalizar } from './normalizar.js';

export function slug(texto) {
  return normalizar(texto).toLowerCase().replace(/ /g, '-');
}

export function rutaCategoria(nombre) {
  return `/catalogo/${slug(nombre)}`;
}

export function rutaProducto(nombre) {
  return `/producto/${slug(nombre)}`;
}

/* La página de cada necesidad de la vitrina (NECESIDADES en negocio.js). */
export function rutaNecesidad(necesidad) {
  return `/para/${slug(necesidad.titulo)}`;
}

/* La página de cada principio activo (ACTIVOS en activos.js). */
export function rutaComponente(activo) {
  return `/componente/${slug(activo.nombre)}`;
}
