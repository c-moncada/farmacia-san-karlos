# Fotos de producto: por qué no van en Neon y los lotes

Sacado de CLAUDE.md el 11 de diciembre de 2026, tal cual estaba, para que no se cargue en cada sesión. Se lee cuando se toca lo que cuenta. Los "pendientes" que nombra van con la numeración vieja (el 4 de hoy era el 6, el 3 era el 4, el 5 era el 7, el 6 era el 8 y el 7 era el 9).

**Por qué no van en un bucket de Neon** (19 de noviembre de 2026, lo
preguntó el usuario). Neon tiene Object Storage (compatible con S3, listo
para producción desde el 17 de septiembre de 2026, 5 GB gratis para
guardar), y para las fotos que muestra el sitio se descartó:

- **Comparte el cupo con la base.** En el plan gratis, los 5 GB de
  transferencia al mes de cada proyecto son uno solo para Postgres, Object
  Storage y Functions, y si se acaban Neon suspende la base hasta el mes
  siguiente (lo dice su página de precios). Cada foto bajada de un bucket
  público gastaría de ahí: un pico de visitas pararía la base, y con ella las
  compilaciones (el sitio queda congelado en la última versión), el panel, el
  bot y los precios que manda la PC.
- **Más lento en el teléfono.** La dirección pública es otro dominio
  (`<rama>.storage.c-<N>.us-east-2.aws.neon.tech/<bucket>/<archivo>`), sale
  de Ohio y la documentación no menciona CDN. Hoy salen de la CDN de Vercel,
  del mismo dominio que la página.
- **Se pierde lo que hoy viene solo**: la foto y el HTML se publican y se
  deshacen juntos, `traer-catalogo.js` las controla leyendo la carpeta, y sus
  direcciones (sitemap, `og:image`, `Product`) no dependen del id de una rama.

El peso no es motivo: las 752 fotos son menos de 10 MB (lo pesado del
repositorio son los mp4 de `redes/reels/` y las capturas de `.impeccable/`).
Un bucket **privado** sí serviría para los originales con precios a mano
(una carpeta de Drive hace lo mismo sin código) o si un día el panel deja
subir fotos, porque Render no conserva los archivos que se le suben. Aun así,
la compilación las copiaría a `public/img/productos/` para que ningún
visitante las baje de Neon, y esa copia también gasta del cupo en cada
compilación. Se vuelve a mirar si el proyecto pasa a un plan pago o si Neon
deja de compartir el cupo.

Las primeras 18 salieron de los estados del 13 de octubre de 2026. Siete
eran de productos que ya estaban: Griin Skin, Depilex Avena, Nivea Sun 50+,
Nivea Crema Bote 400 ml, Vitamina E bote x 50 (Procaps), Omega 3 bote x 100
(Vesa) y Blancoderma (la original). Las otras once son de los productos que
se dieron de alta ese día desde `backend/db/altas.js` (ver "El panel").
Se cruzaron con la copia del catálogo del 29 de septiembre (la red de la
sesión de Claude no llegaba a la API): si alguno se renombró desde entonces,
el aviso aparece en el build de Vercel. Ver el pendiente 7.

**El segundo lote** (28 de octubre de 2026): 51 fotos que la farmacia sacó
en el mostrador, cada caja parada contra la laptop (la carpeta `img nuevas`,
versionada desde el 30 de octubre de 2026), y una más que el usuario mandó después por el chat
(Irbesartan 300 mg). Dieron 58 productos: 53 que ya estaban y 5 que se
dieron de alta (ver el pendiente 7). Lo que se decidió con el usuario:

- **"ASOL" es, en el sistema de la farmacia, la línea de genéricos
  SolFarma** (cajas SolFarma y Caplin Point). Por eso Amoxicilina + Clav.,
  Amoxicilina en suspensión, Trimetroprin jarabe, Loratadina, Irbesartan,
  Beclometasona nasal y Glibenclamida "ASOL" llevan la foto de esas cajas.
- Lo que se vende suelto ("x 1 Tab. Uni.", la jeringa de insulina Nipro, las
  "Curitas Larga x 1 Uni.") lleva la foto de la caja de donde sale. Las
  curitas largas son las CureBand Venditas Standard.
- La caja de jeringas de insulina Hospro quedó afuera ese día (el catálogo solo
  tenía la Nipro) y se dio de alta el 1 de noviembre de 2026, a pedido del
  usuario: revisadas las 51 fotos otra vez, era el único producto de la carpeta
  que faltaba. El recorte termina arriba de la solapa, que trae dos letras
  escritas a mano.
