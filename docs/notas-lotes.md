# Notas de producto: los lotes 1 a 19

Sacado de CLAUDE.md el 11 de diciembre de 2026, tal cual estaba, para que no se cargue en cada sesión. Se lee cuando se toca lo que cuenta. Los "pendientes" que nombra van con la numeración vieja (el 4 de hoy era el 6, el 3 era el 4, el 5 era el 7, el 6 era el 8 y el 7 era el 9).

6. **Escribir las notas de los productos con más impresiones** (ver "El
   panel"). Las 10 primeras de Search Console (los dos Ultimox Plus,
   Dermicosis, Rubadol Forte, Mencetamol, Enantyum, Sulfadiazina, Kemicol,
   Mirticir, Irbesartan) se cargaron el 13 de octubre de 2026 con un texto que
   pasó el usuario. El mismo día el usuario pasó una planilla
   (`productos-farmacia-san-karlos.xlsx`) con la descripción de los 200 más
   vendidos, cada una con su fuente: se cargaron las **155** sin marca de
   revisión (las 10 de antes venían iguales). **Quedan 37 con "Revisar = Sí"**
   (el principio activo se dedujo del nombre o de otra presentación, p. ej.
   "posiblemente lorazepam" en Sedatival): no se publican hasta confirmarlas
   con la caja. **Falta que el dueño las lea en el panel** y confirme cada
   principio activo y cada advertencia: es lo que la farmacia dice de un
   medicamento con su nombre.
   **Puestos 201 a 300** (13 y 14 de octubre de 2026): Claude buscó una nota
   de 3 renglones para cada uno, con su fuente (MedlinePlus, Vademécum,
   fichas de fabricantes y reguladores), en dos planillas
   (`notas-propuestas-lote-1.xlsx` y `-2.xlsx`). De 98: **47 "Lista para
   revisar"**, que el usuario aprobó subir sin esperar al dueño y que entran
   desde `backend/db/notas.js`; **17 dudosas** (fórmula de otro país o
   deducida del nombre: Ibuwin, Metoclon, Ciruelax, Cataflan, Betaderm GC,
   Butam, Rocefort, Cobalin, Lagrimax, Oralectril…), que no se publican hasta
   confirmarlas con la caja, y **33 sin datos públicos** (Ilomida, Phenetabs,
   Insomnium, Tag Balsámico, Decalan, Dmujer…), que quedaron sin nota. Lo que
   se aprendió: las marcas centroamericanas casi nunca tienen la fórmula
   publicada, y la fuente segura es la caja; "Insomnium" es zopiclona en
   Argentina y otro producto en Honduras. Las 47 también las tiene que leer
   el dueño en el panel.
   **Puestos 301 a 350** (14 de octubre de 2026, `notas-propuestas-lote-3.xlsx`):
   **25 listas**, aprobadas igual que las 47 (genéricos con MedlinePlus,
   Pedialyte, Vick, calamina, loción escabicida y el material: jeringa,
   venoclisis, bisturí, guantes, alcohol, algodón); **9 dudosas** (Dorixina
   Relax, Nodik, Multiflora Advance, Urogesic 3D, Vital Fuerte, Oralectril
   Diabetic, Rábano Yodado, Matricaria, Dermacare Azufre) y **16 sin datos**
   (Andicort, Andivagil "C", el antiespasmódico de Corinfar, Novular, Kfenac,
   Panadol Noche en sobre…). Los "Algodon Bolsa" van en `notas.js` con y
   sin el precio viejo del nombre: la copia del catálogo lo traía y en la
   base se sacó el 13 de octubre, así que la nota del de 20 g, subida el 14
   con el nombre viejo, pudo no haber entrado. Entra el que coincida con la
   clave de hoy; el otro se avisa en el registro de Render.
   **Puestos 351 a 400** (14 de octubre de 2026, `notas-propuestas-lote-4.xlsx`):
   **21 listas**, aprobadas igual (cetirizina, tinidazol, metformina,
   colchicina, sulfato ferroso, Voltaren SR, CardioAspirina, Dolo-Neurobion,
   ambroxol, nafazolina, Nestógeno 1, Koleston, Kotex y el material:
   mariposa, gotero, guantes, solución salina); **5 dudosas** (Gencloben,
   Neobol spray, Vick 44, Cofal Fuerte, Oralectril Uva) y **23 sin datos**
   (Citrolax, Complevit, KoldGrip, Litodex, Muksolve DX, Pressar,
   Mesygest…). "Enantyum C" quedó aparte: Enantyum es de los 10 de Search
   Console y no se sabe si esa nota es de esta presentación.
   **Puestos 401 a 450** (14 de octubre de 2026, `notas-propuestas-lote-5.xlsx`):
   **29 listas**, aprobadas igual (Voltaren ampolla, Zentel, Abrilar,
   Neurobion 25.000, Leche de Magnesia Phillips, Insulex N, albendazol,
   betametasona, ketoconazol, agua oxigenada, Calcitab, complejo B, los
   condones Vive Amor y Fresa y el material e higiene); **2 dudosas**
   (Pressar D, Vive Retardante) y **19 sin datos** (Andicox-2, Andiprazol,
   Blancoderma, Sarpiol, Viscof D, Alicol D…). Las Pringles y los M&M
   quedaron sin nota a propósito: no son productos de salud.
   **Puestos 451 a 500** (14 de octubre de 2026, `notas-propuestas-lote-6.xlsx`):
   **22 listas**, aprobadas igual (Buscapina, Canesten óvulo, Tums,
   Núcleo CMP Forte, quetiapina, atorvastatina, tadalafilo, sulfadiazina de
   plata, vitamina K, Mertiolate, Durex Extra Seguro y el material); **9
   dudosas** (Cyclofen y Daniele, anticonceptivos con la fórmula de otro
   país; Pressar D 300/25, Dermizol crema y champú, Beclogen Trio, Aeroom,
   Nostrila, Oralectril Piña) y **19 sin datos** (Andilisyn, Ara C D,
   Rebasin, Sukrol, Trimetose, Fastlax…). La sulfadiazina de plata va
   aunque "Sulfadiazina" sea de los 10 de Search Console: si ese producto ya
   tiene nota, `migrar` no la pisa.
   **Puestos 501 a 550** (14 de octubre de 2026, `notas-propuestas-lote-7.xlsx`):
   **20 listas**, aprobadas igual (Ilacox, levofloxacina, Lioton, loratadina,
   aciclovir, Advil, Aldactone, acetaminofén MK, Panadol gotas, Gerber,
   Povidine espuma y externa, Medicasp, Umbrella, Off, árnica y el material:
   vendas, solución salina, algodón); **9 dudosas** (Fineuron, Fosfocil, que es de México,
   Ibutec, Nostrila spray, Pressar 150, Suerox, Unicil 6.3.3 y los dos Acetan)
   y **21 sin datos** (Hidroxyl-Q, Hilip, Mycozol NF, Neocortand, Relaflex en
   ampolla, Tusilexil, Uromicina Plus, los lubricantes Vive…). Con el de 100 g
   ya tienen nota los cinco "Algodon Bolsa" que traían el precio pegado.
   **Puestos 551 a 600** (15 de octubre de 2026, `notas-propuestas-lote-8.xlsx`):
   **33 listas**, aprobadas igual (Alopur, Andifenicol, Andi-Vagil C 100,
   Ara-C D 40/12,5, Azil, Beta 2 Pan, Candesar, Cetrix, Clavulin 12 h,
   Clopafar, Clovagil, Cofal Fuerte 120 g, los dos Coldex, Colipax, Dolgenal,
   Dolo-Medox, Flamydol, Eutirox 25, Fleet, Gabrosidina, Andigent A-160 y el
   material e higiene); **8 dudosas** (Andicort 500, AndiGen, Bactifin Plus
   400, Bisopress, Borbalan, Clobegen MK, Fadroxil, Gamabenceno) y **9 sin
   datos** (Antialcohólicas, Aseptosan, Broncopulmin D, Callomap, Clindaris,
   Etifenac, Frotal, Gammamineral, Gelosan). La fuente nueva de este lote es
   Farmacias Punto Farma (puntofarma.hn), una cadena hondureña que publica la
   composición de las marcas centroamericanas (Andifar, Pharmaetica, Benessi,
   Henie); a veces la ficha trae texto copiado de otro producto, así que de
   ahí sale la composición y el resto se contrasta con MedlinePlus. Con ella
   se podrían revisar el Andivagil "C" 500 mg x 2 (lote 3), el Ara C D
   20/12.50 (lote 6) y el Cofal Fuerte de 60 g (lote 4). Colipax lleva una
   benzodiacepina: es de los controlados del pendiente 4.
   El orden por ventas sale de la copia del catálogo del 29 de septiembre;
   el siguiente lote empieza en el puesto 601.
   **Lote 9, por impresiones** (16 de octubre de 2026,
   `notas-propuestas-lote-9.xlsx`): en vez de seguir por ventas, los 81
   productos sin nota con más impresiones en Search Console (la tercera
   lectura, hasta el 14 de octubre), porque es la lista que Google ya
   muestra. **51 listas**, aprobadas por el usuario el mismo día (Ulticlox,
   Torvafar FB, Megliben 1000/4, Liposan 40, Daflon 1000, Ongus, Tramadol,
   Pasinerva, Sinufar D, Microdacyn, Azil crema, Zitromicin 1200, Rebasin,
   Pressar Plus 300/5, Glicemet, Nomagest, Diane 35, Cyclo 3 Fort, Clonadex,
   Eticlin, Tri-Clor Plus, Neobol spray, Escitalopram Calox, Metotrexato…);
   **12 dudosas** (Dovec "H" crema, Tusifar, Gencloben, Adolex jarabe,
   Nostrila gotas, Traxil 0.5, Matricaria, Aseptosan, Borbalan D, Megliben
   1000/2, UltraDoceplex x 12 ampollas bebibles, Calcigenol Doble) y **18 sin
   datos** (Depurol, Tartarosal, Durofil, Vitamicin, Sulfobon, Andovical
   ungüento, Sal Hepática, Sulfabismuto, Gamesan, Intrafer TF 500, Rasquisan,
   Exgas Forte, Fenoket "M", Griplus, Menopause Care, Btan, Derminova,
   Roxidine). Con Punto Farma salieron varias que en otros lotes quedaron sin
   datos o dudosas: Ongus y Tri-Clor Plus (lote 2), Rebasin (lote 6), Neobol
   spray (lote 4) y Eticlin. Aseptosan sí tiene ficha (clorhexidina), pero el
   nombre dice 20 %, que es la de un concentrado: falta la caja. La
   Dermicosis G.C. de 25 g lleva la nota de la de 15 g (la del usuario) con
   el tamaño cambiado. Rebasin, Tramadol, Traxil, Metotrexato y Escitalopram
   son del pendiente 4. **La Matricaria x 1 Caja tiene aprobada en el panel
   la foto de un té de manzanilla de Polonia** (Loyd), y Punto Farma vende
   con ese nombre un polvo para las encías del bebé: hay que ver cuál es la
   del estante y, si es el polvo, quitar la foto. La búsqueda de Punto Farma
   se lee sin navegador: `puntofarma.hn/salud-y-medicamentos?s=<término>`
   trae los resultados en el JSON-LD (`ItemList`). Si se repite por
   impresiones, se saca de nuevo la lista de Search Console: la de este lote
   es la de los 28 días hasta el 14 de octubre.
   **Fuera de los lotes** (16 de octubre de 2026, a pedido del usuario): los
   Viagra 100 y 50 y cinco sildenafil (Calox 100 x 8, Finlay 100 y 50 por
   unidad, MK 100 y 50 x 2), que con 0 ventas nunca entraron en un lote, y el
   Vantal Spray 30ml (bencidamina). Los productos con 0 ventas que Google no
   muestra mucho no los va a alcanzar ningún lote: conviene mirar de a
   familias, como esta, cuando aparezca uno.
   **Lote 10, por ventas desde el puesto 601** (16 de octubre de 2026,
   `notas-propuestas-lote-10.xlsx`): el usuario pidió "ponerle nota a 100
   productos ahorita" y Search Console no estaba abierto en el navegador del
   panel, así que se siguió por ventas. De los primeros 200 de salud sin nota
   (puestos 601 a 837 de `productos-farmacia-san-karlos.xlsx`; ahí los
   empates pueden ir en otro orden que en los lotes 1 a 8) se buscaron todos
   en Punto Farma con un script y se escribieron a mano **100 listas**, que
   entraron el mismo día por el pedido del usuario. Hay anticonceptivos (Mia
   20, Brunelle, Dixi 35, Mesigyna, Depo-Provera), antibióticos, jarabes para
   la tos y antiácidos, y dos controlados del pendiente 4 (Rivotril 2 mg,
   Terfamex 30 mg). **20 dudosas** (Andicort 500, Vital Fuerte ampollas,
   AndiGen, Gamabenceno sobre y champú, Aceite Carminativo Rollon, Zepol
   Resfríos, Acfol Complete, Colpoben CB, los dos Perivasc, Sukrol Vigor
   Azul, Vasobral Forte, Vildamex, Klaromin jarabe, Andicaína H15 crema,
   Etimycin B, Fenaxx 40 g, Recto Menaderm, Unesia ungüento) y **80 sin
   datos**: casi todas no están en Punto Farma y no se buscaron en otro lado,
   así que pueden volver a un lote. El siguiente por ventas empieza en el
   puesto 838.
   **Lotes 11 y 12, por ventas desde el puesto 838** (16 de octubre de 2026,
   `notas-propuestas-lote-11.xlsx` y `-12.xlsx`): el usuario pidió "Sube 200
   descripciones de productos" y entraron **200 listas** el mismo día, 100
   por planilla (puestos 838 a 1029 y 1030 a 1207). Además de Punto Farma, los
   genéricos con el principio activo en el nombre (Denk, Calox, MK, ASOL) y
   las marcas conocidas (Eutirox de 50 a 200, Allegra, Augmentin, Diovan,
   Dilantin, Diflucan, Lasix, Ciproxina) se respaldaron con MedlinePlus.
   Controlados o sensibles que entraron: Avamigran (ergotamina, controlado
   en Punto Farma), Litiocar, los anticonceptivos (Emma, Dixi 20, Bellaface,
   Mesi 3) y los inyectables.
   **48 dudosas**, con lo que hay que confirmar en la columna G (14 en el 11 y
   34 en el 12): las que Punto Farma tiene en otra forma o dosis (Antal 25,
   Cardiosorbide M 10, Diglet 400, Efinex 2 y 4, Clopafar en tableta, Dislep
   en comprimido…), las de ficha contradictoria (Azumil 360, Lacteol, Ferrum
   16) y dos que no se escribieron a propósito: **Cytotec** (misoprostol, que
   en Honduras es delicado: lo decide el dueño, pendiente 4) y el
   cloranfenicol en cápsulas. **104 sin datos**, casi todas porque no están en
   Punto Farma y no se buscaron en otro lado. Quedaron escritas y sin
   publicar 18 listas más, de los puestos 1209 a 1274 (Lyrica, Medrol,
   Metformina Denk, Nexium, Norvasc, Nifedipina Denk, Clozapina,
   Risperidona…), en la hoja "Siguientes, sin publicar" de
   `notas-propuestas-lote-12.xlsx`: el siguiente lote por ventas empieza en
   el puesto 1208 y puede arrancar por esas. **16 de esas 18 entraron el 2 de
   diciembre de 2026**, aprobadas por el usuario ("hazlo ahora"), al final de
   `backend/db/notas.js`. Quedaron afuera N Clozapina 100 (ya tenía nota) y
   Nebilet (ya no está en el catálogo). Con ellas, Nexium, Norvasc, Lyrica,
   Neurontin y Medrol entran en "Mismo componente" y el buscador los
   encuentra por su principio activo.
   **Lote 13, por impresiones** (4 de noviembre de 2026,
   `notas-propuestas-lote-13.xlsx`): de los 60 primeros sin nota de la cuarta
   lectura de Search Console, **15 listas**, aprobadas por el usuario el mismo
   día ("Todas van") y cargadas en `backend/db/notas.js`
   (Naftalina, Clivan Plus, Nestógeno 2, Dayamineral, Delor Flex, Qualizol HC,
   Higastion, Venda de yeso 6 x 5, Sargenor Forte, Viscof-D jarabe, Pozaril
   1000, Rupax jarabe, Diplona, Clinfol Duo y Clozapina 100, del pendiente 4),
   **8 dudosas** (Sufrexal óvulos, Novavit Infantil, Aceite Carminativo 5 ml,
   Apetifeno, Recoveron N, Dipirona jarabe, NeuroFortan cápsulas, y Obeclox,
   clobenzorex, que no se escribió a propósito) y **19 sin datos**. Punto
   Farma se buscó por primera vez en sus siete categorías (antes solo en
   "salud y medicamentos"): así apareció Viscof-D, que en el lote 5 quedó sin
   datos. Las direcciones de MedlinePlus salen de MedlinePlus Connect
   (`connect.medlineplus.gov/service?mainSearchCriteria.v.cs=2.16.840.1.113883.6.88&mainSearchCriteria.v.dn=<principio activo en inglés>&informationRecipient.languageCode.c=es&knowledgeResponseType=application/json`),
   que devuelve la ficha en español exacta, sin adivinar el número.
   **Lote 14, lo que se ve en `/catalogo`** (6 de noviembre de 2026,
   `notas-propuestas-lote-14.xlsx`): el usuario pidió descripción para
   "todos los productos que se muestran en la pantalla del catálogo", o sea
   el resumen sin buscar: la vitrina y las doce de cada repisa, 191
   productos, de los que 72 no tenían nota. Entraron **56 listas** el mismo
   día. 19 tienen foto propia y la composición se leyó en la caja (en los
   originales de `img nuevas/` y `Fotos nuevas 2/` cuando la de 400 px no
   alcanzaba): así salieron Muksolve DX, Vick 44, Lagrimax, Gencloben,
   Dermizol, Nostrila y Gytrogen, que en lotes anteriores quedaron dudosas.
   Fuente nueva: **Farmacias San Nicolás** (`farmaciasannicolas.com`, El
   Salvador), que publica la composición de Ancalmo, Paill, Finlay, Vijosa y
   Medikem (Nervotiamin D es doxilamina, Nasakem es nafazolina). Su buscador
   es JavaScript: se llega a cada ficha buscando en la web con el dominio.
   Punto Farma nombra el clotrimazol por su nombre químico
   (bis-fenil-imidazolil metano: Betaderm GC, Fungifar C). Las de consumo
   (Kotex, Nivea, Pond's, Vive, Johnson's) siguen el texto de sus hermanas
   que ya tenían nota. **6 dudosas** (Dovec H Plus, que es ungüento rectal y
   el "Plus" no se sabe qué suma; Tag Balsámico, cuya ficha no cuadra con la
   ampolla de 2 ml; Anestil, que no se sabe si es para el oído o las muelas;
   Dermacare Azufre, Azufre en bolsita y Mentolina Té) y **10 sin datos**
   (Molustec, Oxobron, Andicort crema, Cobalin vial, Neocortand gotas,
   Tapón, Zepol inhalador, Andivagil N, Klovul y Pulmogrip Té): para esas
   hace falta la foto de la caja, del frente y del costado donde va la
   fórmula. Con un cambio de ventas o de productos, el resumen muestra otros:
   la lista se saca con el mismo cálculo de `htmlDeLista` (12 de la vitrina
   y 12 por categoría que no están en ella).
   **Lote 15, las presentaciones de "para qué sirve"** (5 de diciembre de
   2026, `notas-propuestas-lote-15.xlsx`; las 15 listas, aprobadas por el
   usuario el mismo día, al final de `backend/db/notas.js`): las presentaciones sin nota de los productos
   que Google mostraba para "… para qué sirve". **15 listas** (Nodik en
   tableta y en suspensión de 30 y 60 ml, Histafed jarabe, Menaxol Forte
   efervescente, Clopafar vial y tableta, Dediacol jarabe, Dipronova 1 ml,
   Fosfocil 1 g I.M. y suspensión, Hidroclor ungüento, Antal 25, Vantal
   bucofaríngeo 200 ml y Kaler jarabe), con Punto Farma, la caja (foto
   propia) y MedlinePlus; **3 dudosas** (Kalman 600, que en la caja es en
   cápsulas; Exepan, cuya caja dice "160 mg/5 ml, antipirético" sin el
   componente; Fosfocil 0,5 g) y **2 sin datos** (Irilina jarabe y
   Bioplexin 25.000: Punto Farma solo tiene Dexa-Bioplexin, otro producto).
   La búsqueda de Punto Farma se lee con `fetch`: la página trae, en el
   estado de Angular, `"name":"…","provider":N,"description":"<composición>"`.
   **Lote 16, por impresiones** (5 de diciembre de 2026,
   `notas-propuestas-lote-16.xlsx`; las 26 listas, aprobadas por el usuario
   el mismo día, al final de `backend/db/notas.js`): de las 333 páginas de producto con 12 impresiones o más en 28
   días (hasta el 3 de diciembre), 166 no tenían nota. **26 listas**, con
   Punto Farma, la caja (foto propia) y MedlinePlus, entre ellas Procomil,
   Tresbiot, Neumotol, Somazina 1000, Venofer, Valpakine, Mopen Plus
   suspensión, Sertralina Calox, Quetiapina 300, Fortrans, Fenceta, Rigresan,
   Tovat C, Tertalon, Uroberry, Isoprinosine, Exgas Forte y Gamesan.
   **Tartarosal, el producto con más impresiones (119), es de uso
   veterinario** ("ruminatorio, tónico y reconstituyente para animales", de
   Laboratorio Sandoval): la nota lo dice. **8 dudosas** (Sulfabismuto,
   Eliproxen, Recoveron N, Pulmicort, los dos Neurofortan, Tusifar,
   Bronchovaxom Infantil). Quedaron afuera los controlados y los
   anticonceptivos. Para cruzar Search Console con el catálogo sin bajar
   archivos: la celda de la dirección trae pegado el texto de los botones
   ("Copiar URL…"), hay que cortarla en el primer espacio; y una conexión
   del navegador a un servidor local se cuelga (Chrome la bloquea), así que
   se pasó una huella corta de cada dirección en tandas de 950 caracteres.
   **Lote 17, por impresiones** (5 de diciembre de 2026,
   `notas-propuestas-lote-17.xlsx`; las 54 listas, aprobadas por el usuario
   el mismo día, al final de `backend/db/notas.js`): de las 453 páginas de
   producto con 12 impresiones o más en los 28 días leídos ese día, 215
   seguían sin nota después del lote 16. Afuera, los controlados (Traxil,
   Sedatival, Obeclox, Etizepan, Btan, Migretil), los anticonceptivos y
   hormonales (Qlaira, Mesygest, Daniele, Primabela, Provera, Progestin), las
   dudosas del lote 16 y lo que no es de salud. **54 listas**, con Punto Farma
   y MedlinePlus: Trayenta, Glicemet 5/500, Pressar-D 300/12.5, Vastarel LP,
   Rupax, Xielas, Ryaltris, Montelukast SolFarma, Derma 3, Kemicol crema,
   Fungifar Ultra, Reversal Flex y Cort, Musculare, Martesia 75, Sophipren,
   Sophixin DX, Zefalox, Tetraciclina MK, Tinidazol Arsal, Laxol, Lactulax,
   Canesten V 500, Tamsulon Duo, Olexa… Lo que conviene confirmar va en la
   última columna (Cikalma Jbe es el "Cikalma Fiebre" de Punto Farma; Zamen
   30 mg, que Punto Farma no tiene; Betaduo, de 1 o 2 ml). **10 dudosas**
   (Dicongest jarabe, Ferrum 16, FortZink jarabe, Magnesia Elcott, Argesyl
   Forte, Astymin Forte, Medox ABC, Sudagrip ampolla, Pylori Pack Plus 1,
   Nutrison Adulto) y unas 130 sin datos, casi todas porque no están en Punto
   Farma. Con ellas entraron 25 productos en las páginas por necesidad, 11 en
   "Mismo componente" y 8 páginas de componente (rupatadina, meloxicam,
   irbesartán, glibenclamida, hidroclorotiazida, lactulosa, mometasona,
   beclometasona). Para ver eso antes de publicar: las notas puestas en una
   copia del catálogo, comparando `necesidadesPorProducto`,
   `gruposDeEquivalentes` y `productosPorComponente` antes y después, y `npm
   test` con esa copia. Lo que se aprendió: la regla `PRECIO` lee "LP 80" como
   "Lps 80" (la nota dice "Vastarel LP, trimetazidina 80 mg"); el buscador de
   Punto Farma a veces devuelve otro producto (buscar "mentis" trajo
   Isoprinosine), así que se filtra por nombre; y cada producto se busca
   aparte aunque la primera palabra se repita (con una búsqueda por palabra,
   "Pressar 300" quedó sin ficha: va al próximo lote).
   **Lote 18, por impresiones** (6 de diciembre de 2026,
   `notas-propuestas-lote-18.xlsx`; las 114 listas, aprobadas por el usuario
   el mismo día, al final de `backend/db/notas.js`): los siguientes sin nota
   que Google más mostraba y, en una segunda vuelta, las gotas sin nota (para
   los ojos, los oídos, la nariz y las orales). **114 listas**, con la caja
   (foto propia), Punto Farma, MedlinePlus y PLM, y las hermanas que ya tenían
   nota (las fórmulas Nestógeno, NAN y Nutrilon): entre ellas Matricaria (el
   polvo de Mapeca), Creolina, Recoverón N, KidCal, Durofil, Andimibe, Klovul,
   seis Pressar, tres Predial Plus, Isoptin SR, Beclogen Trio, Bisolvon y 47
   gotas (Tobradex, Todex, Trazidex, Tobrex, Vigadexa, Vigamox, Patanol,
   Krytantek, Agglad, Brimopress, Predsol Forte, Naphacel, Neopolicort,
   Otomixin, Otolit, Espaven, Nistatina…). **46 dudosas**, casi todas gotas
   cuya fórmula no se encontró para esa presentación (Otosedan, Congestrin,
   Acrotussin D, Broncopulmin, Moxar, Sertal, Somazina gotas, Cikalma gotas,
   Borbalán gotas, Nasolin; Broncopulmin y el Borbalán de Punto Farma llevan
   efedrina) y otras que ya habían quedado dudosas en lotes anteriores
   (Sulfabismuto, Eliproxen, Calcigenol Doble, UltraDoceplex, Dovec "H"), y
   **86 sin datos**. Con ellas
   entran seis páginas de componente (tobramicina, budesonida, prednisolona,
   oximetazolina, olopatadina y brimonidina) y siete grupos de "Mismo
   componente" (Pressar 300 con su suelto, Acetaminofén MK gotas con Acetan,
   Andimibe con Liposan Plus 20/10, Agglad con Brimopress, AlferNol con
   Patanol, Predsol Forte con Sophipren y Tobradex con Todex y Trazidex); para
   que se juntaran bien hizo falta sumar componentes a `ACTIVOS` (ver "Más
   caminos hasta los productos", el 6 de diciembre). Se probaron como el lote
   17: puestas en una copia del catálogo, con `npm test`.
   **Lote 19, no se hizo** (9 de diciembre de 2026): de las 404 páginas de
   producto con 15 impresiones o más en 28 días, 80 seguían sin nota (sin
   controlados ni hormonales). Punto Farma no tenía 45, y casi todo lo demás
   era otra presentación (Dislep en ampolla, Aliviol Flex y no Flash, Dovec en
   ungüento rectal): son las dudosas y sin datos de los lotes anteriores, y
   para esas hace falta la foto de la caja con la fórmula. De paso apareció
   **Melex, mexazolam, una benzodiacepina** que no estaba en `NO_EN_VITRINA`
   y mandaba su precio a Google: se sumó ese día.
   **El título de los productos no se toca hasta principios de diciembre de
   2026**: cambió el 4 de noviembre (ver la cuarta lectura de Search Console).
   La descripción y el marcado sí cambiaron el 11 de noviembre, por decisión
   del usuario (ver "El precio en el resultado de Google"): lo que se mida en
   diciembre es el efecto de todo junto, y se compara contra los 28 días
   hasta el 9 de noviembre (la sexta lectura).
   **Medido el 9 de diciembre de 2026** (productos, 10 de noviembre al 7 de
   diciembre contra 13 de octubre al 9 de noviembre): 286 clics contra 225,
   21 mil impresiones contra 16,1 mil, CTR 1,4 % igual, posición 10,3 contra
   9,8. Las búsquedas con "precio": 1.740 impresiones contra 784, 9 clics
   contra 2, CTR 0,5 % contra 0,3 %, posición 7,3 contra 8,4. Las impresiones
   incluyen las citas de la IA de Google. **Ese día el precio pasó al título**
   ("Tartarosal x 1 Sobre: precio L 5.00 en Tegucigalpa, Honduras — …",
   `FICHAS.tituloProducto`), en 2.641 productos; los controlados y los sin
   precio siguen con el de antes. Se mide desde el 10 de diciembre contra
   esos mismos 28 días hasta el 7 (filtro de consulta `query=*precio`).
