import pg from 'pg';

if (!process.env.DATABASE_URL) {
  console.error('\n  Falta DATABASE_URL. En local va en backend/.env; en Render, en Environment.\n');
  process.exit(1);
}

/* Una sola pool para todo el proceso. Pocas conexiones a propósito: la
   cadena es la "pooled" de Neon (PgBouncer del lado de ellos), y en el plan
   gratis de Render hay un solo proceso que atiende a una persona por vez. */
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
  idleTimeoutMillis: 30_000,
});

export function consulta(texto, valores) {
  return pool.query(texto, valores);
}
