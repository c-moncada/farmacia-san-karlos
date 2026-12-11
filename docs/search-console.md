# Search Console: las lecturas

Sacado de CLAUDE.md el 11 de diciembre de 2026, tal cual estaba, para que no se cargue en cada sesión. Se lee cuando se toca lo que cuenta. Los "pendientes" que nombra van con la numeración vieja (el 4 de hoy era el 6, el 3 era el 4, el 5 era el 7, el 6 era el 8 y el 7 era el 9).

## Search Console

Propiedad de prefijo de URL (`https://farmacia-san-karlos.vercel.app`),
verificada el 29 de septiembre de 2026 con el archivo
`public/googlea38405ca9f30a0d7.html`. **No borrarlo ni renombrarlo**: Google
vuelve a buscarlo cada tanto y, si no está, se pierde el acceso a la propiedad
hasta volver a verificar. `robots.txt` anuncia el sitemap, así que Google lo
encuentra solo; enviarlo en Sitemaps lo apura y muestra cuántas direcciones leyó.

**Línea de base** (exportada el 3 de octubre de 2026): los únicos días con
datos son el 28 y el 29 de septiembre, antes de las páginas por producto. 23
impresiones, 2 clics, posición media 3,8; todo en la portada, todo desde
Honduras, 19 de 23 en el teléfono. Con tan pocas búsquedas no hay tendencia que
leer, y pueden pesar las de la familia probando el sitio (el 29 fue el día de
la verificación).

- La consulta con más impresiones fue **"farmacia san carlos"**, con C, y el
  sitio salió primero: Google ya junta las dos grafías solo. **No escribir
  "San Carlos" en el sitio ni ponerlo de `alternateName` en el JSON-LD**: hay
  otra farmacia con ese nombre y Google empezaría a mezclarlas.
- Las genéricas son la pelea de verdad: "farmacia tegucigalpa" salió en 4 y
  "farmacias en tegucigalpa" en 17. "farmacias abiertas 24 horas tegucigalpa"
  (en 10) no hay que perseguirla: la farmacia no abre de noche.
- 12 de las 23 impresiones y los 2 clics vinieron de consultas que Google
  oculta por privacidad. En un sitio chico es lo normal.
- "Aparición en búsquedas" vacía es lo esperado: desde agosto de 2023 Google
  muestra las preguntas desplegables (`FAQPage`) solo en sitios de gobierno y
  de salud muy reconocidos. El marcado no estorba; lo que sirve es el texto
  visible de las preguntas.
- Search Console mide el sitio, no el perfil. Las llamadas, los pedidos de
  indicaciones y las búsquedas que mostraron la ficha de Maps están en el
  Perfil de Empresa (Rendimiento), que es donde se mide el objetivo del
  proyecto.

**Segunda lectura** (exportada el 12 de octubre de 2026, con datos hasta el
10): 1.284 impresiones y 8 clics. Las impresiones por día pasaron de ~11 a 511
entre el 4 y el 10 de octubre, y casi todo el salto lo explican las páginas por
producto.

- **Indexación de páginas va atrasada respecto de Rendimiento.** Ese 12 de
  octubre Search Console daba por indexadas solo la portada, `/catalogo` y
  `/catalogo/higiene-y-cuidado-personal`, pero Rendimiento ya tenía **461
  direcciones con impresiones** (455 productos, 4 categorías, la portada y
  `/catalogo`). Una dirección que tuvo impresiones está indexada. Para saber
  cuántas hay, se mira Rendimiento › Páginas y no el contador de Indexación.
  No hace falta pedir la indexación de a una: la inspección permite unas 10
  por día y son 2.877.
- Los productos se llevaron el 86% de las impresiones (1.103), con posición
  media 9,3 (el fondo de la primera página) y 362 de los 455 dentro de la
  primera página. Hubo 3 clics (CTR 0,27%). 29 de las 154 consultas visibles
  piden "precio" ("nexium 40 mg precio honduras"); la descripción ya responde
  "Consultá el precio… por WhatsApp" y el precio no se publica (ver las reglas).
- La portada tuvo 182 impresiones, 5 clics y posición 5,2. "farmacia san
  carlos" sigue en 1. Las genéricas no se movieron: "farmacias en tegucigalpa"
  está en 12 y "farmacias tegucigalpa" en 17,7.
- El 90% fue en el teléfono (1.151). En computadora la posición media es 16,8,
  contra 7,7 en el teléfono. Honduras puso 1.062 impresiones, Estados Unidos
  94 y España 45.
- Los medicamentos con receta ya tienen su propio resultado (escitalopram,
  metotrexato, antibióticos como dicloxacilina y ampicilina). El pendiente 4
  dejó de ser hipotético.

**Tercera lectura** (leída el 16 de octubre de 2026 en la consola, 28 días con
datos hasta el 14): 4.640 impresiones, 46 clics, CTR 1%, posición 8,4. Casi
todo es de la última semana: del 8 al 14 de octubre, 4.437 impresiones y 41
clics. Los clics pasaron de 0-2 por día a 10-12 entre el 12 y el 14 (CTR de
0,2% a 1,4%), los mismos días en que salieron "el precio primero" (12) y las
primeras notas (13). Con tres días no se puede saber cuál de las dos lo movió.

