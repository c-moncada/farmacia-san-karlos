---
version: 1
slug: "catalogo-html"
primary_target: "catalogo.html"
related_targets: ["src/catalogo/lista-html.js","src/catalogo/fichas-html.js","src/index.css","ficha.html"]
---

# Brief: el catálogo (/catalogo, sus categorías y los vecinos de cada producto)

Solo para desarrollo. No se copia a nada que llegue al navegador.

- **Alcance:** cómo se arma la lista en `/catalogo`, en cada `/catalogo/…` y en
  los vecinos de cada `/producto/…`. El mundo visual es el de DESIGN.md (el
  usuario pidió "mismo estilo"). Textos, datos, SEO, pre-renderizado, buscador
  y lista de consulta no cambian.
- **Modo:** Operate: encontrar un producto y mandarlo a la lista.
- **Lo que no le gustó al usuario (29-10-2026):** que parezca una tabla, que
  falte imagen y que cueste encontrar. Pidió ver primero lo más vendido.
- **Elegido por el usuario:** "Cada categoría es un estante", de una mano
  sorteada de tres (pestañas, mostrador con la receta, estante).

## Direction contract

THESIS: El catálogo son los estantes del local: cada categoría es una repisa con sus productos parados encima, en una fila que se desliza de costado, y arriba de todo la repisa de lo más vendido. Rechaza la tabla de renglones con un icono repetido.

OWN-WORLD: El mundo de DESIGN.md sin cambios. Tarjetas como cajas paradas: placa clara, 12px arriba y 4px abajo, la foto o el icono del tipo en su tono, el nombre entero y Agregar en verde claro. Bajo cada fila, el canto de madera (#9A3E22, luz #B4583A, su sombra). Sin placas alrededor de las categorías.

STORY: Quien llega ve primero lo que más se lleva la gente, recorre los estantes como en el local, entra a una categoría o busca, y arma su lista para mandarla por WhatsApp.

FIRST VIEWPORT: Teléfono: header; titular y canto; buscador pegado; chips; la repisa "Lo más vendido" con dos tarjetas y media, cada una con su puesto. Escritorio: seis por repisa y flechas para correrla.

FORM: "Cada categoría es un estante", 1 de mis 7 por resonancia, elegida por el usuario de la mano sorteada; seed:15815aeb6f74ef89. Interacción firma: deslizar la repisa (scroll-snap) y, con mouse, las flechas.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
