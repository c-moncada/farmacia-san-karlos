---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/App.jsx","src/catalogo/vitrina-html.js","src/index.css","src/data/negocio.js","src/components/Hero.jsx"]
---

# Portada (/)

Modo: Persuade. Quien entra (casi siempre desde el teléfono, muchas veces con
una receta o comprando para alguien de la casa) tiene que ver en segundos que
la farmacia tiene lo suyo, tocar el producto y preguntar por WhatsApp.

Alcance de esta ronda (7 de noviembre de 2026, pedido del usuario): la portada
deja de ser informativa y se enfoca en los productos. Salen "Qué encontrás" y
"Por qué la gente vuelve", el texto del hero se achica a una frase y entra la
vitrina por necesidad. Se queda todo lo que sostiene la búsqueda: el titular,
la dirección, el horario, el mapa, las preguntas (con su FAQPage) y el JSON-LD.
Los medicamentos con receta van con su nombre y el aviso de traer la receta
(decisión del usuario).

## Direction contract

THESIS: La portada muestra el estante por necesidad: seis bloques (diabetes,
presión y corazón, niños y bebés, gripe y alergia, dolor y fiebre, estómago),
todos a la vista a la vez, cada uno con su color y sus productos reales.
Rechaza el mosaico de rubros con icono y la fila de tarjetas iguales que
explican en vez de mostrar.

OWN-WORLD: Suelo blanco. Cada bloque es una placa clara con una franja de su
tono lleno arriba (agua #23656A, madera #9A3E22, mostaza #7F620F, verde
#2F6B53, verde noche #133629, gris verde #56635C), el nombre en blanco 800 y
una línea de lo que trae. Productos en cajas blancas de 12px con la foto
propia sobre blanco o, sin foto, la marca escrita en la tinta del bloque
sobre su tono claro. Sin madera ni repisas: eso es del catálogo. Archivo,
una sola familia.

STORY: Quien llega entiende que hay de todo para lo que le pasa, encuentra su
producto sin buscar, lo toca y pregunta por WhatsApp; si trae receta, manda
la foto. Lo que no ve, lo busca por categoría o en el catálogo.

FIRST VIEWPORT: (la vitrina, debajo del hero) "¿Qué necesitás hoy?" grande a
la izquierda con una línea debajo; a la derecha "Mandanos la foto de tu
receta" y "Ver todo el catálogo" (primario). Debajo, dos columnas de
bloques: Diabetes y Presión y corazón arriba, seis productos cada uno en
tres columnas. En el teléfono, una columna y tres productos por fila.
Interacción propia: "Ver más" abre el bloque en su lugar y muestra hasta 24.
Movimiento: la caja baja a .97 al apretarla y, solo con mouse, se levanta 2px;
ninguna entrada animada (el piso del hero sigue siendo la única).

FORM: Seis bloques a la vista, puesto 2 de 7 en la lista ordenada (segunda
ronda, después de que el usuario descartó el pastillero, el recorrido y la
pizarra). seed:48daa867276ca284

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Sin resolver

- Que el dueño revise la lista de cada bloque: sale de los principios activos
  del nombre y de la composición de la nota aprobada, no de una persona.
- La consulta del pendiente 4 (medicamentos con receta publicados) sigue
  abierta; ahora también salen en la portada.
