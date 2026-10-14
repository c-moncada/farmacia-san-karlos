/* Las reglas de la nota de un producto, en un solo lugar: las usa el panel
 * (servidor.js, al guardar) y la carga desde el repositorio
 * (scripts/migrar.js, con db/notas.js).
 *
 * Los saltos de línea se guardan (cada renglón es un párrafo en la página),
 * vacía queda en null, y un precio no entra: la regla del dueño es no
 * publicarlos, y una nota es texto libre donde uno se puede escapar sin
 * querer.
 */
export const PRECIO = /\b(?:L|Lps?)\.?\s?\d|lempira|\$\s?\d/i;
export const LARGO_NOTA = 500;

export function limpiarNota(nota) {
  const limpia = String(nota ?? '')
    .split('\n')
    .map((linea) => linea.trim().replace(/\s+/g, ' '))
    .filter(Boolean)
    .join('\n');
  if (limpia.length > LARGO_NOTA) throw new Error(`La nota es demasiado larga: ${LARGO_NOTA} caracteres como máximo.`);
  if (PRECIO.test(limpia)) throw new Error('La nota no puede llevar precios: el precio se da por WhatsApp.');
  return limpia || null;
}
