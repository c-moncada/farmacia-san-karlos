/* El piso del local, visto como se ve al entrar: en perspectiva, alejándose
   hacia la pared. Va al pie del hero, de borde a borde, y la foto y la placa
   del hero quedan paradas encima.

   Es un plano de 40 x 5 baldosas (--baldosa en index.css) inclinado con
   rotateX dentro de un contenedor con perspectiva: las piezas de adelante se
   ven grandes y las del fondo chicas, como en la foto del interior. Cada pieza
   es un <i> vacío con su orden de colocación en --d: al cargar se colocan
   desde el fondo y el centro hacia adelante y los costados, como coloca un
   piso el que empieza por la pared. Es el único momento animado del sitio, y
   es CSS puro: sin JavaScript también se colocan, y con "reducir movimiento"
   ya están puestas.

   Decorativo de punta a punta: aria-hidden, y nada adentro que leer. */
const COLUMNAS = 40;
const HILERAS = 5;
const CENTRO = (COLUMNAS - 1) / 2;

const PIEZAS = [];
for (let hilera = 0; hilera < HILERAS; hilera++) {
  for (let columna = 0; columna < COLUMNAS; columna++) {
    PIEZAS.push({
      clave: `${hilera}-${columna}`,
      d: Math.floor(Math.abs(columna - CENTRO) * 0.7) + hilera * 2,
    });
  }
}

export function Piso() {
  return (
    <div className="piso" aria-hidden="true">
      <div className="piso-plano">
        {PIEZAS.map((pieza) => (
          <i key={pieza.clave} style={{ '--d': pieza.d }} />
        ))}
      </div>
    </div>
  );
}
