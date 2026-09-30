/* Iconos de línea, dibujados a mano en SVG.

   POR QUÉ NO SON EMOJI
   Antes cada rubro traía un emoji ('💊', '🌿'). El emoji lo dibuja el sistema
   operativo, así que el mismo icono se ve distinto —y con otro color y otro
   peso— en Windows, en Android y en iPhone. En una farmacia eso se nota:
   la pastilla azul de Windows no combina con nada de la paleta.

   POR QUÉ NO UNA LIBRERÍA
   Las únicas dependencias del proyecto son react y react-dom. Traer un
   paquete de iconos para usar diez sería cambiar ~40 KB por un puñado de
   trazos. Van escritos acá, en el mismo idioma visual (rejilla de 24,
   grosor 1.75, puntas redondeadas) y en `currentColor`, así que cada icono
   toma el color del texto que lo acompaña.

   Y como es SVG en el JSX, sale escrito en el HTML pre-renderizado igual que
   el resto de la página. */

const ICONOS = {
  /* --- los seis rubros de "Qué encontrás" --- */
  capsula: (
    <g transform="rotate(45 12 12)">
      <rect x="6.75" y="2.5" width="10.5" height="19" rx="5.25" />
      <path d="M6.75 12h10.5" />
    </g>
  ),
  gota: (
    <path d="M12 3.25c3.7 3.7 5.75 6.5 5.75 9.25a5.75 5.75 0 0 1-11.5 0c0-2.75 2.05-5.55 5.75-9.25Z" />
  ),
  hoja: (
    <>
      <path d="M5.5 18.5C4 14 6 6.5 19.5 5c0 0 1 11-6.5 14.5-3.5 1.6-7.5-1-7.5-1Z" />
      <path d="M5.5 18.5C7 13 10.5 8.5 15.5 6" />
    </>
  ),
  frasco: (
    <>
      <rect x="9.5" y="2.75" width="5" height="3.25" rx=".9" />
      <rect x="6.25" y="6" width="11.5" height="15.25" rx="3.25" />
      <path d="M6.25 11h11.5" />
    </>
  ),
  botiquin: (
    <>
      <path d="M9 6V4.75A1.75 1.75 0 0 1 10.75 3h2.5A1.75 1.75 0 0 1 15 4.75V6" />
      <rect x="2.75" y="6" width="18.5" height="14.25" rx="2.75" />
      <path d="M12 10.5v5.25M9.375 13.125h5.25" />
    </>
  ),
  moto: (
    <>
      <circle cx="5.5" cy="17" r="3" />
      <circle cx="18" cy="17" r="3" />
      <path d="M8.5 17H15" />
      <path d="M5.5 14v-2.5A2.5 2.5 0 0 1 8 9h1.5l5.5 8" />
      <path d="M18 14V7.75a1.5 1.5 0 0 0-1.5-1.5H15" />
    </>
  ),

  /* --- las cuatro razones de "Por qué la gente vuelve" --- */
  persona: (
    <>
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.75 20.25c.9-3.6 3.8-5.75 7.25-5.75s6.35 2.15 7.25 5.75" />
    </>
  ),
  charla: (
    <>
      <path d="M6.75 17A2.75 2.75 0 0 1 4 14.25v-7.5A2.75 2.75 0 0 1 6.75 4h10.5A2.75 2.75 0 0 1 20 6.75v7.5A2.75 2.75 0 0 1 17.25 17H11.5l-4 3.25V17Z" />
      <path d="M8.25 9h7.5M8.25 12.5h4.5" />
    </>
  ),
  corazon: <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z" />,

  /* --- datos del negocio: hero y "Visitanos" --- */
  telefono: (
    <path d="M4.5 5.25c0-1 .8-1.75 1.75-1.75h1.4c.5 0 .93.34 1.05.83l.9 3.5c.1.4-.03.82-.34 1.09l-1.5 1.32c1 2.15 2.75 3.9 4.9 4.9l1.32-1.5c.27-.31.7-.44 1.09-.34l3.5.9c.49.12.83.55.83 1.05v1.4c0 .95-.75 1.75-1.75 1.75h-.5C9.9 18.75 5.25 14.1 5.25 8.25v-.5z" />
  ),
  pin: (
    <>
      <path d="M12 21.5s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11Z" />
      <circle cx="12" cy="10.5" r="2.75" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.75V12l3.5 2.25" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r=".9" fill="currentColor" stroke="none" />
    </>
  ),

  /* --- el logo del negocio --- */
  /* Copa de Higía: es el emblema que ya usa la farmacia en su logo, donde
     hace de "S" de "San". El archivo que existe de ese logo mide 150x150 y
     el emblema ocupa ~19x38 px reales: metido en el cuadro de 36px del
     header se veía sucio, y al doble de densidad peor. Redibujado acá queda
     nítido en cualquier tamaño, sale escrito en el HTML pre-renderizado y
     toma el color del texto como los demás. Si algún día aparece el logo
     vectorial o un PNG grande, este trazo se reemplaza y nada más cambia. */
  copa: (
    <>
      <path d="M6.75 11.25a5.25 5.25 0 0 0 10.5 0Z" />
      <path d="M12 16.5v3.75M8.25 20.25h7.5" />
      <path d="M15.75 11.25C15.75 9 12.5 9.3 12.5 7.4c0-1.5 1.8-2.2 3.1-1.2" />
    </>
  ),

  /* --- el hueco de foto que todavía no tiene foto --- */
  /* --- catálogo --- */
  lupa: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M16.3 16.3 21 21" />
    </>
  ),
  /* WhatsApp de trazo, no el logo relleno de la marca: acá todos los iconos
     son línea de grosor 1.75 y currentColor, y meter un glifo macizo verde
     rompía el conjunto. La burbuja con la cola y el auricular adentro se
     reconocen igual. */
  whatsapp: (
    <>
      <path d="M20.5 12a8.5 8.5 0 0 1-12.8 7.3L3.5 20.5l1.2-4.1A8.5 8.5 0 1 1 20.5 12Z" />
      <path d="M9.4 8.9c.6-.2 1 0 1.2.5l.4 1.2c.1.3 0 .5-.2.7l-.4.4c-.2.2-.2.4 0 .6.5.8 1.2 1.5 2 2 .2.2.4.2.6 0l.4-.4c.2-.2.4-.3.7-.2l1.2.5c.5.2.7.5.5 1-.2.7-.9 1.2-1.7 1.1a7.7 7.7 0 0 1-6.3-6.3c-.1-.7.3-1.5 1-1.7Z" />
    </>
  ),
  /* La flecha de "Cómo llegar" y "Ver el catálogo". Antes era el carácter
     "→", que cada fuente dibuja con otro grosor que el de estos trazos. */
  flecha: (
    <>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  /* --- el visor de fotos ---
     Antes eran los caracteres ✕ ‹ ›, que cada fuente dibuja a su manera. */
  cerrar: <path d="M6 6l12 12M18 6 6 18" />,
  anterior: <path d="m14.5 5.5-6.5 6.5 6.5 6.5" />,
  siguiente: <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />,
  camara: (
    <>
      <path d="M3 8.5a2.5 2.5 0 0 1 2.5-2.5h1.9a1.5 1.5 0 0 0 1.25-.67l.7-1.05a1.5 1.5 0 0 1 1.25-.68h2.8a1.5 1.5 0 0 1 1.25.68l.7 1.05a1.5 1.5 0 0 0 1.25.67h1.9A2.5 2.5 0 0 1 21 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5Z" />
      <circle cx="12" cy="13" r="3.75" />
    </>
  ),
};

/* Siempre decorativo: cada icono va al lado de un texto que dice lo mismo,
   así que se esconde del lector de pantalla en vez de repetirlo. Si alguna
   vez uno queda solo, ese caso necesita su propia etiqueta, no borrar esta. */
export function Icono({ nombre, className }) {
  const trazos = ICONOS[nombre];
  if (!trazos) return null;

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {trazos}
    </svg>
  );
}
