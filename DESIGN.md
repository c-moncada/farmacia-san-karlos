---
name: Farmacia San Karlos
description: El sitio colocado como el piso del local, ladrillo hidráulico verde con cintas blancas y tacos negros.
colors:
  cemento: "#EFF1EB"
  cinta: "#FAFBF7"
  linea: "#D3D9D0"
  linea-fuerte: "#AEB8AF"
  ladrillo: "#2F6B53"
  ladrillo-franja: "#579B7F"
  verde: "#22604A"
  verde-hover: "#194B39"
  verde-noche: "#133629"
  verde-tenue: "#DDEAE2"
  taco: "#1C1D1A"
  tinta: "#16201B"
  tinta-2: "#4A5851"
  cartulina: "#F5D13D"
  abierto: "#1F8F5C"
  cerrado: "#A8541E"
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
    fontSize: 1.24rem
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
    fontSize: 0.93rem
    fontWeight: 650
    lineHeight: 1.2
rounded:
  baldosa: 4px
  marca: 3px
spacing:
  aire: clamp(44px, 6.2vw, 92px)
  aire-corto: clamp(22px, 3vw, 40px)
  cinta-ancho: 18px
  gutter: 28px
components:
  button-primary:
    backgroundColor: "{colors.verde}"
    textColor: "#FFFFFF"
    typography: "{typography.label}"
    rounded: "{rounded.baldosa}"
    height: 50px
    padding: 0 24px
  button-primary-hover:
    backgroundColor: "{colors.verde-hover}"
  button-secondary:
    backgroundColor: transparent
    textColor: "{colors.tinta}"
    rounded: "{rounded.baldosa}"
    height: 50px
  button-secondary-hover:
    backgroundColor: "{colors.tinta}"
    textColor: "{colors.cemento}"
  button-claro:
    backgroundColor: "{colors.cinta}"
    textColor: "{colors.verde-noche}"
    rounded: "{rounded.baldosa}"
  chip:
    backgroundColor: "{colors.cinta}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.baldosa}"
    height: 40px
  chip-pressed:
    backgroundColor: "{colors.verde}"
    textColor: "#FFFFFF"
  rubro-tile:
    backgroundColor: "{colors.ladrillo}"
    textColor: "#FFFFFF"
    padding: 26px
  placa:
    backgroundColor: "{colors.cinta}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.baldosa}"
---

# Design System: Farmacia San Karlos

## Overview

**"El piso del local."** Todo el sitio sale del piso de la farmacia, que está en
sus fotos: ladrillo hidráulico verde jade, cintas de cemento blanco entre pieza
y pieza, y un taco negro donde se cruzan dos cintas. Nadie más puede tener ese
piso; es lo que separa este sitio de la farmacia de catálogo en serie (blanco
clínico, cruz verde, tarjetas con icono).

La portada persuade: en una pantalla dice que es una farmacia de barrio real,
con estantes llenos, y deja a mano WhatsApp y el catálogo. El catálogo opera:
es un índice con disciplina de tabla, donde lo único que importa es encontrar
un producto y mandarlo a la lista.

**Key Characteristics:**
- Suelo de cemento frío, nunca crema; el verde ocupa regiones enteras, no acentos sueltos.
- Una sola familia tipográfica (Archivo), autoalojada, con saltos de peso claros.
- Esquinas casi rectas en todo: botones, chips, placas, fotos. Nada de píldoras.
- Un único momento animado: la franja de piso que se coloca al cargar.
- Leyenda estricta: el piso aparece solo donde se habla del lugar físico.

## Colors

La paleta es la del local: el cemento, el ladrillo, el taco y la cartulina de
los rótulos del estante.

