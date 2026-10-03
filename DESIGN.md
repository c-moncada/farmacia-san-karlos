---
name: Farmacia San Karlos
description: El sitio armado con el interior del local, el piso de ladrillo hidráulico verde, la pared mostaza, la madera de los estantes y las cartulinas.
colors:
  suelo: "#F6F7F2"
  placa: "#FEFEFC"
  linea: "#DADFD6"
  linea-fuerte: "#B2BBB2"
  ladrillo: "#2F6B53"
  ladrillo-piso: "#84B89D"
  ladrillo-claro: "#D6E7DD"
  verde: "#22604A"
  verde-hover: "#194B39"
  verde-noche: "#133629"
  verde-tenue: "#DDEAE2"
  taco: "#1C1D1A"
  taco-suave: "#1F3E31"
  tinta: "#16201B"
  tinta-2: "#4A5851"
  pared: "#EAD37C"
  pared-2: "#4A4322"
  madera: "#9A3E22"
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
rounded:
  placa: 10px
  control: 8px
spacing:
  aire: clamp(44px, 6.2vw, 92px)
  aire-corto: clamp(22px, 3vw, 40px)
  cinta-ancho: 16px
  gutter: 28px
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
  rubro-tile:
    backgroundColor: "{colors.ladrillo}"
    textColor: "#FFFFFF"
    padding: 26px
  placa:
    backgroundColor: "{colors.placa}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.placa}"
  pared:
    backgroundColor: "{colors.pared}"
    textColor: "{colors.tinta}"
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
contraste, las fotos a todo color, las razones en tarjetas con icono.

**The Craft Rule.** El local se cita, no se calca: los materiales van bajados de
tono para acompañar a las fotos reales, nunca para competir con ellas.

La portada persuade: en una pantalla dice que es una farmacia de barrio real,
con estantes llenos, y deja a mano WhatsApp y el catálogo. El catálogo opera:
es un índice con disciplina de tabla, donde lo único que importa es encontrar
un producto y mandarlo a la lista.

**Key Characteristics:**
- El hero es una escena: la pared arriba, el piso en perspectiva abajo, y la foto y su placa paradas encima.
- El piso de ladrillo, la pared mostaza y la madera, cada uno con un significado fijo (ver la leyenda).
- Fotos reales en lugar de adornos; las que no existen no se dibujan.
- Una sola familia tipográfica (Archivo), autoalojada, con saltos de peso claros.
- Un único momento animado: las baldosas que bajan a su lugar al cargar.

## Colors

La paleta es la del local.

