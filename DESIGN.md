---
name: Farmacia San Karlos
description: El sitio armado con el interior del local, el piso de ladrillo hidráulico verde, la madera de los estantes y las cartulinas, con la portada como vitrina por necesidad.
colors:
  suelo: "#FFFFFF"
  placa: "#FEFEFC"
  placa-hover: "#F1F6F2"
  placa-vitrina: "#F6F8F5"
  linea: "#DADFD6"
  linea-fuerte: "#B2BBB2"
  ladrillo: "#2F6B53"
  ladrillo-piso: "#84B89D"
  ladrillo-claro: "#D6E7DD"
  verde: "#22604A"
  verde-hover: "#194B39"
  verde-noche: "#133629"
  verde-tenue: "#DDEAE2"
  verde-tenue-hover: "#CFE3D7"
  taco: "#1C1D1A"
  taco-suave: "#1F3E31"
  tinta: "#16201B"
  tinta-2: "#4A5851"
  madera: "#9A3E22"
  madera-luz: "#B4583A"
  cartulina: "#F5D13D"
  abierto: "#1F8F5C"
  cerrado: "#A8541E"
  tono-agua: "#23656A"
  tono-agua-claro: "#DAECEC"
  tono-madera-claro: "#F4E1D6"
  tono-mostaza: "#7F620F"
  tono-mostaza-claro: "#F5EBC8"
  tono-verde-claro: "#E1EEE6"
  tono-gris: "#56635C"
  tono-gris-claro: "#E8ECE6"
typography:
  display:
    fontFamily: Archivo
    fontSize: clamp(2.3rem, 4.6vw, 3.65rem)
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: -0.032em
  headline:
    fontFamily: Archivo
    fontSize: clamp(1.9rem, 3.7vw, 3.05rem)
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: -0.032em
  title:
    fontFamily: Archivo
    fontSize: 1.26rem
    fontWeight: 750
    lineHeight: 1.2
    letterSpacing: -0.02em
  body:
    fontFamily: Archivo
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Archivo
    fontSize: 0.94rem
    fontWeight: 650
    lineHeight: 1.2
  rotulo-vitrina:
    fontFamily: Archivo
    fontSize: clamp(1.45rem, 2.2vw, 1.9rem)
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: -0.03em
rounded:
  placa: 10px
  control: 8px
  pastilla: 6px
  pie-caja: 4px
spacing:
  aire: clamp(44px, 6.2vw, 92px)
  aire-corto: clamp(22px, 3vw, 40px)
  cinta-ancho: 16px
  gutter: 28px
  hueco-caja: 12px
components:
  button-primary:
    backgroundColor: "{colors.verde}"
    textColor: "#FFFFFF"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    height: 50px
    padding: 0 24px
  button-primary-hover:
    backgroundColor: "{colors.verde-hover}"
  button-secondary:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    height: 50px
  button-claro:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.verde-noche}"
    rounded: "{rounded.control}"
  chip:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    height: 40px
  chip-pressed:
    backgroundColor: "{colors.verde}"
    textColor: "#FFFFFF"
  placa:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.placa}"
  vitrina-bloque:
    backgroundColor: "{colors.placa-vitrina}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.placa}"
  vitrina-banda:
    backgroundColor: "{colors.tono-agua}"
    textColor: "#FFFFFF"
    typography: "{typography.rotulo-vitrina}"
    padding: 18px 22px 16px
  vitrina-caja:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.placa}"
  vitrina-frente-sin-foto:
    backgroundColor: "{colors.tono-agua-claro}"
    textColor: "{colors.tono-agua}"
  vitrina-franja-marca:
    backgroundColor: "{colors.tono-agua}"
    textColor: "#FFFFFF"
    padding: 7px 10px 8px
  vitrina-ver-mas:
    textColor: "{colors.tono-agua}"
    height: 52px
  vitrina-ver-mas-hover:
    backgroundColor: "{colors.tono-agua-claro}"
  vitrina-categoria:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.control}"
    height: 40px
    padding: 0 14px
  caja-producto:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.tinta}"
    rounded: 10px 10px 4px 4px
  caja-agregar:
    backgroundColor: "{colors.verde-tenue}"
    textColor: "{colors.verde}"
    rounded: "{rounded.control}"
    height: 42px
  caja-agregar-hover:
    backgroundColor: "{colors.verde-tenue-hover}"
  caja-agregar-pressed:
    backgroundColor: "{colors.verde}"
    textColor: "#FFFFFF"
  caja-ver-mas:
    backgroundColor: "{colors.verde-tenue}"
    textColor: "{colors.verde}"
    rounded: 10px 10px 4px 4px
  flecha-repisa:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.verde}"
    rounded: "{rounded.control}"
    size: 44px
  flecha-repisa-hover:
    backgroundColor: "{colors.placa-hover}"
  cuenta:
    backgroundColor: "{colors.verde-tenue}"
    textColor: "{colors.verde}"
    rounded: "{rounded.pastilla}"