### Primary
- **Ladrillo hondo** (#2F6B53): las piezas del mosaico de "Qué encontrás". Es el tono que aguanta texto blanco (6,3:1).
- **Ladrillo de franja** (#579B7F): el verde verdadero del piso, solo en la franja del hero y en los pisos decorativos, donde no hay nada que leer.
- **Verde acción** (#22604A): botones primarios, enlaces, lo elegido. Hover en #194B39.

### Neutral
- **Cemento** (#EFF1EB): el suelo de toda la página.
- **Cinta** (#FAFBF7): las cintas blancas del piso y las placas que se apoyan sobre él (la de dirección del hero, la de Visitanos, la caja de búsqueda).
- **Tinta** (#16201B) para leer y **tinta secundaria** (#4A5851, 6,6:1 sobre cemento) para lo que acompaña.
- **Líneas** (#D3D9D0 y #AEB8AF para bordes de controles).
- **Verde noche** (#133629): el footer, el visor de fotos, la barra de la lista.

### Tertiary
- **Taco** (#1C1D1A): los cuadritos negros del piso y la pieza de servicio a domicilio.
- **Cartulina** (#F5D13D): el amarillo de los rótulos escritos a mano del estante. Marca, no decora: el trazo bajo el titular, la selección de texto y el número de la lista de consulta.

**The Cartulina Rule.** El amarillo nunca es un botón ni un fondo de sección. Si aparece en más de tres lugares por pantalla, dejó de marcar.

**The No Cream Rule.** El suelo es cemento frío. Cualquier deriva hacia crema, beige o marfil es un error, aunque se vea "cálido".

## Typography

**Archivo** (Omnibus-Type, Buenos Aires), un solo archivo woff2 autoalojado en
`public/fonts/archivo.woff2`: la latina del eje de peso 400 a 850 a ancho
normal, 33 KB. Respaldo: Segoe UI, system-ui, Helvetica Neue, Arial.

- **Display** (800, clamp 2.3rem a 3.65rem, interlineado 1.02, -0.032em): solo el titular del hero y el del catálogo. El tope de 3.65rem lo deja en tres renglones en escritorio.
- **Headline** (800, clamp 1.9rem a 3.05rem): los títulos de sección.
- **Title** (750, 1.14rem a 1.62rem): títulos de rubros, razones, preguntas y bloques.
- **Body** (400, 1rem, interlineado 1.55, 44 a 62 caracteres de ancho): los párrafos.
- **Label** (550 a 650, 0.84rem a 0.97rem): botones, chips, navegación. Los números van con `tabular-nums`.

**The No Eyebrow Rule.** Ningún rótulo chico en mayúsculas arriba de un título. El título habla solo.

## Layout

Contenedor de 1200px con 28px de lateral (20px en teléfono). El aire vertical
sale de dos medidas: `--aire` entre secciones y `--aire-corto` del encabezado a
su contenido; las dos escalan solas con el ancho y no se pisan en ningún
`@media`.

La portada alterna densidad: hero partido (texto y foto) con el piso abajo, el
mosaico verde de rubros, una lista tipográfica con foto fija, la galería de
cuatro celdas, las preguntas en dos columnas y la placa de Visitanos apoyada
sobre el piso. El catálogo es una grilla de 1, 2 o 3 columnas fijas por corte
(nunca `auto-fill`, por la estimación de `content-visibility`).

Cortes: 1040px (hamburguesa, tiene que coincidir con `CORTE_MOVIL` en
`Header.jsx`), 980px (todo a una columna), 760px, 560px, 420px.

## Elevation & Depth

Plano por naturaleza: un piso no tiene sombras. La profundidad sale del tono
(cemento, cinta, ladrillo) y de las líneas. Dos excepciones, las dos con
desplazamiento y desenfoque, nunca halos:

- La placa de Visitanos sobre el piso: `0 18px 40px -12px rgba(19,54,41,.38)`.
- La barra y el detalle de la lista de consulta, que flotan sobre el catálogo: `0 14px 34px -10px rgba(12,32,24,.55)`.

**The Flat Floor Rule.** Si una tarjeta necesita sombra para separarse, le falta una línea o un cambio de tono, no una sombra.

## Shapes

Esquinas de baldosa: 4px en todo (botones, chips, placas, fotos, la caja de
búsqueda), 3px en la marca y el contador. El único cuadrado perfecto con
sentido propio es el taco, que se repite en el punto de "Abierto ahora".

## Components

- **La baldosa** (`--baldosa` en `index.css`): una pieza del piso en SVG, con el cuadro verde, sus dos triángulos apenas marcados, la cinta y un cuarto de taco en cada esquina; repetida forma el piso entero. El manchado del cemento lo da un `feTurbulence` dentro del mismo SVG.
- **La franja de piso** (`Piso.jsx`): 40 columnas por 2 hileras al pie del hero, que se colocan desde el centro hacia los bordes al cargar. Es el único momento animado.
- **La cenefa**: una hilera de baldosas chicas (28px) que marca un umbral. En el pie del encabezado del catálogo y arriba del footer del catálogo.
- **El mosaico de rubros**: piezas de ladrillo separadas por cintas de 18px, con los tacos dibujados por el `::before` de cada pieza. Medicamentos ocupa 2x2; domicilio va en la pieza negra con WhatsApp.
- **Botones**: primario verde con texto blanco, secundario con borde de tinta que se llena al pasar el mouse, claro para superficies oscuras. 50px de alto, sin sombra; al apretar bajan 1px.
- **Estado abierto/cerrado**: un taco de 10px verde (con latido, porque es un dato vivo) o ladrillo quemado, y el texto al lado.
- **Placa**: superficie de cinta con línea fina, para la dirección del hero, el panel de Visitanos y el vacío del catálogo.
- **Renglón de producto**: sin caja; una línea abajo, foto o frasco de 48px, el nombre y "Agregar" en un recuadro que al elegirlo pasa a verde con la tilde.
- **Barra de la lista**: verde noche, con el número en un cuadrito de cartulina y "Enviar por WhatsApp" en botón claro.

## Do's and Don'ts

- **Do** usar el piso solo donde se habla del lugar (hero, rubros, Visitanos). **Don't** ponerlo de fondo de adorno en otra sección.
- **Do** mantener el cemento frío (#EFF1EB). **Don't** cambiarlo por crema o blanco puro.
- **Do** usar Archivo en 800 para títulos y 400 para leer. **Don't** traer una segunda familia ni volver a Google Fonts.
- **Do** dejar el titular del hero en tres renglones en escritorio. **Don't** subir el tope de 3.65rem.
- **Do** dibujar iconos nuevos en `Iconos.jsx` (rejilla 24, trazo 1.75). **Don't** usar emoji ni caracteres como ✕ o →.
- **Do** mantener una sola animación de entrada (el piso). **Don't** volver a revelar cada sección al hacer scroll.
- **Don't** usar píldoras (radio completo), sombras de halo, texto en degradé ni bordes laterales gruesos.
