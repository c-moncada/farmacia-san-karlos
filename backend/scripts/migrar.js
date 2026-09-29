/* Aplica db/esquema.sql. Se puede correr las veces que haga falta.
   En Render corre sola antes de cada arranque (ver render.yaml). */
import { readFile } from 'node:fs/promises';
import { pool } from '../src/db.js';

const sql = await readFile(new URL('../db/esquema.sql', import.meta.url), 'utf8');
await pool.query(sql);
const { rows } = await pool.query('select count(*)::int as n from productos');
console.log(`  migrar: esquema al día, ${rows[0].n} productos en la base`);
await pool.end();