- **Indexación: 2.090 páginas indexadas** (el 12 de octubre el contador decía
  3). Sin indexar, 778 "Descubierta: actualmente sin indexar" (Google las
  conoce pero no las rastreó todavía) y 13 "Rastreada: actualmente sin
  indexar". El sitemap se leyó bien el 10 de octubre con sus 2.877
  direcciones. En Sitemaps hay dos entradas basura enviadas el 2 de octubre:
  `/catalogo/cuidado-del-bebe` (con error, no es un sitemap) y `/sirena.xml`
  (no existe). No estorban, pero se pueden quitar.
- Los productos son el 93% de las impresiones (4.307 en 992 páginas, 38
  clics). **3.600 de esas impresiones están entre la posición 5 y la 11**: el
  fondo de la primera página, donde casi no se hace clic.
- **De los 100 productos con más impresiones, solo 17 tienen nota.** Las notas
  se fueron escribiendo por orden de ventas, y lo que Google muestra es otra
  lista: Ultimox Plus (las dos, 174), Ulticlox susp, Rubadol Forte, Dovec H,
  Dermicosis, Enantyum, Torvafar FB, Kemicol, Megliben 1000/4, Liposan 40,
  Depurol, Daflon 1000… Sin nota de esos: Ulticlox, Dovec H, Torvafar FB,
  Megliben, Liposan, Depurol, Daflon, Tusifar, Ongus, Tramadol, Pasinerva,
  Sinufar D, Microdacyn, Azil, Zitromicin.
- La portada: 312 impresiones, 8 clics, posición 4,5. Las genéricas mejoraron
  un poco: "farmacias en tegucigalpa" de 12 a 9,8, "farmacias tegucigalpa" de
  17,7 a 14,7, "farmacia tegucigalpa" en 4 y "farmacia en tegucigalpa" en 7,4.
  "farmacia san carlos" sigue en 1.
- Unas 80 de las 329 consultas visibles piden el precio. Las categorías casi
  no aparecen (32 impresiones entre seis) y `/catalogo` tuvo 47.
- El 88% fue en el teléfono (4.088, posición 7,6); en computadora, 533 en la
  posición 14,4. Honduras puso 3.914; Estados Unidos 300, España 147 y El
  Salvador 64, que no son clientes.

**Cuarta lectura** (exportada el 4 de noviembre de 2026, 3 meses con datos
hasta el 1 de noviembre): 16.456 impresiones, 226 clics, CTR 1,4 %, posición
8,8. El 87 % en el teléfono (posición 7,1; en computadora, 20,4).

- Por semana: del 12 al 18 de octubre, 787 impresiones y 8,7 clics por día
  (CTR 1,1 %); del 19 al 25, 655 y 10 (1,5 %); del 26 al 1 de noviembre, 637 y
  11,7 (1,8 %). Las impresiones bajaron después del salto de las páginas por
  producto y se quedaron ahí; los clics siguen subiendo. La posición estuvo
  entre 8 y 9 todo el tiempo.
- Productos: 992 páginas, 14.398 impresiones, 203 clics (1,41 %). Por
  posición, el CTR es 10 % del 1 al 3, 4,8 % del 3 al 5, 1,3 % del 5 al 8 y
  0,4 % del 8 al 11, y 11.000 de las 14.400 impresiones están entre el 5 y el
  11: lo que más clics daría es subir de posición, más que el texto del
  resultado.
- **Las notas no muestran efecto todavía.** Con nota, 327 páginas, CTR 1,16 % y
  posición 8,8; sin nota, 664, CTR 1,59 % y posición 8,9 (contando solo las de
  20 impresiones o más, 0,92 % y 8,6 contra 1,36 % y 8,1). No prueba que no
  sirvan: se escribieron para los más vendidos y los más mostrados, que
  compiten con más farmacias, y el export suma tres meses, la mitad de antes
  de las notas. Para saberlo hay que exportar con dos períodos (Search
  Console › Fecha › Comparar) y ver cada página antes y después de su nota.
  Hasta entonces, un lote nuevo de notas no está respaldado por los números.
- Las consultas visibles son solo 3.394 impresiones y 11 de los 226 clics:
  Google oculta el resto. Entre las visibles, "honduras" está en 112 (710
  impresiones) y "tegucigalpa" en 20 (80): por eso el título de los productos
  lleva las dos desde el 4 de noviembre. El precio sale en 196 (776). Las de
  "para qué sirve" son 42 y en la posición 45: ahí casi no aparecemos.
- "farmacias en tegucigalpa" en 15,9 y "farmacias tegucigalpa" en 19,4 (la
  tercera lectura era de 28 días: no se comparan del todo). "farmacia san
  carlos" sigue en 1.