- Se borraron las etiquetas de Minot, Daflon 1000, las dos Umbrella,
  Sarpiol, Calamina Lancasco, Fixodent, Lactibón Fem, Gencloben Forte y las
  de la tapa de las cajitas de Brisa Marina y Decalan spray.
- En la pared, detrás del mostrador, hay papelitos con anotaciones de la
  familia: los recortes de Fleet, Decalan tabletas y Alka-Seltzer se cortaron
  justo debajo. Mirar eso en cada foto nueva antes de recortar.

**El tercer lote** (4 de noviembre de 2026): 34 fotos de la carpeta
`Fotos nuevas 2` (sin versionar), de las que entraron 33: 31 productos que ya
estaban (jarabes, genéricos ASOL, jeringas, Sudagrip, Viscof…) y las dos
jeringas de insulina, que **reemplazan** las de las cajas de 100 de Hospro y
Nipro por la jeringa suelta, que es lo que se vende "x 1". Ninguna traía
etiquetas de precio. Dudosas, para que el dueño las confirme: "Ibuprofeno
ASOL .600mg" (la caja no dice la dosis ni la marca; se asignó por las
tabletas grandes y el estilo de la caja), "Aspirina Niño x 1 Tab." (la caja
es la Aspirina de Bayer de 100 mg) y "Sudagrip Te x 1 Sobre Uni." (el sobre
granulado de Paill). La foto de Lomeb trae las dos cajas (60/10 y 60/20): se
recortó la de 60/20, que es la del catálogo. **Sin producto**: el
Diclofenaco potásico 50 mg en cápsulas de Caplin Point, que el catálogo no
tiene (solo el de 100 mg en cápsulas y el de 50 mg en tabletas).

**El cuarto lote** (4 de noviembre de 2026): las 35 fotos nuevas de `Fotos nuevas 2`
(las `1.49.xx`, que ya están en git) y las 18 de `fotoschat` que no estaban en
ninguna otra carpeta (`fotoschat` no se versiona: trae videos y capturas). Se
comparó todo con un hash de imagen: 120 de las 145 fotos de `fotoschat` eran copias
exactas de `img nuevas` y `Fotos nuevas 2`. Entraron 52 fotos: 43 de productos que ya
estaban y 9 **altas nuevas** (8 hoy: el Betarretin 0.025 % se ocultó en la base a pedido del usuario el mismo día y se quitó su foto) en `backend/db/altas.js` (Jabón de Miel y Neutro
Hipoalergénico SolFarma, Sanibon Neutro e Íntimo, el chupete
Applebear, las tetinas y los alfileres First Essentials, el extractor de leche Noor).
Los precios de las tapas de las cajas se evitaron recortando debajo de la tapa; los
que estaban en el frente (Betarretin, Pedialyte Uva y Manzana, Applebear, tetinas,
alfileres, Genial, el envase de leche, los Gerber) se tapan con interpolación o
*inpainting*. **Dudosas, para que el dueño confirme**: "Gynotren Depot x 1 Amp" (la
caja dice Gytrogen Depot, medroxiprogesterona de Arsal; se asumió que es la misma),
"Gerber Paso Frutas Mix" y "Gerber Paso 2 Manzana" (los frascos dicen Puré 6+), la
caja de Dipirona y la de Diclofenaco ASOL en ampolla (son cajas de 100: se usa la caja
con la ampolla para el "x 1"), y "Mordedor Genial x 1" (el único Genial del catálogo).
**Sin producto o sin usar**: la cinta 3M Transpore (el catálogo tiene el esparadrapo
de 1/2 y de 1 pulgada y la foto no dice el ancho), un esparadrapo de tela, la caja de
Irbesartan (ya tenía foto) y una foto movida de Dermacover Baby.

