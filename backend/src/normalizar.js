/* Sin tildes, en mayúscula, sin puntuación y con el número separado de la
   letra que le sigue ("1Tab" → "1 TAB", "120ml" → "120 ML"), porque los nombres
   del sistema de la farmacia vienen pegados y "1TAB" no coincidiría con "TAB".

   Una sola definición para todo: la clave de cada producto y las reglas de
   categoría (categorias.js), el buscador y el bot (busqueda.js) y la dirección
   de cada página del sitio (src/catalogo/rutas.js). Si difirieran, habría
   búsquedas que no encuentran nada. */
export function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, ' ')
    .replace(/(\d)([A-Z])/g, '$1 $2')
    .trim();
}
