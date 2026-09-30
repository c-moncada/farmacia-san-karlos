/* La franja de piso al pie del hero: dos hileras del ladrillo del local.

   Cada pieza es un <i> vacío con la baldosa de fondo (--baldosa en
   index.css) y su distancia al centro en --d. Con eso el CSS las coloca una
   por una desde el centro hacia los bordes, como se coloca un piso empezando
   por la puerta. Es el único momento animado del sitio.

   Cuarenta columnas cubren 2.240px con la pieza de 56px; la grilla va
   centrada y lo que sobra se corta a los costados, así que en cualquier
   pantalla lo primero que se coloca es lo que está a la vista. Son 80 nodos
   vacíos en el HTML, poco más de un kilobyte.

   Decorativo de punta a punta: aria-hidden, y nada adentro que leer. */
const COLUMNAS = 40;
const HILERAS = 2;
const CENTRO = (COLUMNAS - 1) / 2;

const PIEZAS = [];
for (let hilera = 0; hilera < HILERAS; hilera++) {
  for (let columna = 0; columna < COLUMNAS; columna++) {
    PIEZAS.push({ clave: `${hilera}-${columna}`, d: Math.floor(Math.abs(columna - CENTRO)) + hilera });
  }
}

export function Piso() {
  return (
    <div className="piso" aria-hidden="true">
      {PIEZAS.map((pieza) => (
        <i key={pieza.clave} style={{ '--d': pieza.d }} />
      ))}
    </div>
  );
}