---

# Design System: Farmacia San Karlos

## Overview

**"El local por dentro."** Todo el sitio sale del interior de la farmacia, que
está en sus fotos: el piso de ladrillo hidráulico verde jade con cintas blancas
y un taco negro en cada cruce, las paredes mostaza con su zócalo, la madera
rojiza de los estantes y las cartulinas amarillas escritas a mano. Nadie más
tiene ese local; es lo que separa este sitio de la farmacia de catálogo en
serie (blanco clínico, cruz verde, tarjetas con icono).

La primera versión (30 de septiembre de 2026) tomó solo el piso y quedó gris,
plana y vacía. La segunda tomó el local entero: piso, pared, madera y las fotos
de verdad. La tercera lo hizo profesional: el mismo local dibujado con oficio,
los pisos en tonos suaves verde sobre verde en vez de negro y blanco a todo
contraste, las fotos a todo color. La cuarta (29 de octubre de 2026) llevó el
mismo mundo al catálogo: dejó de ser una tabla y pasó a ser los estantes del
local. La quinta (7 de noviembre de 2026) cambió el cuerpo de la portada: el
mosaico de rubros ("Qué encontrás") y la pared mostaza con las cuatro razones
("Por qué la gente vuelve") salieron, y en su lugar va la vitrina por
necesidad, seis bloques con productos reales que muestran en vez de explicar.

**The Craft Rule.** El local se cita, no se calca: los materiales van bajados de tono para acompañar a las fotos reales, nunca para competir con ellas.

La portada persuade: en una pantalla dice que es una farmacia de barrio real,
con estantes llenos, y deja a mano WhatsApp y el catálogo; debajo, la vitrina
deja encontrar el producto sin buscar, por lo que a uno le pasa. El catálogo
opera: son los estantes del local, cada categoría una repisa con sus productos
parados encima como cajas, y arriba de todo la repisa de lo más vendido. Lo
único que importa ahí es encontrar un producto y mandarlo a la lista.

**Key Characteristics:**
- El hero es una escena: la pared arriba, el piso en perspectiva abajo, y la foto y su placa paradas encima.
- El piso de ladrillo y la madera, cada uno con un significado fijo (ver la leyenda).
- La portada es una vitrina: seis bloques por necesidad, cada uno con su franja de color lleno y sus productos en cajas blancas.
- El catálogo es un estante: cajas paradas sobre el canto de madera, en repisas que se deslizan de costado.
- Fotos reales en lugar de adornos; las que no existen no se dibujan.
- Una sola familia tipográfica (Archivo), autoalojada, con saltos de peso claros.
- Un único momento animado: las baldosas que bajan a su lugar al cargar.

## Colors

La paleta es la del local.

