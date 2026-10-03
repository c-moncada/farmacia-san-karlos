# Product

Resumen de la verdad del producto para trabajo de diseño. La fuente completa es
`CLAUDE.md`; los datos que cambian (teléfono, horario, dirección) viven solo en
`src/data/negocio.js` y no se copian acá.

## Platform
web

## Stack
React + Vite con pre-renderizado a HTML estático; Vercel. Dependencias del
sitio: solo `react` y `react-dom`.

## Users
Vecinos de Barrio Guanacaste y de Tegucigalpa que buscan una farmacia cerca,
casi siempre desde el teléfono y con datos móviles. Muchas veces llevan una
receta o compran para otra persona (un hijo, un padre mayor).

## Product Purpose
Que Google entienda que acá hay una farmacia, dónde queda y a qué hora abre, y
que quien llega pueda escribir por WhatsApp, ver qué hay en el estante y
mandar su lista de consulta.

## Positioning
Farmacia de barrio atendida por su dueño: te explican cómo tomar el
medicamento, siempre te ofrecen el genérico equivalente y, si volvés, te
reconocen. El catálogo muestra los productos reales del inventario, sin precios.

## Capabilities and Constraints
- Portada y catálogo (2.860 productos), más una página por categoría
  (/catalogo/…) y una por producto (/producto/…) para que Google los
  encuentre por separado. Todas pre-renderizadas.
- Consulta de precio y disponibilidad solo por WhatsApp; servicio a domicilio.
- No se publican precios ni existencias.
- El sitio no llama a la API desde el navegador.

## Brand Commitments
- Nombre exacto "Farmacia San Karlos", con K. No se le agregan palabras.
- Logo: el de la farmacia (public/logo.svg), con la copa de Higía haciendo de "S" de "San".
- Voz: español de Honduras con voseo, cálido y concreto, sin superlativos.

## Evidence on Hand
Fotos reales en `public/img/`: fachada, interior, estantes. Faltan rótulo,
cosméticos y mostrador. No usar las artes del Instagram (son de un tercero) ni
fotos generadas del local.

## Product Principles
1. El HTML sale escrito: lo que no está en el HTML pre-renderizado no existe.
2. Cada byte se paga en datos móviles.
3. Nada que prometa algo que la farmacia no da.