**El quinto lote** (8 de noviembre de 2026): 56 fotos de la carpeta `imagen carlos` (sin versionar: traen precios a mano), de las que salieron 67 productos, todos con su producto ya en el catálogo (226 con foto propia). Estantes recortados caja por caja; las cajas torcidas o giradas (Albendazol MK, X-Acto, Ácido Fólico) se enderezaron con perspectiva, y los precios a mano de las latas Nestogeno y NAN, del Povidine de 240 y de la caja de Acetaminofén MK se borraron con OpenCV (relleno por filas en Nestogeno 2 de 900 g). Las de cajas apiladas (Alopur, Bisopress, Candesar, Oxivasc, Rosulip, Hi-Lip, Ara-C, Neo-Epitel) son solo la tapa, a la vista. **Quedaron afuera** (precio a mano encima, cortadas, tapadas o sin producto igual en el catálogo): Betaderm S y GC, Vantal, Oxobron Jbe, Roxidine, Etimycin BC, Eticlin, Megliben, Sildenafil Calox, Cutivate, Gentacam, Metrowin, Panadol Extra Fuerte, Cerenervon (la caja dice 250 ml y el catálogo 265), Broncomed, Bronco Pulmin, Mentolina Sueño, Nan 1 de 900 g (el precio tapa el logo), Nestogeno 1 de 1,1 kg (no está en el catálogo), la gentamicina con betametasona y clotrimazol de SolFarma (no está) y las cajas de Kotex y Saba, que no se sabe a qué presentación van. **Dudosas, para que el dueño confirme**: "Acido Folico ASOL x 10 Tab." (la caja es de 100 tabletas), "Trimebac Susp. 60ml", "Nocetan Jarabe 120ml" y "Sinhistan D Jarabe" (se asignaron por la caja, que no dice la presentación del catálogo).

**Lista para el sexto lote** (13 de noviembre de 2026): `redes/fotos-por-sacar.md`, los 50 productos con más impresiones en Search Console (28 días hasta el 10 de noviembre) sin foto propia, sin controlados y con existencia en a2, agrupados por categoría, más 4 para cuando lleguen. Con foto, la página entra en las fichas de comerciantes de Google (pide `image`) y en Google Imágenes. Se armó cruzando la tabla de Search Console con `public/img/productos/` y `catalogo-productos.js`; con una lectura nueva se rehace igual. **Rehecha el 26 de noviembre de 2026** con los 28 días hasta el 24: los 53 que salieron 25 veces o más, 15 con menos impresiones que ya traen clics y 13 para cuando lleguen; los que ya traen clics van con ★. **Rehecha el 9 de diciembre de 2026** con los 28 días hasta el 7 de diciembre: 89 productos con 25 impresiones o más, existencia y precio (las páginas con 15 o más se leen en la tabla de Search Console con 500 filas; el texto se escribe en un `<article>` de la página y se lee con `get_page_text`, que no corta a los 1.000 caracteres como el resultado de un script). Los controlados se sacan con `NO_EN_VITRINA` y, por la marca, Rebasin, Traxil, Etizepan, Obeclox y Sedatival, que su composición no nombra.

