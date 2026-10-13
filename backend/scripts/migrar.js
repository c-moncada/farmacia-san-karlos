/* Aplica db/esquema.sql y las altas de db/altas.js. Se puede correr las veces
   que haga falta. En Render corre sola antes de cada arranque (ver render.yaml). */
import { readFile } from 'node:fs/promises';
import { ALTAS } from '../db/altas.js';
import { CATEGORIAS, normalizar } from '../src/categorias.js';
import { pool } from '../src/db.js';

const sql = await readFile(new URL('../db/esquema.sql', import.meta.url), 'utf8');
await pool.query(sql);

/* Las altas del repositorio. Cada una entra una sola vez (tabla `altas`) y,
   si el producto ya estaba con esa clave, no se toca. Una mal escrita o que
   falla se avisa y se saltea: si esto tirara el arranque, se caería la API y
   con ella cada compilación del sitio. */
const nuevas = [];
for (const { nombre: escrito, categoria } of ALTAS) {
  const nombre = String(escrito ?? '').trim().replace(/\s+/g, ' ');
  if (!nombre || nombre.length > 160 || !CATEGORIAS.includes(categoria)) {
    console.error(`  migrar: alta salteada, revisá el nombre y la categoría: ${JSON.stringify({ nombre, categoria })}`);
    continue;
  }
  try {
    const { rowCount } = await pool.query(
      `with alta as (insert into altas (nombre) values ($1) on conflict do nothing returning 1)
       insert into productos (nombre, clave, categoria)
       select $1, $2, $3 from alta
       on conflict (clave) do nothing`,
      [nombre, normalizar(nombre), categoria],
    );
    if (rowCount) nuevas.push(nombre);
  } catch (error) {
    console.error(`  migrar: no pude dar de alta "${nombre}": ${error.message}`);
  }
}

const { rows } = await pool.query('select count(*)::int as n from productos');
console.log(`  migrar: esquema al día, ${rows[0].n} productos en la base`);
for (const nombre of nuevas) console.log(`  migrar: alta nueva, ${nombre}`);

/* Lo que entró no se ve hasta que el sitio vuelva a compilar: lo mismo que
   hace el botón "Publicar cambios" del panel, y se anota igual que él. La
   compilación le pide el catálogo a esta API, que arranca apenas termina
   esto; sus tres intentos de dos minutos le sobran. Si falla, queda el botón. */
if (nuevas.length && process.env.VERCEL_DEPLOY_HOOK) {
  let ok = false;
  let detalle;
  try {
    const respuesta = await fetch(process.env.VERCEL_DEPLOY_HOOK, {
      method: 'POST',
      signal: AbortSignal.timeout(30_000),
    });
    ok = respuesta.ok;
    detalle = `altas: HTTP ${respuesta.status}`;
  } catch (error) {
    detalle = `altas: ${error.message}`;
  }
  await pool
    .query('insert into publicaciones (ok, detalle) values ($1, $2)', [ok, detalle])
    .catch((error) => console.error(`  migrar: no pude anotar la publicación: ${error.message}`));
  console.log(`  migrar: ${ok ? 'pedí' : 'no pude pedir'} la compilación del sitio (${detalle})`);
}

await pool.end();
