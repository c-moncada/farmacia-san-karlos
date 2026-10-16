/* Notas de producto que se cargan desde el repositorio y no desde el panel.
 *
 * Lo normal es escribirlas en el panel ("Agregar nota"). Esto es para cuando
 * quien carga no tiene el panel a mano, igual que db/altas.js: `npm run migrar`,
 * que Render corre en cada arranque, las aplica.
 *
 * CADA NOTA SE APLICA UNA SOLA VEZ (tabla `notas_cargadas`, db/esquema.sql) y
 * SOLO SI EL PRODUCTO NO TIENE NOTA: nunca pisa una que la farmacia escribió
 * en el panel, y si después se edita o se borra ahí, el arranque siguiente no
 * la vuelve a poner. El producto se busca por su clave (el nombre
 * normalizado); si ya no existe con ese nombre, se avisa y se saltea.
 *
 * Pasan por las mismas reglas que el panel (src/notas.js): 500 caracteres
 * como máximo y ningún precio. Cada renglón es un párrafo en la página.
 *
 * Las de abajo son las "Lista para revisar" de los lotes 1 a 8 (puestos 201
 * a 600 en ventas), buscadas del 13 al 15 de octubre de 2026, cada una con
 * su fuente en la planilla (notas-propuestas-lote-1.xlsx a -8). El
 * usuario aprobó subirlas sin esperar la lectura del dueño (las de los
 * lotes 1 a 7 el 14 de octubre, las del 8 el 15): está en el pendiente 6 de
 * CLAUDE.md. Las dudosas no están acá.
 *
 * El lote 9 (al final) no va por ventas sino por impresiones en Search
 * Console: los productos sin nota que Google más mostraba hasta el 14 de
 * octubre. Sus nombres son los del sitio en vivo del 16 de octubre, el día
 * en que el usuario aprobó el lote (notas-propuestas-lote-9.xlsx). El lote
 * 10 vuelve a ir por ventas, desde el puesto 601, y entró el mismo día a
 * pedido del usuario (notas-propuestas-lote-10.xlsx).
 *
 * Los nombres de los lotes 1 a 8 salen de la copia del catálogo del 29 de
 * septiembre. Los
 * "Algodon Bolsa" traían ahí un precio viejo pegado, "(22.00)", que se les
 * sacó en la base el 13 de octubre: van dos veces, con y sin él. Entra el que
 * coincida con la clave de hoy; el otro se avisa en el registro y se saltea.
 */
