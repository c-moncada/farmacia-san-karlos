# Pendientes con la farmacia: el detalle

Sacado de CLAUDE.md el 11 de diciembre de 2026, tal cual estaba. En CLAUDE.md queda un renglón por cada uno. Los "pendientes" que nombra van con la numeración vieja (el 4 de hoy era el 6, el 3 era el 4, el 5 era el 7, el 6 era el 8 y el 7 era el 9).

1. **Faltan 2 de las fotos del local** (`rotulo`, `cosmeticos`). Ya están `fachada.jpg`, `interior.jpg` y `estantes.jpg`, procesadas a 1200px de ancho y ~160 KB con Pillow; el interior va en el hero, los estantes en la galería y arriba del catálogo, y la fachada en la galería y en el `og:image`. Las que faltan no se ven (no hay huecos); cuando lleguen, se copian y se vuelve a compilar. `mostrador.jpg` iba al lado de "Por qué la gente vuelve", que salió el 7 de noviembre de 2026: ya no tiene lugar y se sacó de `fotos.js`. Ver `public/img/LEEME.txt`.
   **`interior.jpg` está retocada** (13 de octubre de 2026, pedido del usuario): con Nano Banana 2.1 (Higgsfield) se limpió la pared y el piso, el mueble quedó con un barniz parejo y se sacaron el banco y la foto pegada en el refri (con GPT Image 2, pegando solo esa zona), pidiendo no tocar productos, encuadre ni piso. La original está en el historial de git (la versión anterior al commit "Foto del interior retocada"). Si se vuelve a retocar, que siga siendo el mismo mueble y el mismo local: quien llega tiene que reconocerlo.
   **`fachada.jpg` está limpiada** (13 de octubre de 2026, pedido del usuario), **sin IA**: Higgsfield se quedó sin créditos y Weave no está vinculado a la cuenta de Figma. Con OpenCV, en un entorno de Python aparte, se borraron los cables sueltos de la pared (*inpainting* Telea) y la franja de púas oxidadas sobre la cornisa (tapada con la pared que tiene justo arriba; donde un cable cruzaba la cornisa se copió la cornisa de al lado, porque el inpainting le mellaba el filo), y la pared, que tiraba a azul, quedó blanca. **Siguen las tres motos, el guardia y la persona en la puerta**: sacarlos pide un modelo generativo (el mismo pedido que el interior, con créditos). La original está en el historial de git (la versión anterior al commit "Fachada sin cables ni la franja oxidada"). Lo que más sumaría sigue siendo una foto nueva, temprano y sin motos, con el rótulo a la vista: esta no muestra el nombre.
   **`estantes.jpg` está mejorada** (13 de octubre de 2026, también sin IA y con OpenCV): estaba oscura (mediana 118, la pared y los cajones en sombra). Se levantaron medios y sombras, contraste local suave para que se lean las cartulinas, vibrancia y un enfoque leve; las manchas de la pared crema se suavizaron solo sobre la pared (máscara por tono y por superficie lisa, sin tocar cajas, cartulinas ni madera). Productos, cartulinas y encuadre no cambiaron.
