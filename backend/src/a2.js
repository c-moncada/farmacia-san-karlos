/* Lo que manda cada hora la PC de la farmacia (pc-farmacia/a2.ps1): el nombre,
   el precio y las unidades de cada producto, leídos de una copia de las tablas
   de a2. La clave se arma acá, con la misma cuenta que la base (normalizar):
   la PC no sabe de claves y así sigue habiendo una sola definición. */
import { ALIAS_A2 } from '../db/alias-a2.js';
import { normalizar } from './normalizar.js';

const MAXIMO = 20_000;
/* Los productos que en a2 se llaman distinto que en el sitio: la clave de a2,
   con la del producto del sitio que es (db/alias-a2.js). */
const ALIAS = new Map(ALIAS_A2.map(([deA2, delSitio]) => [deA2, normalizar(delSitio)]));
export const CLAVES_CON_ALIAS = [...ALIAS.keys()];

const redondear = (valor, decimales) => Math.round(valor * 10 ** decimales) / 10 ** decimales;

/* Lo que no tiene forma de dato (sin nombre, precio negativo, números que no
   caben en la columna) se descarta y se cuenta: una ficha rara de a2 no tiene
   que frenar la actualización de las otras tres mil.

   `conProducto`: las claves de a2 de alias-a2.js que ya tienen un producto con
   ese mismo nombre en la base. Para esas el par no se usa: si el dueño
   renombra el producto del sitio como está en a2, el precio tiene que ir a ese
   nombre y no al de antes, que ya no existe. */
export function filasDeA2(productos, conProducto = new Set()) {
  if (!Array.isArray(productos) || productos.length === 0 || productos.length > MAXIMO) {
    throw new Error(`Se esperaba la lista de productos (entre 1 y ${MAXIMO}).`);
  }
  const porClave = new Map();
  let descartados = 0;
  for (const item of productos) {
    const [nombre, precio, existencia] = Array.isArray(item) ? item : [];
    const propia = typeof nombre === 'string' && nombre.length <= 300 ? normalizar(nombre) : '';
    const clave = (!conProducto.has(propia) && ALIAS.get(propia)) || propia;
    const valido =
      clave &&
      Number.isFinite(precio) && precio >= 0 && precio < 1e8 &&
      Number.isFinite(existencia) && Math.abs(existencia) < 1e8;
    if (!valido) {
      descartados++;
      continue;
    }
    /* Dos fichas de a2 que dan la misma clave (el inventario de agosto tenía 9):
       se suman las unidades y queda el precio más alto. */
    const previa = porClave.get(clave);
    porClave.set(
      clave,
      previa
        ? { ...previa, precio: Math.max(previa.precio, redondear(precio, 2)), existencia: previa.existencia + existencia }
        : { clave, nombre: nombre.trim(), precio: redondear(precio, 2), existencia },
    );
  }
  const filas = [...porClave.values()].map((fila) => ({ ...fila, existencia: redondear(fila.existencia, 3) }));
  return { filas, descartados };
}

/* Una sola sentencia, que escribe solo lo que cambió: casi todas las horas
   cambian unas pocas decenas de los tres mil. Lo que no tiene producto en la
   base se guarda igual y se avisa: casi siempre es un producto renombrado en
   el panel o en a2. `consulta` es la de db.js (o un cliente en una transacción,
   para probarla sin dejar nada). */
export async function guardarDeA2(filas, consulta) {
  const {
    rows: [resultado],
  } = await consulta(
    `with nuevos (clave, precio, existencia) as (
       select * from unnest($1::text[], $2::numeric[], $3::numeric[])
     ), previos as (
       -- Lo de antes: todas las partes de la sentencia ven la tabla como estaba.
       select clave, hay, precio from precios where clave = any($1::text[])
     ), cambiados as (
       insert into precios (clave, precio, hay, existencia)
       select clave, precio, existencia > 0, existencia from nuevos
       on conflict (clave) do update
          set precio = excluded.precio, hay = excluded.hay,
              existencia = excluded.existencia, actualizado = now()
        where (precios.precio, precios.existencia)
              is distinct from (excluded.precio, excluded.existencia)
       returning 1
     )
     select (select count(*)::int from cambiados) as cambiados,
            -- Lo que cambia en la página: que un producto visible pase a haber o
            -- a no haber, o su precio. Cuántas unidades hay no se muestra.
            (select count(*)::int from nuevos n
               join productos p on p.clave = n.clave and p.visible
               left join previos v on v.clave = n.clave
              where (v.hay, v.precio) is distinct from (n.existencia > 0, n.precio)) as en_el_sitio,
            array(select n.clave from nuevos n
                   where not exists (select 1 from productos p where p.clave = n.clave)
                   order by n.clave) as sin_producto,
            -- Los que vuelven a haber: para "Avisame cuando llegue" (avisos.js).
            array(select n.clave from nuevos n
                    join productos p on p.clave = n.clave and p.visible
                    left join previos v on v.clave = n.clave
                   where n.existencia > 0 and v.hay is not true) as llegaron`,
    [filas.map((f) => f.clave), filas.map((f) => f.precio), filas.map((f) => f.existencia)],
  );
  const nombreDe = new Map(filas.map((f) => [f.clave, f.nombre]));
  return {
    cambiados: resultado.cambiados,
    enElSitio: resultado.en_el_sitio,
    sinProducto: resultado.sin_producto.length,
    ejemplos: resultado.sin_producto.slice(0, 20).map((clave) => nombreDe.get(clave)),
    llegaron: resultado.llegaron,
  };
}
