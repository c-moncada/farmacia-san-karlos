/* Aplica db/esquema.sql, las altas de db/altas.js y las notas de db/notas.js.
   Se puede correr las veces que haga falta. En Render corre sola antes de
   cada arranque (ver render.yaml). */
import { readFile } from 'node:fs/promises';
import { ALTAS } from '../db/altas.js';
import { NOTAS } from '../db/notas.js';
import { CATEGORIAS, normalizar } from '../src/categorias.js';
import { pool } from '../src/db.js';
import { limpiarNota } from '../src/notas.js';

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

/* Las notas del repositorio. Cada una se intenta una sola vez (tabla
   `notas_cargadas`) y solo se escribe si el producto no tiene nota: nunca
   pisa la que la farmacia escribió en el panel. La marca y la nota van en
   una sola sentencia, así no queda una marcada sin escribir. Las mismas
   reglas que el panel (src/notas.js); una que no las cumple se saltea. */
const notasNuevas = [];
for (const { nombre, nota: escrita } of NOTAS) {
  let nota;
  try {
    nota = limpiarNota(escrita);
  } catch (error) {
    console.error(`  migrar: nota salteada para "${nombre}": ${error.message}`);
    continue;
  }
  if (!nota) continue;
  try {
    const { rows } = await pool.query(
      `with marca as (
         insert into notas_cargadas (clave) values ($1) on conflict do nothing returning clave
       ), cambio as (
         update productos set nota = $2, actualizado = now()
          where clave = (select clave from marca) and nota is null
          returning nombre
       )
       select (select count(*) from marca)::int as nueva, (select nombre from cambio) as escrita`,
      [normalizar(String(nombre ?? '')), nota],
    );
    if (!rows[0].nueva) continue;
    if (rows[0].escrita) notasNuevas.push(rows[0].escrita);
    else console.warn(`  migrar: nota de "${nombre}" sin escribir: no hay producto con ese nombre o ya tenía nota`);
  } catch (error) {
    console.error(`  migrar: no pude cargar la nota de "${nombre}": ${error.message}`);
  }
}

const { rows } = await pool.query('select count(*)::int as n from productos');
console.log(`  migrar: esquema al día, ${rows[0].n} productos en la base`);
for (const nombre of nuevas) console.log(`  migrar: alta nueva, ${nombre}`);
if (notasNuevas.length) console.log(`  migrar: ${notasNuevas.length} notas nuevas`);

/* Lo que entró no se ve hasta que el sitio vuelva a compilar: lo mismo que
   hace el botón "Publicar cambios" del panel, y se anota igual que él. La
   compilación le pide el catálogo a esta API, que arranca apenas termina
   esto; sus tres intentos de dos minutos le sobran. Si falla, queda el botón. */
if ((nuevas.length || notasNuevas.length) && process.env.VERCEL_DEPLOY_HOOK) {
  let ok = false;
  let detalle;
  try {
    const respuesta = await fetch(process.env.VERCEL_DEPLOY_HOOK, {
      method: 'POST',
      signal: AbortSignal.timeout(30_000),
    });
    ok = respuesta.ok;
    detalle = `migrar: HTTP ${respuesta.status}`;
  } catch (error) {
    detalle = `migrar: ${error.message}`;
  }
  await pool
    .query('insert into publicaciones (ok, detalle) values ($1, $2)', [ok, detalle])
    .catch((error) => console.error(`  migrar: no pude anotar la publicación: ${error.message}`));
  console.log(`  migrar: ${ok ? 'pedí' : 'no pude pedir'} la compilación del sitio (${detalle})`);
}

await pool.end();