3. **Revisar el catálogo con el dueño antes de publicarlo.** Entran los 2.860 productos tal como están en el sistema, que fue lo pedido, pero adentro hay 385 fichas con existencia 0, costo 0 y sin ventas que el informe del adaptador ya marcó como fichas muertas que nunca se depuraron, y descripciones con números viejos pegados al nombre (cinco "Algodon Bolsa" traían el precio, "(36.00)": se les sacó el 13 de octubre de 2026 directo en la base). Depurar el catálogo es decisión de él, no de la página; ahora se hace desde el panel, ocultando productos, y "Publicar cambios". **Con las páginas por producto esto pesa más**: cada ficha muerta es ahora una página que Google puede indexar y mostrar. Ocultarla en el panel y publicar la saca del sitio y del sitemap (su dirección pasa a la 404).
   **La lista para el dueño** (15 de noviembre de 2026): `fichas-muertas-para-revisar.xlsx`, los 391 productos sin ventas, sin existencia en a2, sin nota y sin foto. **130 nunca salieron en Google** en 3 meses (esos son los que conviene ocultar); los otros 261 sí salieron (1.945 impresiones entre todos, Calcigenol Doble, Novavit Infantil y Mentis arriba), y alguien los busca: si se pueden volver a traer, mejor dejarlos. Search Console muestra 1.000 filas como máximo: las impresiones se sacaron filtrando las páginas por la primera letra (`page=*/producto/a`, con 90 días), y así salen **1.884 páginas de producto con impresiones**, no las 992 de las lecturas anteriores. La planilla trae una columna "Qué hacer" para que la llene él; ocultar se hace en el panel.
   **Los 130 se ocultaron el mismo 15 de noviembre**, a pedido del usuario (la hoja "Nunca salieron en Google" es la lista exacta: para volver atrás, se muestran desde el panel o con un `update productos set visible = true where nombre = any(...)`). Los 261 quedan para que decida el dueño. **Cuatro de los 130 se volvieron a mostrar el 22 de noviembre**: tenían unidades en a2 con otro nombre, y por eso parecían sin existencia (ver el pendiente 8). `backend/.env` de la PC del usuario no tiene `VERCEL_DEPLOY_HOOK`: un script local que llame a `pedirCompilacion` falla; se publica con `git push` o desde el panel.
7. **Revisar con la farmacia los productos de los estados de WhatsApp** (13
   de octubre de 2026). Se dieron de alta once desde `backend/db/altas.js`,
   con nombres escritos a partir de la caja: CeraVe Hydrating Cleanser 236ml,
   Crema Keri Original 20 Oz., Bifonaderm Solucion Topica 30ml, Vitamina "E"
   Kurantis 1000 UI y 400 UI x 60 Cap, Gummi Kids Multivitaminico x 60
   Gomitas, Magnesio, Melatonina (gomitas) y Myo D-Chiro Inositol Fitamin,
   Colageno C/Acido Hialuronico Pharmatek x 100 Cap y Omega 3-6-9 Vesa x 100
   Cap (el "100" de esta no se lee entero en la foto: sale de que pesa 120 g
   en cápsulas de 1200 mg). Entran a la base cuando el cambio llega a `main`.
   Lo que falta: que el dueño mire los nombres en el panel y los deje como
   los tiene en su sistema (renombrar ahí no rompe nada: la foto se pierde
   hasta renombrar también sus dos archivos); confirmar si "Melatonina Bote x
   60 Tab", que ya estaba y no dice la marca, es la misma Fitamin en gomitas
   (si lo es, ocultar uno de los dos), y confirmar que "Nivea Crema Bote 400
   ml" es la Regeneración Intensiva de la foto.
   **Del 28 de octubre de 2026** (el segundo lote de fotos): Brisa Marina
   Manzanilla 20ml, Metamucil Blanco 210G. (el "Sabor Natural": el sistema
   llama "Blanco" al de 504), FibraFlat 400G. Manzana (el peso no se lee en la
   foto: el frasco es del tamaño del Natural de 400 g), Psyllium Natural 200G.
   y Gencloben Forte Crema 20G. (gentamicina, betametasona, tolnaftato y
   clioquinol, otra fórmula que la de 30 g). Falta lo mismo: que el dueño los
   deje con el nombre de su sistema.
   **Del 1 de noviembre de 2026**: Jeringa Insulina x 1 Hospro, con el nombre
   armado como el de la Nipro. Falta lo mismo, y confirmar que se vende por
   unidad: la foto es de la caja de 100 (1cc 29G).