**El sexto lote** (13 de noviembre de 2026): 142 fotos de `img 13-11-2026` y `img 13-11-2026 2` (sin versionar: traen precios a mano), sacadas en buena parte con la lista de `redes/fotos-por-sacar.md` (36 de esa lista ya tienen foto). Salieron 115 fotos: 111 productos que no tenían (376 con foto propia) y 4 que **reemplazan** la anterior, porque la vieja era un recorte cortado de la caja y la nueva la muestra entera (Andi-Vagil C 500 x 2, Andi-Vagil Duo, Andizol Combi y Liposan 20; pedido del usuario: "si las de ahora son mejores, cambialas"). La de X-Acto se dejó: la nueva estaba torcida. Las cajas acostadas se giraron para que el nombre se lea derecho, y los precios a mano y las etiquetas (condones Durex, Heros, Vive y Piel, NO-AD, Nutriderm, Roatan, Ilana crema, Saba, Valerpan, Higastion, Mirticir, Torvafar, Anginovag, la prueba SolFarma, las tapas de Pond's, Vaselina y Sulfaplata, los Oralectril) se borraron con *inpainting* de OpenCV. Del estante de Oralectril salieron cinco sabores, botella por botella; Ademar C (infantil y adulto) y Suero Ancalmo (frutas y coco) salieron de una foto cada par. **Quedaron afuera**: Nivea lata de 50 ml y Saba clásica sin alas (el precio tapaba el logo y el borrado se notaba), Qlaira y Urogesic 3D (la etiqueta tapa la fórmula), los Kotex de toalla y protector y los Saba diarios de 16 (no se sabe a qué presentación van), Suerox (la botella dice 630 ml y el catálogo 650), Litodex, Oralectril Diabetic (pajillas y un "gratis" encima), y lo que no está en el catálogo con esa presentación: Compfenac bebible, Vitadek C, Pond's Clarant B3 de 100 g y en tubo, Nutrine vaselina de 92 g, Nivea Tono Natural, algodón Swisspers, Gel de Zábila SolFarma, Panadol Extra Fuerte, el carminativo Finlay en roll-on, el té McCormick, Benzoato de Sodio, la naftalina en frasco, Sedillot regulador, el sulfato ferroso de Pharma Internacional (no dice Hemofer), la sulfadiazina de Coriafar de 30 g, el Dovec-H ungüento rectal de 30 g y el aceite carminativo Árbol de Coco (no se lee si es de 5 o de 25 ml). De los Polvos Matricaria llegó solo el reverso, con un precio a mano, pero aclara el pendiente 6: la "Matricaria x 1 Caja" es el polvo para la dentición de Laboratorios Mapeca. **Dudosas, para que el dueño confirme**: "Durex XL y Sens" (la caja es la XL), "Complejo B Pharma Inte x 1 Tab." (la caja no dice el laboratorio), las dos Vaselina Harbatec chicas (2 oz "P" y 4 oz "G", asignadas por el tamaño del tarro), "Mupiral Crema 15G." (la caja dice ungüento), "Fungifar Crema 15G." (la caja dice Fungifar-C), "Roatan Tropic Kids 50 SPF" (el catálogo tiene también "Roatan Bloqueador SPF 50 KID"), "Pino Blanco 240ml" (el jarabe Sedillot de Francelia), "Bicarbonato x 1 Bolsita" (el sobre de 40 g), "Zorritone Caramelo x 1 Unidad" (la foto es la bolsa grande) y los Vive "x 1 Cart." (las cajas son de la línea Vive Más).

**El séptimo lote** (28 de noviembre de 2026): 70 fotos de `Fotos 28-11-2026` (sin versionar: traen precios a mano), sacadas con la lista de `redes/fotos-por-sacar.md` del 26 de noviembre (46 de la lista ya tienen foto: van marcados con [x], y los que fallaron dicen por qué). Entraron 62: 61 le dan foto a 62 productos que no tenían (438 con foto propia; la caja de Cardio Delor va en el de 30 y en el suelto) y la de Kaler Jbe 120 ml **reemplaza** la anterior, que era un recorte del estante. Cada foto se recortó con un rectángulo y un giro (las cajas acostadas, para que el nombre se lea derecho) con un script de OpenCV fuera del repositorio. Las etiquetas de la tapa (Mopen Plus, Transpulmin, Kaler, Meticel, Naphacel) se evitaron recortando debajo de la tapa; las del frente se borraron con *inpainting* (el mapa, Sal Hepática, vitamina K, Provera, Ponstan, Redoxitos, el cortador, Marschall y Camay). Dos rellenos nuevos para cuando Telea deja manchón: **por columnas** en el mapa (la etiqueta cortaba el palo de la "T" roja, que es vertical: cada columna se interpola entre arriba y abajo) y **por filas** en Depo-Provera (fondo liso entre dos costados sin letras). En Depo-Provera la etiqueta tapaba "150 mg/mL": se borró el renglón entero, con el "15" que asomaba, y queda el fondo liso. La "NAFTALINA" escrita con marcador en la tapa del frasco, debajo de la bolsita, también se borró. **Quedaron afuera**: Microdacyn y Vantal Spray (la etiqueta de Farinter tapa el nombre y el borrado se notaba), Urogesic 3D y Qlaira (otra vez con las etiquetas encima), el Dovec "H" ungüento rectal de 30 g (otra vez) y la sulfadiazina de plata de Corinfar de 20 g (el catálogo tiene la crema de 20 g y la de 40 g), el Irish Spring de 113 g (no está en el catálogo) y el Dove original de 135 g (el catálogo tiene el de 90 g). **Dudosas, para que el dueño confirme**: "Jabon Creolina 125G." (la caja está en chino, 白花药皂, un jabón medicinal de 125 g; es lo que la farmacia mandó para ese renglón de la lista), "Mamadera Bambi x 1" (la caja dice Tetina Bambi), "Somazina 1000 x 6 Sobres" (la foto es el reverso de la caja y no dice cuántos sobres), "Materna DHA x 30 Tab." (la caja dice cápsulas blandas), "Kalman 600mg x 30 Tab" (la caja dice cápsulas y no lleva la "D": el Kalman "D" de la lista sigue sin foto), "Tresbiot Crema 30 g" (la caja dice ungüento), "Redoxitos x 25 Gomitas" (la bolsa dice Redoxitos Plus y no dice cuántas), "Iboprodol 400mg x 1 Tab. Uni." (la caja, la común, no dice la dosis), "Curita "Mariposa" x 1" (la caja de 10 tiras de cierre de Airroom) y "Sulfabismuto x 4 Sobre" (un sobre de 3 g, recortado al ras).