- Una sola dirección muerta con impresiones: `/producto/algodon-bolsa-50-g-36-00`
  (10, el nombre que traía el precio viejo). Desde el 22 de noviembre de 2026
  lleva a la nueva (tabla `renombres`, ver "Las páginas de cada categoría y de
  cada producto"); escrita a mano en `vercel.json` habría dejado de coincidir
  con la base al próximo cambio de nombre.
- Fuera de Honduras, Estados Unidos (1.019 impresiones, 11 clics) y España
  (561, 14). El usuario confirmó que la farmacia toma pedidos desde afuera
  para entregar en Tegucigalpa, solo en lempiras, y el mismo 4 de
  noviembre entró la pregunta "¿Puedo hacer un pedido desde Estados Unidos o
  España para mi familia en Tegucigalpa?" en "Preguntas" y en el `FAQPage`.
- Categorías y `/catalogo`: 269 impresiones, ningún clic.
- Los posiblemente agotados tienen 2,6 % de CTR contra 1,25 %. La etiqueta no
  sale en el resultado de Google: lo más probable es que sean productos
  difíciles de conseguir, que se buscan más.

**Quinta lectura** (leída el 7 de noviembre de 2026 en la consola, con datos
hasta el 5, y Vercel Analytics del mismo día). La portada nueva (la vitrina)
salió el 7: no está en estos datos.

- 3 meses: 248 clics, 18,2 mil impresiones, CTR 1,4 %, posición 8,9. Portada:
  25 clics, 1.317 impresiones, posición 4,1. Productos: 992 páginas, 223
  clics, 15.762 impresiones, posición 9,0. `/catalogo` y las categorías: 322
  impresiones y ningún clic.
- **La última semana bajó.** Del 30 de octubre al 5 de noviembre contra la
  semana anterior: los productos pasaron de 4.520 a 2.984 impresiones (−34 %)
  y de 79 a 45 clics, con la posición de 8,4 a 9,8 (en las 705 páginas que
  salieron las dos semanas, de 8,0 a 8,5). La portada subió: de 284 a 410
  impresiones y de la posición 4,4 a 3,1. Por día: ~950 impresiones el 12 y
  13 de octubre, ~650 del 19 al 1 de noviembre y ~430 del 2 al 5. Los que
  más perdieron: Kemicol shampoo (69→14), Rubadol Forte (46→22), Tusifar
  (33→11), Exgas Forte (32→11), Derminova-2 (22→3, de la posición 7 a la 36),
  Fucifarm (20→2), Daflon 1000 (22→5).
- **No es la indexación**: 2.140 indexadas (2.090 el 16 de octubre), 744
  "descubierta, sin indexar" y 1 "rastreada, sin indexar".
- Dos explicaciones posibles, sin forma de separarlas todavía: el fin del
  empujón que Google les da a las páginas nuevas (el pico fue a mediados de
  octubre y desde ahí baja), y el estante del 29 de octubre, que dejó a la
  vista en `/catalogo` solo las repisas y esconde con CSS el resto de los
  enlaces a productos (Google puede darles menos peso; las páginas de
  categoría los siguen mostrando todos). Si la baja sigue, es lo primero
  que hay que mirar. El título nuevo de los productos (4 de noviembre) es
  demasiado reciente para leerlo.
- Genéricas: "farmacias en tegucigalpa" en 15,2, "farmacias tegucigalpa" en
  19,4, "farmacia en tegucigalpa" en 9,7; "farmacia san carlos" en 1. Las que
  piden precio: 842 impresiones y 3 clics.
- **Vercel, 30 días**: 538 visitantes, 3.166 páginas vistas, 73 % de rebote.
  Llegan de Google 264, de Facebook 39 y de Instagram 3. Más vistas: la
  portada (117) y `/catalogo` (68). El 81 % en el teléfono. Estados Unidos
  suma el 28 % de los visitantes, pero solo el 5 % de los clics de Google, y
  hay Países Bajos e Irlanda: casi todo eso son centros de datos, no
  clientes. Últimos 7 días: 118 visitantes (−39 %), igual que la baja de
  Search Console.

**Sexta lectura** (leída el 11 de noviembre de 2026 en la consola, 28 días
hasta el 9): 249 clics, 16,9 mil impresiones, CTR 1,5 %, posición 9,1.

- **La baja es de posición, no de indexación.** Indexadas, 2.360 (2.140 el 7);
  494 "descubierta, sin indexar" y 44 "rastreada, sin indexar" (era 1). Por
  día, las impresiones pasaron de ~780 (26 al 28 de octubre) a ~420 desde el 1
  de noviembre. Comparando 11 días contra los 11 anteriores (30 oct-9 nov
  contra 18-28 oct): los productos, de 6.903 a 4.264 impresiones y de la
  posición 8,9 a la 10,2, con casi las mismas páginas (898 salen en los dos
  períodos); lo que se perdió estaba entre la 5 y la 11. La portada subió: de
  440 a 686 impresiones y de la posición 4,1 a la 3,1.
- De las consultas visibles (3.236 impresiones), piden el precio 797 y dicen
  "honduras" 718. Las más mostradas son marcas de acá en la posición 7 a 10 y
  sin clics: tartarosal, rubadol forte, mirticir, dermicosis, tusifar,
  ulticlox, kemicol.
- Vercel, 30 días: 578 visitantes, 3.202 páginas vistas, 73 % de rebote;
  Google 281, Facebook 45, Bing 3.
- **Lo que se hizo ese día**: la frase de cada producto abre con su nombre y
  su precio ("Tartarosal x 1 Sobre cuesta L 5.00 en Farmacia San Karlos, …,
  Honduras", `FICHAS.productoLead`), y "Lo más buscado" al pie de la vitrina
  de la portada: 24 enlaces a los productos que Google más muestra
  (`MAS_BUSCADOS` en `negocio.js`, elegidos a mano y sin controlados; el que
  se oculta o se agota deja de salir solo).
- Lo que más movería lo frenaban dos reglas de este archivo: el marcado
  `Product` con `Offer` y el precio en la descripción. El usuario lo decidió
  el mismo día ("Sí, sumalo"): ver "El precio en el resultado de Google".

**Séptima lectura** (13 de noviembre de 2026, Search Console con datos hasta
el 10 y Vercel). Los cambios del 11 (precio en la descripción, `Product`) no
están todavía en los datos.

- 28 días: 245 clics, 16,4 mil impresiones, CTR 1,5 %, posición 9,2. Por
  semana (martes a lunes): 14-20 oct, 4.977 impresiones, 57 clics, posición
  9,3; 21-27 oct, 4.798, 85, 8,8; 28 oct-3 nov, 3.795, 61, 8,8; 4-10 nov,
  2.821, 42, 10,2. La baja de los productos sigue y es de posición.
- **La portada, en su mejor momento**: 1.380 impresiones, 27 clics y posición
  3,7 en 28 días (en la quinta lectura eran 1.317 en tres meses).
- Indexadas 2,47 mil (2.360 el 11), sin indexar 428.
- Vercel, 30 días: 548 visitantes y 3.099 páginas vistas, pero **unas 2.300
  son un pico del 15 y 16 de octubre** que no es de clientes (las páginas más
  vistas del mes no lo reflejan): las reales rondan 25 por día. Google trajo
  272, Facebook 43, Bing 3 e Instagram 3; 82 % en el teléfono. Últimos 7
  días: 108 visitantes (−16 %), 53 desde Google.

**Octava lectura** (15 de noviembre de 2026, Search Console con datos hasta
el 13 y Vercel, leídos en Chrome).

- Por día, después de dos semanas entre 350 y 470 impresiones, el 12 y el 13
  dieron 461 y 555, con 8 y 11 clics. Del 7 al 13 de noviembre, 3.108
  impresiones y 51 clics; los 7 días anteriores, 3.034 y 44. La baja se
  frenó; con dos días no se sabe si fue el precio en la descripción (11 de
  noviembre).
- Los 7 días, por páginas: portada 522 impresiones, 10 clics, posición 3,0;
  productos 2.838 impresiones, 42 clics, posición 11,1 (sigue bajando: era
  10,2 la semana anterior); `/catalogo` y categorías, 73 y 1 clic.
- **El marcado `Product` ya se lee**: "Fragmentos de productos", 129 válidos y
  ninguno no válido (Google va procesando de a poco las 2.643). "Fichas de
  comerciantes", 14 válidas y 115 no válidas por faltar `image`, más los
  avisos de envío, devoluciones, GTIN y, en 99, `description` (los sin nota):
  todo lo esperado. "Aparición en búsquedas" todavía no muestra fragmentos.
- Indexadas 2,47 mil, sin indexar 428 (421 descubiertas, 5 rastreadas, 2 404).
- Consultas nuevas de la semana: cardiodelor, eliproxen, liposan plus, y dos
  con precio cerca del primer lugar: "nucleo cmp forte precio honduras"
  (4,4) e "higastion precio honduras" (4,9).
- **Vercel, 7 días: 178 visitantes (+51 %)**, 324 páginas vistas, 61 % de
  rebote. Hasta el 12 eran 10 a 12 por día; el 13 y el 14, unos 40. Facebook
  trajo 68 esta semana (101 en 30 días): es el Marketplace del 14 y lo
  programado. Más vistas: `/catalogo` 30, la portada 16, Durofil Fresa 11 y
  tres de diabetes con 5 cada una (Adiaplex, Glisulin XR, Metformina Denk).
  Estados Unidos es el 41 % de la semana, sin saber de dónde: no lo
  explican los clics de Google.
- Vercel, 30 días: 598 visitantes, 3.246 páginas vistas (sigue adentro el
  pico del 15 y 16 de octubre), 70 % de rebote; Google 271, Facebook 101,
  Bing 3, Instagram 3.

**Novena lectura** (17 de noviembre de 2026: Search Console con datos hasta el 15 y Vercel de 7 días, leídos en Chrome).

- 28 días: 246 clics, 15,2 mil impresiones, CTR 1,6 %, posición 9,2. Estadísticas (Insights) da +232 % de clics y +105 % de impresiones contra los 28 días anteriores. La portada sigue arriba (29 clics, +190 %); entre los productos, Cyclo 3 Forte (6), Mentis (5), Fenoket "M" (4) y Tibonella (4, antes 0). Honduras pone el 89 % de los clics, Estados Unidos el 5 y España el 4. Ya hay clics de la Búsqueda de imágenes y de "Multimodal".
- Consultas con clic: "farmacia san carlos" (en 1), exgas forte, traxil honduras, metrozan, pasinerva precio en honduras, piedra de alumbre en farmacias honduras, microdacyn, dermosupril precio.
- Vercel, 7 días: 184 visitantes (+44 %), 329 páginas vistas (+68 %), 61 % de rebote. **Facebook ya trae más que Google**: 72 (facebook.com 43, m.facebook.com 27 y dos más) contra 60. Más vistas: `/catalogo` 22, la portada 16, Durofil Fresa 11, Bolaria 10, la categoría de cremas 6, Adiaplex y Glisulin XR 5. Estados Unidos es el 42 % de los visitantes y solo el 5 % de los clics de Google: no llegan por la búsqueda.

**Décima lectura** (19 de noviembre de 2026: Search Console con datos hasta el 17 y Vercel de 7 días, leídos en Chrome).

- 28 días: 241 clics, 15 mil impresiones, CTR 1,6 %, posición 9,1. Del 11 al 17 de noviembre, 53 clics y 3.620 impresiones (los 7 días hasta el 13 eran 51 y 3.108). Por día: 473, 461, 555, 543, 393, 617 y 573 impresiones, con 4, 8, 11, 13, 5, 4 y 8 clics. Antes del 11 eran 350 a 435: **la baja de los productos se terminó** y desde el precio en la descripción (11 de noviembre) las impresiones subieron un 20 a 30 %. La posición sigue en 9,1.
- 7 días por página: portada 543 impresiones y 8 clics; después, con 2 clics cada uno, Naftalina, Fenoket "M", Budena 64 spray, Marcia crema, la leche dermatológica Vett y Topimax. Consultas con clic: "farmacia san carlos" (3), exgas forte, traxil honduras, pasinerva precio en honduras, enantyum bebible precio en honduras, metrozan, microdacyn.
- Las páginas `/para/…` (17 de noviembre) no tienen impresiones todavía: es lo esperado a dos días, con la indexación sin pedir por la cuota.
- Indexación: 2,5 mil indexadas, 394 "descubierta, sin indexar" (eran 421), 7 rastreadas sin indexar y 3 404.
- Vercel, 7 días (12 al 18): 201 visitantes (+78 %), 349 páginas vistas (+88 %), 65 % de rebote. Google 68, Facebook 72 (43 + 27 + 2). Más vistas: `/catalogo` 22, la portada 17, Durofil Fresa 11, Bolaria 10, cremas, higiene y Adiaplex 5. Honduras 46 %, Estados Unidos 40 %, Irlanda y Suecia 4 % (centros de datos). 77 % en el teléfono.

**Undécima lectura** (23 de noviembre de 2026: Search Console con datos hasta el 21 y Vercel de 7 días, leídos en Chrome). Lo del 22 (la lista con total, la voz, las seis `/para/` nuevas) no está en estos datos.

- 28 días: 227 clics, 14,9 mil impresiones, CTR 1,5 %, posición 9,1. Del 15 al 21 contra la semana anterior: 4.158 impresiones contra 3.247 (+28 %, la mejor semana desde fines de octubre), 51 clics contra 54, CTR 1,2 % contra 1,7 %, posición 8,7 contra 9,6. Por semana desde el 25 de octubre: 4.608 impresiones y 77 clics; 2.912 y 45; 3.247 y 54; 4.158 y 51.
- **Por qué suben las impresiones y no los clics: la IA de Google.** Search Console tiene un informe nuevo, Rendimiento › Funciones de IA generativa (Beta; solo impresiones, por página, país, dispositivo y día, sin consultas): las veces que el sitio sale citado en las respuestas de IA (AI Overviews, modo IA). Empezó el 23 de octubre (antes, de 0 a 4 por día) y va en ~200 por día: 936, 589, 816 y 1.284 por semana, un tercio de todas las de la última. Esas impresiones entran en el total con la posición del bloque de IA, casi siempre arriba: por eso la posición "mejoró" y el CTR bajó. Sin ellas, los resultados comunes dieron 3.672, 2.323, 2.431 y 2.874 por semana, con un CTR parejo de 1,8 a 2,2 %: se recuperan, pero siguen 22 % abajo de fines de octubre. Las más citadas: la portada (249 de sus 546), Higastion, Tresbiot, Dayamineral, Somazina, Enterogermina Plus y Kalman D.
- Productos, 7 días: 3.764 impresiones (+27 %), 44 clics (46), 1.045 páginas con impresiones. Portada: 546 impresiones, 7 clics (10), posición 3,2. `/catalogo` y categorías: 80 impresiones, ningún clic. Las `/para/…`: 1 impresión, aunque están indexadas (inspeccionada `/para/presion-y-corazon`). En el teléfono la posición no cambió (5,9 contra 6,0); en la computadora, de 30 a 24,7.
- Consultas visibles: 887 de las 4.158 impresiones y 6 de los 51 clics. Nueva: "farmacia san karlos", con K (7 impresiones, 2 clics, posición 2,4). Las que piden precio: 270 impresiones y 1 clic.
- "Fragmentos de productos": 254 válidos (129 el 15) y ninguno no válido, pero en "Aparición en búsquedas" casi no salen (1 impresión la semana anterior, 0 esta). "Fichas de comerciantes": 35 válidas, 219 no válidas por `image`. Indexación sin cambios desde el 15.
- Vercel, 7 días (16 al 23): 165 visitantes (−12 %), 223 páginas vistas (−32 %), 80 % de rebote. **Google 87 (68 en la lectura anterior) y Facebook 12 (72)**: la baja de Facebook coincide con el fin de las publicaciones programadas (la última fue el 16) y con que el Marketplace del 14 ya pasó. Más vistas: la portada 13, `/catalogo` 12, Bolaria 11, Naftalina 5, y `/para/gripe-y-alergia`, Nivea Sun 50 y Pedialyte Uva con 4. Honduras 64 %, Estados Unidos 25 %. 89 % en el teléfono.
- Para leer: comparar dos semanas por URL es `&start_date=20261115&end_date=20261121&compare_start_date=20261108&compare_end_date=20261114` (con `breakdown=page`, `query`, `country`, `device` o `sap`, que es "Aparición en búsquedas"). Vercel Analytics está en `vercel.com/c-moncadas-projects/farmacia-san-karlos/analytics` (con `/c-moncada/` da 404).

**Duodécima lectura** (26 de noviembre de 2026: Search Console con datos hasta el 24 y Vercel de 7 días, leídos en Chrome).

- Del 18 al 24 contra el 11 al 17: **80 clics contra 53 (+51 %)**, 4.790 impresiones contra 3.620, CTR 1,7 % contra 1,5 %, posición 8,8 contra 9,1. La mejor semana desde que hay datos; el 23 de noviembre, 19 clics, el récord de un día. Por día: 616, 610, 694, 655, 558, 828 y 832 impresiones, con 15, 5, 7, 7, 17, 19 y 10 clics. 28 días: 236 clics, 15 mil impresiones, posición 9,1.
- Los clics los subieron los productos: la portada bajó (4 clics contra 8, con 551 impresiones y posición 3,4). Con 2 o 3 clics cada uno: Camay jabón, Higastion, Jardianz 25, Cyclo 3 Forte, Naftalina, NAN Soya, Mentis, Microdyn y Jabón Creolina. 1.352 páginas con impresiones. Consultas con clic: "farmacia san carlos" (3, posición 2), "farmacia san karlos" (2), enantyum bebible, traxil 1 mg, metrozan, piedra de alumbre.
- Vercel, 7 días (19 al 26): 150 visitantes (−26 %), 198 páginas vistas (−43 %), 82 % de rebote. Google 83 (87 la semana anterior), Facebook 3 (12) e Instagram 2. **Lo que bajó es lo de Facebook**: Google se mantiene. Más vistas: la portada 12, `/catalogo` 9, Naftalina 6, `/para/gripe-y-alergia` 5, Cyclo 3 Forte 4. Honduras 71 %, Estados Unidos 24 %; 85 % en el teléfono.

**Decimotercera lectura** (29 de noviembre de 2026: Search Console con datos hasta el 27 y Vercel de 7 días, leídos en Chrome).

- Del 21 al 27 contra el 14 al 20: **85 clics contra 57 (+49 %)**, 5.540 impresiones contra 4.050 (+37 %), CTR 1,5 % contra 1,4 %, posición 8,4 contra 8,7. 28 días: 237 clics, 15,7 mil impresiones, posición 9.
- **Un tercio de las impresiones son citas de la IA de Google**: 1.960 contra 1.210 (+62 %), en 913 páginas; la portada, 263 de sus 533. Sin ellas, 3.580 contra 2.840 (+26 %). Los productos: 82 clics contra 48, con 3.361 impresiones comunes (2.609) y un CTR de 2,4 % contra 1,8 %.
- La portada: 3 clics contra 10, con 533 impresiones y posición 3,1. Lo que se ve son la marca ("farmacia san karlos", 17 impresiones y 1 clic; "farmacia san carlos", 7 y 1) y búsquedas de "dónde comprar…" (creolina, agua destilada, perlas de éter, alcohol isopropílico, bórax, amoníaco).
- **Las que más se ven casi no se tocan**: Liposan Plus 20/10 (39 impresiones comunes y 21 de la IA, posición 4,8), Rubadol Forte (29, posición 5), Tartarosal (26, 6,1), Sulfabismuto (26, 9,8), Qlaira (24, 7,3) y Liposan 40 (23, 8,5), sin un clic. Casi todas tienen nota, foto propia, precio y "Disponible": se buscan por el nombre, para informarse. Los clics salen de la cola larga, de a uno o dos por página.
- **No es el precio**: en Punto Farma (`puntofarma.hn/salud-y-medicamentos?s=…`; la búsqueda se lee en la página, porque su JSON-LD ya no trae nombres ni precios) Liposan Plus cuesta L 951,75 (L 885,13 con descuento) y acá L 756; Liposan 40, L 841,05 (740,13) contra L 620; Gabex Plus, L 1.197,30 (1.077,57) contra L 876; Jardianz 25 mg, L 2.307,16 (1.730,37 con un 25 % de descuento) contra L 2.038.
- Las búsquedas que piden el precio, en 28 días: 965 impresiones, posición 5,9 y 4 clics. El precio ya está en la descripción, y quien lo busca lo ve sin entrar. Probar el precio en el título, donde se ve más, queda para después del 9 de diciembre, cuando se mida lo del 4 y el 11 de noviembre (pendiente 6).
- **La foto propia no muestra más clics**: entre las páginas con 15 impresiones comunes o más en las dos semanas, 1,41 % de CTR con foto (25 páginas) contra 1,98 % sin foto (42); de 5 a 14, 1,80 % las dos. Las fotos se sacaron para las más mostradas, que son las de búsquedas de información, así que no se puede separar. Sirven para Google Imágenes y para quien entra.
- Indexación, al 22 de noviembre: 2,53 mil indexadas y 375 sin indexar (342 descubiertas, 26 rastreadas, 7 404).
- Vercel, 7 días (22 al 29): 163 visitantes (+1 %), 266 páginas vistas (+19 %), 69 % de rebote. Google 87, Instagram 2, Facebook 2, Bing 1. **Con reels el 24, el 26 y el 28 en Facebook, Facebook trajo 2 visitas**: los reels no traen gente al sitio. Más vistas: la portada 17, `/catalogo` 12, Naftalina 5, higiene 4; sprays, tabletas y `/para/planificacion-familiar`, 3. Honduras 72 %, Estados Unidos 21 %; 86 % en el teléfono.
- **Lo que se hizo ese día**: "Lo más buscado" suma los 18 que más subieron (Liposan Plus y 40, Sulfabismuto, Qlaira, Neumotol, Reumapirin Forte, Nostrila spray, Diglet gotas, Hemofer, Mupiral, Flacyrs, Sargenor Forte, Reumazolon, Ivermectina Calox, Viusid, Recoveron N, Jardianz 25 y Gabex Plus). Son 54 en la portada: los primeros 24 a la vista y los demás en un "Ver 30 más" (`BUSCADOS_A_LA_VISTA` en `vitrina-html.js`, escritos igual en el HTML), porque en el teléfono la lista medía 1.676 px antes de las preguntas; cerrada, 824. Y YouTube y TikTok van en el pie y en el `sameAs`.
- Para leer las citas de la IA por página: `search-analytics/ai?resource_id=…&breakdown=page`, con las mismas fechas. Para cruzarlas con la tabla común se guardan en el `localStorage` de Search Console: lo que se lee en la página se pierde al navegar.

**Decimocuarta lectura** (2 de diciembre de 2026, en la consola. A la mañana Claude in Chrome
andaba muy lento y la comparación por semana no cargó: se leyó después, el mismo día).

- 3 meses: 482 clics, 34.011 impresiones, posición 9.
- Noviembre, por página: la portada 31 clics, Mentis 7, NAN Soya 5.
- Indexación: 2.556 indexadas y 361 sin indexar (354 "descubierta, sin indexar" y 7 404).
- Entre las consultas, varias del nombre genérico con el precio ("metformina 850 precio en
  honduras", "atorvastatina 40 mg precio honduras", "pregabalina precio en honduras"): de ahí las
  páginas por componente (ver "Una página por principio activo").
- Del 25 de noviembre al 1 de diciembre contra el 18 al 24: 77 clics contra 80, 6.680 impresiones
  contra 4.790 (+39 %), CTR 1,2 % contra 1,7 %, posición 11,2 contra 8,8. El 1 de diciembre solo,
  1.260 impresiones en la posición 19,5.
- **La posición bajó porque Google muestra más productos más abajo**, no porque cayeran los de
  arriba. En los productos, las impresiones de la posición 10 a la 20 pasaron de 458 a 1.090 y las
  de más de 20, de 393 a 995; arriba también crecieron (de la 1 a la 5, de 1.380 a 1.814; de la 5
  a la 10, de 2.127 a 2.307). 230 páginas de producto salieron por primera vez (846 impresiones).
  Los clics de las posiciones 1 a 5 bajaron de 42 a 34.
- Las funciones de IA generativa: 2.340 impresiones contra 1.560, y el informe ya da clics: 40
  contra 37.
- Clics de la semana: la portada 6 y, con 2 cada uno, `/catalogo`, Enantyum bebible, Terfamex 30
  mg, el esparadrapo de tela de 1 pulgada, Hirudoid Forte gel, Calcigenol Doble, el alcohol de
  quemar y el champú Dermacare. Las que más subieron en impresiones: Enterogermina Plus (22 → 60),
  la solución salina de 500 ml (2 → 30), Nostrila spray (15 → 41, de la posición 9,8 a la 4,9),
  Reumazolon, Liposan Plus, Viusid y el alcohol isopropílico (0 → 22).

**Decimoquinta lectura** (5 de diciembre de 2026: Search Console con datos hasta el 3 y Vercel de 7 días, leídos en Chrome).

- Del 27 de noviembre al 3 de diciembre contra el 20 al 26: 83 clics contra 81, 7.050 impresiones contra 5.370 (+31 %), CTR 1,2 % contra 1,5 %, posición 11 contra 8,6. Sigue lo de la decimocuarta: Google muestra más productos, más abajo. Clics: la portada 5; con 2, Enterogermina Plus (65 impresiones, eran 33), `/catalogo`, Enantyum bebible, Fenoket "M", Dicynone, el esparadrapo de tela, Hirudoid Forte, Calcigenol Doble y el champú Dermacare.
- Las `/para/` casi no salen: 5 impresiones en la semana entre todas, en la posición 43.
- En 28 días, las más mostradas sin un clic siguen siendo marcas en la posición 6 a 10: tartarosal y rubadol forte (82 cada una), liposan plus (65), sulfabismuto (61), mirticir (59), eliproxen (55), cardiodelor (53). El título no se toca hasta medir el 9 (pendiente 6).
- **"… para qué sirve"**: 71 consultas, 242 impresiones y ningún clic. Las de productos con nota salen arriba (liposan plus 20 10, en 9,4; tresbiot, en 4,5; kaler y rebasin, en 1); otras salen en la 40 a la 78 aunque tienen nota (Irilina gotas, Menaxol Forte, Kalman D, Gabex Plus, Fosfocil GU, Dipronova, Mencetamol), y las que de verdad no tenían eran otras presentaciones (Nodik, Bioplexin 25000, Kaler jarabe…). Para esas se armó el lote 15 (abajo, en el pendiente 6).
- Vercel, 7 días (28 de noviembre al 5 de diciembre): 251 visitantes (+53 %), 400 páginas vistas (+59 %), 78 % de rebote. Google 98, Bing 2, Instagram 2, Facebook 3, Gemini 1. Honduras 49 %, Estados Unidos 45 %; 88 % en el teléfono.
- **Lo que se hizo ese día**: en cada producto con una nota de dos renglones o más, un `h2` "¿Qué es y para qué sirve Liposan Plus 20/10?" encima de la nota (`FICHAS.productoNotaTitulo`; el nombre es el que la nota escribe antes de la primera coma, `nombreDeNota` en `fichas-html.js`, o si no `marcaDe`). Las notas van siempre en ese orden (qué es, para qué sirve, cuidados), así que el título dice lo que la página ya contesta. 797 páginas. El título y la descripción del resultado no cambiaron. `npm run indexnow`: 200, 2.914.

**El precio en el resultado de Google** (11 de noviembre de 2026). Cada
producto con precio de a2 lleva en su JSON-LD un `Product` con su `Offer`
(`paginaDeProducto`, `fichas-html.js`), y su descripción dice "Precio de
Tartarosal x 1 Sobre: L 5.00. Disponible en Farmacia San Karlos, Barrio
Guanacaste, Tegucigalpa, Honduras. Escribinos por WhatsApp…"
(`FICHAS.descripcionProducto`). Con eso Google puede escribir el precio y "En
stock" debajo del resultado; cuándo lo hace lo decide Google.

- De 2.885 páginas, 2.643 lo llevan (2.370 `InStock`, 273 `OutOfStock`) y 239
  con imagen. Las 242 que no, o no tienen precio de a2 o son controlados
  (`NO_EN_VITRINA`): esas siguen con "preguntá el precio por WhatsApp".
- El precio del marcado es el que se ve en la página (comprobado en las 2.643)
  y cambia con cada compilación, como el de la página.
- **En Search Console van a aparecer dos informes nuevos**, "Fragmentos de
  productos" y "Fichas de comerciante". En el segundo, los productos sin foto
  propia van a salir como no válidos por faltarles `image`, y todos con avisos
  de envío y devoluciones. Es lo esperado: una imagen que no es del producto o
  una política de devolución inventada serían peores. Lo que importa es que
  "Fragmentos de productos" los dé por válidos.
- Comprobado en producción con la Prueba de resultados enriquecidos de Google
  (`search.google.com/test/rich-results?url=…`, sin iniciar sesión) el mismo
  día: la Gasa Estéril (con foto) salió válida en los dos; Tartarosal (sin
  foto), válida en "Fragmentos de productos" y no válida en "Fichas de
  comerciantes".
- `npm test` lo prueba con productos inventados
  (`src/catalogo/fichas-html.test.js`): con precio, sin precio y controlado.
- Si un día hace falta sacarlo: borrar el `grafo.push` de `paginaDeProducto`.

**La transición de la foto se cancelaba** (11 de noviembre de 2026; la transición se sacó el 16, ver "Sin transición al tocar un producto"): 6 de cada
8 veces, con "InvalidStateError: Transition was aborted" en la consola. Chrome
mira si la página nueva acepta la transición al llegar a `<body>`, antes de
que cargue la hoja de estilos. `@view-transition{navigation:auto}` va ahora en
un `<style>` del `<head>` de `index.html`, `catalogo.html` y `ficha.html`, no
en `index.css`: con eso, 26 de 26 en la compilación local (8 desde una
categoría, 6 desde `/catalogo`, 6 desde la portada y 6 de un producto a otro)
y sin el error en la consola. Para medirla se pausa en `pagereveal`
(`e.viewTransition.ready` y `document.getAnimations()`). El mismo día se
corrió `npm run indexnow` (200, 2.903 direcciones).
