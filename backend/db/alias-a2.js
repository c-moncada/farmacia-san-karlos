/* Productos que en a2 y en el sitio se llaman distinto (22 de noviembre de 2026).
 *
 * La clave de cada producto sale del nombre (normalizar). La carga inicial del
 * sitio salió de a2 en agosto, y desde entonces a2 renombró algunos ("Vick
 * Tarrito 50G." pasó a "VICK TARRITO MY 50 G") y el sitio les sacó a los
 * algodones el precio viejo pegado al nombre ("Algodon Bolsa 20 G. Solf
 * (22.00)"). Con nombres distintos, el precio y si hay que manda la PC de la
 * farmacia quedan sin producto y la página no los muestra. Acá va cada nombre
 * de a2, escrito como clave (mayúsculas, sin puntos ni tildes), con el producto
 * del sitio que es: filasDeA2 (src/a2.js) le pone esa clave antes de guardar.
 * Así no se renombra nada y ninguna dirección del sitio cambia.
 *
 * SOLO PARES QUE SON EL MISMO PRODUCTO SIN DUDA: el nombre del sitio es el de
 * la carga inicial y a2 le cambió una palabra que no dice otra cosa ("Bote",
 * "Tarro", "MY"), le agregó lo que ya era ("Jabon", "Zavila", "90 G") o le
 * quedó el precio viejo. Un cruce equivocado publica el precio de otro
 * producto. Quedaron afuera, para que los confirme la farmacia: Alcohol
 * Clinico Solf contra el de Midence, Atorvastatina Calox contra Atorvasterol
 * MC, Carbotussin D contra Carbotussin a secas, Centrum contra Centrum Men y
 * Tonimer de 125 ml contra el de 120.
 *
 * Si un día los dos nombres vuelven a coincidir (se renombra en el panel o en
 * a2), el par sobra y no estorba. Se prueba en src/a2.test.js.
 */
export const ALIAS_A2 = [
  // Los cinco algodones: en a2 siguen con el precio de antes en el nombre.
  ['ALGODON BOLSA 2 50 G SOLF 5 00', 'Algodon Bolsa 2.50 G. Solf'],
  ['ALGODON BOLSA 5 0 G 10 00', 'Algodon Bolsa 5.0 G.'],
  ['ALGODON BOLSA 20 G SOLF 22 00', 'Algodon Bolsa 20 G. Solf'],
  ['ALGODON BOLSA 50 G 36 00', 'Algodon Bolsa 50 G.'],
  ['ALGODON BOLSA 100 G 60 00', 'Algodon Bolsa 100 G.'],
  // a2 les agregó el envase o una sigla.
  ['VICK TARRITO MY 50 G', 'Vick Tarrito 50G.'],
  ['VICK 44 JBE MY 120 ML', 'Vick 44 Jbe 120ml'],
  ['CONDILOM BOTE 10 ML', 'Condilom 10ml'],
  ['ESPASMOTROPIN BOTE 30 ML', 'Espasmotropin Gotas 30ml'],
  ['LASSAR TARRO 120 G', 'Lassar Crema 120G.'],
  ['PRUEBA EMBARAZO ASOL X 1', 'Prueba Embarazo ASOL'],
  ['KOLESTON 5546 SOL ROJO EXOTICO', 'Koleston # 5546 Rojo Exotico'],
  ['NUTRILON P COMFORT OMNEO 400 G', 'Nutrilon Comfort Omneo 400G.'],
  // a2 dice lo que ya era: el de azufre es el jabón, el champú es el de zábila
  // (el único Dermacare champú de 8 oz), la pasta es la de 90 g y el Heliocare
  // es el gel sin color (los de color son otro producto del sitio).
  ['DERMACARE JABON AZUFRE 100 G', 'Dermacare Azufre 100G.'],
  ['DERMACARE SHAMPOO ZAVILA 8 OZ', 'Dermacare Shampoo 8 Oz.'],
  ['SENSODYNE PASTA ORIGINAL Y MENTA 90 G', 'Sensodyne Pasta "Original y Menta"'],
  ['HELIOCARE GELOILFR 360 SPF 50 SIN COLOR', 'Heliocare Gel 360 SPF 50'],
  // a2 juntó en un solo producto los dos sabores o las dos dosis.
  ['LITODEX FRESA Y COCO 500 ML', 'Litodex Fresa 500ml'],
  ['LOMEB 10 Y 20 60 SUSP 10 ML', 'Lomeb 20/60 Susp. 10ml'],
  // Una letra distinta.
  ['KOTEX ROSA S ALAS SOL X 10', 'Kotex Rosa S/ Alas SOLx 10'],
  ['HUATA 3 X 6 YDS', 'Guata 3" x 6 Yds'],
  // El alta del 4 de noviembre se escribió con lo que dice la caja; en a2 es
  // el "saca leche".
  ['SACA LECHE NOOR X 1', 'Extractor Manual Leche Noor x 1'],
  // Altas del 22 de noviembre (db/altas.js) que en a2 tienen un error de tipeo.
  ['EUTIROX 100 MGX 1 TAB UNI', 'Eutirox 100mg x 1 Tab. Uni.'],
  ['PAPEL SCOOT 1000 HOJAS X 1', 'Papel Scott 1000 Hojas x 1'],
  // Se ocultaron el 15 de noviembre como "sin existencia en a2" porque en a2 se
  // llamaban distinto, y se volvieron a mostrar el 22 a pedido del usuario. En
  // a2, un solo renglón para la pasta original y la triple acción de 75 ml, y la
  // lidocaína al 2 % con su marca (Pisacaína, de PiSA). El cuarto, Nafazol "A"
  // Colirio 10ml, quedó sin par: a2 dice "NAFAZOL COLIRIO 10 ML", sin la "A",
  // que puede ser otra fórmula (como Carbotussin D).
  ['ACETAMINOFEN MK GOTAS 30 ML', 'Acetaminofen MK Gotas'],
  ['COLGATE PASTA ORIG MAX PRO Y TRI 75 ML', 'Colgate Pasta Orig. Max. Pro. 75ml'],
  ['PISACAINA 2 VIAL 50 ML', 'Lidocaina 2% Vial 50ml'],
  // a2 les puso la dosis el 25 de noviembre de 2026: el renglón de antes quedó
  // quieto desde el 8, con las mismas unidades que el nuevo, y el sitio los
  // mostraba con ese dato congelado. Es la dosis de cada ampolla (Voltaren 75
  // mg en 3 ml, Enantyum 50 mg en 2 ml). Si los dos renglones siguieran vivos,
  // se suman las unidades, como en cualquier par.
  ['VOLTAREN 75 MG X 1 AMP UNI', 'Voltaren x 1 Amp. Uni.'],
  ['ENANTYUM 50 MG X 1 AMP', 'Enantyum C x 1 Amp.'],
];
