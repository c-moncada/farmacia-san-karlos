# Historia del diseño (septiembre y octubre de 2026)

Sacado de CLAUDE.md el 11 de diciembre de 2026, tal cual estaba, para que no se cargue en cada sesión. Se lee cuando se toca lo que cuenta. Los "pendientes" que nombra van con la numeración vieja (el 4 de hoy era el 6, el 3 era el 4, el 5 era el 7, el 6 era el 8 y el 7 era el 9).

### El catálogo, al nivel de la portada (1 de octubre de 2026)

Pedido: "mejorá el catálogo para que se vea igual de bonito". Mismo
funcionamiento, mismo HTML de la lista (ni un cambio en `buscar.js` ni en
`lista-consulta.js`); cambió cómo se ve:

- **Encabezado con la foto de los estantes** al lado del titular, sobre una
  banda verde muy clara, y abajo el **canto de madera** del estante (reemplaza
  la cenefa, que a 28px se leía como un cierre de cremallera). La foto es
  perezosa y en ≤760px no se muestra: en el teléfono el buscador tiene que
  quedar a la vista sin bajar, y así ni se descarga.
- **Cada categoría es una placa clara** con su título adentro (pegado arriba,
  con el fondo de la placa), como las preguntas de la portada.
- **Color e icono por tipo de producto** en las miniaturas sin foto y en el
  título: `lista-html.js` escribe `data-tipo` en cada `<section>` deduciéndolo
  del nombre de la categoría con reglas (`TIPOS`), y el CSS
  (`.cat-grupo[data-tipo]`) pone `--tono` e `--ico`. Cuatro tonos de la
  paleta del local (verde, mostaza, madera, agua). Una categoría que no
  coincida con ninguna regla cae en "otros" (una bolsa, en gris verdoso).
- Buscador con borde fino y sombra suave, filtros con la cuenta en una
  pastillita, "Agregar" como pastilla verde clara sin borde.

### Tercera pasada: más profesional (30 de septiembre de 2026)

Pedido del usuario: "que se vea visualmente más profesional, aún más bonita".
La estructura quedó; lo casero estaba en la ejecución, y se corrigió ahí:

- **Los pisos, bajados de tono.** El del hero y la cenefa usan el verde de la
  foto más claro con el taco en verde oscuro (no negro), la sombra de la pared
  más suave y un degradado abajo que lo disuelve en el suelo. A todo contraste
  parecía un render de videojuego al lado de la foto real. El de Visitanos es
  una versión pálida (`--baldosa-clara`) que ya no compite con el panel.
- **El mosaico, sin marco**: esquinas redondeadas, cintas de 10px y tacos verde
  oscuro solo en los cruces de adentro. La foto de los estantes va a todo
  color; el oscuro sube en diagonal solo donde va el texto.
- **Las razones, en tarjetas** claras sobre la pared, cada una con su icono
  (`persona`, `charla`, `capsula`, `corazon` en `Iconos.jsx`, el nombre en
  `RAZONES.ico`) al lado del título. Zócalo de 6px en vez de 12.
- Sombras de botones cortas y pegadas; grano del ladrillo casi imperceptible.

### Segunda pasada: el local por dentro (30 de septiembre de 2026)

El usuario vio la primera versión del piso y dijo que había quedado
"demasiado simple, ya no parece una plantilla, pero quedó vacío y feo". Lo
medido: el suelo gris cemento en toda la página, solo el piso del local (sin
paredes, madera ni la calidez de las fotos), tres cajas grises de fotos
faltantes, un manchado que se leía como camuflaje, la franja de baldosas plana
y todo cuadrado y sin profundidad. Se mantuvo la idea y se llenó con el local
entero:

- **El hero es una escena**: la pared arriba, el piso **en perspectiva** abajo
  (`rotateX` dentro de un contenedor con `perspective`), el zócalo de madera
  donde se juntan, y la foto y su placa paradas sobre el piso.
- **La pared mostaza** (#E6CD6C) con zócalo de madera en "Por qué la gente
  vuelve": las cuatro razones en dos columnas grandes.
- **La pieza de medicamentos lleva la foto de los estantes** (las cartulinas de
  ABBOTT, FERRER, KARNEL), con el ladrillo abajo para el texto.
- **Suelo blanco de cal** (#F6F7F2) en vez de gris; placas claras con una sola
  sombra teñida de verde; 10px en placas y fotos, 8px en controles.
- Grano fino en vez de manchas; las preguntas en una placa con WhatsApp al lado;
  el canto de madera bajo cada categoría del catálogo.
- Las fotos que faltan no se dibujan (ver "Cómo entran las fotos").

La leyenda creció: piso donde se habla del lugar, pared donde habla la gente,
madera en zócalos y estantes, cenefa en umbrales. Todo en `DESIGN.md`.

### Rediseño: el piso del local (30 de septiembre de 2026)

Se reemplazó el mundo visual entero con las skills Impeccable (que manda) y
Taste. Textos, anclas, datos, SEO y funcionamiento no cambiaron. La dirección
salió de un sorteo entre siete sistemas del mundo real de la farmacia y la
eligió el usuario: **el sitio colocado como el piso del local**, el ladrillo
hidráulico verde con cintas blancas y tacos negros que se ve en
`public/img/interior.jpg`. El sistema completo está en `DESIGN.md`; el contrato
de la dirección, en `.impeccable/briefs/sitio.md`.

- **Leyenda estricta**: el piso aparece solo donde se habla del lugar físico
  (el hero, el mosaico de "Qué encontrás", la placa de "Visitanos"). La cenefa, una hilera de baldosas chicas, marca un umbral: el
  borde del footer del catálogo (en la portada el footer va sin cenefa porque
  viene pegado al piso de Visitanos). El encabezado del catálogo termina en el
  canto de madera del estante.
- La baldosa es un SVG en `--baldosa` (`index.css`), dibujado de la foto: el
  cuadro verde con su X apenas marcada, la cinta y un cuarto de taco en cada
  esquina; repetida, los cuartos forman los tacos. El manchado del cemento es un
  `feTurbulence` dentro del mismo SVG.
- En el mosaico de rubros, los tacos de los cruces los dibuja el `::before` de
  cada pieza, que se estira el ancho de la cinta hacia afuera y pinta un
  cuadrado negro en cada esquina. Domicilio va en la pieza negra.
- Suelo de cemento frío (#EFF1EB), nunca crema; la segunda pasada lo cambió
  por blanco de cal porque el gris se veía apagado. Amarillo de cartulina solo
  para marcar: el trazo del titular, la selección y el número de la lista.
- **El hero lleva la foto del interior**, no la fachada: los estantes llenos
  dicen "farmacia" de un vistazo y abajo se ve el piso verde. La fachada pasó a
  la galería y sigue siendo el `og:image`.
- Archivo en un solo archivo autoalojado; esquinas de 4px en todo, sin
  píldoras; iconos del visor (`cerrar`, `anterior`, `siguiente`) dibujados en
  `Iconos.jsx` en lugar de los caracteres de la fuente.
- El catálogo es el estante, no el piso: renglones de tabla con una línea
  abajo en vez de tarjetas, cuentas con números tabulares, la barra de la lista
  en verde noche con el número en un cuadrito de cartulina.