export const NOTAS = [
  // 201
  { nombre: "Celecoxib Calox x 1 Cap x 1 Uni.", nota: "Celecoxib en cápsulas, de laboratorios Calox. Es un antiinflamatorio no esteroideo (AINE).\nSe usa para aliviar los síntomas de la artrosis, la artritis reumatoide y la espondilitis anquilosante.\nSe vende por cápsula. No se debe usar en el embarazo." },
  // 206
  { nombre: "Novalgina x 1 Tab. Uni.", nota: "Novalgina, tableta de metamizol (dipirona) 500 mg, de Sanofi.\nAnalgésico y antifebril para el dolor intenso y la fiebre alta que no baja con otros medicamentos.\nSe vende por tableta. No se recomienda en menores de 15 años." },
  // 207
  { nombre: "Rowatinex x 1 Cap. Uni", nota: "Rowatinex, cápsula de aceites esenciales (pineno, canfeno, borneol, anetol, fenchona y cineol).\nSe usa para prevenir y tratar los cálculos (piedras) urinarios.\nSe vende por cápsula." },
  // 208
  { nombre: "Vick x 1 Lata", nota: "Vick VapoRub en lata de 12 g: ungüento de mentol, alcanfor y aceite de eucalipto.\nSe frota en el pecho y la garganta para aliviar la tos y la congestión del resfriado.\nEs de uso externo: el alcanfor es tóxico si se traga. Guardalo lejos de los niños." },
  // 211
  { nombre: "Genta+Beta+Clotri ASOL. Crema", nota: "Crema de gentamicina, betametasona y clotrimazol, genérico de laboratorios ASOL.\nUne un antibiótico, un corticoide y un antimicótico: para inflamaciones de la piel con infección, como la tiña del pie, la crural o la corporal.\nEs de uso externo. Usala por el tiempo que te indique tu médico." },
  // 214
  { nombre: "Albendazol ASOL Cajita x 1 Tab.", nota: "Albendazol en tableta, genérico de laboratorios ASOL. La cajita trae una tableta.\nAntiparasitario: se usa contra parásitos intestinales como el anquilostoma y el estrongiloides.\nConsultá a tu médico la dosis y la duración del tratamiento." },
  // 215
  { nombre: "Esparadrapo 3M 1/2 Pulg", nota: "Esparadrapo (cinta adhesiva médica) marca 3M, de media pulgada de ancho.\nSirve para sujetar gasas, apósitos y vendajes sobre la piel.\nSe vende por rollo." },
  // 219
  { nombre: "Dolomenalgil x 1 Comp. Uni.", nota: "Dolo-Menalgil, comprimido de diclofenaco sódico 50 mg con vitaminas B1, B6 y B12, de Menarini.\nCombina un antiinflamatorio con vitaminas del complejo B, para el dolor con inflamación.\nSe vende por comprimido." },
  // 220
  { nombre: "Gorro o Bota Quirurgico x 1", nota: "Gorro o bota quirúrgica desechable, por unidad.\nSe usa en consultorios, clínicas y laboratorios para mantener la higiene.\nAl pedirlo, decí cuál necesitás: el gorro o la bota." },
  // 221
  { nombre: "Agua Oxigenada 120ml \"P\"", nota: "Agua oxigenada (peróxido de hidrógeno), frasco de 120 ml.\nSe usa para limpiar heridas superficiales y raspones.\nEs de uso externo." },
  // 228
  { nombre: "Euroclin 300mg x 1 Cap Uni.", nota: "Euroclin 300 mg, cápsula de clindamicina, de Laboratorios Chalver.\nAntibiótico para infecciones causadas por bacterias sensibles: de la piel, los dientes, los pulmones y los huesos.\nTomala con un vaso entero de agua y solo si te la indicó tu médico." },
  // 229
  { nombre: "Neurobion Advance x 1Tab Uni.", nota: "Neurobion Advance, tableta de vitaminas B1 (100 mg), B6 (50 mg) y B12 (1 mg).\nComplejo B en dosis altas, para cuando faltan estas vitaminas.\nSe vende por tableta. Es para adultos." },
  // 231
  { nombre: "Peptobismol Orig. \"P\" 118ml", nota: "Pepto-Bismol original, suspensión de subsalicilato de bismuto, frasco de 118 ml.\nPara la diarrea, el malestar estomacal, las náuseas, la indigestión y la acidez.\nSi la diarrea dura más de 2 días, dejá de tomarlo y consultá a tu médico." },
  // 233
  { nombre: "Claritromicina ASOLF 500mg x 1 Tab. Uni", nota: "Claritromicina 500 mg en tableta (genérico).\nAntibiótico para infecciones bacterianas; también es parte del tratamiento contra la bacteria H. pylori de las úlceras.\nUsala solo si te la indicó tu médico y terminá el tratamiento." },
  // 234
  { nombre: "Dipirona x 1 Amp. Uni.", nota: "Dipirona (metamizol) inyectable, en ampolla.\nAnalgésico y antifebril para el dolor intenso y la fiebre alta.\nSe aplica inyectada y solo con indicación médica." },
  // 235
  { nombre: "Pantoprazol Calox 40mg x 1 Tab Uni", nota: "Pantoprazol 40 mg en tableta, de laboratorios Calox.\nBaja el ácido del estómago: se usa para el reflujo, las úlceras y la acidez.\nSe vende por tableta. Si lo tomás por mucho tiempo, que sea con control médico." },
  // 238
  { nombre: "Corega Pasta 40G.", nota: "Corega, crema adhesiva para dentaduras postizas, tubo de 40 g.\nFija la prótesis dental, total o parcial, durante el día.\nSe aplica poca cantidad sobre la dentadura limpia y seca." },
  // 239
  { nombre: "Ibuprofeno MK x 1 GelCap.", nota: "Ibuprofeno en cápsula blanda (gelcap), de laboratorios MK.\nAntiinflamatorio (AINE) para el dolor y la fiebre.\nSe vende por unidad. Si tomás anticoagulantes, consultá a tu médico antes." },
  // 241
  { nombre: "Sildenafil Finlay 100mg x 4 Tab.", nota: "Sildenafil 100 mg, caja de 4 tabletas, de laboratorios Finlay.\nSe usa para la disfunción eréctil.\nNo se debe tomar junto con nitratos o nitroglicerina para el corazón. Consultá a tu médico antes de usarlo." },
  // 242
  { nombre: "Alcanfor Bolsita x 10 Cuadritos", nota: "Alcanfor en cuadritos, bolsita de 10.\nEs de uso externo: se usa en preparaciones para frotar, como el aceite alcanforado.\nEs tóxico si se traga: guardalo lejos de los niños." },
  // 243
  { nombre: "Alcohol Clinico 120ml", nota: "Alcohol clínico, frasco de 120 ml.\nPara desinfectar la piel y el material de curación.\nEs de uso externo e inflamable." },
  // 245
  { nombre: "Gasa Rollo 6 x 10 Yardas", nota: "Gasa en rollo (6 x 10 yardas).\nPara curaciones y vendajes: se corta del tamaño que se necesite.\nSe vende por rollo." },
  // 246
  { nombre: "Jeringa 20ml x 1", nota: "Jeringa descartable de 20 ml, por unidad.\nPara aplicar o medir medicamentos, y para lavados.\nEs de un solo uso." },
  // 249
  { nombre: "Panadol Rapid x 1 Sobre", nota: "Panadol Rapid: sobre con 2 tabletas de acetaminofén (paracetamol) 500 mg.\nPara el dolor y la fiebre, en adultos y mayores de 12 años.\nNo lo tomes junto con otros medicamentos que tengan acetaminofén." },
  // 255
  { nombre: "Ponstan x 1 Tab. Uni.", nota: "Ponstan, tableta de ácido mefenámico 500 mg, de Pfizer.\nAntiinflamatorio para el dolor (también el menstrual), la artritis y la artrosis.\nSe vende por tableta. Usalo según te indique tu médico." },
  // 256
  { nombre: "Prueba Embarazo ASOL", nota: "Prueba de embarazo en orina, de ASOL.\nDetecta la hormona del embarazo (hCG) en la orina en pocos minutos.\nConviene hacerla después del atraso, con la primera orina de la mañana. Si da negativo y seguís con dudas, repetila en una semana." },
  // 257
  { nombre: "Prueba Embarazo X-Acto", nota: "Prueba de embarazo en orina, marca X-Acto.\nDetecta la hormona del embarazo (hCG) en la orina en pocos minutos.\nConviene hacerla después del atraso, con la primera orina de la mañana. Si da negativo y seguís con dudas, repetila en una semana." },
  // 259
  { nombre: "Aleve x 1 Tab. Uni.", nota: "Aleve, tableta de naproxeno sódico 220 mg.\nPara dolores de cabeza, de muelas, musculares, de espalda y menstruales, y para la fiebre del resfriado.\nSe vende por tableta. No lo uses si tenés úlcera o sos alérgico a la aspirina u otros antiinflamatorios." },
  // 260
  { nombre: "Algodon Bolsa 20 G. Solf (22.00)", nota: "Algodón en bolsa de 20 g.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 260, el mismo sin el precio viejo
  { nombre: "Algodon Bolsa 20 G. Solf", nota: "Algodón en bolsa de 20 g.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 261
  { nombre: "Aspirina 500mg x 1 Tab. Uni.", nota: "Aspirina, tableta de ácido acetilsalicílico 500 mg.\nPara el dolor, la fiebre y la inflamación.\nNo se les da a menores de 18 años: puede causar el síndrome de Reye. Se vende por tableta." },
  // 264
  { nombre: "Digestomen Complex x 1 Tab.Uni", nota: "Digestomen Complex, comprimido de enzimas digestivas (pepsina, papaína, pancreatina, bromelina, amilasa y lipasa), de Menarini.\nAyuda a digerir: para la pesadez y la digestión lenta después de comer.\nNo se usa con pancreatitis aguda ni con úlcera. En el embarazo, consultá a tu médico." },
  // 267
  { nombre: "Esparadrapo 3M 1 Pul", nota: "Esparadrapo (cinta adhesiva médica) marca 3M, de una pulgada de ancho.\nSirve para sujetar gasas, apósitos y vendajes sobre la piel.\nSe vende por rollo." },
  // 271
  { nombre: "Gasa Rollo 2 x 10", nota: "Gasa en rollo (2 x 10).\nPara curaciones y vendajes: se corta del tamaño que se necesite.\nSe vende por rollo." },
  // 272
  { nombre: "Guante Esteril # 8", nota: "Guante quirúrgico estéril, talla 8.\nPara curaciones y procedimientos que necesitan material estéril.\nSe vende por par." },
  // 273
  { nombre: "Guante No Esteril x 1 Par", nota: "Un par de guantes de examen, no estériles.\nPara limpiar, hacer curaciones o atender a alguien sin tocar directo la piel o los fluidos.\nPreguntá por la talla al pedirlos." },
  // 274
  { nombre: "Hidrocortizona ASOL 30G.", nota: "Hidrocortisona de uso en la piel, tubo de 30 g, genérico de ASOL.\nCorticoide para el enrojecimiento, la hinchazón y la picazón de la piel.\nEs de uso externo: no se pone en los ojos ni en la boca." },
  // 275
  { nombre: "Ibuprofeno MK 400mg x 1 Tab Uni", nota: "Ibuprofeno 400 mg en tableta, de laboratorios MK.\nAntiinflamatorio (AINE) para el dolor y la fiebre.\nSe vende por tableta. Si tomás anticoagulantes, consultá a tu médico antes." },
  // 276
  { nombre: "Metronidazol MK 500mg x 1 Tab Uni", nota: "Metronidazol 500 mg en tableta, de laboratorios MK.\nAntibiótico y antiparasitario para infecciones como la tricomoniasis, la amebiasis y otras causadas por bacterias.\nNo tomes alcohol mientras lo tomás ni hasta 3 días después. Usalo solo si te lo indicó tu médico." },
  // 278
  { nombre: "Povidine Externa 30ml.", nota: "Povidine, solución de povidona yodada de uso externo, frasco de 30 ml.\nAntiséptico para limpiar cortes, raspones y quemaduras menores, y la piel antes de un procedimiento.\nNo se traga ni se pone en los ojos. No la uses si sos alérgico al yodo." },
  // 279
  { nombre: "Sildenafil Finlay 50mg x 4 Tab.", nota: "Sildenafil 50 mg, caja de 4 tabletas, de laboratorios Finlay.\nSe usa para la disfunción eréctil.\nNo se debe tomar junto con nitratos o nitroglicerina para el corazón. Consultá a tu médico antes de usarlo." },
  // 282
  { nombre: "Vaselina Harb. x 1 Libra", nota: "Vaselina (petrolato), presentación de una libra.\nProtege y suaviza la piel seca, los labios y las rozaduras.\nEs de uso externo." },
  // 285
  { nombre: "Alcohol Clinico Dropp 490ml", nota: "Alcohol clínico marca Dropp, frasco de 490 ml.\nPara desinfectar la piel y el material de curación.\nEs de uso externo e inflamable." },
  // 286
  { nombre: "Alcohol Quemar 240 ml", nota: "Alcohol para quemar, frasco de 240 ml.\nEs combustible: para encender estufas, mecheros o lámparas.\nNo se toma ni se usa en la piel (para eso está el alcohol clínico). Es inflamable: guardalo lejos del fuego y de los niños." },
  // 289
  { nombre: "Corega Pasta \"P\" 20G.", nota: "Corega, crema adhesiva para dentaduras postizas, tubo de 20 g.\nFija la prótesis dental, total o parcial, durante el día.\nSe aplica poca cantidad sobre la dentadura limpia y seca." },
  // 292
  { nombre: "Enterogermina x 10 Amp. Beb.", nota: "Enterogermina, caja de 10 ampollas bebibles con esporas de Bacillus clausii, de Sanofi.\nProbiótico para el intestino. Si estás tomando antibióticos, tomala entre una dosis y otra.\nEs solo para tomar: nunca se inyecta. Agitala antes de usarla." },
  // 296
  { nombre: "Lacteol Fort x 1 Sobre Uni.", nota: "Lacteol Fort, sobre de Lactobacillus LB inactivados por calor, con su medio de cultivo.\nComplemento de la hidratación en el tratamiento de la diarrea.\nSe vende por sobre." },
  // 297
  { nombre: "Lactulax x 1 Sobre Uni.", nota: "Lactulax, sobre de lactulosa 10 g (15 ml).\nLaxante suave que ablanda las heces: para el estreñimiento.\nTomá bastante agua. Si lo necesitás por más de una semana, consultá a tu médico." },
  // 301
  { nombre: "Tiamina Finlay x 1 Vial", nota: "Tiamina (vitamina B1) inyectable, vial, de laboratorios Finlay.\nSe usa cuando falta vitamina B1, por ejemplo en el beriberi o en personas que toman mucho alcohol.\nLa aplica un profesional de la salud y solo con indicación médica." },
  // 303
  { nombre: "Algodon Bolsa 5.0 G. (10.00)", nota: "Algodón en bolsa de 5 g.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 303, el mismo sin el precio viejo
  { nombre: "Algodon Bolsa 5.0 G.", nota: "Algodón en bolsa de 5 g.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 305
  { nombre: "Cefadroxilo Calox 500mg x 1 Cap.", nota: "Cefadroxilo 500 mg en cápsula, de laboratorios Calox.\nAntibiótico (cefalosporina) para infecciones causadas por bacterias, como las de la piel, la garganta o las vías urinarias.\nSe vende por cápsula. Usalo solo si te lo indicó tu médico y terminá el tratamiento." },
  // 306
  { nombre: "Cefalexina Alfa 500mg x 1 Cap. Uni.", nota: "Cefalexina 500 mg en cápsula, marca Alfa.\nAntibiótico (cefalosporina) para infecciones causadas por bacterias, como la neumonía y las de los oídos, la piel o las vías urinarias.\nSe vende por cápsula. Usala solo si te la indicó tu médico y terminá el tratamiento." },
  // 313
  { nombre: "Jeringa 3/21 x 1", nota: "Jeringa descartable de 3 ml con aguja calibre 21, por unidad.\nPara aplicar inyecciones o medir medicamentos.\nEs de un solo uso." },
  // 317
  { nombre: "Pedialyte Coco 500ml", nota: "Pedialyte sabor coco, suero oral listo para tomar, botella de 500 ml, de Abbott.\nRepone el agua y las sales (electrolitos) que se pierden con la diarrea y los vómitos.\nSi la diarrea no mejora o hay señales de deshidratación (orina escasa, mucha sed, mareos), consultá al médico." },
  // 318
  { nombre: "Pedialyte Fresa 500ml", nota: "Pedialyte sabor fresa, suero oral listo para tomar, botella de 500 ml, de Abbott.\nRepone el agua y las sales (electrolitos) que se pierden con la diarrea y los vómitos.\nSi la diarrea no mejora o hay señales de deshidratación (orina escasa, mucha sed, mareos), consultá al médico." },
  // 319
  { nombre: "Prueba Embarazo Acierto", nota: "Prueba de embarazo en orina, marca Acierto.\nDetecta la hormona del embarazo (hCG) en la orina en pocos minutos.\nConviene hacerla después del atraso, con la primera orina de la mañana. Si da negativo y seguís con dudas, repetila en una semana." },
  // 321
  { nombre: "Sildenafil Calox 50mg x 8 Tab.", nota: "Sildenafil 50 mg, caja de 8 tabletas, de laboratorios Calox.\nSe usa para la disfunción eréctil.\nNo se debe tomar junto con nitratos o nitroglicerina para el corazón. Consultá a tu médico antes de usarlo." },
  // 323
  { nombre: "Venoclises x 1", nota: "Equipo de venoclisis, por unidad: la manguera con gotero para pasar suero a la vena.\nLo coloca un profesional de la salud.\nEs estéril y de un solo uso." },
  // 324
  { nombre: "Vick Tarrito 50G.", nota: "Vick VapoRub en tarrito de 50 g: ungüento de mentol, alcanfor y aceite de eucalipto.\nSe frota en el pecho y la garganta para aliviar la tos y la congestión del resfriado.\nEs de uso externo: el alcanfor es tóxico si se traga. Guardalo lejos de los niños." },
  // 327
  { nombre: "Benzoato de Sodio x 1 Libra", nota: "Benzoato de sodio, una libra.\nEs un conservante: se usa en muy poca cantidad (hasta 0,1 %) para que alimentos y bebidas duren más sin hongos ni bacterias.\nNo es un medicamento. Guardalo cerrado y lejos de los niños." },
  // 328
  { nombre: "Calamina Lancasco 75ml", nota: "Loción de calamina, frasco de 75 ml, de laboratorios Lancasco.\nAlivia la picazón de la piel.\nEs de uso externo. Agitá el frasco antes de usarla y aplicala en capa fina, 3 o 4 veces al día." },
  // 329
  { nombre: "Clotrimazol ASOL Crema 20G.", nota: "Clotrimazol en crema, tubo de 20 g, genérico de ASOL.\nAntimicótico para los hongos de la piel: el pie de atleta, la tiña y la tiña de la ingle.\nLavá y secá bien la zona antes de aplicarla. No sirve para los hongos de las uñas ni del cuero cabelludo." },
  // 330
  { nombre: "Colgate Cepillo Premier Clean Econo. x 1", nota: "Cepillo de dientes Colgate Premier Clean, por unidad.\nTiene limpiador de lengua atrás y las cerdas de la punta más altas, para llegar a las muelas del fondo.\nCambialo cada 3 meses o después de estar enfermo." },
  // 332
  { nombre: "Guantes \"M\" x 50 Pares", nota: "Caja de 50 pares de guantes de examen, talla M (mediana).\nPara hacer curaciones, limpiar o atender a alguien sin tocar directo la piel o los fluidos.\nSi tenés alergia al látex, preguntá de qué material son." },
  // 333
  { nombre: "Jabon Neutro Andifar x 1", nota: "Jabón neutro de laboratorios Andifar, de Honduras.\nPara el aseo diario de la piel, también la delicada.\nSe vende por unidad." },
  // 334
  { nombre: "Levofloxacina ASOL 500mg x 1 Tab. Uni", nota: "Levofloxacina 500 mg en tableta, genérico de ASOL.\nAntibiótico (quinolona) para infecciones como la neumonía, la sinusitis y las de la piel o las vías urinarias.\nSe vende por tableta. Puede dañar los tendones: si te duele un tendón, dejala y llamá a tu médico." },
  // 335
  { nombre: "Locion Escabicida 120ml", nota: "Loción escabicida, frasco de 120 ml: es para la sarna (escabiosis).\nSe aplica en todo el cuerpo, del cuello para abajo, y se deja actuar el tiempo que diga la etiqueta.\nHay que tratar al mismo tiempo a todos los de la casa y lavar la ropa y las sábanas con agua caliente." },
  // 342
  { nombre: "Pedialyte Manzana 500ml", nota: "Pedialyte sabor manzana, suero oral listo para tomar, botella de 500 ml, de Abbott.\nRepone el agua y las sales (electrolitos) que se pierden con la diarrea y los vómitos.\nSi la diarrea no mejora o hay señales de deshidratación (orina escasa, mucha sed, mareos), consultá al médico." },
  // 343
  { nombre: "Alcohol Clinico 1 Litro", nota: "Alcohol clínico, frasco de 1 litro.\nPara desinfectar la piel y el material de curación.\nEs de uso externo e inflamable." },
  // 344
  { nombre: "Alcohol Clinico 60 ml", nota: "Alcohol clínico, frasco de 60 ml.\nPara desinfectar la piel y el material de curación.\nEs de uso externo e inflamable." },
  // 345
  { nombre: "Algodon Bolsa 2.50 G. Solf (5.00)", nota: "Algodón en bolsa de 2,5 g.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 345, el mismo sin el precio viejo
  { nombre: "Algodon Bolsa 2.50 G. Solf", nota: "Algodón en bolsa de 2,5 g.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 346
  { nombre: "Amoxicilina ASOL Susp. 100ml", nota: "Amoxicilina en suspensión para tomar, frasco de 100 ml, genérico de ASOL.\nAntibiótico para infecciones causadas por bacterias, como las de los oídos, la garganta, los pulmones, la piel o las vías urinarias.\nAgitala antes de cada toma. Usala solo si te la indicó tu médico y terminá el tratamiento." },
  // 349
  { nombre: "Bisturi # 22", nota: "Hoja de bisturí número 22, por unidad.\nPara cortes en curaciones y procedimientos; la usa un profesional de la salud.\nEs estéril y de un solo uso." },
  // 351
  { nombre: "Cetirizina Calox 10mg x 30 Tab.", nota: "Cetirizina 10 mg, caja de 30 tabletas, de laboratorios Calox.\nAntihistamínico para la alergia: estornudos, moqueo, picazón de ojos y nariz, y ronchas.\nPuede dar algo de sueño: no manejes hasta saber cómo te afecta. Evitá el alcohol mientras la tomás." },
  // 353
  { nombre: "Cloruro de Magnesio 450ml.", nota: "Cloruro de magnesio en solución para tomar, frasco de 450 ml.\nEs un suplemento de magnesio, un mineral que el cuerpo necesita para los músculos, los nervios y los huesos.\nEn dosis altas puede dar diarrea y cólicos. Si tenés enfermedad de los riñones o tomás otros medicamentos, consultá antes a tu médico." },
  // 358
  { nombre: "Doloneurobion x 1 Amp.", nota: "Dolo-Neurobion inyectable: diclofenaco con vitaminas B1, B6 y B12.\nCombina un antiinflamatorio con vitaminas del complejo B, para el dolor con inflamación, como el de espalda o el de los nervios.\nLo aplica un profesional de la salud. Si tenés úlcera, problemas de los riñones o estás embarazada, avisale antes." },
  // 365
  { nombre: "Mariposa # 22 Negro", nota: "Mariposa (aguja con aletas y manguerita) calibre 22, por unidad.\nPara canalizar una vena chica, aplicar inyecciones o tomar muestras; la coloca un profesional de la salud.\nEs estéril y de un solo uso." },
  // 367
  { nombre: "Nafazolina Andi. Colirio", nota: "Nafazolina en colirio, de laboratorios Andifar.\nDescongestiona el ojo: alivia el enrojecimiento por irritaciones leves (polvo, viento, humo, piscina).\nNo lo uses más de 3 días seguidos: el enrojecimiento puede empeorar. Si te duele el ojo o ves distinto, dejalo y consultá." },
  // 372
  { nombre: "Solucion Salina Bolsa 1000 ml", nota: "Solución salina (suero fisiológico), bolsa de 1000 ml.\nSe usa en la vena para hidratar o para diluir medicamentos, y también para lavar heridas.\nSi es para la vena, la coloca un profesional de la salud con un equipo de venoclisis." },
  // 373
  { nombre: "Sulfato Ferroso Hemofer x 10 Tab.", nota: "Sulfato ferroso (hierro), marca Hemofer, 10 tabletas.\nPara prevenir y tratar la anemia por falta de hierro.\nEs normal que las heces se pongan negras. Guardalo lejos de los niños: el hierro de más es peligroso para ellos." },
  // 374
  { nombre: "Tinidazol ASOL 500mg x 1 Tab. Uni.", nota: "Tinidazol 500 mg en tableta, genérico de ASOL.\nAntimicrobiano para la tricomoniasis, la vaginosis bacteriana, la giardiasis y la amebiasis.\nNo tomes alcohol mientras lo tomás ni hasta 3 días después. Se vende por tableta." },
  // 376
  { nombre: "Voltaren SR 75 x 1Tab. Uni.", nota: "Voltaren SR, tableta de liberación prolongada de diclofenaco sódico 75 mg, de Novartis.\nAntiinflamatorio para la artritis, la artrosis y el dolor después de golpes o cirugías.\nSe vende por tableta. Se traga entera, sin partirla ni masticarla. No se usa en los últimos meses del embarazo." },
  // 377
  { nombre: "Acetaminofen ASOL. Jbe 120ml", nota: "Acetaminofén (paracetamol) en jarabe, frasco de 120 ml, genérico de ASOL.\nPara la fiebre y el dolor, también en niños.\nMedí la dosis con el vasito o la jeringa del frasco. No lo juntes con otros productos que lleven acetaminofén: de más daña el hígado." },
  // 378
  { nombre: "Ambroxol Calox Jbe 120ml", nota: "Ambroxol en jarabe, frasco de 120 ml, de laboratorios Calox.\nMucolítico: afloja la flema para que salga más fácil cuando hay tos con flema.\nNo se da a menores de 2 años. Si te sale una erupción en la piel, dejalo y consultá." },
  // 380
  { nombre: "CardioAspirina Caja x 30 Tab.", nota: "CardioAspirina, ácido acetilsalicílico 100 mg con cubierta entérica, de Bayer, caja de 30 tabletas.\nEn dosis baja, una vez al día, ayuda a prevenir infartos y trombosis en quien tiene riesgo.\nTomala solo si te la indicó tu médico. Si tenés úlcera, sangrados o sos alérgico a la aspirina, avisale." },
  // 382
  { nombre: "Colchimedio x 1Tab. Uni.", nota: "Colchimedio, tableta de colchicina.\nSe usa para prevenir y calmar los ataques de gota.\nSe vende por tableta y solo con indicación médica: no sirve para otros dolores. Si te da diarrea fuerte o debilidad en los músculos, avisale a tu médico." },
  // 383
  { nombre: "Dermacare Jabon Hipo Alergenico 100G.", nota: "Jabón hipoalergénico de 100 g, de Dermacare, una marca hondureña de cuidado de la piel hecha a mano.\nPara pieles sensibles que se irritan con los jabones comunes.\nSe vende por unidad." },
  // 388
  { nombre: "Glicerina x 1 Bote", nota: "Glicerina, bote.\nEs un humectante: ayuda a hidratar la piel seca, áspera o agrietada.\nSe vende por bote." },
  // 389
  { nombre: "Gotero x 1", nota: "Gotero, por unidad.\nPara medir y dar medicamentos en gotas, por ejemplo a los bebés.\nLavalo bien después de cada uso." },
  // 390
  { nombre: "Guantes \"L\" x 50 Pares", nota: "Caja de 50 pares de guantes de examen, talla L (grande).\nPara hacer curaciones, limpiar o atender a alguien sin tocar directo la piel o los fluidos.\nSi tenés alergia al látex, preguntá de qué material son." },
  // 391
  { nombre: "Koleston Solf # 20 Negro", nota: "Tinte para el cabello Koleston, de Wella, tono 20 (negro).\nEs un tinte permanente: cubre las canas.\nHacé la prueba de alergia en la piel 48 horas antes de usarlo, como indica la caja." },
  // 392
  { nombre: "Kotex Rosa C/ Alas x 10", nota: "Toallas sanitarias Kotex con alas, paquete de 10.\nPara la menstruación: las alas las sujetan a la ropa interior.\nSe vende por paquete." },
  // 397
  { nombre: "Metformina Denk 500mg x 30 Tab.", nota: "Metformina 500 mg, caja de 30 tabletas, de laboratorios Denk.\nControla el azúcar en la sangre en la diabetes tipo 2.\nSe toma con las comidas. Evitá tomar mucho alcohol, y avisá que la tomás antes de un estudio con contraste." },
  // 400
  { nombre: "Nestogeno 1 900 G.", nota: "Nestógeno 1, fórmula infantil en polvo de Nestlé, lata de 900 g.\nPara bebés de 0 a 6 meses, cuando no pueden tomar solo leche materna.\nLa leche materna es lo mejor para el bebé: usala solo si te la indicó el pediatra." },
  // 401
  { nombre: "Neurobion 25,000 x 1 Amp.", nota: "Neurobion 25.000 inyectable: vitaminas B1, B6 y B12 (la B12 en dosis alta, 25.000 mcg), de Merck.\nPara la falta de vitaminas del complejo B y para el dolor de los nervios (neuritis y neuralgias).\nLo aplica un profesional de la salud." },
  // 402
  { nombre: "Pedialyte Cereza 500ml", nota: "Pedialyte sabor cereza, suero oral listo para tomar, botella de 500 ml, de Abbott.\nRepone el agua y las sales (electrolitos) que se pierden con la diarrea y los vómitos.\nSi la diarrea no mejora o hay señales de deshidratación (orina escasa, mucha sed, mareos), consultá al médico." },
  // 403
  { nombre: "Piedra de Alumbre Sol x 4 sobres", nota: "Piedra de alumbre (alumbre de potasio), 4 sobres.\nSe usa como desodorante natural y, por su efecto astringente, después de afeitarse para calmar la piel y cortar sangrados chiquitos.\nNo se pone en heridas profundas ni en la piel muy irritada. En polvo, evitá respirarlo y que llegue a los ojos." },
  // 407
  { nombre: "Vaselina Simple Harb. 2 Oz \"P\"", nota: "Vaselina simple, frasco de 2 onzas.\nProtege y suaviza la piel seca, los labios partidos y la piel del bebé con pañalitis.\nRinde más si la ponés con la piel todavía húmeda. Si tenés acné, no la uses en la cara." },
  // 408
  { nombre: "Venda Elast. 3 x 5", nota: "Venda elástica de 3 pulgadas de ancho por 5 yardas de largo.\nPara sujetar y dar soporte a una torcedura o un golpe, o para sostener un apósito.\nNo la apretés de más: si los dedos se ponen fríos, morados o dormidos, aflojala." },
  // 410
  { nombre: "Vive Amor x 1 Cart.", nota: "Condones Vive, línea Amor, de látex.\nBien usados de principio a fin, ayudan a prevenir el embarazo y las infecciones de transmisión sexual, incluido el VIH.\nUsá uno nuevo cada vez y no lo combines con lubricantes de aceite, que debilitan el látex." },
  // 411
  { nombre: "Vive Fresa x 1Cart.", nota: "Condones Vive sabor fresa, de látex.\nBien usados de principio a fin, ayudan a prevenir el embarazo y las infecciones de transmisión sexual, incluido el VIH.\nUsá uno nuevo cada vez y no lo combines con lubricantes de aceite, que debilitan el látex." },
  // 413
  { nombre: "Voltaren x 1 Amp. Uni.", nota: "Voltaren inyectable: ampolla de diclofenaco sódico 75 mg en 3 ml, de Novartis.\nPara dolores fuertes con inflamación: cólico de riñón o de vesícula, crisis de gota, golpes y después de cirugías.\nSe aplica profundo en el glúteo y la pone un profesional de la salud. Se vende por ampolla." },
  // 414
  { nombre: "Zentel x 1 Tab.", nota: "Zentel, tableta de albendazol, de GSK.\nAntiparasitario para las lombrices intestinales, como las uncinarias y los tricocéfalos.\nSe vende por tableta. No se usa en el embarazo. Consultá la dosis según la edad y el parásito." },
  // 415
  { nombre: "Abrilar Jbe 100ml", nota: "Abrilar, jarabe de extracto de hoja de hiedra (Hedera helix), frasco de 100 ml.\nExpectorante: ayuda a sacar la flema en la tos con flema.\nNo se da a menores de 2 años. Si la tos no mejora en una semana, consultá al médico." },
  // 417
  { nombre: "Agua Florida 59ml \"P\"", nota: "Agua Florida, agua de colonia de 59 ml.\nSe usa como colonia, para refrescarse después del baño o para perfumar la casa.\nLleva mucho alcohol: es inflamable y no se toma." },
  // 418
  { nombre: "Agua Oxigenada 240ml", nota: "Agua oxigenada (peróxido de hidrógeno), frasco de 240 ml.\nAntiséptico de primeros auxilios para limpiar cortaduras, raspones y quemaduras chiquitas.\nEs de uso externo: no se toma ni se usa en heridas profundas. Si cae en los ojos, lavalos con agua por 15 minutos." },
  // 419
  { nombre: "Albendazol MK Susp. 10ml", nota: "Albendazol en suspensión, frasco de 10 ml, de laboratorios MK.\nAntiparasitario para lombrices intestinales, como las uncinarias y los estrongiloides.\nAgitalo antes de usar. Consultá la dosis según la edad y el parásito." },
  // 420
  { nombre: "Alcohol Clinico Solf 240ml", nota: "Alcohol clínico, frasco de 240 ml.\nPara desinfectar la piel y el material de curación.\nEs de uso externo e inflamable." },
  // 421
  { nombre: "Alcohol Spray 120ml", nota: "Alcohol en spray, frasco de 120 ml.\nPara desinfectar las manos, la piel y superficies chicas.\nEs inflamable: no lo uses cerca del fuego. No se toma." },
  // 422
  { nombre: "Algodon Bolsa 50 G. (36.00)", nota: "Algodón en bolsa de 50 g.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 422, el mismo sin el precio viejo
  { nombre: "Algodon Bolsa 50 G.", nota: "Algodón en bolsa de 50 g.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 427
  { nombre: "Betametasona MK Crema 25G.", nota: "Betametasona en crema, tubo de 25 g, de laboratorios MK.\nCorticoide para la inflamación y la picazón de la piel, como en el eccema o la psoriasis.\nAplicala en capa fina y no tapes la zona con vendas, salvo que el médico lo indique. Es de uso externo." },
  // 429
  { nombre: "Calcitab \"D\" x 60 Cap.", nota: "Calcitab D, calcio con vitamina D, frasco de 60 cápsulas.\nPara reforzar los huesos cuando falta calcio o vitamina D, como en la osteoporosis.\nSi tenés cálculos en los riñones o el calcio alto, consultá antes a tu médico." },
  // 430
  { nombre: "Calcitab x 1 Blister 10 Uni.", nota: "Calcitab, tabletas de calcio, blíster de 10.\nSuplemento de calcio para los huesos, cuando la alimentación no alcanza.\nSi tenés cálculos en los riñones o el calcio alto, consultá antes a tu médico." },
  // 433
  { nombre: "Colgate Pasta Orig. 22ml \"P\"", nota: "Pasta dental Colgate, presentación chica de 22 ml.\nPara el cepillado diario de los dientes.\nEs tamaño de viaje: cabe en la cartera o en la mochila." },
  // 434
  { nombre: "Complejo \"B\" Finlay x 1 Vial", nota: "Complejo B inyectable (vitaminas del grupo B), vial, de laboratorios Finlay.\nSe usa cuando faltan vitaminas del complejo B, que el cuerpo necesita para los nervios y la sangre.\nLo aplica un profesional de la salud y solo con indicación médica." },
  // 436
  { nombre: "Dermacare Jabon Miel 100G.", nota: "Jabón de miel de 100 g, de Dermacare, una marca hondureña de cuidado de la piel hecha a mano.\nPara el aseo diario de la cara y el cuerpo.\nSe vende por unidad." },
  // 441
  { nombre: "Guante Esteril # 7.00", nota: "Guante quirúrgico estéril, talla 7.\nPara curaciones y procedimientos que necesitan material estéril.\nSe vende por par." },
  // 444
  { nombre: "Insulex N x 1 Frasco", nota: "Insulex N, insulina humana NPH (de acción intermedia), frasco.\nPara controlar el azúcar en la sangre en la diabetes que necesita insulina.\nSe inyecta bajo la piel, en la dosis que indique el médico. Guardala en la refrigeradora, sin congelar." },
  // 445
  { nombre: "Ketoconazol ASOL Crema 30G.", nota: "Ketoconazol en crema, tubo de 30 g, genérico de ASOL.\nAntimicótico para los hongos de la piel, como la tiña, el pie de atleta y la pitiriasis versicolor.\nEs de uso externo: no se pone en los ojos ni se traga." },
  // 446
  { nombre: "Kotex Nocturna Con Alas x 8", nota: "Toallas sanitarias Kotex nocturnas con alas, paquete de 8.\nMás largas, para la noche o los días de flujo abundante.\nSe vende por paquete." },
  // 447
  { nombre: "Kotex Rosa S/ Alas SOLx 10", nota: "Toallas sanitarias Kotex sin alas, paquete de 10.\nPara la menstruación.\nSe vende por paquete." },
  // 448
  { nombre: "Leche Phillips 60ml \"P\"", nota: "Leche de Magnesia Phillips (hidróxido de magnesio), frasco de 60 ml.\nLaxante para el estreñimiento de vez en cuando, y antiácido para la acidez.\nSi la necesitás por más de una semana, o tenés enfermedad de los riñones, consultá al médico." },
  // 449
  { nombre: "Leche Philllips 120ml \"M\"", nota: "Leche de Magnesia Phillips (hidróxido de magnesio), frasco de 120 ml.\nLaxante para el estreñimiento de vez en cuando, y antiácido para la acidez.\nSi la necesitás por más de una semana, o tenés enfermedad de los riñones, consultá al médico." },
  // 451
  { nombre: "Mertiolate Fco 1 Onz.", nota: "Mertiolate, antiséptico en frasco de 1 onza.\nPara desinfectar cortaduras y raspones chiquitos.\nEs de uso externo: no se toma ni se pone en los ojos." },
  // 455
  { nombre: "Nucleo CMP Forte x 30 Cap.", nota: "Núcleo CMP Forte, cápsulas de citidina (CMP) y uridina (UTP), de Ferrer, caja de 30.\nSe usa en el dolor y las molestias de los nervios periféricos (neuropatías y neuralgias).\nUsalo según te indique tu médico." },
  // 457
  { nombre: "Pedialyte Uva 500 ml", nota: "Pedialyte sabor uva, suero oral listo para tomar, botella de 500 ml, de Abbott.\nRepone el agua y las sales (electrolitos) que se pierden con la diarrea y los vómitos.\nSi la diarrea no mejora o hay señales de deshidratación (orina escasa, mucha sed, mareos), consultá al médico." },
  // 460
  { nombre: "Quetiapina MK 25mg x 30 Tab", nota: "Quetiapina 25 mg, caja de 30 tabletas, de laboratorios MK.\nAntipsicótico: se usa en la esquizofrenia, el trastorno bipolar y, junto con otros medicamentos, en la depresión.\nSolo con receta y control médico. Puede dar sueño y mareo; no la dejes sin hablar antes con tu médico." },
  // 462
  { nombre: "Silden MC 100mg x 2 Tab.", nota: "Silden, sildenafil 100 mg, caja de 2 tabletas.\nSe usa para la disfunción eréctil.\nNo se debe tomar junto con nitratos o nitroglicerina para el corazón. Consultá a tu médico antes de usarlo." },
  // 464
  { nombre: "Solucion Salina Bolsa 500ml", nota: "Solución salina (suero fisiológico), bolsa de 500 ml.\nSe usa en la vena para hidratar o para diluir medicamentos, y también para lavar heridas.\nSi es para la vena, la coloca un profesional de la salud con un equipo de venoclisis." },
  // 467
  { nombre: "Sulfadiazina de Plata Crema Cori 40G.", nota: "Sulfadiazina de plata en crema, tubo de 40 g.\nAntibacteriano para quemaduras: evita que se infecten.\nNo se usa en bebés de menos de 2 meses ni si sos alérgico a las sulfas." },
  // 468
  { nombre: "Sulfato Ferroso Hemofer x 100 Tab.", nota: "Sulfato ferroso (hierro), marca Hemofer, 100 tabletas.\nPara prevenir y tratar la anemia por falta de hierro.\nEs normal que las heces se pongan negras. Guardalo lejos de los niños: el hierro de más es peligroso para ellos." },
  // 469
  { nombre: "Tadalafilo Calox 5mg x 1 Tab Uni.", nota: "Tadalafilo 5 mg en tableta, de laboratorios Calox.\nSe usa para la disfunción eréctil y para los síntomas de la próstata agrandada.\nNo se toma junto con nitratos o nitroglicerina. Se vende por tableta." },
  // 470
  { nombre: "Termometro Cinta Meditemp x 1", nota: "Termómetro de cinta para la frente, Meditemp.\nSe apoya en la frente y los números que cambian de color dan una idea de la temperatura.\nEs aproximado: si marca fiebre o hay duda, confirmalo con un termómetro digital." },
  // 473
  { nombre: "Tums Ex Bote x 48 Tab.", nota: "Tums Extra Strength, tabletas masticables de carbonato de calcio 750 mg, frasco de 48.\nAntiácido para la acidez, la agrura y la indigestión.\nNo pases de 10 tabletas al día ni las tomes por más de 2 semanas sin consultar al médico." },
  // 474
  { nombre: "Vaselina Simple Harb. 4 Oz. \"G\"", nota: "Vaselina simple, frasco de 4 onzas.\nProtege y suaviza la piel seca, los labios partidos y la piel del bebé con pañalitis.\nRinde más si la ponés con la piel todavía húmeda. Si tenés acné, no la uses en la cara." },
  // 475
  { nombre: "Venda Elast. 4 x 5", nota: "Venda elástica de 4 pulgadas de ancho por 5 yardas de largo.\nPara sujetar y dar soporte a una torcedura o un golpe, o para sostener un apósito.\nNo la apretés de más: si los dedos se ponen fríos, morados o dormidos, aflojala." },
  // 476
  { nombre: "Vitamina \"K\" x 1 Amp.", nota: "Vitamina K (fitomenadiona) inyectable, ampolla.\nSe usa para prevenir y tratar sangrados por falta de vitamina K, como en los recién nacidos.\nLa aplica un profesional de la salud. Si tomás warfarina, avisale al médico." },
  // 477
  { nombre: "Vive Menta x 1 Cart.", nota: "Condones Vive sabor menta, de látex.\nBien usados de principio a fin, ayudan a prevenir el embarazo y las infecciones de transmisión sexual, incluido el VIH.\nUsá uno nuevo cada vez y no lo combines con lubricantes de aceite, que debilitan el látex." },
  // 484
  { nombre: "Atorvastatina ASOL 40mg x 30 Tab.", nota: "Atorvastatina 40 mg, caja de 30 tabletas, genérico de ASOL.\nBaja el colesterol y ayuda a prevenir infartos y derrames.\nSi te dan dolores o debilidad en los músculos sin razón, avisale a tu médico. No se usa en el embarazo." },
  // 486
  { nombre: "Bolsa Orina Ped. Solf 100ml", nota: "Bolsa recolectora de orina pediátrica, de 100 ml.\nSe pega sobre los genitales del bebé o del niño chico para juntar orina para un examen.\nLavá y secá bien la zona antes de pegarla. Es de un solo uso." },
  // 487
  { nombre: "Buscapina x 1 Tab Uni", nota: "Buscapina, comprimido de butilescopolamina 10 mg.\nCalma los cólicos y espasmos del estómago, el intestino, la vesícula y las vías urinarias.\nSe vende por comprimido. No es para menores de 6 años. Si tenés glaucoma o problemas de próstata, consultá antes." },
  // 488
  { nombre: "Calamina Locion Andifar 120 ml", nota: "Loción de calamina, frasco de 120 ml, de laboratorios Andifar.\nAlivia la picazón de la piel.\nEs de uso externo. Agitá el frasco antes de usarla y aplicala en capa fina, 3 o 4 veces al día." },
  // 489
  { nombre: "Canesten x 1 Ovul. Uni.", nota: "Canesten, óvulo vaginal de clotrimazol, de Bayer.\nAntimicótico para la candidiasis vaginal (infección por hongos).\nSe pone de noche, bien adentro de la vagina. Si es la primera vez que tenés estos síntomas o vuelven seguido, consultá al médico." },
  // 490
  { nombre: "Cateter # 24 Amarillo", nota: "Catéter intravenoso (cánula) calibre 24, color amarillo, por unidad.\nEs el más fino: se usa para canalizar venas chicas, como las de bebés y niños.\nLo coloca un profesional de la salud. Es estéril y de un solo uso." },
  // 497
  { nombre: "Durex Extraseguro x 1Cart.", nota: "Condones Durex Extra Seguro, de látex, un poco más gruesos y con más lubricante.\nBien usados de principio a fin, ayudan a prevenir el embarazo y las infecciones de transmisión sexual, incluido el VIH.\nUsá uno nuevo cada vez y no lo combines con lubricantes de aceite, que debilitan el látex." },
  // 503
  { nombre: "Gerber Paso 2 Pera", nota: "Papilla Gerber de pera, etapa 2, frasco.\nPara bebés desde los 6 meses: es un poco más espesa que la etapa 1, para ir pasando a la comida sólida.\nHecha de fruta, sin azúcar agregada ni conservantes." },
  // 507
  { nombre: "Ilacox 15mg x 1 Cap. Uni.", nota: "Ilacox, cápsula de meloxicam 15 mg, de laboratorios Unipharm.\nAntiinflamatorio (AINE) para el dolor y la inflamación de la artrosis y la artritis.\nSe vende por cápsula. No se usa en el embarazo ni si tuviste úlcera o sangrado del estómago." },
  // 508
  { nombre: "Levofloxacina Calox 750mg x 5 Tab", nota: "Levofloxacina 750 mg, caja de 5 tabletas, de laboratorios Calox.\nAntibiótico (quinolona) para infecciones como la neumonía, la sinusitis y las de la piel o las vías urinarias.\nUsala solo si te la indicó tu médico. Puede dañar los tendones: si te duele un tendón, dejala y llamá a tu médico." },
  // 509
  { nombre: "Lioton 1000 Gel 30G.", nota: "Lioton 1000, gel de heparina sódica, tubo de 30 g, de Menarini.\nSe aplica en la piel sobre várices inflamadas, flebitis superficiales y moretones por golpes.\nNo se pone en heridas abiertas, úlceras ni zonas que sangran." },
  // 510
  { nombre: "Loratadina ASOL Jbe 100ml", nota: "Loratadina en jarabe, frasco de 100 ml, genérico de ASOL.\nAntihistamínico para la alergia: estornudos, moqueo, picazón de ojos y nariz, y ronchas.\nCasi no da sueño, pero puede dar dolor de cabeza o cansancio. Para niños, la dosis va según la edad." },
  // 511
  { nombre: "Medicasp 130ml Shampoo", nota: "Medicasp, champú anticaspa de ketoconazol, frasco de 130 ml.\nPara quitar y prevenir la caspa.\nNo lo uses sobre la piel lastimada o con heridas, y evitá los ojos." },
  // 518
  { nombre: "Off Spray Plastico 177ml", nota: "Off, repelente de insectos en spray con DEET, frasco de 177 ml.\nProtege de las picaduras de zancudos, que transmiten el dengue, el zika y el chikungunya.\nPonelo solo en la piel expuesta, no en heridas ni en las manos de los niños. Si usás protector solar, primero el protector." },
  // 519
  { nombre: "Panadol Gotas 15ml", nota: "Panadol gotas para niños: paracetamol (acetaminofén), frasco de 15 ml.\nPara la fiebre y el dolor en bebés y niños.\nLa dosis va según el peso y la edad: medila con el gotero de la caja y no lo juntes con otros productos con paracetamol." },
  // 521
  { nombre: "Povidine Espuma 60ml", nota: "Povidine espuma (yodopovidona), frasco de 60 ml.\nAntiséptico jabonoso: para lavar heridas y raspones, y las manos antes de una curación.\nEs de uso externo. No lo uses si sos alérgico al yodo." },
  // 522
  { nombre: "Povidine Externa 240ml", nota: "Povidine, solución antiséptica de yodopovidona, frasco de 240 ml.\nPara desinfectar la piel y las heridas chicas.\nEs de uso externo. No lo uses si sos alérgico al yodo." },
  // 527
  { nombre: "Solucion Salina Bolsa 250ml", nota: "Solución salina (suero fisiológico), bolsa de 250 ml.\nSe usa en la vena para hidratar o para diluir medicamentos, y también para lavar heridas.\nSi es para la vena, la coloca un profesional de la salud con un equipo de venoclisis." },
  // 529
  { nombre: "Tintura de Arnica 1 Oz.", nota: "Tintura de árnica, frasco de 1 onza.\nSe usa en la piel sana sobre golpes y moretones.\nEs de uso externo: no se toma ni se pone en heridas abiertas. Si irrita la piel, dejá de usarla." },
  // 532
  { nombre: "Umbrella Crema 50 60G.", nota: "Umbrella, protector solar en crema FPS 50, tubo de 60 g.\nProtege la piel de los rayos UVA y UVB.\nPonelo 30 minutos antes de salir al sol y repetí cada 2 horas, y después de nadar o sudar." },
  // 535
  { nombre: "Venda Elast. 2 x 5", nota: "Venda elástica de 2 pulgadas de ancho por 5 yardas de largo.\nPara sujetar y dar soporte a una torcedura o un golpe, o para sostener un apósito.\nNo la apretés de más: si los dedos se ponen fríos, morados o dormidos, aflojala." },
  // 536
  { nombre: "Venda Elast. 6 x 5", nota: "Venda elástica de 6 pulgadas de ancho por 5 yardas de largo.\nPara sujetar y dar soporte a una torcedura o un golpe, o para sostener un apósito.\nNo la apretés de más: si los dedos se ponen fríos, morados o dormidos, aflojala." },
  // 540
  { nombre: "Acetaminofen MK Jbe 90ml", nota: "Acetaminofén (paracetamol) en jarabe, frasco de 90 ml, de laboratorios MK.\nPara la fiebre y el dolor, también en niños.\nMedí la dosis con el vasito del frasco. No lo juntes con otros productos que lleven acetaminofén: de más daña el hígado." },
  // 543
  { nombre: "Aciclovir ASOL Crema 15G.", nota: "Aciclovir en crema, tubo de 15 g, genérico de ASOL.\nAntiviral para los fuegos o calenturas de los labios (herpes labial).\nFunciona mejor si la ponés apenas empieza la molestia. No cura el herpes ni evita que se contagie." },
  // 544
  { nombre: "Advil x 12 Tab.", nota: "Advil, tabletas de ibuprofeno 200 mg, caja de 12.\nPara dolores de cabeza, musculares, de muelas y menstruales, y para la fiebre.\nNo lo tomes desde las 20 semanas de embarazo ni si tenés úlcera, salvo que te lo indique el médico." },
  // 547
  { nombre: "Aldactone 25mg x 30 Tab.", nota: "Aldactone, tabletas de espironolactona 25 mg, de Pfizer, caja de 30.\nDiurético que ahorra potasio: se usa en la insuficiencia cardíaca, la hinchazón (edema), la presión alta y el exceso de aldosterona.\nSolo con indicación médica. Avisá si tomás antiinflamatorios como el ibuprofeno, y no uses sal con potasio sin consultar." },
  // 549
  { nombre: "Algodon Bolsa 100 G. (60.00)", nota: "Algodón en bolsa de 100 g.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 549, el mismo sin el precio viejo
  { nombre: "Algodon Bolsa 100 G.", nota: "Algodón en bolsa de 100 g.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 551
  { nombre: "Alopur 300mg x 30 Tab.", nota: "Alopur 300 mg, tabletas de alopurinol, de Pharmaetica. Caja de 30.\nBaja el ácido úrico: se usa para prevenir los ataques de gota y algunos cálculos (piedras) en los riñones. No sirve para calmar un ataque que ya empezó.\nPuede dar sueño: no manejes hasta saber cómo te afecta. Tomalo después de comer y solo con indicación médica." },
  // 553
  { nombre: "Andifenicol Colirio 5ml", nota: "Andifenicol, colirio de cloranfenicol, frasco de 5 ml, de Andifar.\nAntibiótico para infecciones del ojo causadas por bacterias, en la conjuntiva o la córnea.\nUsalo solo si te lo indicó tu médico y por el tiempo que te diga. No sirve para las infecciones por virus." },
  // 555
  { nombre: "Andivagil \"C\" 100mg x 6 Ovul.", nota: "Andi-Vagil C, óvulos vaginales de clotrimazol 100 mg, de Andifar. Caja de 6.\nAntimicótico para la infección vaginal por hongos (candidiasis): un óvulo por noche, al acostarte, 6 días seguidos.\nSi es la primera vez que tenés estos síntomas, consultá a tu médico antes. Mientras dure el tratamiento, no uses tampones ni duchas vaginales." },
  // 557
  { nombre: "Aplicador Algodon x 100 Unid.", nota: "Aplicadores de algodón (hisopos), paquete de 100.\nPara aplicar cremas, antisépticos o medicamentos en la piel y limpiar zonas pequeñas.\nSe vende por paquete." },
  // 558
  { nombre: "Ara C D 40/12.50 x 30 Comp.", nota: "Ara-C D 40/12,5, comprimidos de olmesartán 40 mg con hidroclorotiazida 12,5 mg, de Rooster. Caja de 30.\nPara la presión alta: une un antihipertensivo con un diurético. Controla la presión, no la cura.\nNo se toma en el embarazo ni en la lactancia. Solo con indicación médica." },
  // 560
  { nombre: "Azil x 30 Tab.", nota: "Azil, tabletas de terbinafina 250 mg, de Andifar. Caja de 30.\nAntimicótico para los hongos de las uñas de los pies y de las manos; también se usa para la tiña. El tratamiento dura semanas y la uña tarda meses en verse sana.\nNo se usa si tenés una enfermedad del hígado ni con los riñones muy enfermos. Solo con indicación médica." },
  // 562
  { nombre: "Beta2pan x 1 Amp.", nota: "Beta 2 Pan, ampolla inyectable de betametasona (dipropionato 10 mg y fosfato 4 mg), de Piersan.\nCorticoide para la inflamación: artritis, artrosis y otras enfermedades reumáticas.\nSe aplica en el músculo, la aplica un profesional y solo con indicación médica. No se usa en el embarazo ni en la lactancia." },
  // 563
  { nombre: "Bicarbonato x 1 Libra", nota: "Bicarbonato de sodio en polvo, presentación de una libra.\nComo antiácido alivia la acidez y la indigestión: se disuelve en medio vaso de agua y se toma 1 a 2 horas después de comer. No se usa más de 2 semanas seguidas sin consultar.\nNo se da a menores de 12 años sin indicación médica. Lleva mucho sodio: si tenés presión alta o problemas del corazón o los riñones, consultá antes." },
  // 564
  { nombre: "Bigen Negro Oriental # 59", nota: "Bigen, tinte permanente para el cabello en polvo, tono negro oriental (59), sobre de 6 g.\nSe mezcla con agua y no lleva amoníaco.\nHacé la prueba de alergia en el pliegue del codo 48 horas antes, cada vez que lo uses. Nunca lo uses en cejas ni pestañas." },
  // 569
  { nombre: "Candesar 32mg x 30 Tab.", nota: "Candesar 32 mg, tabletas de candesartán cilexetilo, de Pharmaetica. Caja de 30.\nPara la presión alta; también se usa en la insuficiencia cardíaca. Controla la presión, no la cura: se toma todos los días.\nNo se toma en el embarazo. Solo con indicación médica." },
  // 570
  { nombre: "Caolin Pectina Susp. 120 ml", nota: "Caolín con pectina en suspensión, frasco de 120 ml.\nAntidiarreico: ayuda a que las heces salgan más firmes.\nNo se da a menores de 6 años ni se usa más de 5 días. Si hay fiebre alta, sangre en las heces o dolor fuerte de barriga, consultá al médico. Puede oscurecer las heces." },
  // 571
  { nombre: "Cetrix Jbe 120ml", nota: "Cetrix, jarabe de cetirizina, de Pharmaetica.\nAntialérgico (antihistamínico) para la rinitis alérgica (estornudos, moqueo, picazón de nariz y ojos) y la urticaria.\nPuede dar algo de sueño. En niños la dosis va según la edad: dalo solo con indicación médica." },
  // 572
  { nombre: "Chapstick Varios x 1", nota: "Bálsamo labial ChapStick en barra, de varios sabores.\nProtege los labios del frío y del viento, y ayuda a curar y prevenir los labios secos o partidos.\nAl pedirlo, preguntá qué sabores hay." },
  // 573
  { nombre: "Clavulin \"C12\" x 1 Tab. Uni.", nota: "Clavulin 12 horas, tableta de amoxicilina 875 mg con ácido clavulánico 125 mg.\nAntibiótico para infecciones por bacterias de las vías respiratorias, el oído, los senos nasales, las vías urinarias y la piel. Se toma cada 12 horas, con comida.\nSe vende por tableta. Solo con receta: terminá el tratamiento aunque ya estés mejor. No lo uses si sos alérgico a la penicilina." },
  // 576
  { nombre: "Clobetasol MK Crema 25G.", nota: "Clobetasol en crema, tubo de 25 g, de MK.\nCorticoide muy potente para la picazón, el enrojecimiento, la descamación y la inflamación de la piel, como en la psoriasis y el eccema.\nEs de uso externo y solo en la zona que te indicó el médico. Si en 2 semanas no mejora, consultá." },
  // 577
  { nombre: "Clopafar Jbe. 120 ml", nota: "Clopafar, jarabe de metoclopramida 5 mg por 5 ml, de Andifar, frasco de 120 ml.\nPara las náuseas, los vómitos y algunos problemas de digestión lenta.\nNo se usa en epilepsia. Puede causar movimientos involuntarios, sobre todo en la cara, que a veces no se quitan: no lo uses más de 12 semanas y solo con indicación médica." },
  // 578
  { nombre: "Clovagil x 1 Ovulo", nota: "Clovagil, óvulo vaginal de clotrimazol 500 mg, de Acromax.\nAntimicótico para la infección vaginal por hongos (candidiasis): es de dosis única, un óvulo por la noche al acostarte.\nSi es la primera vez que tenés estos síntomas, consultá a tu médico antes. Si en 3 días no mejora, consultá." },
  // 579
  { nombre: "Cofal Fuerte Tarro 120G.", nota: "Cofal Fuerte, crema de salicilato de metilo, alcanfor, mentol, gomenol y eucalipto, de Aspen, tarro de 120 g.\nAlivia por un rato el dolor de músculos y articulaciones: espalda, artritis, golpes, torceduras y estiramientos. Se frota hasta 3 o 4 veces al día.\nEs de uso externo: no se pone en heridas ni en piel irritada, ni en menores de 2 años. Si sos alérgico a la aspirina o tenés asma, consultá antes." },
  // 580
  { nombre: "Coldex AD Jbe 120 ml", nota: "Coldex AD, jarabe de bromfeniramina 4 mg y fenilefrina 5 mg por 5 ml, de Pharmaetica, frasco de 120 ml.\nAntihistamínico con descongestionante: alivia el moqueo, los estornudos y la nariz tapada del resfriado y la alergia.\nPuede dar sueño. No se usa con glaucoma, úlcera del estómago ni problemas para orinar. En niños, solo con indicación médica." },
  // 581
  { nombre: "Coldex AG x 1 Blister x 4 Cap.", nota: "Coldex AG, antigripal de Pharmaetica: acetaminofén 300 mg, fenilefrina 10 mg y tripolidina 1,25 mg. Blíster de 4.\nAlivia la fiebre, el dolor y la nariz tapada de la gripe.\nPuede dar sueño. No lo tomes con otros productos que lleven acetaminofén, con alcohol ni si tenés enfermedad del hígado." },
  // 582
  { nombre: "Colipax x 30 Tab.", nota: "Colipax, tabletas de clidinio 2,5 mg y clordiazepóxido 5 mg, de Henie. Caja de 30.\nUne un antiespasmódico con un calmante: para el colon irritable y otros problemas del estómago y el intestino.\nEs un medicamento controlado: se entrega con receta original. Da sueño y puede crear dependencia: no lo tomes con alcohol ni lo dejes de golpe." },
  // 583
  { nombre: "Depilex Avena 100G.", nota: "Depilex, crema depilatoria corporal para piel sensible, con extracto de avena, tubo de 100 g, de Bivien.\nQuita el vello del cuerpo; trae una espátula.\nEs de uso externo. Probala antes en una zona chica de la piel, para ver si te irrita." },
  // 584
  { nombre: "Dermacover Baby Crema 60G.", nota: "Dermacover Baby, crema de óxido de zinc con vitaminas A y D, de Henie, tubo de 60 g.\nProtege y alivia la piel irritada del bebé, como la rozadura del pañal: forma una capa que aleja la humedad.\nSe pone una capa fina sobre la piel limpia y seca, 2 o 3 veces al día. No se usa cerca de los ojos." },
  // 585
  { nombre: "Diclofenaco ASOLF Gel 30G.x 2 Tubos", nota: "Diclofenaco en gel, genérico de ASOLF, caja de 2 tubos de 30 g.\nAntiinflamatorio de uso externo para el dolor de las articulaciones (rodillas, tobillos, pies, codos, muñecas y manos).\nNo se pone en heridas ni en piel irritada, ni se tapa con vendas o calor. Si en 7 días no mejora, consultá." },
  // 586
  { nombre: "Dolgenal 60mg x 1 Amp.", nota: "Dolgenal 60 mg, ampolla de 2 ml de ketorolaco, de Asofarma.\nAnalgésico antiinflamatorio para el dolor moderado a fuerte de poca duración, como después de una operación. No es para dolores leves ni crónicos.\nSe aplica en el músculo y solo con indicación médica; el tratamiento no pasa de 5 días. No se usa con úlcera ni sangrado del estómago." },
  // 587
  { nombre: "Dolomedox x 1 Tab. Uni", nota: "Dolo-Medox, tableta de diclofenaco sódico 50 mg con vitaminas B1, B6 y B12, de Unipharm.\nAntiinflamatorio con vitaminas del complejo B, para el dolor con inflamación: lumbago, ciática, neuralgias, artritis y torceduras.\nSe vende por tableta. No se usa con úlcera del estómago ni gastritis." },
  // 588
  { nombre: "Dr. Fresh Kool Floss x 60 Unid.", nota: "Palillos con hilo dental encerado sabor menta, Dr. Fresh Kool Floss, bolsa de 60.\nEl hilo limpia entre los dientes y la punta del palillo saca los restos de comida; la forma curva llega a las muelas.\nLa bolsa se vuelve a cerrar." },
  // 589
  { nombre: "Enema Fleet Adulto", nota: "Fleet Enema para adultos, solución de fosfato de sodio, frasco de 133 ml (da una dosis de 118 ml) con aplicador.\nPara el estreñimiento ocasional y para limpiar el final del intestino antes de un estudio o una operación. Es para mayores de 12 años.\nUn solo frasco por día. No lo uses con náuseas, vómitos o dolor de barriga. Con problemas de los riñones o del corazón, consultá antes." },
  // 591
  { nombre: "Eutirox 25mg x 50 Tab", nota: "Eutirox 25, tabletas de levotiroxina sódica 25 microgramos, de Merck. Caja de 50.\nHormona tiroidea para el hipotiroidismo (cuando la tiroides produce poca hormona).\nSe toma una vez al día en ayunas, de 30 minutos a 1 hora antes del desayuno, con agua. Solo con receta y control médico." },
  // 593
  { nombre: "Flamydol 75mg x 1 Amp.", nota: "Flamydol inyectable, ampolla de 2 ml de diclofenaco potásico 75 mg, de Unipharm.\nAntiinflamatorio y analgésico para el dolor y la inflamación en su fase aguda: golpes, crisis reumáticas, infecciones de garganta u oído, cólicos menstruales, después de sacar una muela.\nSe aplica en el músculo y solo con indicación médica. No se usa con úlcera del estómago, en el embarazo ni si la aspirina te da asma o ronchas." },
  // 595
  { nombre: "Gabrosidina Susp. 60ml", nota: "Gabrosidina, aminosidina (paromomicina) 125 mg por 5 ml, de Laboratorios Paill, frasco de 60 ml.\nAntibiótico y antiparasitario que actúa solo dentro del intestino: para diarreas por bacterias, amebas, giardias y tenias.\nNo sirve para las amebas fuera del intestino (como en el hígado). Solo con indicación médica." },
  // 599
  { nombre: "Gentamicina A-160 x 3 Viales", nota: "Andigent A-160, gentamicina inyectable de 80 mg por ml, de Andifar. Caja de 3.\nAntibiótico para infecciones graves por bacterias. Se aplica en el músculo, la aplica un profesional y solo con indicación médica.\nPuede dañar los riñones y el oído: avisá si tenés mareos, zumbidos o pérdida de audición. En el embarazo puede dañar al bebé." },
  // 600
  { nombre: "Gerber Paso 2 Manzana", nota: "Papilla Gerber de manzana, etapa 2, frasco.\nPara bebés desde los 6 meses: es un poco más espesa que la etapa 1, para ir pasando a la comida sólida.\nHecha de fruta, sin azúcar agregada ni conservantes. Ya abierto, se guarda en la refrigeradora y se termina en 24 horas." },
  // Texto del usuario, 15 de octubre de 2026 (no es de los lotes)
  { nombre: "Gabex Plus x 30 Tab", nota: "El Gabex Plus, 30 tabletas es un medicamento indicado para tratar el dolor crónico de origen neuropático (daño en los nervios), como el que se presenta en la neuropatía diabética o la neuralgia postherpética." },
  // Lote 9 (16 de octubre de 2026): por impresiones en Search Console, no por ventas.
  // El número es el puesto en impresiones; la fuente de cada una, en notas-propuestas-lote-9.xlsx.
  // 1
  { nombre: "Ulticlox 250 mg Susp.", nota: "Ulticlox suspensión, dicloxacilina de 250 mg, de Ultimate de Honduras.\nAntibiótico de la familia de la penicilina, para infecciones causadas por bacterias.\nSe toma con el estómago vacío, 1 hora antes o 2 horas después de comer. No lo uses si sos alérgico a la penicilina. Solo con receta." },
  // 3
  { nombre: "Torvafar FB 10/160 x 30 Tab", nota: "Torvafar FB, tabletas de atorvastatina 10 mg y fenofibrato 160 mg, de Benessi. Caja de 30.\nBaja el colesterol y los triglicéridos altos, junto con la dieta y el ejercicio.\nNo se usa en el embarazo ni en la lactancia. Avisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  // 4
  { nombre: "Megliben 1000/4 x 30 Comp.", nota: "Megliben 1000/4, comprimidos de metformina 1000 mg y glimepirida 4 mg, de Rooster. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nPuede bajar demasiado el azúcar: no te saltes comidas y tené a mano algo dulce. Se toma con la comida y solo con receta." },
  // 5
  { nombre: "Liposan 40mg x 30 Comp.", nota: "Liposan 40 mg, comprimidos de atorvastatina, de Rooster. Caja de 30.\nBaja el colesterol malo (LDL) y los triglicéridos, junto con la dieta y el ejercicio, y ayuda a prevenir infartos y derrames.\nSe toma una vez al día, a cualquier hora. No se usa en el embarazo. Avisá a tu médico si tenés dolor o debilidad en los músculos." },
  // 7
  { nombre: "Daflon 1000 x 30 Sobres", nota: "Daflon 1000, sobres de suspensión oral con diosmina 900 mg y otros flavonoides 100 mg, de Servier. Caja de 30.\nPara la insuficiencia venosa (piernas pesadas, dolor, várices) y las crisis de hemorroides.\nSe toma con las comidas. Si las hemorroides no mejoran en pocos días, consultá a tu médico." },
  // 9
  { nombre: "Ongus Pomada 20G.", nota: "Ongus pomada, tubo de 20 g, de Droguería Nacional: resorcinol, ácido salicílico, ácido benzoico, azufre, alcanfor, fenol, mentol y benzocaína.\nPara los hongos de la piel y de los pies, y la picazón que dan. Se pone dos veces al día.\nEs de uso externo: no se pone en heridas abiertas, en los ojos ni en la boca. Guardala lejos de los niños: el alcanfor es tóxico si se traga." },
  // 10
  { nombre: "Tramadol 50mg x 1 Tab. Uni.", nota: "Tramadol 50 mg, se vende por tableta. Es un analgésico opioide.\nPara el dolor moderado a fuerte.\nEs un medicamento controlado: se entrega con receta original. Da sueño y mareo, puede crear dependencia y no se mezcla con alcohol ni con calmantes. No se da a menores de 12 años." },
  // 11
  { nombre: "Pasinerva Natural x 30 Cap.", nota: "Pasinerva, cápsulas de 500 mg con valeriana y pasiflora. Caja de 30.\nCalmante de origen natural para los nervios, la ansiedad leve y para ayudar a dormir.\nDa sueño: no manejes ni lo tomes con alcohol, antidepresivos, anticonvulsivos o pastillas para dormir. No se recomienda en el embarazo ni en la lactancia." },
  // 12
  { nombre: "Sinufar \"D\" Cap. Uni.", nota: "Sinufar D, cápsula de loratadina 5 mg y fenilefrina 10 mg, de Induprofarma.\nAlivia la alergia con nariz tapada: estornudos, moquera y picazón de nariz y ojos.\nSe vende por cápsula. No lo tomes con glaucoma ni si tomás antidepresivos IMAO. Con presión alta o problemas de próstata, consultá antes." },
  // 13
  { nombre: "Microdacyn Spray 120ml", nota: "Microdacyn, solución superoxidada de pH neutro en spray de 120 ml, de Sanfer.\nLimpia heridas, raspones, cortadas, quemaduras y úlceras (como las del pie diabético) y ayuda a prevenir que se infecten.\nSe aplica sin diluir y se deja actuar un minuto. Es de uso externo: no se toma. En algunas personas arde un poco los primeros días." },
  // 14
  { nombre: "Azil Crema 20G.", nota: "Azil crema, terbinafina al 1 %, tubo de 20 g, de Andifar.\nAntimicótico para los hongos de la piel, como el pie de atleta y la tiña.\nEs de uso externo. Se pone sobre la piel limpia y seca, y se sigue usando el tiempo indicado aunque ya no pique." },
  // 15
  { nombre: "Zitromicin 1200mg Susp.", nota: "Zitromicin, azitromicina en polvo para suspensión, frasco de 1200 mg, de PMB Pharma.\nAntibiótico para infecciones por bacterias de las vías respiratorias, el oído, la garganta y la piel.\nSe toma una vez al día, por pocos días: terminá el tratamiento aunque te sientas mejor. Solo con receta." },
  // 17
  { nombre: "Metformina MK 850mg x 30 Tab.", nota: "Metformina 850 mg, tabletas de laboratorios MK. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nSe toma con las comidas; al principio puede dar molestias de estómago. Avisá a tu médico si tenés problemas de riñón y antes de un estudio con contraste. Solo con receta." },
  // 18
  { nombre: "Rebasin 2mg x 30 Tab.", nota: "Rebasin 2 mg, tabletas de clonazepam, de Karnel. Caja de 30.\nPara las convulsiones (epilepsia) y los ataques de pánico.\nEs un medicamento controlado: se entrega con receta original. Da sueño y puede crear dependencia: no lo tomes con alcohol ni lo dejes de golpe." },
  // 24
  { nombre: "Alcohol Isopropilico 480ml", nota: "Alcohol isopropílico, frasco de 480 ml.\nSe usa para limpiar la piel antes de una inyección, para desinfectar objetos y superficies, y para fricciones.\nEs de uso externo: tomarlo es muy peligroso, aunque sea poco. Es inflamable: guardalo lejos del fuego y de los niños." },
  // 26
  { nombre: "Sal Inglesa x 1 Sobre", nota: "Sal inglesa (sal de Epsom), sulfato de magnesio, en sobre.\nSe usa como laxante para el estreñimiento de vez en cuando y, disuelta en agua tibia, para remojar golpes y torceduras.\nComo laxante no se da a menores de 6 años ni se usa más de una semana. Con enfermedad de los riñones, preguntá antes." },
  // 28
  { nombre: "Nistatina Unguento 15G.", nota: "Nistatina en ungüento, tubo de 15 g.\nAntimicótico para las infecciones de la piel por hongos (cándida).\nEs de uso externo y no se pone en los ojos. Usalo por el tiempo indicado aunque mejore antes." },
  // 31
  { nombre: "Nucleo CMP Forte x 3 Amp. IM", nota: "Núcleo CMP Forte inyectable, de Ferrer: uridina monofosfato y citidina monofosfato. Caja de 3 ampollas.\nPara las neuropatías (dolor y hormigueo por daño de los nervios), como la de la diabetes o la del alcohol, y la parálisis facial.\nSe aplica en el músculo y solo con indicación médica; después se suele seguir con las cápsulas." },
  // 32
  { nombre: "Dermicosis G.C. Crema 25G.", nota: "Dermicosis G.C., crema para infecciones de la piel causadas por hongos.\nAyuda a aliviar la picazón, el enrojecimiento y la irritación en casos como el pie de atleta o la tiña.\nTubo de 25 g. Se aplica en la zona afectada según indicación médica." },
  // 33
  { nombre: "Pressar Plus 300/5 x 30 Tab.", nota: "Pressar Plus 300/5, tabletas de irbesartán 300 mg y amlodipino 5 mg, de Pharmaetica. Caja de 30.\nPara la presión alta, cuando hace falta más de un medicamento para controlarla.\nNo se usa en el embarazo: puede dañar al bebé. Puede hinchar los tobillos o marear al levantarse. Solo con receta." },
  // 34
  { nombre: "Gamalate B6 x 20 Tab.", nota: "Gamalate B6, grageas de Ferrer: glutamato de magnesio, GABA, GABOB y vitamina B6. Caja de 20.\nSe usa como complemento en los problemas leves a moderados de memoria y concentración.\nNo se da a menores de 6 años ni a quien toma levodopa para el Parkinson. Puede dar sueño: cuidado al manejar." },
  // 40
  { nombre: "Cremoquinona 4% Crema 30G.", nota: "Cremoquinona 4 %, crema de hidroquinona, tubo de 30 g.\nAclara las manchas oscuras de la piel: el paño (melasma), las del sol y las de la edad.\nMientras la usás, evitá el sol y usá protector solar todos los días. No se usa en el embarazo ni en la lactancia. Si irrita, dejala y consultá." },
  // 41
  { nombre: "Diane 35 x 21 Grag.", nota: "Diane 35, grageas de acetato de ciproterona 2 mg y etinilestradiol 0,035 mg, de Bayer. Caja de 21.\nPara el acné moderado a fuerte, la piel grasa y el exceso de vello en la mujer, cuando otros tratamientos no funcionaron. También evita el embarazo.\nNo se toma junto con otro anticonceptivo. Aumenta el riesgo de coágulos, más si fumás. Solo con receta." },
  // 42
  { nombre: "Mencetamol 500mg x 1 Bebible", nota: "Mencetamol 500 mg, solución oral de paracetamol (acetaminofén), 500 mg en 10 ml, de Menarini. Se vende por unidad.\nPara el dolor leve o moderado (de cabeza, de muelas, muscular, de espalda) y la fiebre, en adultos y niños de más de 33 kg (unos 10 a 12 años).\nNo lo tomes con otros productos que lleven acetaminofén. Si tomás alcohol seguido, no pasés de 2 g al día." },
  // 43
  { nombre: "Conflexil Plus x 1 Sobre", nota: "Conflexil Plus Shot, sobre bebible de tiocolchicósido 4 mg y diclofenaco potásico 50 mg, de Gutis.\nRelajante muscular con antiinflamatorio, para los dolores musculares con contractura e inflamación.\nSe vende por sobre. No se usa en el embarazo ni en la lactancia, ni con úlcera del estómago. Solo con indicación médica." },
  // 44
  { nombre: "Fosfocil 500mg x 12 Cap.", nota: "Fosfocil 500 mg, cápsulas de fosfomicina, de Senosiain. Caja de 12.\nAntibiótico para infecciones de las vías urinarias causadas por bacterias.\nTomalo por el tiempo que te indique tu médico, aunque te sientas mejor. Solo con receta." },
  // 45
  { nombre: "Cyclo 3 Forte x 30 Cap.", nota: "Cyclo 3 Fort, cápsulas de extracto de rusco 150 mg, hesperidina metil chalcona 150 mg y vitamina C 100 mg, de Pierre Fabre. Frasco de 30.\nPara la mala circulación de las venas (piernas pesadas, dolor) y las crisis de hemorroides.\nSi las hemorroides no mejoran en pocos días, consultá a tu médico. No se recomienda en el embarazo ni en la lactancia." },
  // 49
  { nombre: "Glicemet 5/1000 x 30 Tab.", nota: "Glicemet 5/1000, tabletas de glibenclamida 5 mg y metformina 1000 mg, de Pharmaetica. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nPuede bajar demasiado el azúcar: no te saltes comidas y tené a mano algo dulce. Se toma con la comida y solo con receta." },
  // 50
  { nombre: "Nomagest x 1 Amp.", nota: "Nomagest, ampolla de dihidroxiprogesterona (algestona) 150 mg y enantato de estradiol 10 mg, de Vijosa.\nAnticonceptivo inyectable: una ampolla al mes, en el músculo.\nNo se usa en el embarazo, con antecedentes de coágulos o de cáncer de mama, ni con presión alta sin control. Solo con indicación médica." },
  // 51
  { nombre: "Buscapina x 1 Amp.", nota: "Buscapina inyectable, ampolla de butilescopolamina 20 mg, de Boehringer Ingelheim.\nCalma los cólicos y espasmos del estómago, el intestino, la vesícula y las vías urinarias, como el cólico de la vesícula o del riñón.\nLa aplica un profesional y solo con indicación médica. Si tenés glaucoma o problemas de próstata, avisá antes." },
  // 53
  { nombre: "UltraDoceplex Bebible x 1 Sobre Uni.", nota: "Ultra Doceplex Liq-Pack, sobre bebible de Vijosa con vitaminas B1, B2, B6, B12 y B15.\nSuplemento para el cansancio y el agotamiento, y como apoyo de la concentración.\nSe vende por sobre; la caja trae 12." },
  // 54
  { nombre: "Sucrassyl x 30 Sobres", nota: "Sucrassyl, sucralfato 1 g en granulado, de Paill. Caja de 30 sobres.\nForma una capa que protege el estómago: para la gastritis, las úlceras y el reflujo.\nSe toma con el estómago vacío. Puede estreñir. Dejá 2 horas entre este y otros medicamentos, porque les quita efecto." },
  // 55
  { nombre: "Astymin-3 200ml Inyectable", nota: "Astymin-3, solución de aminoácidos para infusión en la vena, frasco de 200 ml, de Tablets India.\nPara la nutrición de quien no puede comer bien o tiene falta de proteínas.\nSe aplica en la vena, en goteo, la pone un profesional y solo con indicación médica." },
  // 56
  { nombre: "Amoxicilina MK 250mg Susp. 60 ml", nota: "Amoxicilina MK 250 mg por 5 ml, suspensión, frasco de 60 ml.\nAntibiótico de la familia de la penicilina para infecciones por bacterias: oído, garganta, vías respiratorias, vías urinarias y piel.\nNo la uses si sos alérgico a la penicilina. Ya preparada se guarda en la refrigeradora y se bota a los 14 días. Solo con receta." },
  // 57
  { nombre: "Clonadex Colirio 10ml", nota: "Clonadex colirio, de Andifar, frasco de 10 ml: cloranfenicol (antibiótico), dexametasona (corticoide) y nafazolina (descongestionante).\nPara la conjuntivitis por bacterias con inflamación o alergia.\nSolo con indicación médica y por pocos días: el corticoide usado de más puede dañar el ojo. No sirve para infecciones por virus ni por hongos." },
  // 58
  { nombre: "Eticlin x 1 Cap. Uni.", nota: "Eticlin, cápsula de doxiciclina 100 mg, de Pharmaetica. Se vende por cápsula.\nAntibiótico para infecciones por bacterias: respiratorias, urinarias, de transmisión sexual y el acné.\nTomala con un vaso lleno de agua y no te acostés enseguida. Protegete del sol. No se da a menores de 8 años ni en el embarazo." },
  // 60
  { nombre: "Dermacover \"N\" Crema 20G.", nota: "Dermacover N, crema de Henie, tubo de 20 g: óxido de zinc, neomicina (antibiótico), ácido bórico y cloruro de benzalconio.\nProtege la piel y ayuda a prevenir infecciones en cortadas, raspones y quemaduras pequeñas.\nEs de uso externo. No se usa en heridas grandes o profundas ni por más de una semana sin indicación médica." },
  // 62
  { nombre: "FerFoli x 60 Tab.", nota: "FerFoli, comprimidos de sulfato ferroso 90 mg y ácido fólico 1 mg, de Bial. Caja de 60.\nPara la anemia por falta de hierro y de ácido fólico.\nPuede oscurecer las heces y estreñir. No lo tomes con leche, té o antiácidos. Guardalo lejos de los niños: el hierro de más es peligroso para ellos." },
  // 64
  { nombre: "Bellaface 20 x 28 tab.", nota: "Bellaface 20, anticonceptivo oral de Abbott con dienogest 2 mg y etinilestradiol. Caja de 28 tabletas.\nEvita el embarazo y, por el dienogest, también ayuda con el acné y la piel grasa.\nSe toma todos los días a la misma hora. Aumenta el riesgo de coágulos, más si fumás. Solo con receta." },
  // 65
  { nombre: "Triclor Plus Crema 20G.", nota: "Tri-Clor Plus, crema de betametasona, clotrimazol y gentamicina, de Andifar, tubo de 20 g.\nUne un corticoide, un antimicótico y un antibiótico: para inflamaciones de la piel con infección por hongos o bacterias.\nEs de uso externo. Usala solo por el tiempo que te indique tu médico: el corticoide usado de más adelgaza la piel." },
  // 66
  { nombre: "Bencobal x 30 Cap", nota: "Bencobal, cápsulas de Ultimate de Honduras: metilcobalamina (B12) 1500 mcg, benfotiamina (B1) 150 mg, piridoxina (B6), ácido fólico, inositol y cromo. Caja de 30.\nComplemento de vitaminas del complejo B para el sistema nervioso." },
  // 67
  { nombre: "Metotrexato x 1 Tab. Uni.", nota: "Metotrexato en tableta, se vende por unidad.\nSe usa para la artritis reumatoide, la psoriasis fuerte y algunos tipos de cáncer.\nPara la artritis y la psoriasis se toma una vez por semana, no todos los días: tomarlo a diario por error es peligroso. No se usa en el embarazo. Solo con receta y control médico." },
  // 68
  { nombre: "Cpred Susp. 60 ml", nota: "C-Pred jarabe, prednisolona 15 mg por 5 ml, de Corinfar, frasco de 60 ml.\nCorticoide para inflamaciones y alergias fuertes, crisis de asma y otras enfermedades en las que hay que bajar la inflamación.\nSe toma con comida. Si lo tomaste varios días, no lo dejes de golpe: la dosis se baja de a poco, como diga tu médico. Solo con receta." },
  // 70
  { nombre: "Mupiral Crema 15G.", nota: "Mupiral, mupirocina al 2 %, tubo de 15 g, de Gutis.\nAntibiótico para la piel, para el impétigo y otras infecciones de la piel por bacterias.\nSe pone 3 veces al día sobre la zona limpia. Si en 3 a 5 días no mejora, consultá. No se pone en los ojos." },
  // 72
  { nombre: "Escitalopram Calox 10mg x 28 Tab", nota: "Escitalopram 10 mg, tabletas de laboratorios Calox. Caja de 28.\nAntidepresivo para la depresión y la ansiedad generalizada.\nTarda unas semanas en hacer efecto. No lo dejes de golpe sin hablar con tu médico. En jóvenes, avisá enseguida si aparecen pensamientos de hacerse daño. Solo con receta." },
  // 73
  { nombre: "Viusid x 21 Sobres", nota: "Viusid, polvo en sobres de 4 g, de Catalysis (España). Caja de 21.\nComplemento nutricional con glucosamina, ácido glicirrícico (del regaliz), aminoácidos, vitaminas y zinc; la marca lo presenta como apoyo de las defensas." },
  // 74
  { nombre: "Flacyrs x 30 Tab.", nota: "Flacyris 500 mg, tabletas de diosmina 450 mg y hesperidina 50 mg, de Pharmaetica. Caja de 30.\nPara la mala circulación de las venas (piernas pesadas, dolor, várices) y las hemorroides.\nSi las hemorroides no mejoran en pocos días, consultá a tu médico." },
  // 75
  { nombre: "Novavit Forte x 2 Amp.", nota: "Novavit Forte, ampollas bebibles de Unipharm con vitamina A 75.000 UI, vitamina D3 6.000 UI, vitamina C y vitamina E. Caja de 2.\nRefuerzo de vitaminas para la falta de vitaminas y las defensas bajas.\nSon dosis altas: no lo repitas sin indicación médica. En el embarazo no se toma: la vitamina A de más puede dañar al bebé." },
  // 76
  { nombre: "Medox ABC Jbe 240ml", nota: "Medox ABC jarabe, de Unipharm, frasco de 240 ml: vitaminas A, B1, B2, B6, B12 y D3, calcio, hierro y lisina.\nSuplemento de vitaminas y minerales que ayuda a abrir el apetito." },
  // 77
  { nombre: "Aminopar x 30 Tab.", nota: "Aminopar, tabletas de Ultimate de Honduras con metadoxina, silimarina, ácido ursodesoxicólico, ornitina, taurina, colina, metionina, inositol y metilfolato. Caja de 30.\nSuplemento para el hígado graso y el hígado inflamado.\nNo reemplaza el tratamiento ni la dieta que indique tu médico." },
  // 80
  { nombre: "Neobol Spray 30ml", nota: "Neobol spray, de Unipharm, frasco de 30 g: clostebol (cicatrizante) y neomicina (antibiótico).\nAyuda a cicatrizar y a prevenir la infección en quemaduras, raspones, heridas y úlceras de la piel.\nEs de uso externo. Si irrita o salen ronchas, dejalo y consultá." },
  // Pedidas por el usuario el 16 de octubre de 2026, fuera de los lotes: los sildenafil
  // sin nota (0 ventas, nunca entraron en un lote) y el Vantal. Fuentes: MedlinePlus
  // (sildenafilo), Punto Farma (Viagra de Viatris, Vantal de Grossman) y la ficha de la
  // AEMPS de la bencidamina en spray (FT 83797).
  { nombre: "Viagra 100mg x 1 Tab.", nota: "Viagra 100 mg, tableta de sildenafil, de Viatris (antes Pfizer). Se vende por tableta.\nPara la disfunción eréctil: ayuda a lograr y mantener la erección cuando hay estímulo sexual. Se toma 1 hora antes, y no más de una vez al día.\nNo lo tomes si usás nitratos para el corazón, como la nitroglicerina: la presión puede bajar de forma peligrosa. Si la erección dura más de 4 horas, buscá atención médica enseguida. Consultá a tu médico antes de usarlo." },
  { nombre: "Viagra 50mg x 1 Tab.", nota: "Viagra 50 mg, tableta de sildenafil, de Viatris (antes Pfizer). Se vende por tableta.\nPara la disfunción eréctil: ayuda a lograr y mantener la erección cuando hay estímulo sexual. Se toma 1 hora antes, y no más de una vez al día.\nNo lo tomes si usás nitratos para el corazón, como la nitroglicerina: la presión puede bajar de forma peligrosa. Si la erección dura más de 4 horas, buscá atención médica enseguida. Consultá a tu médico antes de usarlo." },
  { nombre: "Sildenafil Calox 100mg x 8 Tab.", nota: "Sildenafil 100 mg, caja de 8 tabletas, de laboratorios Calox.\nPara la disfunción eréctil: ayuda a lograr y mantener la erección cuando hay estímulo sexual. Se toma 1 hora antes, y no más de una vez al día.\nNo lo tomes si usás nitratos para el corazón, como la nitroglicerina: la presión puede bajar de forma peligrosa. Si la erección dura más de 4 horas, buscá atención médica enseguida. Consultá a tu médico antes de usarlo." },
  { nombre: "Sildenafil Finlay 100mg x 1 Tab. Uni.", nota: "Sildenafil 100 mg, de laboratorios Finlay. Se vende por tableta.\nPara la disfunción eréctil: ayuda a lograr y mantener la erección cuando hay estímulo sexual. Se toma 1 hora antes, y no más de una vez al día.\nNo lo tomes si usás nitratos para el corazón, como la nitroglicerina: la presión puede bajar de forma peligrosa. Si la erección dura más de 4 horas, buscá atención médica enseguida. Consultá a tu médico antes de usarlo." },
  { nombre: "Sildenafil Finlay 50mg x 1 Tab. Uni.", nota: "Sildenafil 50 mg, de laboratorios Finlay. Se vende por tableta.\nPara la disfunción eréctil: ayuda a lograr y mantener la erección cuando hay estímulo sexual. Se toma 1 hora antes, y no más de una vez al día.\nNo lo tomes si usás nitratos para el corazón, como la nitroglicerina: la presión puede bajar de forma peligrosa. Si la erección dura más de 4 horas, buscá atención médica enseguida. Consultá a tu médico antes de usarlo." },
  { nombre: "Sildenafil MK 100mg x 2 Tab.", nota: "Sildenafil 100 mg, caja de 2 tabletas, de laboratorios MK.\nPara la disfunción eréctil: ayuda a lograr y mantener la erección cuando hay estímulo sexual. Se toma 1 hora antes, y no más de una vez al día.\nNo lo tomes si usás nitratos para el corazón, como la nitroglicerina: la presión puede bajar de forma peligrosa. Si la erección dura más de 4 horas, buscá atención médica enseguida. Consultá a tu médico antes de usarlo." },
  { nombre: "Sildenafil MK 50mg x 2 Tab.", nota: "Sildenafil 50 mg, caja de 2 tabletas, de laboratorios MK.\nPara la disfunción eréctil: ayuda a lograr y mantener la erección cuando hay estímulo sexual. Se toma 1 hora antes, y no más de una vez al día.\nNo lo tomes si usás nitratos para el corazón, como la nitroglicerina: la presión puede bajar de forma peligrosa. Si la erección dura más de 4 horas, buscá atención médica enseguida. Consultá a tu médico antes de usarlo." },
  { nombre: "Vantal Spray 30ml", nota: "Vantal bucofaríngeo, spray de bencidamina al 0,15 %, frasco de 30 ml, de Grossman.\nAntiinflamatorio para el dolor y la irritación de la boca y la garganta.\nSe rocía en la boca o la garganta varias veces al día. No se usa en menores de 6 años ni por más de 7 días: si no mejora, consultá." },
  // Lote 10 (16 de octubre de 2026): pedido del usuario de poner nota a 100 productos en el
  // momento. Por ventas desde el puesto 601 (Search Console no estaba a mano). El número es
  // el puesto en productos-farmacia-san-karlos.xlsx; la fuente de cada una, en
  // notas-propuestas-lote-10.xlsx.
  // 601
  { nombre: "Trigentax Crema 20G.", nota: "Trigentax crema, de Chalver, tubo de 20 g: clotrimazol al 1 %, betametasona y neomicina.\nUne un corticoide, un antimicótico y un antibiótico: para inflamaciones de la piel con infección por hongos o bacterias.\nEs de uso externo. Usala solo por el tiempo que te indique tu médico: el corticoide usado de más adelgaza la piel." },
  // 611
  { nombre: "Mesigyna x 1 Amp.", nota: "Mesigyna, ampolla de estradiol 5 mg y noretisterona 50 mg, de Bayer (Schering).\nAnticonceptivo inyectable: una ampolla al mes, en el músculo.\nNo se usa en el embarazo, con antecedentes de coágulos o de cáncer de mama, ni con presión alta sin control. Solo con indicación médica." },
  // 613
  { nombre: "Sukrol x 10 Amp. Beb.", nota: "Sukrol, ampollas bebibles de Farmamédica con vitaminas B1, B2, B6 y B12 y ácido glutámico. Caja de 10.\nSuplemento para la memoria, la concentración y el sistema nervioso." },
  // 615
  { nombre: "Unicilina 4,000,000 x 1 Vial", nota: "Unicilina 4.000.000, vial de penicilina G sódica 1.000.000 UI y penicilina G procaínica 3.000.000 UI, de Unipharm.\nAntibiótico inyectable para infecciones por bacterias.\nNo se usa si sos alérgico a la penicilina. Se aplica en el músculo, la aplica un profesional y solo con indicación médica." },
  // 620
  { nombre: "Irilina Gotas 30ml", nota: "Irilina gotas pediátricas, de Henie, frasco de 30 ml: acetaminofén 100 mg y clorfeniramina 0,5 mg.\nPara la fiebre, el malestar y la nariz tapada o con moquera del resfriado en niños.\nLa dosis va según el peso del niño: preguntá antes. Da sueño. No lo des con otros productos que lleven acetaminofén." },
  // 621
  { nombre: "IRS Gotas 20ml.", nota: "IRS AG gotas orales, de Infasa, frasco de 20 ml: acetaminofén 80 mg, fenilefrina 2 mg y bromfeniramina 1 mg.\nPara la fiebre, el malestar y la nariz tapada del resfriado y la gripe en niños.\nLa dosis va según el peso del niño: preguntá antes. Da sueño. No lo des con otros productos que lleven acetaminofén." },
  // 622
  { nombre: "Otik Gotas 10ml", nota: "Otik, suspensión para el oído de Piersan, frasco de 10 ml: ciprofloxacina (antibiótico), hidrocortisona (corticoide) y lidocaína (anestésico).\nPara la infección del oído externo con dolor e inflamación.\nSolo con indicación médica. Antes de ponerla, calentá el frasco en la mano para que no maree." },
  // 623
  { nombre: "Splash Colirio 15ml", nota: "Splash Tears, gotas para los ojos de Sophia, frasco de 15 ml: hipromelosa y condroitín sulfato.\nLágrimas artificiales para el ojo seco, cansado o irritado.\nSe pone 1 o 2 gotas cuando haga falta." },
  // 631
  { nombre: "Menaxol Forte 600 x 10 Sobres", nota: "Menaxol Forte 600, sobres de acetilcisteína 600 mg en granulado, de Menarini. Caja de 10.\nAfloja la flema y ayuda a sacarla: para la bronquitis y otros problemas de los bronquios con flema.\nSe disuelve en agua; un sobre al día. No se da a menores de 2 años." },
  // 634
  { nombre: "Mometasona AQ Spray 18G. Adulto", nota: "Mometasona AQ, spray nasal de mometasona para adultos, frasco de 18 g, de MC.\nCorticoide para la rinitis alérgica: nariz tapada, estornudos y moquera.\nUsalo todos los días como te indiquen: el efecto completo llega en unos días." },
  // 641
  { nombre: "Kotex Nocturna Sin Alas Sol x 8", nota: "Toallas sanitarias Kotex nocturnas sin alas, paquete de 8.\nMás largas, para la noche o los días de flujo abundante.\nSe vende por paquete." },
  // 656
  { nombre: "Mariposa # 21 Verde", nota: "Mariposa (aguja con aletas y manguerita) calibre 21, color verde, por unidad.\nPara canalizar una vena chica, aplicar inyecciones o tomar muestras; la coloca un profesional de la salud.\nEs estéril y de un solo uso." },
  // 657
  { nombre: "Mariposa # 23 Celeste", nota: "Mariposa (aguja con aletas y manguerita) calibre 23, color celeste, por unidad.\nPara canalizar una vena chica, aplicar inyecciones o tomar muestras; la coloca un profesional de la salud.\nEs estéril y de un solo uso." },
  // 660
  { nombre: "Ojo de Aguila 10ml", nota: "Ojo de Águila, gotas para los ojos de Piersan, frasco de 10 ml: feniramina (antialérgico) y nafazolina (descongestionante).\nAlivia el enrojecimiento, la picazón y la irritación de los ojos por alergia.\nNo se usa más de 3 días seguidos sin indicación médica ni con glaucoma. Quitate los lentes de contacto antes de ponerlas." },
  // 664
  { nombre: "Valerpan x 2ml", nota: "Valerpan, ampolla de 2 ml de betametasona (fosfato 4 mg y dipropionato 10 mg), de Gutis.\nCorticoide inyectable para inflamaciones, alergias y problemas de la piel como la dermatitis.\nSe aplica en el músculo, la aplica un profesional y solo con indicación médica. Con diabetes, puede subir el azúcar." },
  // 665
  { nombre: "Vive Uva x 1 Cart.", nota: "Condones Vive sabor uva, de látex.\nBien usados de principio a fin, ayudan a prevenir el embarazo y las infecciones de transmisión sexual, incluido el VIH.\nUsá uno nuevo cada vez y no lo combines con lubricantes de aceite, que debilitan el látex." },
  // 669
  { nombre: "Adiaplex 10mg x 30 Tab", nota: "Adiaplex 10 mg, tabletas de dapagliflozina, de Lancasco. Caja de 30.\nPara la diabetes tipo 2; también se usa en la insuficiencia del corazón y en la enfermedad de los riñones.\nTomá bastante agua. Puede dar infecciones de orina y hongos en los genitales. Solo con receta." },
  // 670
  { nombre: "Aeroom x 30 Comp.", nota: "Aero-OM 40 mg, comprimidos de simeticona sabor vainilla, de OM. Caja de 30.\nPara los gases y la sensación de estómago inflado.\nSe toma después de las comidas y al acostarse." },
  // 671
  { nombre: "Asaprin x 100 Tab.", nota: "Asaprin 75 mg, tabletas de ácido acetilsalicílico (aspirina), de MC. Frasco de 100.\nAspirina en dosis baja para prevenir infartos y derrames cerebrales, con indicación médica.\nPuede hacer sangrar el estómago: avisá si tenés úlcera o tomás anticoagulantes. No se da a niños ni adolescentes con fiebre o virus." },
  // 673
  { nombre: "Astymin Oro x 20 Cap.", nota: "Astymin Oro, cápsulas de Ultimate de Honduras con aminoácidos esenciales (leucina, isoleucina, metionina, treonina, fenilalanina y otros). Caja de 20.\nSuplemento nutricional para la debilidad y la falta de nutrientes." },
  // 674
  { nombre: "Brunelle x 21 Tab.", nota: "Brunelle, anticonceptivo oral de Asofarma con clormadinona 2 mg y etinilestradiol 0,03 mg. Caja de 21.\nEvita el embarazo.\nSe toma todos los días a la misma hora. Aumenta el riesgo de coágulos, más si fumás. Solo con receta." },
  // 677
  { nombre: "Citicolina ASOL x 10 Tab.", nota: "Citicolina en tabletas, genérico de ASOL. Caja de 10.\nSe usa como apoyo de la memoria y del sistema nervioso, con indicación médica." },
  // 678
  { nombre: "Citragel x 30 Tab.", nota: "Citragel 1500 mg, tabletas de citrato de calcio con vitamina D3 200 UI, de Procaps. Caja de 30.\nSuplemento de calcio para los huesos, como en la osteoporosis.\nEl citrato de calcio se puede tomar con o sin comida. Si tomás otros medicamentos, preguntá: el calcio les quita absorción a algunos." },
  // 679
  { nombre: "Clorzid Bote x 30 Tab", nota: "Clorzid 25 mg, tabletas de hidroclorotiazida, de MC. Frasco de 30.\nDiurético para la presión alta y la retención de líquidos.\nHace orinar más seguido. Puede bajar el potasio y hacerte más sensible al sol. Solo con receta." },
  // 682
  { nombre: "Cromatonbic Ferro x 30 Tab.", nota: "Cromatonbic Ferro, comprimidos de Menarini con hierro 30 mg, ácido fólico 1 mg y vitamina B12. Caja de 30.\nPara la anemia por falta de hierro.\nPuede oscurecer las heces y estreñir. No lo tomes con leche, té o antiácidos. Guardalo lejos de los niños: el hierro de más es peligroso para ellos." },
  // 683
  { nombre: "Dixi 35 x 21 Tab.", nota: "Dixi 35, tabletas de ciproterona 2 mg y etinilestradiol, de Abbott. Caja de 21.\nPara el acné, la piel grasa y el exceso de vello en la mujer; también evita el embarazo.\nNo se toma junto con otro anticonceptivo. Aumenta el riesgo de coágulos, más si fumás. Solo con receta." },
  // 684
  { nombre: "Endial x 20 Comp.", nota: "Endial 1 mg, comprimidos de cinitaprida, de Roemmers. Caja de 20.\nAyuda a vaciar el estómago: para el reflujo, la acidez y la digestión lenta.\nSolo con indicación médica." },
  // 687
  { nombre: "Gastroflux x 30 Tab", nota: "Gastroflux 10 mg, comprimidos de domperidona, de Laprin-Eurofarma. Caja de 30.\nPara las náuseas, los vómitos y la sensación de llenura.\nSe toma antes de las comidas y por pocos días. Con problemas del corazón, consultá antes." },
  // 688
  { nombre: "Gynflu D x 4 Tab", nota: "Gynflu D, de Abbott, caja de 4 tabletas: fluconazol (antimicótico) y secnidazol (antiparasitario).\nPara las infecciones vaginales mixtas, por hongos y por parásitos o bacterias.\nNo tomes alcohol durante el tratamiento ni unos días después. No se usa en el embarazo. Solo con receta." },
  // 689
  { nombre: "Hiperfib 100mg x 30 Tab", nota: "Hiperfib 100 mg, tabletas de ciprofibrato, de Pharmedic. Caja de 30.\nBaja los triglicéridos y el colesterol, junto con la dieta y el ejercicio.\nAvisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  // 690
  { nombre: "Intrafer F-800 x 30 Cap.", nota: "Intrafer F-800, cápsulas de Unipharm con hierro 30 mg, ácido fólico 800 mcg y vitamina B12 8 mcg. Caja de 30.\nPara prevenir y tratar la anemia por falta de hierro.\nPuede oscurecer las heces y estreñir. No lo tomes con leche, té o antiácidos. Guardalo lejos de los niños: el hierro de más es peligroso para ellos." },
  // 691
  { nombre: "Jardianz 25mg x 30 Tab", nota: "Jardianz 25 mg, tabletas de empagliflozina, de Boehringer Ingelheim. Caja de 30.\nPara la diabetes tipo 2; también se usa en la insuficiencia del corazón y en la enfermedad de los riñones.\nTomá bastante agua. Puede dar infecciones de orina y hongos en los genitales. Solo con receta." },
  // 693
  { nombre: "Liposan Plus 20/10 x 30 Tab", nota: "Liposan Plus 20/10, comprimidos de atorvastatina 20 mg y ezetimiba 10 mg, de Rooster. Caja de 30.\nBaja el colesterol malo (LDL), junto con la dieta y el ejercicio.\nNo se usa en el embarazo. Avisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  // 695
  { nombre: "Mia 20 x 28 Tab.", nota: "Mia 20, anticonceptivo oral de Abbott con drospirenona 3 mg y etinilestradiol 0,02 mg. Caja de 28.\nEvita el embarazo.\nSe toma todos los días a la misma hora. Aumenta el riesgo de coágulos, más si fumás. Solo con receta." },
  // 696
  { nombre: "Miccil x 20 Comp.", nota: "Miccil 1 mg, comprimidos de bumetanida, de Senosiain. Caja de 20.\nDiurético fuerte para la hinchazón por retención de líquidos (del corazón, el hígado o los riñones).\nHace orinar mucho y puede bajar el potasio. Solo con receta y control médico." },
  // 697
  { nombre: "Minot x 10 Cap", nota: "Minot 100 mg, cápsulas de minociclina, de Roemmers. Caja de 10.\nAntibiótico para el acné y otras infecciones por bacterias.\nPuede marear y hacerte sensible al sol. No se da a menores de 8 años ni en el embarazo. Solo con receta." },
  // 698
  { nombre: "Muksolve Comp. 120ml", nota: "Muksolve Compuesto, de Henie, frasco de 120 ml: ambroxol 7,5 mg y clenbuterol 0,01 mg por 5 ml.\nPara la tos con flema y el pecho apretado, como en la bronquitis.\nPuede dar temblor o palpitaciones. Solo con indicación médica." },
  // 699
  { nombre: "Muvett S x 21 Tab.", nota: "Muvett S, tabletas de trimebutina 200 mg y simeticona 120 mg, de Procaps. Caja de 21.\nPara el colon irritable: dolor, cólicos, gases y estómago inflado.\nSolo con indicación médica." },
  // 700
  { nombre: "Nasec D x 10 Tab.", nota: "Nasec D, tabletas de loratadina 5 mg y fenilefrina 10 mg, de MC. Caja de 10.\nAlivia la alergia con nariz tapada: estornudos, moquera y picazón de nariz y ojos.\nNo lo tomes con glaucoma ni si tomás antidepresivos IMAO. Con presión alta o problemas de próstata, consultá antes." },
  // 701
  { nombre: "Nikzon x 90 Tab.", nota: "Nikzon, tabletas masticables de Genomma con ruscogeninas (del rusco), vitamina C y Lactobacillus sporogenes. Caja de 90.\nPara las molestias de las hemorroides.\nSi hay sangrado o no mejora, consultá a tu médico." },
  // 702
  { nombre: "Nocetan x 30 Tab.", nota: "Nocetan 800 mg, tabletas de piracetam, de Karnel. Caja de 30.\nSe usa como apoyo de la memoria, el aprendizaje y el sistema nervioso.\nSolo con indicación médica." },
  // 705
  { nombre: "Oxivasc x 30 Tab.", nota: "Oxivasc 10 mg, tabletas de flunarizina, de PMB Pharma. Caja de 30.\nPara prevenir la migraña y para el mareo (vértigo).\nDa sueño y puede abrir el apetito. Con depresión o Parkinson, consultá antes. Solo con receta." },
  // 707
  { nombre: "Passiflora x 30 Tab.", nota: "Pasiflora, tabletas de Lancasco con extractos de pasiflora, lechuga, valeriana y tilo. Caja de 30.\nCalmante de origen natural para los nervios y la ansiedad leve, y para ayudar a dormir.\nDa sueño: no manejes ni lo tomes con alcohol o pastillas para dormir." },
  // 708
  { nombre: "Pentoxifilina 400mg x 30 Tab.", nota: "Pentoxifilina 400 mg, tabletas. Caja de 30.\nMejora la circulación de la sangre en las piernas: para el dolor al caminar por mala circulación.\nSe toma con comida. No se usa si tuviste hace poco un derrame o un sangrado. Solo con receta." },
  // 709
  { nombre: "Perenterol x 10 Cap.", nota: "Perenterol 250 mg, cápsulas de Saccharomyces boulardii (un probiótico), de Biocodex. Caja de 10.\nPara la diarrea, también la que dan los antibióticos; ayuda a reponer la flora del intestino.\nLa cápsula se puede abrir y mezclar con agua o comida fría, nunca caliente." },
  // 712
  { nombre: "Pharmaton Geriatric x 30 Cap.", nota: "Pharmaton Geriatric, cápsulas de Boehringer Ingelheim con ginseng, vitaminas, minerales, lecitina y DMAE. Frasco de 30.\nSuplemento para el cansancio y la falta de energía en adultos mayores." },
  // 714
  { nombre: "Plaquinol x 30 Tab.", nota: "Plaquinol 400 mg, tabletas de hidroxicloroquina, de Sanofi. Caja de 30.\nPara la artritis reumatoide y el lupus.\nDurante el tratamiento hay que hacerse controles de la vista con el oftalmólogo. Solo con receta." },
  // 715
  { nombre: "Prostamol x 30 Cap", nota: "Prostamol, cápsulas de Serenoa repens (palma enana americana), de Menarini. Caja de 30.\nPara las molestias de la próstata agrandada, como orinar seguido o de noche.\nLos síntomas de la próstata los tiene que revisar un médico antes." },
  // 716
  { nombre: "Reumetan x 30 Cap.", nota: "Reumetan, cápsulas de indometacina 25 mg con hidróxido de aluminio y de magnesio, de Mediproducts. Caja de 30.\nAntiinflamatorio para la artritis y el dolor con inflamación de las articulaciones.\nSe toma con comida. No se usa con úlcera del estómago ni en el embarazo. Solo con indicación médica." },
  // 717
  { nombre: "Rivotril 2mg x 30 Tab.", nota: "Rivotril 2 mg, tabletas de clonazepam, de Roche. Caja de 30.\nPara las convulsiones (epilepsia) y los ataques de pánico.\nEs un medicamento controlado: se entrega con receta original. Da sueño y puede crear dependencia: no lo tomes con alcohol ni lo dejes de golpe." },
  // 718
  { nombre: "Ruparius x 10 Tab.", nota: "Ruparius 10 mg, tabletas de rupatadina, de Andifar. Caja de 10.\nAntialérgico para la rinitis alérgica y las ronchas (urticaria).\nPuede dar sueño. No lo tomes con jugo de toronja." },
  // 719
  { nombre: "Sartax Olmesartan 40mg x 14 Tab", nota: "Sartax, tabletas de olmesartán 40 mg, de Xaikus. Caja de 14.\nPara la presión alta.\nNo se usa en el embarazo: puede dañar al bebé. Puede marear al levantarse. Solo con receta." },
  // 722
  { nombre: "Spasmoctyl 40mg x 20 Tab.", nota: "Spasmoctyl 40 mg, tabletas de bromuro de otilonio, de Menarini. Caja de 20.\nCalma los cólicos y espasmos del intestino, como en el colon irritable.\nSolo con indicación médica. Con glaucoma o problemas de próstata, consultá antes." },
  // 724
  { nombre: "Terfamex 30mg x 30 Cap.", nota: "Terfamex 30 mg, cápsulas de fentermina, de Medix. Caja de 30.\nPara bajar de peso en la obesidad, por pocas semanas y junto con dieta y ejercicio.\nEs un medicamento controlado: se entrega con receta original. No se usa con presión alta, problemas del corazón, glaucoma ni en el embarazo." },
  // 726
  { nombre: "Venosmil x 60 Cap.", nota: "Venosmil 200 mg, cápsulas de hidrosmina, de Faes Farma. Caja de 60.\nPara la mala circulación de las venas: piernas pesadas, dolor e hinchazón.\nSi las piernas se hinchan de golpe o duelen mucho, consultá enseguida." },
  // 727
  { nombre: "Veriux Jet 50mg x 2 Tab", nota: "Veriux Jet 50 mg, tabletas de sildenafil, de Xaikus. Caja de 2.\nPara la disfunción eréctil: ayuda a lograr y mantener la erección cuando hay estímulo sexual. Se toma 1 hora antes, y no más de una vez al día.\nNo lo tomes si usás nitratos para el corazón, como la nitroglicerina: la presión puede bajar de forma peligrosa. Si la erección dura más de 4 horas, buscá atención médica enseguida. Consultá a tu médico antes de usarlo." },
  // 730
  { nombre: "Acivirex Jbe 100ml", nota: "Acivirex suspensión, aciclovir 200 mg por 5 ml, de Mediproducts, frasco de 100 ml.\nAntiviral para la varicela, el herpes y la culebrilla.\nEmpezá apenas aparezcan las ampollas y tomá bastante agua. Solo con receta." },
  // 731
  { nombre: "Acrotussin D Jbe 120ml", nota: "Acrotussin D jarabe, de Acromax, frasco de 120 ml: dextrometorfano 15 mg, carbinoxamina 4 mg y fenilefrina 5 mg por 5 ml.\nPara la tos seca con nariz tapada y moquera del resfriado.\nDa sueño. No se da a niños pequeños sin indicación médica. Con presión alta, consultá antes." },
  // 732
  { nombre: "Alergil Jbe 120ml", nota: "Alergil jarabe, difenhidramina 12,5 mg por 5 ml, de Finlay, frasco de 120 ml.\nAntialérgico para la picazón, las ronchas, los estornudos y la moquera.\nDa sueño: no manejes. En niños pequeños, solo con indicación médica." },
  // 733
  { nombre: "Amoxicilina MK 250mg Susp. 100 ml", nota: "Amoxicilina MK 250 mg por 5 ml, suspensión, frasco de 100 ml.\nAntibiótico de la familia de la penicilina para infecciones por bacterias: oído, garganta, vías respiratorias, vías urinarias y piel.\nNo la uses si sos alérgico a la penicilina. Ya preparada se guarda en la refrigeradora y se bota a los 14 días. Solo con receta." },
  // 734
  { nombre: "Andilisyn Jbe 120ml", nota: "Andilisyn elixir, homatropina 2,5 mg por 5 ml, de Andifar, frasco de 120 ml.\nCalma los cólicos y espasmos del estómago y el intestino.\nCon glaucoma o problemas de próstata, consultá antes. Solo con indicación médica." },
  // 739
  { nombre: "Corinex Jbe 120ml", nota: "Corinex jarabe, de Corinfar, frasco de 120 ml: dextrometorfano 15 mg, difenhidramina 12,5 mg y mentol.\nCalma la tos seca y la irritación de la garganta.\nDa sueño. No se da a niños pequeños sin indicación médica ni junto con otros medicamentos para la tos." },
  // 743
  { nombre: "Drenalax Jbe 240ml", nota: "Drenalax jarabe, lactulosa, de Pharmaetica, frasco de 240 ml.\nLaxante suave para el estreñimiento.\nPuede tardar 1 o 2 días en hacer efecto y al principio da gases. Si usás laxantes más de una semana, consultá." },
  // 744
  { nombre: "Emulsion Scott Naranja 200ml.", nota: "Emulsión Scott sabor naranja, aceite de hígado de bacalao con vitaminas A y D, frasco de 200 ml.\nSuplemento para el crecimiento y las defensas de los niños.\nAgitala antes de usar." },
  // 745
  { nombre: "Etimox Bronq. Susp. 100ml", nota: "Etimox Bronquial, suspensión de amoxicilina 250 mg y ambroxol 15 mg por 5 ml, de Pharmaetica, frasco de 100 ml.\nAntibiótico con mucolítico para infecciones respiratorias por bacterias con flema.\nNo la uses si sos alérgico a la penicilina. Terminá el tratamiento aunque te sientas mejor. Solo con receta." },
  // 747
  { nombre: "Flemoxol Jbe 120ml", nota: "Flemoxol jarabe, ambroxol, de Benessi, frasco de 120 ml.\nAfloja la flema y ayuda a sacarla: para la tos con flema y la bronquitis.\nTomá bastante líquido." },
  // 748
  { nombre: "Fludil Jbe 120ml", nota: "Fludil jarabe, de Newport, frasco de 120 ml: dextrometorfano 10 mg y guaifenesina 100 mg.\nPara la tos con flema que molesta: afloja la flema y calma la tos.\nNo se da a niños pequeños sin indicación médica ni junto con otros medicamentos para la tos." },
  // 751
  { nombre: "Gastroflux 100ml Susp.", nota: "Gastroflux suspensión, domperidona 1 mg por ml, de Laprin-Eurofarma, frasco de 100 ml.\nPara las náuseas, los vómitos y la sensación de llenura.\nEn niños la dosis va según el peso: preguntá antes. Se usa por pocos días. Con problemas del corazón, consultá." },
  // 752
  { nombre: "Gelosan Susp. 240 ml", nota: "Gelosan suspensión, de Andifar, frasco de 240 ml: hidróxido de magnesio, hidróxido de aluminio y simeticona.\nAntiácido para la acidez, el ardor de estómago y los gases.\nDejá 2 horas entre este y otros medicamentos, porque les quita efecto. Con enfermedad de los riñones, consultá antes." },
  // 753
  { nombre: "Hapenz - E Jbe 120ml", nota: "Hapenz-E jarabe, de Ultimate de Honduras, frasco de 120 ml: hierbas ayurvédicas como trikatu, hinojo, amla, bacopa, galanga y ashwagandha.\nSuplemento natural para abrir el apetito." },
  // 754
  { nombre: "Hedralix Jbe 120ml", nota: "Hedralix jarabe, extracto de hiedra 35 mg por 5 ml, de Infasa, frasco de 120 ml.\nPara la tos con flema: ayuda a aflojarla y a sacarla.\nEn niños menores de 2 años, solo con indicación médica." },
  // 755
  { nombre: "Hierrovit Jbe 180ml", nota: "Hierro Vit, jarabe de hierro (citrato férrico amónico) con vitaminas B5, B6 y B12, de Quimifar, frasco de 180 ml.\nPara la anemia por falta de hierro.\nLleva alcohol. Puede oscurecer las heces y estreñir. No lo tomes con leche, té o antiácidos. Guardalo lejos de los niños: el hierro de más es peligroso para ellos." },
  // 756
  { nombre: "IRS Jbe 120ml", nota: "IRS jarabe, de Infasa, frasco de 120 ml: acetaminofén 120 mg, fenilefrina 5 mg y bromfeniramina 2 mg.\nPara la fiebre, el malestar y la nariz tapada de la gripe y el resfriado.\nDa sueño. No lo tomes con otros productos que lleven acetaminofén. En niños, la dosis va según el peso." },
  // 758
  { nombre: "Levopront Jbe 120ml", nota: "Levopront jarabe, levodropropizina, de Armstrong, frasco de 120 ml.\nCalma la tos seca, la que no saca flema.\nNo se da a menores de 2 años ni en el embarazo." },
  // 761
  { nombre: "Metoclon Jbe 60ml", nota: "Metoclon jarabe, metoclopramida, de MC, frasco de 60 ml.\nPara las náuseas y los vómitos.\nNo se usa más tiempo del indicado: puede dar movimientos que no se controlan. En niños, solo con indicación médica." },
  // 762
  { nombre: "Mucosolvan Jbe 120ml", nota: "Mucosolvan jarabe, ambroxol 15 mg por 5 ml, de Boehringer Ingelheim, frasco de 120 ml.\nAfloja la flema y ayuda a sacarla: para la tos con flema y la bronquitis.\nTomá bastante líquido." },
  // 763
  { nombre: "Muksolve Jbe 120ml", nota: "Muksolve Expectorante, ambroxol 15 mg por 5 ml, de Henie, frasco de 120 ml.\nAfloja la flema y ayuda a sacarla: para la tos con flema y la bronquitis.\nTomá bastante líquido." },
  // 764
  { nombre: "Nubac Susp. 100ml", nota: "Nubac suspensión, eritromicina, de MC, frasco de 100 ml.\nAntibiótico para infecciones de las vías respiratorias, la garganta y la piel; sirve a quien es alérgico a la penicilina.\nTerminá el tratamiento aunque te sientas mejor. Solo con receta." },
  // 766
  { nombre: "Piperazina Jbe. 120 ml", nota: "Piperazina jarabe, frasco de 120 ml.\nAntiparasitario para las lombrices intestinales (áscaris) y los oxiuros.\nEn niños la dosis va según el peso: preguntá antes. Lo mejor es tratar a toda la familia a la vez." },
  // 770
  { nombre: "Sinofludes Jbe 120ml", nota: "Sinofludes jarabe, de Corinfar, frasco de 120 ml: acetaminofén, clorfeniramina y fenilefrina.\nPara la fiebre, el malestar y la nariz tapada de la gripe y el resfriado.\nDa sueño. No lo tomes con otros productos que lleven acetaminofén. En niños, la dosis va según el peso." },
  // 771
  { nombre: "Sorbecid O Susp 200ml", nota: "Sorbecid-O suspensión, de Ultimate de Honduras, frasco de 200 ml: ácido algínico, hidróxido de aluminio, trisilicato e hidróxido de magnesio y simeticona.\nAntiácido para la acidez, el reflujo y los gases.\nDejá 2 horas entre este y otros medicamentos, porque les quita efecto. Con enfermedad de los riñones, consultá antes." },
  // 773
  { nombre: "Tricalfos B12 Susp 240ml", nota: "Tricalfos B12, suspensión de Henie, frasco de 240 ml: fosfato tricálcico (calcio y fósforo), fluoruro de sodio, vitamina B12 y vitamina D.\nSuplemento de calcio para el crecimiento de los niños, el embarazo y los huesos.\nAgitalo antes de usar." },
  // 774
  { nombre: "Zitromicin 900mg Susp.", nota: "Zitromicin, azitromicina 200 mg por 5 ml en polvo para suspensión, frasco de 900 mg, de PMB Pharma.\nAntibiótico para infecciones por bacterias de las vías respiratorias, el oído, la garganta y la piel.\nSe toma una vez al día, por pocos días: terminá el tratamiento aunque te sientas mejor. Solo con receta." },
  // 776
  { nombre: "Alergil Triple Crema 20G.", nota: "Alergil Triple Acción, crema de gentamicina, clotrimazol y betametasona, de Finlay, tubo de 20 g.\nUne un corticoide, un antimicótico y un antibiótico: para inflamaciones de la piel con infección por hongos o bacterias.\nEs de uso externo. Usala solo por el tiempo que te indique tu médico: el corticoide usado de más adelgaza la piel." },
  // 782
  { nombre: "Betametasona Calox Crema 15G.", nota: "Betametasona en crema, de laboratorios Calox, tubo de 15 g.\nCorticoide para la piel: alivia la inflamación, el enrojecimiento y la picazón de la dermatitis y otras alergias de la piel.\nEs de uso externo. No se pone en la cara ni se usa mucho tiempo sin indicación médica: adelgaza la piel." },
  // 784
  { nombre: "Canesten Crema Vag 6 aplic.", nota: "Canesten V6, crema vaginal de clotrimazol al 1 %, de Bayer, tubo de 35 g con aplicador.\nPara la infección vaginal por hongos (candidiasis): picazón, ardor y flujo blanco.\nSe pone de noche, 6 noches seguidas. Si es la primera vez o no mejora, consultá." },
  // 788
  { nombre: "Diclofenac ASOL Gel 30G.", nota: "Diclofenaco en gel, genérico de ASOL, tubo de 30 g.\nAntiinflamatorio de uso externo para el dolor de las articulaciones y los golpes.\nNo se pone en heridas ni en piel irritada, ni se tapa con vendas o calor. Si en 7 días no mejora, consultá." },
  // 789
  { nombre: "Doxiproct Plus Pomada 20G.", nota: "Doxiproct Plus, pomada rectal de OM, tubo de 20 g: dobesilato de calcio, dexametasona y lidocaína.\nPara las hemorroides: baja la inflamación, el dolor y la picazón.\nUsala por pocos días, como te indique tu médico. No se usa en el embarazo." },
  // 790
  { nombre: "Enantyum Gel 30G.", nota: "Enantyum gel, dexketoprofeno al 1,25 %, de Menarini, tubo de 30 g.\nAntiinflamatorio de uso externo para el dolor de músculos y articulaciones, golpes y torceduras.\nNo se pone en heridas. Evitá el sol en la zona durante el tratamiento y dos semanas después." },
  // 792
  { nombre: "Etimycin BC Crema 15G.", nota: "Etimycin-BC, crema de betametasona, ácido fusídico y clotrimazol, de PMB Pharma, tubo de 15 g.\nUne un corticoide, un antimicótico y un antibiótico: para inflamaciones de la piel con infección por hongos o bacterias.\nEs de uso externo. Usala solo por el tiempo que te indique tu médico: el corticoide usado de más adelgaza la piel." },
  // 796
  { nombre: "Iruxol Crema 15G.", nota: "Iruxol, ungüento de colagenasa con cloranfenicol, de Abbott, tubo de 15 g.\nLimpia las heridas y úlceras que tienen tejido muerto, para que puedan sanar.\nSe pone sobre la herida limpia, una o dos veces al día, como te indique tu médico." },
  // 797
  { nombre: "Kemicol Crema 30G.", nota: "Kemicol crema, ketoconazol al 2 %, de Karnel, tubo de 30 g.\nAntimicótico para los hongos de la piel: tiña, pie de atleta y manchas por hongos.\nEs de uso externo. Usala el tiempo indicado aunque mejore antes." },
  // 798
  { nombre: "Lassar Crema 120G.", nota: "Crema Lassar, de óxido de zinc al 25 % con lanolina, de Lafco, pote de 120 g.\nProtege la piel irritada: rozaduras, la del pañal y la dermatitis.\nEs de uso externo. Se pone una capa sobre la piel limpia y seca." },
  // 799
  { nombre: "Neobol Crema 30g", nota: "Neobol crema, de Unipharm, tubo de 30 g: neomicina (antibiótico) y clostebol (cicatrizante).\nAyuda a cicatrizar y a prevenir la infección en quemaduras, raspones, heridas y úlceras de la piel.\nEs de uso externo. Si irrita o salen ronchas, dejala y consultá." },
  // 808
  { nombre: "Voltaren Gel 20G.", nota: "Voltaren Emulgel, gel de diclofenaco, tubo de 20 g.\nAntiinflamatorio de uso externo para el dolor de músculos y articulaciones, golpes y torceduras.\nNo se pone en heridas ni en piel irritada, ni se tapa con vendas o calor. Si en 7 días no mejora, consultá." },
  // 832
  { nombre: "Ceftriaxona ASOL 1G. x 1 Vial", nota: "Ceftriaxona 1 g inyectable, genérico de ASOL. Un vial.\nAntibiótico para infecciones fuertes por bacterias.\nSe aplica en el músculo o en la vena, la aplica un profesional y solo con indicación médica. Avisá si sos alérgico a la penicilina o a otros antibióticos." },
  // 833
  { nombre: "Depoprovera x 1 Vial", nota: "Depo-Provera, inyección de medroxiprogesterona 150 mg, de Pfizer.\nAnticonceptivo inyectable: una inyección cada 3 meses, en el músculo.\nUsada por mucho tiempo puede bajar el calcio de los huesos. No protege de las infecciones de transmisión sexual. Solo con indicación médica." },
  // 835
  { nombre: "Diclosona x 1 Amp.", nota: "Diclosona, de Paill: una ampolla de dexametasona 4 mg y otra de diclofenaco potásico 75 mg, con jeringa.\nCorticoide con antiinflamatorio para el dolor y la inflamación fuertes, como en golpes o crisis de dolor muscular.\nSe aplica en el músculo, la aplica un profesional y solo con indicación médica. No se usa con úlcera del estómago." },
  // 836
  { nombre: "Dipronova 2ml x 1 Amp.", nota: "Dipronova, inyección de betametasona (fosfato 2 mg y dipropionato 5 mg por ml), de Unipharm. Ampolla de 2 ml.\nCorticoide inyectable para inflamaciones y alergias que responden a los corticoides.\nSe aplica en el músculo, la aplica un profesional y solo con indicación médica. Con diabetes, puede subir el azúcar." },
  // 837
  { nombre: "Doloneuraxin x 1 Amp.", nota: "Dolo-Neuraxin inyectable, de Paill: metamizol (dipirona) con vitaminas B1, B6 y B12. Ampolla con jeringa.\nPara el dolor fuerte con inflamación de los nervios, como el lumbago o la ciática.\nSe aplica en el músculo, la aplica un profesional y solo con indicación médica. No se usa en el embarazo." },
];