### Primary
- **Ladrillo hondo** (#2F6B53): las piezas del mosaico de "Qué encontrás". Aguanta texto blanco (6,3:1).
- **Ladrillo del piso** (#84B89D, con el taco en #325F4C): el piso del hero y la cenefa. El verde de la foto bajado de tono, con el taco en verde oscuro y no negro: a todo contraste parecía un render de videojuego.
- **Ladrillo claro** (#D6E7DD): el piso pálido de Visitanos, que va detrás de una placa y no compite con ella.
- **Verde acción** (#22604A): botones primarios, enlaces, lo elegido. Hover en #194B39.

### Secondary
- **Pared mostaza** (#EAD37C): la sección "Por qué la gente vuelve", con las razones en tarjetas claras encima.
- **Madera** (#9A3E22): el zócalo donde la pared se junta con el piso, y el canto del estante al pie del encabezado del catálogo.

### Tonos de producto (catálogo)
Cuatro tonos claros de la paleta del local, cada uno con su icono en el mismo tono oscuro, para las miniaturas sin foto y el título de cada categoría: verde (#E1EEE6 / #2F6B53), mostaza (#F5EBC8 / #7F620F), madera (#F4E1D6 / #9A3E22) y agua (#DAECEC / #23656A). Lo que no tiene tipo va en gris verdoso (#E8ECE6 / #56635C).

### Neutral
- **Suelo** (#F6F7F2): blanco de cal, apenas verdoso como las cintas del piso. Ni gris cemento ni crema.
- **Placa** (#FEFEFC): lo que se apoya encima (tarjetas, la placa del hero, el panel de Visitanos, las preguntas).
- **Tinta** (#16201B) para leer y **tinta secundaria** (#4A5851, 6,9:1 sobre el suelo).
- **Líneas** (#DADFD6, y #B2BBB2 para bordes de controles).
- **Verde noche** (#133629): el footer, el visor de fotos, la barra de la lista.

### Tertiary
- **Taco** (#1C1D1A): el oscuro de la pieza de servicio a domicilio (#1D2622, apenas verdoso). En la interfaz el taco se dibuja en **verde muy oscuro** (#1F3E31), no negro.
- **Cartulina** (#F5D13D): el amarillo de los rótulos del estante. Marca, no decora: el trazo bajo el titular, la selección de texto, el subrayado del menú al pasar el mouse y el número de la lista de consulta.

**The Legend Rule.** El piso va donde se habla del lugar (hero, "Qué encontrás", Visitanos); la pared, donde habla la gente del local ("Por qué la gente vuelve"); la madera, como zócalo y canto de estante (el pie del encabezado del catálogo); la cenefa, en el borde del footer del catálogo. Fuera de ahí no aparecen.

**The Cartulina Rule.** El amarillo nunca es un botón ni un fondo de sección. Si aparece en más de tres lugares por pantalla, dejó de marcar.

**The No Gray Rule.** El suelo no vuelve al gris cemento: esa fue la causa principal de que la primera versión se viera vacía.

## Typography

**Archivo** (Omnibus-Type, Buenos Aires), un solo archivo woff2 autoalojado en
`public/fonts/archivo.woff2`: la latina del eje de peso 400 a 850 a ancho
normal, 33 KB. Respaldo: Segoe UI, system-ui, Helvetica Neue, Arial.

- **Display** (800, clamp 2.3rem a 3.65rem, interlineado 1.02, -0.032em): el titular del hero y el del catálogo. El tope lo deja en tres renglones en escritorio.
- **Headline** (800, clamp 1.9rem a 3.05rem): los títulos de sección.
- **Title** (750 a 800, 1.14rem a 1.8rem): rubros, razones, preguntas, bloques.
- **Body** (400, 1rem, interlineado 1.55, 44 a 62 caracteres de ancho).
- **Label** (550 a 650, 0.84rem a 0.97rem): botones, chips, navegación. Los números van con `tabular-nums`.

**The No Eyebrow Rule.** Ningún rótulo chico en mayúsculas arriba de un título. El título habla solo.

## Layout

Contenedor de 1200px con 28px de lateral (20px en teléfono, siempre con
`padding-inline`, nunca con el shorthand, que pisaba el aire vertical). El aire
vertical sale de `--aire` y `--aire-corto`, que escalan solos con el ancho.

Recorrido de la portada, con el color como ritmo: el hero (pared clara y piso
en perspectiva), el mosaico verde de rubros con la foto de los estantes, la
pared mostaza con las cuatro razones, la galería de fotos reales, las
preguntas en una placa con WhatsApp al lado, Visitanos sobre el piso visto
desde arriba y el footer verde noche.

Cortes: 1040px (hamburguesa, tiene que coincidir con `CORTE_MOVIL` en
`Header.jsx`), 980px (todo a una columna), 760px, 560px, 420px.

## Elevation & Depth

Una sola sombra, teñida del verde de la casa, para lo que está apoyado encima
de algo: `0 1px 2px rgba(19,54,41,.07), 0 18px 38px -18px rgba(19,54,41,.34)`
(las fotos, las placas, el mosaico, las preguntas). La foto del hero lleva una
más larga porque está parada sobre el piso, y el panel de Visitanos una más
marcada porque flota sobre el piso visto desde arriba. Los renglones del
catálogo no llevan sombra: se separan con una línea.

La otra profundidad es la del hero: el piso en perspectiva (`rotateX` dentro de
un contenedor con `perspective`), con la sombra de la pared sobre las primeras
hileras.

**The One Shadow Rule.** Borde o sombra, nunca las dos cosas en la misma placa.

## Shapes

Dos radios y una regla: las piezas del piso y los tacos son cuadrados (son
material, no interfaz); las fotos, placas y tarjetas llevan 10px y los
controles (botones, campos, chips, las miniaturas del catálogo) 8px. El logo
va sin caja. El punto de "Abierto ahora" es un taco: cuadrado.

## Components

- **El logo**: el de la farmacia, con la copa de Higía haciendo de "S" de "San" (`public/logo.svg`). En tinta y sin caja en el header, a 48px de alto; en claro (`logo-claro.svg`) y grande en el footer, hasta 640px de ancho, donde cierra la página. No se recolorea en verde ni se le agregan fondos: es la marca del local, no una pieza del sistema.
- **La baldosa** (`--baldosa` en `index.css`): una pieza del piso en SVG, con el cuadro verde, sus dos triángulos apenas marcados, la cinta y un cuarto de taco en cada esquina; repetida forma el piso entero. El manchado del cemento lo da un `feTurbulence` dentro del mismo SVG.
- **El piso en perspectiva** (`Piso.jsx`): 40 x 5 baldosas en un plano inclinado al pie del hero, con un zócalo de madera de 5px arriba, la sombra suave de la pared y, abajo, un degradado que lo disuelve en el suelo de la página. Al cargar, cada pieza baja a su lugar desde el fondo y el centro. Es el único momento animado.
- **La cenefa**: una hilera de baldosas chicas (28px) que marca un umbral. En el pie del encabezado del catálogo y arriba del footer del catálogo.
- **El mosaico de rubros**: un parche de piso con las esquinas redondeadas (16px) y sin marco; piezas de ladrillo con un brillo de esmalte, separadas por cintas de 10px, y tacos verde oscuro solo en los cruces de adentro (`overflow:hidden` recorta los de la orilla, que se asomaban como marcas de corte). Medicamentos ocupa 2x2 con la foto de los estantes a todo color arriba a la derecha y un oscuro en diagonal abajo a la izquierda para el texto (en el teléfono, derecho desde abajo); domicilio va en la pieza oscura con WhatsApp.
- **La pared**: sección mostaza de borde a borde con el zócalo de madera de 6px abajo, y las cuatro razones en tarjetas claras (sombra teñida de mostaza) con su icono al lado del título, nunca en una cajita encima.
- **Botones**: primario verde con una sombra corta y pegada (no flotante), secundario sobre placa con borde que se oscurece al pasar el mouse, claro para superficies oscuras. 50px de alto; al apretar bajan 1px.
- **Estado abierto/cerrado**: un taco de 10px verde (con latido, porque es un dato vivo) o ladrillo quemado, y el texto al lado.
- **Placa**: superficie clara con la sombra de la casa, para la dirección del hero, el panel de Visitanos, las preguntas y el vacío del catálogo.
- **Renglón de producto**: sin caja propia, dentro de la placa de su categoría; una línea abajo, la foto o la miniatura del tipo, el nombre y "Agregar" en una pastilla verde clara sin borde, que al elegirlo pasa a verde lleno con la tilde. Como en una tienda: la foto y el nombre son un enlace a la página del producto (se subraya al pasar) y la pastilla es un botón aparte, igual de alto que el renglón. Elegido, el renglón entero (enlace y botón) se tiñe de verde muy claro.
- **Encabezado del catálogo**: banda verde muy clara con el titular y la foto de los estantes al lado (no en el teléfono), y abajo el canto de madera de 6px con su sombra.
- **Categoría del catálogo**: una placa clara (14px) con el título adentro, pegado arriba con el fondo de la placa, abierto por el icono del tipo de producto en su tono, y la cuenta en una pastillita. En `/catalogo` el título entero lleva a la página de la categoría, con una flechita en un cuadrito verde claro a la derecha.
- **Miniatura sin foto**: el icono del tipo de producto sobre su tono claro (`[data-tipo]`), 48px (42 en el teléfono). En grande (220px, 88 en el teléfono) es el recuadro de la página de un producto sin foto.
- **Filtros del catálogo**: chips blancos de borde fino con la cuenta en una pastillita verde clara; el elegido, verde lleno. En la página de una categoría son enlaces a las otras, con la actual en verde lleno.
- **Migas de pan**: arriba del titular en las páginas de categoría y de producto, en el gris de leer, 0.92rem y en minúscula, separadas por una flechita. No son un rótulo: son el camino de vuelta.
- **Cabecera de un producto**: el mismo encabezado del catálogo (banda verde clara, canto de madera), con la foto o el recuadro del tipo a la izquierda y el nombre (más chico que el display: es un nombre, no una frase), qué hacer, "Preguntar por WhatsApp" y "Agregar a tu lista" a la derecha. Abajo, sus vecinos en una placa de categoría con el título quieto.
- **Barra de la lista**: verde noche, con el número en un cuadrito de cartulina y "Enviar por WhatsApp" en botón claro.

## Do's and Don'ts

- **Do** usar solo fotos reales del local. **Don't** dibujar huecos de fotos que faltan: las que no existen no se muestran.
- **Do** respetar la leyenda (piso, pared, madera, cenefa). **Don't** usar el piso o la pared de fondo de adorno.
- **Do** dibujar el piso en tonos suaves y el taco en verde oscuro. **Don't** volver al negro y blanco puros ni al verde saturado a todo contraste.
- **Do** mantener el suelo claro (#F6F7F2). **Don't** volver al gris cemento ni pasar a crema.
- **Do** usar Archivo en 800 para títulos y 400 para leer. **Don't** traer una segunda familia ni volver a Google Fonts.
- **Do** dejar el titular del hero en tres renglones en escritorio. **Don't** subir el tope de 3.65rem.
- **Do** dibujar iconos nuevos en `Iconos.jsx` (rejilla 24, trazo 1.75). **Don't** usar emoji ni caracteres como ✕ o →.
- **Do** mantener una sola animación de entrada (el piso). **Don't** volver a revelar cada sección al hacer scroll.
- **Don't** usar píldoras (radio completo), halos, texto en degradé ni bordes laterales gruesos.
