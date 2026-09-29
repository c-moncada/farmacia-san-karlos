/* Carga inicial de la base con los productos que el sitio publicaba antes de
 * tener backend.
 *
 * Esos 2.860 productos salían del inventario que la farmacia exportó de a2
 * (vía un CSV) y estaban escritos en src/data/catalogo-productos.js del sitio.
 * Este script los lee de ese archivo, tal como quedó en el commit e553aea, y
 * los inserta. Desde acá en adelante la base es la única fuente: los productos
 * se editan en el panel, no en un archivo.
 *
 *   npm run sembrar -- ruta/a/catalogo-productos.js
 *
 * No pisa nada: si un producto ya existe (misma clave), lo deja como está.
 */
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { normalizar } from '../src/categorias.js';
import { pool } from '../src/db.js';

const archivo = process.argv[2];
if (!archivo) {
  console.error('\n  sembrar: falta la ruta a catalogo-productos.js\n');
  process.exit(1);
}

/* El archivo exporta CATEGORIAS_CATALOGO por índice en otro módulo; los
   nombres de categoría se leen del de al lado. */
const carpeta = path.dirname(path.resolve(archivo));
const { PRODUCTOS } = await import(pathToFileURL(path.resolve(archivo)).href);
const { CATEGORIAS_CATALOGO } = await import(
  pathToFileURL(path.join(carpeta, 'catalogo-categorias.js')).href
);

const filas = PRODUCTOS.map(([nombre, indice, vendidas]) => ({
  nombre,
  clave: normalizar(nombre),
  categoria: CATEGORIAS_CATALOGO[indice].nombre,
  vendidas,
}));

/* De a 500 por sentencia: 2.860 inserts sueltos contra una base en otra
   región son un par de minutos de ida y vuelta. */
let insertados = 0;
for (let i = 0; i < filas.length; i += 500) {
  const tanda = filas.slice(i, i + 500);
  const valores = [];
  const marcas = tanda.map((f, j) => {
    valores.push(f.nombre, f.clave, f.categoria, f.vendidas);
    const b = j * 4;
    return `($${b + 1}, $${b + 2}, $${b + 3}, $${b + 4})`;
  });
  const { rowCount } = await pool.query(
    `insert into productos (nombre, clave, categoria, vendidas) values ${marcas.join(',')}
     on conflict (clave) do nothing`,
    valores,
  );
  insertados += rowCount;
}

const { rows } = await pool.query('select count(*)::int as n from productos');
console.log(`  sembrar: ${insertados} insertados, ${rows[0].n} productos en la base`);
await pool.end();
