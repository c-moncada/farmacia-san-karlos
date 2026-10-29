/* Carga en la base las ventas de un reporte de a2. Son las que ordenan el
 * catálogo del sitio: los más vendidos primero (catalogo() en
 * src/servidor.js). Corre en una computadora con backend/.env, no en Render.
 *
 *   npm run ventas -- "C:/ruta/ventas.csv"             muestra qué cambiaría, sin tocar nada
 *   npm run ventas -- "C:/ruta/ventas.csv" --guardar   lo guarda
 *   … --nombre="Descripción" --ventas="Cant. Vendida"  si los títulos no se reconocen solos
 *
 * El archivo es un reporte de VENTAS de a2 (las unidades vendidas de cada
 * producto en un período), guardado como CSV desde Excel. El inventario común
 * no sirve: trae la existencia, no las ventas.
 *
 * EL ARCHIVO MANDA. Cada producto queda con lo que vendió según el archivo, y
 * el que no aparece queda en 0: un reporte de ventas solo trae lo que se
 * vendió. Lo que el archivo trae y la base no (un producto renombrado en el
 * panel, o que no está en el catálogo) se lista para revisarlo.
 *
 * Antes de guardar escribe al lado del archivo las ventas que había, en el
 * mismo formato: volver atrás es cargar ese respaldo con --guardar. Las de la
 * carga inicial quedaron además en git: el tercer valor de cada renglón de
 * src/data/catalogo-productos.js antes del commit 4f6f4c5.
 *
 * Lo guardado llega al sitio con "Publicar cambios" en el panel.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pool } from '../src/db.js';
import { decodificar, leerTabla, ventasPorClave } from '../src/ventas.js';

const argumentos = process.argv.slice(2);
const archivo = argumentos.find((a) => !a.startsWith('--'));
const opcion = (nombre) => argumentos.find((a) => a.startsWith(`--${nombre}=`))?.slice(nombre.length + 3);
const guardar = argumentos.includes('--guardar');

async function morir(mensaje) {
  console.error(`\n  ventas: ${mensaje}\n`);
  await pool.end();
  process.exit(1);
}

if (!archivo) await morir('falta el archivo: npm run ventas -- "C:/ruta/ventas.csv"');
if (/\.xlsx?$/i.test(archivo)) await morir('es el archivo de Excel: abrilo, "Guardar como" CSV, y pasá ese.');

let lectura;
try {
  lectura = ventasPorClave(leerTabla(decodificar(readFileSync(archivo))), {
    nombre: opcion('nombre'),
    ventas: opcion('ventas'),
  });
} catch (error) {
  await morir(error.code === 'ENOENT' ? `no encuentro ${archivo}` : error.message);
}
const { porClave, columnas, salteadas } = lectura;

const { rows: productos } = await pool.query('select nombre, clave, vendidas, visible from productos');
for (const p of productos) p.nuevas = Math.max(0, porClave.get(p.clave)?.unidades ?? 0);
const enLaBase = new Set(productos.map((p) => p.clave));
const encontrados = productos.filter((p) => porClave.has(p.clave)).length;
if (!encontrados) await morir('ningún producto del archivo está en la base: ¿es el reporte correcto?');

const cambian = productos.filter((p) => p.nuevas !== p.vendidas);
const sinProducto = [...porClave]
  .filter(([clave]) => !enLaBase.has(clave))
  .map(([, venta]) => venta)
  .sort((a, b) => b.unidades - a.unidades);
const aCero = productos
  .filter((p) => p.visible && p.vendidas > 0 && !porClave.has(p.clave))
  .sort((a, b) => b.vendidas - a.vendidas);
const primeros = productos
  .filter((p) => p.visible)
  .sort((a, b) => b.nuevas - a.nuevas || a.nombre.localeCompare(b.nombre, 'es'))
  .slice(0, 15);

/* Las cantidades se ven solo acá, en la terminal de quien carga el reporte. */
const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function lista(titulo, renglones) {
  if (!renglones.length) return;
  console.log(`\n  ${titulo}`);
  for (const renglon of renglones.slice(0, 15)) console.log(`    ${renglon}`);
}

console.log(`\n  ventas: ${path.basename(archivo)}, columnas "${columnas[0]}" y "${columnas[1]}"`);
console.log(`  ${miles(porClave.size)} productos en el archivo (${miles(salteadas)} filas salteadas: títulos, grupos o sin número)`);
console.log(`  ${miles(encontrados)} están en la base, y ${miles(cambian.length)} cambian de ventas`);
lista(
  'Así quedarían los primeros del catálogo (antes → ahora):',
  primeros.map((p) => `${miles(p.vendidas).padStart(6)} → ${miles(p.nuevas).padEnd(6)} ${p.nombre}`),
);
lista(
  `En el archivo y no en la base, ${miles(sinProducto.length)} (¿renombrados en el panel? ¿fuera del catálogo?):`,
  sinProducto.map((v) => `${miles(v.unidades).padStart(6)}  ${v.nombre}`),
);
lista(
  `Vendían y no están en el archivo: quedan en 0, ${miles(aCero.length)}:`,
  aCero.map((p) => `${miles(p.vendidas).padStart(6)}  ${p.nombre}`),
);

if (!guardar) {
  console.log('\n  Nada guardado. Si está bien, lo mismo con --guardar.\n');
} else {
  /* Primero el respaldo, y sin pisar otro ('wx'): si no se puede escribir,
     no se guarda nada. */
  const momento = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
  const respaldo = path.join(path.dirname(path.resolve(archivo)), `ventas-antes-de-${momento}.csv`);
  const comillas = (texto) => `"${texto.replace(/"/g, '""')}"`;
  const filas = productos.map((p) => `${comillas(p.nombre)},${p.vendidas}`);
  writeFileSync(respaldo, `producto,unidades_vendidas\r\n${filas.join('\r\n')}\r\n`, { flag: 'wx' });

  /* Una sola sentencia: entra todo o nada. `actualizado` es lo que le dice
     al panel que hay cambios sin publicar. */
  const { rowCount } = await pool.query(
    `update productos p set vendidas = v.vendidas, actualizado = now()
       from unnest($1::text[], $2::int[]) as v (clave, vendidas)
      where p.clave = v.clave and p.vendidas <> v.vendidas`,
    [cambian.map((p) => p.clave), cambian.map((p) => p.nuevas)],
  );
  console.log(`\n  ventas: guardadas, ${miles(rowCount)} productos cambiaron.`);
  console.log(`  Las de antes quedaron en ${respaldo}`);
  console.log('  Llegan al sitio con "Publicar cambios" en el panel.\n');
}
await pool.end();