### Primary
- **Ladrillo hondo** (#2F6B53): el verde lleno que aguanta texto blanco (6,3:1): la franja del bloque verde de la vitrina y la tinta del tono verde de producto. Antes era el de las piezas del mosaico de rubros.
- **Ladrillo del piso** (#84B89D, con el taco en #325F4C): el piso del hero y la cenefa. El verde de la foto bajado de tono, con el taco en verde oscuro y no negro: a todo contraste parecía un render de videojuego.
- **Ladrillo claro** (#D6E7DD): el piso pálido de Visitanos, que va detrás de una placa y no compite con ella.
- **Verde acción** (#22604A): botones primarios, enlaces, lo elegido, el anillo de foco. Hover en #194B39.
- **Verde tenue** (#DDEAE2, hover #CFE3D7): lo accionable que no grita: "Agregar", la cuenta de cada repisa, la flecha recta del título, la caja final "Ver los N productos".

### Secondary
- **Madera** (#9A3E22): el zócalo donde la pared se junta con el piso del hero, el canto al pie del encabezado del catálogo y el canto bajo cada repisa del catálogo.
- **Luz de la madera** (#B4583A): la franja de 3px que da el filo al canto de cada repisa. Solo ahí.

### Tonos de producto (catálogo y vitrina)
Seis pares de la paleta del local, cada uno un tono lleno y su claro. El lleno es tinta sobre el claro y fondo para el texto blanco:

- **Agua** (#23656A / #DAECEC), **madera** (#9A3E22 / #F4E1D6), **mostaza** (#7F620F / #F5EBC8), **verde** (#2F6B53 / #E1EEE6) y **gris verdoso** (#56635C / #E8ECE6): en el catálogo, los tipos de producto (el frente de las cajas sin foto, el recuadro de un producto sin foto, el icono del título de cada repisa; lo que no tiene tipo va en gris verdoso).
- **Noche** (#133629 / #DDEAE2): solo en la vitrina, el verde noche con el verde tenue.

En la vitrina cada necesidad lleva uno: Diabetes en agua, Presión y corazón en madera, Niños y bebés en mostaza, Gripe y alergia en verde, Dolor y fiebre en noche, Estómago en gris verdoso. El lleno es la franja de arriba del bloque y la tinta de su "Ver más"; el claro, el frente de las cajas sin foto y el fondo de "Ver más" al pasar el mouse.

"Lo más vendido" no es un tipo de producto: su título lleva el **tono destacado**, el verde acción lleno con una estrella blanca. Solo lo usa ese título; cada caja de esa repisa lleva el tono de su categoría.

### Neutral
- **Suelo** (#FFFFFF): blanco puro. Ni blanco hueso, ni gris cemento, ni crema.
- **Placa** (#FEFEFC): lo que se apoya encima (la placa del hero, el panel de Visitanos, las preguntas, las cajas del catálogo y de la vitrina, los enlaces a categorías, las flechas de la repisa). Al pasar el mouse por una flecha o un enlace a categoría, #F1F6F2.
- **Placa de la vitrina** (#F6F8F5): el fondo de cada bloque de la vitrina, un punto más verdoso que la placa para que las cajas blancas se despeguen de él.
- **Tinta** (#16201B) para leer y **tinta secundaria** (#4A5851, 6,9:1 sobre el suelo).
- **Líneas** (#DADFD6, y #B2BBB2 para bordes de controles).
- **Verde noche** (#133629): el footer, el visor de fotos, la barra de la lista.

### Tertiary
- **Taco** (#1C1D1A): el oscuro de los cruces del piso y de la sombra de la pared sobre él. En la interfaz el taco se dibuja en **verde muy oscuro** (#1F3E31), no negro.
- **Cartulina** (#F5D13D): el amarillo de los rótulos del estante. Marca, no decora: el trazo bajo el titular, la selección de texto, el subrayado del menú al pasar el mouse y el número de la lista de consulta.

**The Legend Rule.** El piso va donde se habla del lugar (el hero y Visitanos); la madera, como zócalo y canto de estante (el zócalo del hero, el pie del encabezado del catálogo y el canto bajo cada repisa del catálogo, donde se paran los productos); la cenefa, en el borde del footer del catálogo. Fuera de ahí no aparecen. La madera nunca es un adorno: siempre sostiene algo. Por eso la vitrina de la portada va sin madera ni repisas: sus cajas no están paradas en el estante, están en bloques de color sobre el suelo. La pared mostaza ya no aparece desde que salió "Por qué la gente vuelve".

**The Cartulina Rule.** El amarillo nunca es un botón ni un fondo de sección. Si aparece en más de tres lugares por pantalla, dejó de marcar. Por eso el puesto de "Lo más vendido" va en blanco y no en cartulina, y la mostaza de la vitrina es el tono hondo (#7F620F), no la cartulina.

**The No Gray Rule.** El suelo no vuelve al gris cemento: esa fue la causa principal de que la primera versión se viera vacía.

## Typography

**Archivo** (Omnibus-Type, Buenos Aires), un solo archivo woff2 autoalojado en
`public/fonts/archivo.woff2`: la latina del eje de peso 400 a 850 a ancho
normal, 33 KB. Respaldo: Segoe UI, system-ui, Helvetica Neue, Arial.

- **Display** (800, clamp 2.3rem a 3.65rem, interlineado 1.02, -0.032em): el titular del hero y el del catálogo. El tope lo deja en tres renglones en escritorio; el del hero va a 3.15rem como máximo, para que entre en una pantalla baja.
- **Headline** (800, clamp 1.9rem a 3.05rem): los títulos de sección, "¿Qué necesitás hoy?" incluido.
- **Title** (750 a 800, 1.14rem a 1.8rem): preguntas, bloques de Visitanos y el título de cada repisa (800, clamp 1.18rem a 1.42rem).
- **Rótulo de la vitrina** (800, clamp 1.45rem a 1.9rem, interlineado 1.05, -0.03em): el nombre de cada necesidad, en blanco sobre su franja. Al lado, la cuenta "N productos" en 650, 0.9rem, con `tabular-nums`; debajo, una línea de lo que trae en 0.96rem, blanco al 88%.
- **Body** (400, 1rem, interlineado 1.55, 44 a 62 caracteres de ancho). El nombre de un producto en su caja va en 600, 0.95rem, interlineado 1.28 (en la vitrina, 0.92rem; 0.86rem en el teléfono).
- **Label** (550 a 650, 0.84rem a 0.97rem): botones, chips, navegación. Los números van con `tabular-nums`.
- **Marca en el frente** (800, interlineado 1.04, -0.02em): la primera palabra del nombre (las dos primeras si la primera es corta), en la tinta del tono sobre el frente de una caja sin foto, como la cara de la caja. Sigue al ancho de la caja: clamp 0.95rem a 1.5rem en el catálogo, clamp 1rem a 1.6rem en la vitrina. Va en las repisas, en las páginas de categoría, en los vecinos y en la vitrina; al buscar en `/catalogo` el frente vuelve al icono.

**The No Eyebrow Rule.** Ningún rótulo chico en mayúsculas arriba de un título. El título habla solo.

**The Whole Name Rule.** El nombre de un producto va entero, nunca cortado con puntos suspensivos: "x 1 Tab. Uni." es lo que la farmacia reconoce cuando le llega por WhatsApp.

## Layout

Contenedor de 1200px con 28px de lateral (20px en teléfono, siempre con
`padding-inline`, nunca con el shorthand, que pisaba el aire vertical). El aire
vertical sale de `--aire` y `--aire-corto`, que escalan solos con el ancho.

Recorrido de la portada: el hero (pared clara y piso en perspectiva), la
vitrina por necesidad sobre el suelo blanco, la galería de fotos reales, las
preguntas en una placa con WhatsApp al lado, Visitanos sobre el piso visto
desde arriba y el footer verde noche. Hasta el 7 de noviembre de 2026, entre el
hero y la galería iban el mosaico verde de rubros y la pared mostaza.

**La vitrina.** Arriba, "¿Qué necesitás hoy?" con su línea a la izquierda y los
dos botones a la derecha, alineados abajo; en el teléfono los botones van
apilados y a lo ancho. Debajo, los bloques: dos columnas desde 900px (con un
hueco de clamp 18px a 26px), una sola por debajo. Cada bloque muestra seis
productos distintos (ninguno que ya esté arriba de otro bloque ni dos con la
misma primera palabra), tres por fila con 12px entre cajas y 16px de relleno; en el teléfono
(560px o menos), dos por fila con 10px y 12px de relleno. Los nombres guardan
el alto de tres renglones (dos en el teléfono), así los bloques vecinos miden
lo mismo y sus "Ver más" quedan a la misma altura. Al pie, separado por
`--aire-corto`, el aviso de la receta y una fila de enlaces a las categorías
(en el teléfono, en dos columnas parejas).

Recorrido de `/catalogo`: el encabezado con su canto de madera (el titular, el
párrafo y, debajo, "Mandanos la foto de tu receta"), el buscador pegado bajo el
header, la repisa "Lo más vendido", los chips de categoría y una repisa por
categoría, cada una con sus más vendidos y la caja final que lleva a la
categoría entera.

**El estante, en dos formas.** La misma caja va en una **fila que se desliza**
(el resumen de `/catalogo`, "Lo más vendido" y los vecinos de un producto) o en
una **grilla** (al buscar, al filtrar con un chip y en la página de cada
categoría). En la fila, la repisa llega de borde a borde de la pantalla, la
primera caja arranca alineada con el contenedor y se detiene con una caja justo
en el borde (scroll-snap, sin barra de desplazamiento): 148px por caja en el
teléfono, 172 desde 640px y, desde 1200px, seis justas en el ancho del
contenedor. En la grilla son 2, 3, 4 y 5 columnas a partir de 640, 900 y
1200px, con 12px entre cajas (14 desde 900) y 18px entre filas; el título de la
categoría queda pegado arriba mientras pasan sus cajas (no en el teléfono,
donde el header y el buscador ya ocupan 145px fijos) y el canto cierra la
categoría. Las columnas son un número fijo por corte, nunca `auto-fill`: la
altura estimada de cada categoría fuera de pantalla depende de ellas. Entre
repisas, clamp 34px a 48px.

En la página de un producto, la repisa de vecinos arranca donde estaría ese
producto en el estante (el último de antes a la vista y después sus otras
presentaciones), no en la punta.

Cortes: 1040px (hamburguesa, tiene que coincidir con `CORTE_MOVIL` en
`Header.jsx`), 980px (todo a una columna), 760px, 560px, 420px. El estante
suma los suyos: 640px, 900px y 1200px; la vitrina usa 900px (dos columnas de
bloques) y 560px (dos productos por fila).

## Elevation & Depth

Una sola sombra, teñida del verde de la casa, para lo que está apoyado encima
de algo: `0 0 0 1px rgba(19,54,41,.08), 0 1px 2px rgba(19,54,41,.07), 0 18px 38px -18px rgba(19,54,41,.34)`
(las fotos, las placas, las preguntas, los bloques de la vitrina). La foto del
hero lleva una más larga porque está parada sobre el piso, y el panel de
Visitanos una más marcada porque flota sobre el piso visto desde arriba.

Las cajas del catálogo y de la vitrina llevan una versión más corta de la misma
idea, un anillo de 1px y una sombra suave hacia abajo (`0 0 0 1px rgba(19,54,41,.09), 0 10px 20px -14px rgba(19,54,41,.42)`):
están paradas, no flotando. En el catálogo, elegida, el anillo pasa a 2px en
verde acción. En la vitrina, solo con mouse, la caja se levanta 2px y la sombra
crece (`0 0 0 1px rgba(19,54,41,.12), 0 16px 26px -16px rgba(19,54,41,.5)`).
Las flechas de la repisa, que sí flotan sobre las cajas, llevan
`0 0 0 1px rgba(19,54,41,.1), 0 10px 24px -12px rgba(19,54,41,.5)`.

La madera deja sombra sobre lo que tiene debajo, cálida y no verde: el canto
del encabezado del catálogo (`0 8px 12px -8px rgba(80,32,14,.45)`) y el de cada
repisa (`0 12px 14px -10px rgba(80,32,14,.45)`).

La otra profundidad es la del hero: el piso en perspectiva (`rotateX` dentro de
un contenedor con `perspective`), con la sombra de la pared sobre las primeras
hileras.

**The One Shadow Rule.** En una placa, el contorno es el anillo de la sombra, nunca un `border` más una sombra.

## Shapes

Las piezas del piso y los tacos son cuadrados (son material, no interfaz); las
fotos, placas, tarjetas, los bloques de la vitrina y sus cajas llevan 10px y
los controles (botones, campos, chips, los enlaces a categorías, las flechas de
la repisa) 8px. Las pastillitas de cuenta, el puesto de "Lo más vendido" y la
etiqueta "Posiblemente agotado" llevan 6px. La caja de un producto del catálogo
es la excepción con sentido: 10px arriba y 4px abajo, porque está parada sobre
la madera; la de la vitrina, que no está en un estante, lleva 10px parejo. El
frente de una caja es cuadrado (4:3 en el teléfono, en la vitrina). El logo va
sin caja. El punto de "Abierto ahora" es un taco: cuadrado.

## Components

- **El logo**: el de la farmacia, con la copa de Higía haciendo de "S" de "San" (`public/logo.svg`). En tinta y sin caja en el header, a 48px de alto; en claro (`logo-claro.svg`) y grande en el footer, hasta 640px de ancho, donde cierra la página. No se recolorea en verde ni se le agregan fondos: es la marca del local, no una pieza del sistema.
- **La baldosa** (`--baldosa` en `index.css`): una pieza del piso en SVG, con el cuadro verde, sus dos triángulos apenas marcados, la cinta y un cuarto de taco en cada esquina; repetida forma el piso entero. El manchado del cemento lo da un `feTurbulence` dentro del mismo SVG.
- **El piso en perspectiva** (`Piso.jsx`): 40 x 5 baldosas en un plano inclinado al pie del hero, con un zócalo de madera de 5px arriba, la sombra suave de la pared y, abajo, un degradado que lo disuelve en el suelo de la página. Al cargar, cada pieza baja a su lugar desde el fondo y el centro. Es el único momento animado.
- **La cenefa**: una hilera de baldosas chicas (28px) que marca un umbral: arriba del footer del catálogo.
- **La vitrina por necesidad** (`vitrina-html.js`, escrita al compilar): la sección de la portada debajo del hero. Encabezado "¿Qué necesitás hoy?" con dos botones: "Mandanos la foto de tu receta" (secundario, con el globo de WhatsApp) y "Ver todo el catálogo" (primario).
- **El bloque de necesidad**: una placa de la vitrina (#F6F8F5, 10px, la sombra de la casa, el contenido recortado a la placa). Arriba, la **franja** en el tono lleno de la necesidad: el nombre en blanco a la izquierda, "N productos" a la derecha en la misma línea base, y debajo una línea de lo que trae. Debajo, seis cajas. Al pie, "Ver más".
- **La caja de la vitrina**: blanca, 10px, anillo de 1px y la sombra corta de las cajas. El frente es un cuadrado: la foto propia de la farmacia contenida sobre blanco, con 10px de margen (nunca recortada); o, sin foto, la cara de una caja de verdad: el tono claro del bloque con el icono del tipo de producto (el mismo del catálogo) grande en el centro de la parte de arriba (36% del ancho), en la tinta del bloque, y abajo la marca en blanco, 800, sobre una franja del tono lleno del bloque. Con la marca suelta y un icono chico en la esquina, el cuadrado se leía como una foto que no cargó. Debajo, el nombre entero. Toda la caja es un enlace a la página del producto: no lleva "Agregar". Al apretar baja a .97 con la curva de la casa; solo con mouse se levanta 2px y el nombre se subraya.
- **"Ver más"**: el pie del bloque, no una caja: una fila de 52px a lo ancho, separada por una línea fina arriba, con "Ver N más" en la tinta del bloque (700) y un chevron que gira al abrir. Abre el bloque en su lugar (un `<details>`, sin JavaScript) y muestra hasta 24 productos de la necesidad en la misma grilla (los demás, "Hay N más en el catálogo" con su enlace, porque abrir 112 desplegaba 13.000px en el teléfono), que entra con un desliz corto de 6px (.24s, la curva de la casa; con "reducir movimiento", de una). Al apretar, .97; con mouse, el fondo pasa al tono claro.
- **El pie de la vitrina**: el aviso de la receta en tinta secundaria y, debajo, "¿Buscás otra cosa?" seguido de las categorías del catálogo como enlaces de 40px de alto, sobre placa con un borde interior de 1px en la línea de control, 8px de radio; al apretar .97, con mouse #F1F6F2.
- **Botones**: primario verde con una sombra corta y pegada (no flotante), secundario sobre placa con borde que se oscurece al pasar el mouse, claro para superficies oscuras. 50px de alto; al apretar bajan 1px. "Mandanos la foto de tu receta" es siempre el secundario con el globo de WhatsApp, igual en la vitrina y bajo el párrafo del encabezado del catálogo. El del header lleva su icono adelante (el pin de "Cómo llegar" en la portada, el globo de WhatsApp en el catálogo y las fichas) y, hasta 1040px, queda solo en el icono: un cuadrado verde de 44px al lado de la hamburguesa.
- **Al dedo**: con puntero grueso (`pointer:coarse`), lo que se toca mide 44px: chips, la cruz del buscador, quitar de la lista, las categorías de la vitrina y los enlaces sueltos del pie y de Visitanos. Todo lo que se toca se apaga a .7 mientras está apretado; los cambios al pasar el mouse van solo con mouse. La barra del navegador (`theme-color`) toma el color del header, #FFFFFF.
- **Estado abierto/cerrado**: un taco de 10px verde (con latido, porque es un dato vivo) o ladrillo quemado, y el texto al lado.
- **Placa**: superficie clara con la sombra de la casa, para la dirección del hero, el panel de Visitanos, las preguntas y el vacío del catálogo.
- **Encabezado del catálogo**: banda verde muy clara con el titular, el párrafo y el botón de la receta, la foto de los estantes al lado (no en el teléfono), y abajo el canto de madera de 6px con su sombra.
- **La caja de producto**: un producto parado en el estante, igual en `/catalogo`, en cada categoría y entre los vecinos. Placa clara, 10px arriba y 4px abajo, anillo de 1px y sombra suave. Arriba, el **frente** de 112px: la foto entera sobre blanco (contenida, nunca recortada, porque un recorte se come la concentración escrita en la caja) o, sin foto, el tono de su tipo con la marca escrita grande en la tinta del tono y el icono del tipo reducido a una marca de 22px en la esquina. Debajo, el nombre entero. El frente y el nombre son un enlace a la página del producto (se subraya al pasar el mouse). Abajo de todo, "Agregar" a lo ancho de la caja: verde tenue con un signo más, 42px de alto, 8px de radio; al apretar se achica a .97 con la curva de la casa. Elegida, el botón pasa a verde lleno con la tilde y dice "Agregado", y la caja entera lleva el anillo de 2px en verde. Las cajas de una fila se estiran a la más alta, así "Agregar" queda a la misma altura en todas.
- **Posiblemente agotado**: una etiqueta debajo del nombre, en madera clara (#F4E1D6) con texto madera y el taco cuadrado del estado "Cerrado" adelante, 6px de radio. La misma en la caja y en la página del producto. El botón de la lista no cambia: que pregunten igual. La vitrina no muestra los posiblemente agotados.
- **La repisa**: lo que antes era la placa de cada categoría. Sin placa alrededor: el título va suelto sobre el suelo, abierto por un cuadrado de 36px en el tono del tipo con su icono, el nombre y la cuenta en una pastillita verde tenue; en `/catalogo` el título entero lleva a la categoría, con una flecha recta en un cuadrado verde tenue a la derecha que se corre un poco al pasar el mouse (recta, no el chevron, que es el de correr la repisa). Debajo, las cajas, y debajo de las cajas el **canto de madera** (9px) con su luz de 3px arriba y la sombra cálida que deja.
- **Lo más vendido**: la primera repisa de `/catalogo`, bajo el buscador, con el título en el tono destacado. Los doce más vendidos, cada uno con su puesto en un cuadrito blanco de 6px de radio arriba a la izquierda del frente. Termina en una caja de WhatsApp. Solo va en el resumen: al buscar, cada producto aparece una vez, en su categoría.
- **La caja final**: la última de cada repisa del resumen, "Ver los N productos de …", en verde tenue sin sombra, con un cuadrado de placa de 44px y la flecha recta adentro. La de "Lo más vendido" lleva el globo de WhatsApp en lugar de la flecha.
- **Flechas de la repisa**: solo con mouse (en el teléfono se desliza con el dedo, y sin JavaScript no se dibujan). Cuadrados de placa de 44px con 8px de radio y un chevron verde, centrados en el borde de la primera y la última caja, a la altura del frente para no tapar el nombre; en la punta desaparecen. Corren la repisa una tanda (lo que se ve, menos una caja).
- **Recuadro sin foto**: en la página de un producto sin foto, el icono del tipo sobre su tono, chico: un icono no dice nada que el nombre no diga. Con foto, el recuadro es grande (de 240 a 360px en la computadora, todo el ancho en el teléfono).
- **Filtros del catálogo**: chips blancos de borde fino con la cuenta en una pastillita verde clara; el elegido, verde lleno. En la página de una categoría son enlaces a las otras, con la actual en verde lleno.
- **Migas de pan**: arriba del titular en las páginas de categoría y de producto, en el gris de leer, 0.92rem y en minúscula, separadas por una flechita. No son un rótulo: son el camino de vuelta.
- **Cabecera de un producto**: el mismo encabezado del catálogo (banda verde clara, canto de madera), con la foto o el recuadro del tipo a la izquierda y el nombre (más chico que el display: es un nombre, no una frase), "Preguntar por WhatsApp" y "Agregar a tu lista" pegados al nombre, y la nota debajo. Abajo, sus vecinos en una repisa que se desliza.
- **Barra de la lista**: verde noche, con el número en un cuadrito de cartulina y "Enviar por WhatsApp" en botón claro.

## Do's and Don'ts

- **Do** usar solo fotos reales del local. **Don't** dibujar huecos de fotos que faltan: las que no existen no se muestran.
- **Do** respetar la leyenda (piso, madera, cenefa). **Don't** usar el piso de fondo de adorno.
- **Do** poner el canto de madera bajo cada repisa del catálogo, donde se paran los productos. **Don't** usar la madera como franja decorativa donde no sostiene nada, ni ponerla en la vitrina de la portada.
- **Do** dibujar el piso en tonos suaves y el taco en verde oscuro. **Don't** volver al negro y blanco puros ni al verde saturado a todo contraste.
- **Do** mantener el suelo claro (#FFFFFF). **Don't** volver al gris cemento, al blanco hueso ni pasar a crema.
- **Do** usar Archivo en 800 para títulos y 400 para leer. **Don't** traer una segunda familia ni volver a Google Fonts.
- **Do** dejar el titular del hero en tres renglones en escritorio. **Don't** subir el tope de 3.65rem.
- **Do** dibujar iconos nuevos en `Iconos.jsx` (rejilla 24, trazo 1.75). **Don't** usar emoji ni caracteres como ✕ o →.
- **Do** mantener una sola animación de entrada (el piso). **Don't** volver a revelar cada sección al hacer scroll.
- **Do** mostrar cada producto como una caja con su frente (foto, o marca e icono en su tono). **Don't** volver a los renglones de tabla con el mismo icono repetido, ni meter las categorías del catálogo en placas.
- **Do** darle a cada necesidad de la vitrina su tono lleno en la franja y su claro en los frentes. **Don't** volver a un mosaico de rubros con icono ni a una fila de tarjetas iguales que explican en vez de mostrar productos.
- **Do** escribir el nombre del producto entero. **Don't** cortarlo con puntos suspensivos ni "limpiarlo".
- **Do** dejar las flechas de la repisa solo para el mouse. **Don't** mostrar una barra de desplazamiento en la repisa.
- **Do** escribir cada `:hover` dentro de `@media(hover:hover) and (pointer:fine)`. **Don't** dejar uno suelto: en el teléfono queda puesto después del toque.
- **Don't** usar píldoras (radio completo), halos, texto en degradé ni bordes laterales gruesos.