8. **El proceso de la PC de la farmacia y el bot** (ver "El proceso de la PC de
   la farmacia" y "El bot de WhatsApp"). El proceso corre allá desde el 8 de
   noviembre de 2026 (primera pasada: 2,871 leídos, 2,810 productos del sitio
   con dato); falta confirmar que se corrió `a2 instalar`. **Los nombres que no
   coincidían** (22 de noviembre de 2026, leído en la base): 59 productos
   visibles sin dato de a2 y 74 renglones de a2 sin producto. Ese día se
   cruzaron 22 pares seguros en `backend/db/alias-a2.js` (ver "El proceso de
   la PC de la farmacia") y se dieron de alta 33 productos que a2 tiene con
   unidades y el sitio no (`backend/db/altas.js`). **Falta que la farmacia
   diga** qué son los dudosos: Alcohol Clinico Solf contra el de Midence,
   Atorvastatina Calox contra Atorvasterol MC, Carbotussin D contra Carbotussin,
   Centrum contra Centrum Men, Tonimer de 125 contra 120 ml, y si son el mismo
   producto que uno del sitio "ASEPTOSAN BOTE 120 ML", "GENTA BETA CLOTRI ASOL
   CREMA 30 G", "MENTOLINA LATA 12 G G" y "GYNOTREN HOSPI X 1 VIAL". Mentolina
   Sueño dice "x 1 Cap" a L 132 en a2: no se dio de alta. Y cuatro de los 130
   ocultados el 15 de noviembre "sin existencia en a2" sí tenían unidades con
   otro nombre: Acetaminofen MK Gotas (a2: "…GOTAS 30 ML"), Colgate Pasta Orig.
   Max. Pro. 75ml ("…ORIG MAX PRO Y TRI 75 ML"), Nafazol "A" Colirio 10ml
   ("NAFAZOL COLIRIO 10 ML") y Lidocaina 2% Vial 50ml ("PISACAINA 2 VIAL 50
   ML"). **Se volvieron a mostrar el mismo 22**, a pedido del usuario ("Sí,
   mostralos"), directo en la base. Los tres primeros van con su par en
   `alias-a2.js` y se les copió el renglón de a2 en `precios` para que salieran
   con precio en esa publicación. **Nafazol "A" quedó sin par**: la "A" que a2
   ya no dice puede ser otra fórmula, como la "D" de Carbotussin; si la
   farmacia confirma que es el mismo, se suma el par.
   **El 1 de diciembre de 2026**, con la base otra vez: 51 renglones de a2
   con unidades y sin producto, casi todos los del 22 (pares de
   `alias-a2.js`, cuyo renglón viejo queda en `precios` sin uso, y los
   dudosos). Se dieron de alta cuatro nuevos (Antigripal Flufin ASOL, con 98
   unidades, Mordedor Minitree, Nodor Crema 60 g y Alcohol Clínico 980 ml,
   que en a2 es otro renglón que el de 1 litro), y Voltaren y Enantyum en
   ampolla van con su par: a2 les puso la dosis el 25 de noviembre y el sitio
   los seguía mostrando con el dato del 8, congelado. Así se nota un
   renombre: el renglón del sitio deja de cambiar y aparece uno nuevo con las
   mismas unidades. **Falta que la farmacia diga** si estos son un segundo
   renglón de uno que ya está: Oddent Gingival "Naran" en pasta y en enjuague
   (los del sitio quedaron en 0 el 28 de noviembre y estos entraron el 1 de
   diciembre con una unidad), Alergil "Hosp" (22 unidades, al lado del de
   21), Albendazol ASOL Susp 10 ml (al lado del que no dice los ml), Andimibe
   20/10 y "Nrisperaron" 3 mg (al lado de "NRisperidona", en 0), y Goifeme
   Espuma Afeitar 14 oz, que puede ser la "Shave Cream Afeitar 14 Onzas"
   oculta el 15 de noviembre. Hilo SAV 50 m no se sabe qué es. Las cuatro
   altas salieron publicadas el mismo día, con su precio (`npm run indexnow`:
   200, 2.827 direcciones). Los dos pares entran con la siguiente lectura que
   mande la PC. El bot está
   prendido en Render desde el 14 de noviembre de 2026, **con el número de
   prueba de Meta** (ver "La prueba piloto", en "El bot"): falta el número
   propio del bot, el paso 8 de `backend/LEEME-bot.md`.
