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
 * pedido del usuario (notas-propuestas-lote-10.xlsx). Los lotes 11 y 12
 * siguen por ventas desde el puesto 838 (notas-propuestas-lote-11.xlsx y -12).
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
  // Lote 11 (16 de octubre de 2026): por ventas, puestos 838 a 1029 de
  // productos-farmacia-san-karlos.xlsx, pedido del usuario ("Sube 200 descripciones de
  // productos"). La fuente de cada una, en notas-propuestas-lote-11.xlsx.
  // 838
  { nombre: "Dramanyl x 1 Amp.", nota: "Dramanyl, ampolla de dimenhidrinato 50 mg con jeringa, de Paill.\nPara las náuseas, los vómitos y el mareo.\nDa sueño. Se aplica en el músculo, la aplica un profesional y solo con indicación médica." },
  // 839
  { nombre: "Enterogermina Plus x 5 Ampollas", nota: "Enterogermina Plus, ampollas bebibles de esporas de Bacillus clausii (4.000 millones por ampolla), de Sanofi. Caja de 5.\nProbiótico para la diarrea, también la que dan los antibióticos; ayuda a reponer la flora del intestino.\nSe toma directo o mezclado con agua, leche o jugo." },
  // 840
  { nombre: "Gentamicina 160mg x 1 Vial Uni.", nota: "Gentamicina 160 mg inyectable, por vial.\nAntibiótico para infecciones graves por bacterias. Se aplica en el músculo o en la vena, la aplica un profesional y solo con indicación médica.\nPuede dañar los riñones y el oído: avisá si tenés mareos, zumbidos o pérdida de audición. En el embarazo puede dañar al bebé." },
  // 842
  { nombre: "Inflacor 4mg x 1 Amp.", nota: "Inflacor, ampolla de betametasona 4 mg por ml, de Chalver.\nCorticoide inyectable para inflamaciones, alergias fuertes y problemas de la piel como la dermatitis.\nSe aplica en el músculo o en la vena, la aplica un profesional y solo con indicación médica. Con diabetes, puede subir el azúcar." },
  // 843
  { nombre: "Mesi 3 x 1 Ampolla", nota: "Mesi 3, inyección de medroxiprogesterona 150 mg, de Piersan.\nAnticonceptivo inyectable: una inyección cada 3 meses, en el músculo.\nUsada por mucho tiempo puede bajar el calcio de los huesos. No protege de las infecciones de transmisión sexual. Solo con indicación médica." },
  // 847
  { nombre: "Rocefor 1G. I.V. x 1 Vial", nota: "Rocefort 1 g, vial de ceftriaxona para inyección en la vena o el músculo, de Vijosa.\nAntibiótico para infecciones fuertes por bacterias.\nLa aplica un profesional y solo con indicación médica. Avisá si sos alérgico a la penicilina o a otros antibióticos." },
  // 848
  { nombre: "Somazina 500mg x 5 Amp.", nota: "Somazina 500 mg, ampollas de citicolina, de Ferrer. Caja de 5.\nSe usa en problemas del cerebro y la memoria, como después de un derrame o de un golpe en la cabeza.\nSe aplica en el músculo o en la vena, la aplica un profesional y solo con indicación médica." },
  // 849
  { nombre: "UltraDoceplex x 1 Amp.", nota: "Ultra Doceplex B15, ampolla inyectable de Vijosa con vitaminas B1, B6, B12 (10.000 mcg) y B15.\nRefuerzo de vitaminas del complejo B para el cansancio, el agotamiento y la falta de vitaminas.\nSe aplica en el músculo, la aplica un profesional y solo con indicación médica." },
  // 851
  { nombre: "Acetan Gotas 20ml.", nota: "Acetan gotas sabor fresa, acetaminofén 100 mg por ml, de MC, frasco de 20 ml.\nPara la fiebre y el dolor en bebés y niños.\nLa dosis va según el peso del niño: preguntá antes. No lo des con otros productos que lleven acetaminofén." },
  // 852
  { nombre: "Cebion Gotas 30ml", nota: "Cebion gotas sabor fresa, vitamina C 100 mg por ml, de Merck, frasco de 30 ml.\nSuplemento de vitamina C para los niños: ayuda a las defensas.\nSe da con un poco de agua o jugo." },
  // 853
  { nombre: "Ciriax Gotas 5ml", nota: "Ciriax, gotas para el oído de Megalabs, frasco de 5 ml: ciprofloxacina (antibiótico) e hidrocortisona (corticoide).\nPara la infección del oído externo con dolor e inflamación.\nSolo con indicación médica. Antes de ponerlas, calentá el frasco en la mano para que no maree." },
  // 855
  { nombre: "Diglet Gotas 15ml", nota: "Diglet gotas pediátricas, vitamina D3 200 UI, de Mefasa, frasco de 15 ml.\nSuplemento de vitamina D para bebés y niños: ayuda a los huesos.\nNo des más de lo indicado." },
  // 856
  { nombre: "Ferkel TF Gotas 30ml", nota: "Ferkel TF, gotas de hierro para bebés y niños, de Infasa, frasco de 30 ml.\nPara prevenir y tratar la anemia por falta de hierro.\nPuede oscurecer las heces y estreñir. No lo tomes con leche, té o antiácidos. Guardalo lejos de los niños: el hierro de más es peligroso para ellos." },
  // 857
  { nombre: "Hicet Gotas 10ml", nota: "Hicet gotas, cetirizina, de Med Pharma, frasco de 10 ml.\nAntialérgico para la rinitis alérgica (estornudos, moquera, picazón de nariz y ojos) y las ronchas en niños.\nLa dosis va según la edad: preguntá antes. Puede dar un poco de sueño." },
  // 858
  { nombre: "Meticel Gotas 10ml", nota: "Meticel oftálmico, gotas de hipromelosa al 0,5 %, de Sophia, frasco de 10 ml.\nLágrimas artificiales para el ojo seco, cansado o irritado.\nSe pone 1 o 2 gotas cuando haga falta." },
  // 864
  { nombre: "Algodon Bolita Bolsa x 100", nota: "Bolitas de algodón, bolsa de 100.\nPara curaciones, limpiar la piel y aplicar antisépticos.\nSe vende por bolsa." },
  // 865
  { nombre: "Cateter # 16 Gris", nota: "Catéter intravenoso calibre 16, color gris, por unidad.\nPara canalizar una vena y poner sueros o medicamentos; lo coloca un profesional de la salud.\nEs estéril y de un solo uso." },
  // 866
  { nombre: "Cateter # 18 Verde", nota: "Catéter intravenoso calibre 18, color verde, por unidad.\nPara canalizar una vena y poner sueros o medicamentos; lo coloca un profesional de la salud.\nEs estéril y de un solo uso." },
  // 867
  { nombre: "Cateter # 22 Celeste", nota: "Catéter intravenoso calibre 22, color celeste, por unidad.\nPara canalizar una vena y poner sueros o medicamentos; lo coloca un profesional de la salud.\nEs estéril y de un solo uso." },
  // 868
  { nombre: "Guante Esteril # 7.50", nota: "Guante quirúrgico estéril, talla 7½.\nPara curaciones y procedimientos que necesitan material estéril.\nSe vende por par." },
  // 869
  { nombre: "Guantes \"S\" x 50 Pares", nota: "Caja de 50 pares de guantes de examen, talla S (pequeña).\nPara hacer curaciones, limpiar o atender a alguien sin tocar directo la piel o los fluidos.\nSi tenés alergia al látex, preguntá de qué material son." },
  // 872
  { nombre: "Sonda Foley Solf # 22", nota: "Sonda Foley de 2 vías, calibre 22 French, por unidad.\nPara sacar la orina de la vejiga; la coloca un profesional de la salud.\nEs estéril y de un solo uso." },
  // 873
  { nombre: "Termometro Digital x 1", nota: "Termómetro digital, por unidad.\nMide la temperatura en la boca, debajo del brazo o en el recto, y avisa con un pitido cuando termina.\nLimpialo con alcohol antes y después de usarlo." },
  // 882
  { nombre: "Senosian Bebe Caja x 10", nota: "Supositorios de glicerina para bebé, de Senosiain. Caja de 10.\nPara el estreñimiento de vez en cuando en bebés y niños chicos.\nSi el estreñimiento sigue, consultá al pediatra." },
  // 883
  { nombre: "Tosan Infantil Jbe 120ml", nota: "Tosan Infantil jarabe, de Infarma, frasco de 120 ml: dextrometorfano, guaifenesina y clorfeniramina.\nPara la tos de los niños, con o sin flema, en el resfriado.\nDa sueño. La dosis va según la edad: en menores de 6 años, solo con indicación médica." },
  // 884
  { nombre: "Contumax x 15 Sobres", nota: "Contumax, polvo para solución oral de polietilenglicol 17 g, de Asofarma. Caja de 15 sobres.\nLaxante para el estreñimiento: ablanda las heces.\nSe disuelve en un vaso de agua o jugo. Puede tardar de 1 a 3 días en hacer efecto." },
  // 886
  { nombre: "Fosfocil GU 3G x 1 Sobre", nota: "Fosfocil G.U. 3 g, sobre de fosfomicina en granulado, de Senosiain.\nAntibiótico para la infección de orina (cistitis): con un solo sobre suele alcanzar.\nSe disuelve en agua y se toma con el estómago vacío, mejor de noche. Solo con receta." },
  // 887
  { nombre: "Mebendamin x 1 Sobre", nota: "Mebendamin, sobre de mebendazol 100 mg, de Unipharm.\nAntiparasitario para las lombrices y otros parásitos intestinales.\nLa dosis la indica el médico. No se usa en el embarazo." },
  // 888
  { nombre: "Menaxol 200 x 10 Sobres", nota: "Menaxol 200, sobres de acetilcisteína 200 mg en granulado, de Menarini. Caja de 10.\nAfloja la flema y ayuda a sacarla: para la bronquitis y otros problemas de los bronquios con flema.\nSe disuelve en agua. No se da a menores de 2 años." },
  // 889
  { nombre: "Multiflora 1G x 14 Sobres", nota: "Multiflora, sobres de probióticos (Lactobacillus rhamnosus y otros), de Roemmers. Caja de 14.\nPara la diarrea y para reponer la flora del intestino, por ejemplo durante un tratamiento con antibióticos.\nSe mezcla con agua o comida fría, nunca caliente." },
  // 890
  { nombre: "Sucramal x 30 Sobres", nota: "Sucramal, sucralfato 1 g en granulado, de Menarini. Caja de 30 sobres.\nForma una capa que protege el estómago: para la gastritis y las úlceras.\nSe toma con el estómago vacío. Puede estreñir. Dejá 2 horas entre este y otros medicamentos." },
  // 892
  { nombre: "Anginovag Spray 10ml", nota: "Anginovag, spray para la garganta de Ferrer, frasco de 10 ml: enoxolona, decualinio, tirotricina, hidrocortisona y lidocaína.\nPara el dolor y la inflamación de la garganta y la boca: faringitis, amigdalitis, aftas.\nSe rocía en la garganta varias veces al día. Si en unos días no mejora o hay fiebre alta, consultá." },
  // 893
  { nombre: "Mometasona AQ Spray 10G. Niño", nota: "Mometasona AQ infantil, spray nasal de mometasona para niños, frasco de 10 g, de MC.\nCorticoide para la rinitis alérgica: nariz tapada, estornudos y moquera.\nUsalo todos los días como te indiquen: el efecto completo llega en unos días." },
  // 909
  { nombre: "Omega 3 Bote x 100 Cap", nota: "Omega 3, cápsulas de aceite de pescado, de Vesa, bote de 100.\nSuplemento de ácidos grasos omega 3 (EPA y DHA), que ayudan al corazón y a bajar los triglicéridos.\nSi tomás anticoagulantes, consultá antes." },
  // 910
  { nombre: "Vitamina \"E\" Bote x 50 Cap", nota: "Vitamina E 400 UI, cápsulas de Procaps, frasco de 50.\nSuplemento de vitamina E, un antioxidante.\nSi tomás anticoagulantes, consultá antes: la vitamina E en dosis altas puede aumentar el sangrado." },
  // 913
  { nombre: "Andivagil Duo x 7 Ovulos", nota: "Andi-Vagil Duo, óvulos de miconazol 200 mg y metronidazol 750 mg, de Andifar. Caja de 7.\nPara las infecciones vaginales por hongos y por bacterias o tricomonas.\nSe pone de noche, en lo profundo de la vagina. No tomes alcohol durante el tratamiento ni unos días después (por el metronidazol). Solo con indicación médica." },
  // 914
  { nombre: "ILana x 1 Ovulo", nota: "Ilana 600 mg, óvulo de isoconazol, de Procaps.\nAntimicótico para la infección vaginal por hongos (candidiasis), con un solo óvulo.\nSe pone de noche, en lo profundo de la vagina. Si no mejora o vuelve seguido, consultá." },
  // 923
  { nombre: "Andicaina H15 x 12 Sup.", nota: "Andicaína H-15, supositorios de hidrocortisona 1 % y benzocaína 5 %, de Andifar. Caja de 12.\nPara las hemorroides: baja la inflamación, el dolor y la picazón.\nUsalos por pocos días, como te indique tu médico. Si hay sangrado, consultá." },
  // 925
  { nombre: "Azumil Menta 180ml", nota: "Azumil menta, suspensión antiácida de hidróxido de aluminio con simeticona, de Finlay, frasco de 180 ml.\nPara la acidez, el ardor de estómago y los gases.\nDejá 2 horas entre este y otros medicamentos, porque les quita efecto. Con enfermedad de los riñones, consultá antes." },
  // 927
  { nombre: "Bacadol Fco 250ml", nota: "Bacadol, jarabe de vitaminas A, C y D, de Infarma, frasco de 250 ml.\nSuplemento de vitaminas para las defensas, en los resfriados y la gripe." },
  // 930
  { nombre: "Butam IP 20ml", nota: "Butam IP, solución para nebulizar de salbutamol y bromuro de ipratropio, de MC, frasco de 20 ml.\nAbre los bronquios: para la falta de aire y el pecho apretado del asma y la bronquitis.\nSe usa con nebulizador, en la dosis que indique el médico. Puede dar temblor o palpitaciones." },
  // 931
  { nombre: "Cabestrillo x 1", nota: "Cabestrillo para el brazo, por unidad.\nSostiene el brazo y el hombro después de un golpe, una torcedura, una fractura o una operación.\nAjustalo para que el codo quede doblado en ángulo recto, sin apretar." },
  // 933
  { nombre: "Condilom 10ml", nota: "Condilom, solución de podofilina para la piel, de Bussie.\nPara las verrugas genitales (condilomas).\nLa aplica el médico solo sobre la verruga: quema la piel sana. No se usa en el embarazo." },
  // 939
  { nombre: "Extracto de Malta 250ml", nota: "Extracto de Malta, de Andifar, frasco de 250 ml: extracto de malta, glucosa, sulfato ferroso y hemoglobina.\nTónico para abrir el apetito y reponer fuerzas.\nLleva hierro: guardalo lejos de los niños." },
  // 940
  { nombre: "Fibra Andifar 192 g.", nota: "Fibra Novalife, de Andifar, bote de 192 g: fibra de metilcelulosa.\nPara el estreñimiento: aumenta el volumen de las heces y ayuda a ir al baño.\nSe toma con un vaso lleno de agua y hay que tomar bastante líquido en el día." },
  // 950
  { nombre: "Leche Phillips 360ml \"G\"", nota: "Leche de Magnesia Phillips, hidróxido de magnesio, frasco de 360 ml.\nLaxante para el estreñimiento de vez en cuando; en dosis chica, antiácido.\nAgitala antes de usar. No la uses más de una semana sin indicación médica. Con enfermedad de los riñones, consultá antes." },
  // 953
  { nombre: "Ongus Liquido x 1 OZ.", nota: "Ongus líquido, clotrimazol al 1 %, de Droguería Nacional, frasco de 1 oz.\nAntimicótico para los hongos de la piel y de las uñas.\nEs de uso externo. Usalo el tiempo indicado aunque mejore antes; en las uñas el tratamiento es largo." },
  // 954
  { nombre: "Peptobismol Orig 473 ML", nota: "Pepto-Bismol original, subsalicilato de bismuto, frasco de 473 ml.\nPara la diarrea, la acidez, la indigestión, las náuseas y el malestar de estómago.\nPuede poner negras la lengua y las heces, y es normal. No se da a niños ni adolescentes con fiebre o virus, ni a quien es alérgico a la aspirina." },
  // 955
  { nombre: "Peptobismol Orig. \"M\" 236ml", nota: "Pepto-Bismol original, subsalicilato de bismuto, frasco de 236 ml.\nPara la diarrea, la acidez, la indigestión, las náuseas y el malestar de estómago.\nPuede poner negras la lengua y las heces, y es normal. No se da a niños ni adolescentes con fiebre o virus, ni a quien es alérgico a la aspirina." },
  // 956
  { nombre: "Pulmicor x 1 Uni.", nota: "Pulmicort, budesonida 0,5 mg para nebulizar, de AstraZeneca. Se vende por ampolla.\nCorticoide inhalado para prevenir las crisis de asma y bajar la inflamación de los bronquios.\nSe usa con nebulizador; después enjuagate la boca. No sirve para cortar una crisis." },
  // 959
  { nombre: "Solucion Hartman 1000ml", nota: "Solución Hartmann (lactato de Ringer), bolsa de 1000 ml, de Finlay: agua con sodio, potasio y lactato.\nSuero para reponer líquidos y sales por la vena, como en la deshidratación.\nLo pone un profesional, en goteo y solo con indicación médica." },
  // 962
  { nombre: "Acfol Pren. x 30 Tab.", nota: "Acfol Prenatal, capletas de vitaminas para el embarazo, de Benessi: ácido fólico, vitaminas A, D3, B1 y B12, calcio y magnesio. Caja de 30.\nSuplemento para antes y durante el embarazo y la lactancia.\nSe toma una al día, o como indique el médico." },
  // 963
  { nombre: "Aeroom Forte x 20 Comp.", nota: "Aero-OM Forte 125 mg, comprimidos de simeticona, de OM. Caja de 20.\nPara los gases, los cólicos y la sensación de estómago inflado.\nSe toma después de las comidas y al acostarse." },
  // 964
  { nombre: "Afumix x 4 Tab.", nota: "Afumix Duo Pack, de Senosiain, caja de 4 tabletas: tinidazol (antiparasitario) y fluconazol (antimicótico).\nPara las infecciones vaginales mixtas, por hongos y por parásitos o bacterias.\nNo tomes alcohol durante el tratamiento ni unos días después. No se usa en el embarazo. Solo con receta." },
  // 965
  { nombre: "Aiviol Forte x 1 Tab Uni.", nota: "Aliviol Forte, tableta de naproxeno 550 mg, de Infarma. Se vende por tableta.\nAntiinflamatorio para el dolor y la inflamación: de cabeza, muscular, menstrual o de articulaciones.\nSe toma con comida. No se usa con úlcera del estómago, en el embarazo ni si la aspirina te da asma o ronchas. Solo con indicación médica." },
  // 966
  { nombre: "Albendazol MK x 2 Tab", nota: "Albendazol en tabletas, de laboratorios MK. Caja de 2.\nAntiparasitario para las lombrices y otros parásitos intestinales.\nConsultá a tu médico la dosis y la duración del tratamiento. No se usa en el embarazo." },
  // 967
  { nombre: "Albisec One x 6 Tab", nota: "Albisec One, de Procaps, caja de 6 tabletas: secnidazol (antiparasitario) e itraconazol (antimicótico).\nPara las infecciones vaginales mixtas, por hongos y por parásitos o bacterias.\nNo tomes alcohol durante el tratamiento ni unos días después. No se usa en el embarazo. Solo con receta." },
  // 968
  { nombre: "Aldactone 100mg x 30 Tab", nota: "Aldactone 100 mg, tabletas de espironolactona, de Pfizer. Caja de 30.\nDiurético que no hace perder potasio: para la insuficiencia del corazón, la presión alta y la retención de líquidos.\nPuede subir el potasio: no tomes suplementos de potasio ni sal light sin preguntar. Solo con receta." },
  // 969
  { nombre: "Alendronato Calox 70mg x 4 Tab.", nota: "Alendronato 70 mg, tabletas de laboratorios Calox. Caja de 4: una por semana.\nPara la osteoporosis: fortalece los huesos y baja el riesgo de fracturas.\nSe toma en ayunas, con un vaso lleno de agua, y no hay que acostarse ni comer en los 30 minutos siguientes. Solo con receta." },
  // 970
  { nombre: "Alercet D x 10 Cap", nota: "Alercet D, cápsulas de cetirizina 5 mg y fenilefrina 15 mg, de Procaps. Caja de 10.\nAlivia la alergia con nariz tapada: estornudos, moquera y picazón de nariz y ojos.\nNo lo tomes con glaucoma ni si tomás antidepresivos IMAO. Con presión alta o problemas de próstata, consultá antes." },
  // 971
  { nombre: "Alerno 20mg x 10 Tab.", nota: "Alerno 20 mg, comprimidos bucodispersables de ebastina, de Mefasa. Caja de 10.\nAntialérgico para la rinitis alérgica (estornudos, moquera, picazón de nariz y ojos) y las ronchas.\nSe deshace en la boca, sin agua. Casi no da sueño." },
  // 972
  { nombre: "AlfaMetilDopa 500mg x 1 Tab.", nota: "Metildopa 500 mg, se vende por tableta.\nPara la presión alta; es de las que se usan en el embarazo.\nPuede dar sueño y mareo al principio. Solo con receta." },
  // 975
  { nombre: "Allegra 120mg x 10 Tab.", nota: "Allegra 120 mg, tabletas de fexofenadina, de Sanofi. Caja de 10.\nAntialérgico para la rinitis alérgica (estornudos, moquera, picazón de nariz y ojos) y las ronchas.\nCasi no da sueño. No lo tomes con jugos de fruta ni con antiácidos cerca de la toma." },
  // 976
  { nombre: "Allegra 180mg x 10 Tab.", nota: "Allegra 180 mg, tabletas de fexofenadina, de Sanofi. Caja de 10.\nAntialérgico para la rinitis alérgica (estornudos, moquera, picazón de nariz y ojos) y las ronchas.\nCasi no da sueño. No lo tomes con jugos de fruta ni con antiácidos cerca de la toma." },
  // 977
  { nombre: "Allegra F x 10 Tab", nota: "Allegra F, tabletas de fexofenadina con fenilefrina, de Sanofi. Caja de 10.\nAlivia la alergia con nariz tapada: estornudos, moquera y picazón de nariz y ojos.\nNo lo tomes con glaucoma ni si tomás antidepresivos IMAO. Con presión alta o problemas de próstata, consultá antes." },
  // 978
  { nombre: "Ametizol Forte x 1 Tab. Uni.", nota: "Ametizol Forte, tableta de tinidazol 1 g, de Karnel. Se vende por tableta.\nAntiparasitario y antibiótico para la amebiasis, la giardia, la tricomoniasis y otras infecciones.\nNo tomes alcohol durante el tratamiento ni 3 días después. Solo con receta." },
  // 980
  { nombre: "Amoebris x 2 Tab.", nota: "Amoebriz, de Janssen, caja de 2 tabletas: mebendazol 300 mg y quinfamida 150 mg.\nAntiparasitario para las amebas y las lombrices intestinales.\nLa dosis la indica el médico. No se usa en el embarazo." },
  // 981
  { nombre: "Amoxicilina + Clav. Calox x 1 Tab. Uni", nota: "Amoxicilina con ácido clavulánico, tableta de laboratorios Calox. Se vende por tableta.\nAntibiótico para infecciones por bacterias del oído, la garganta, los senos nasales, los pulmones, la orina y la piel.\nSe toma al comenzar a comer. No la uses si sos alérgico a la penicilina. Terminá el tratamiento aunque te sientas mejor. Solo con receta." },
  // 982
  { nombre: "Ampicillina MK 500mg x 1 Cap. Uni.", nota: "Ampicilina 500 mg, cápsula de laboratorios MK. Se vende por cápsula.\nAntibiótico de la familia de la penicilina para infecciones por bacterias.\nSe toma con el estómago vacío. No la uses si sos alérgico a la penicilina. Terminá el tratamiento aunque te sientas mejor. Solo con receta." },
  // 983
  { nombre: "Anaflat Comp. x 20 Tab.", nota: "Anaflat Compuesto, tabletas de Paill: simeticona, metoclopramida 5 mg y pancreatina. Caja de 20.\nPara la digestión pesada, los gases, la llenura y las náuseas.\nSe toma con las comidas. Solo con indicación médica." },
  // 984
  { nombre: "Andilipen 100mg x 30 Tab.", nota: "Andi-Lipen, tabletas de ciprofibrato 100 mg, de Andifar. Caja de 30.\nBaja los triglicéridos y el colesterol, junto con la dieta y el ejercicio.\nAvisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  // 985
  { nombre: "Andilisyn x 1 Tab", nota: "Andilisyn, tableta de butilhioscina (butilescopolamina) 10 mg, de Andifar. Se vende por tableta.\nCalma los cólicos y espasmos del estómago, el intestino, la vesícula y las vías urinarias.\nCon glaucoma o problemas de próstata, consultá antes." },
  // 988
  { nombre: "Antal 100mg x 30 Tab", nota: "Antal 100 mg, tabletas de espironolactona, de Henie. Caja de 30.\nDiurético que no hace perder potasio: para la insuficiencia del corazón, la presión alta y la retención de líquidos.\nPuede subir el potasio: no tomes suplementos de potasio ni sal light sin preguntar. Solo con receta." },
  // 990
  { nombre: "Anuar \"T\" x 3 Tab.", nota: "Anuar-T, de Panalab, caja de 3 tabletas: tinidazol 1 g y fluconazol 150 mg.\nPara las infecciones vaginales mixtas, por hongos y por parásitos o bacterias.\nNo tomes alcohol durante el tratamiento ni unos días después. No se usa en el embarazo. Solo con receta." },
  // 991
  { nombre: "Aquavit E x 30 Cap.", nota: "Aquavit-E 400, cápsulas de vitamina E 400 UI, de Procaps. Caja de 30.\nSuplemento de vitamina E, un antioxidante.\nSi tomás anticoagulantes, consultá antes: la vitamina E en dosis altas puede aumentar el sangrado." },
  // 992
  { nombre: "Ara C Plus 20/5 x 30 Comp.", nota: "Ara-C Plus 20/5, comprimidos de olmesartán 20 mg y amlodipino 5 mg, de Rooster. Caja de 30.\nPara la presión alta, cuando hace falta más de un medicamento para controlarla.\nNo se usa en el embarazo: puede dañar al bebé. Puede hinchar los tobillos o marear al levantarse. Solo con receta." },
  // 993
  { nombre: "Ara C Plus 40/5 x 30 Tab. VP", nota: "Ara-C Plus 40/5, comprimidos de olmesartán 40 mg y amlodipino 5 mg, de Rooster. Caja de 30.\nPara la presión alta, cuando hace falta más de un medicamento para controlarla.\nNo se usa en el embarazo: puede dañar al bebé. Puede hinchar los tobillos o marear al levantarse. Solo con receta." },
  // 996
  { nombre: "Atenolol Calox 100mg x 30 Tab.", nota: "Atenolol 100 mg, tabletas de laboratorios Calox. Caja de 30.\nPara la presión alta y el dolor de pecho (angina); protege el corazón después de un infarto.\nNo lo dejes de golpe: puede subir la presión o dar dolor de pecho. Puede marear o cansar al principio. Solo con receta." },
  // 997
  { nombre: "Atorvastatina Calox 20mg x 30 Tab //", nota: "Atorvastatina 20 mg, tabletas de laboratorios Calox. Caja de 30.\nBaja el colesterol malo (LDL) y los triglicéridos, junto con la dieta y el ejercicio.\nNo se usa en el embarazo. Avisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  // 998
  { nombre: "Augmentin Bid 1G. x 14 Tab.", nota: "Augmentin BID 1 g, tabletas de amoxicilina 875 mg y ácido clavulánico 125 mg, de GSK. Caja de 14.\nAntibiótico para infecciones por bacterias del oído, la garganta, los senos nasales, los pulmones, la orina y la piel.\nSe toma cada 12 horas, al comenzar a comer. No la uses si sos alérgico a la penicilina. Terminá el tratamiento aunque te sientas mejor. Solo con receta." },
  // 999
  { nombre: "Avamigran x 1 Comp. Uni.", nota: "Avamigran, comprimido de ergotamina 1 mg, cafeína y paracetamol, de Altian Pharma. Se vende por comprimido.\nPara cortar una crisis de migraña al empezar.\nEs un medicamento controlado: se entrega con receta. No se usa en el embarazo ni con presión alta o problemas del corazón, y no se pasa de la dosis indicada." },
  // 1000
  { nombre: "Azitromicina ASOL x 1Tab. Uni", nota: "Azitromicina en tableta, genérico de ASOL. Se vende por tableta.\nAntibiótico para infecciones por bacterias de las vías respiratorias, el oído, la garganta y la piel.\nSe toma una vez al día, por pocos días. Terminá el tratamiento aunque te sientas mejor. Solo con receta." },
  // 1001
  { nombre: "Baten 150 mg x 1 Cap.", nota: "Baten 150 mg, cápsula de fluconazol, de Bussie.\nAntimicótico para la infección vaginal por hongos (candidiasis): con una sola cápsula suele alcanzar.\nSi no mejora en unos días o vuelve seguido, consultá. Solo con indicación médica." },
  // 1005
  { nombre: "Bellaface x 21 Tab", nota: "Bellaface, anticonceptivo oral de Abbott con dienogest 2 mg y etinilestradiol 0,03 mg. Caja de 21.\nEvita el embarazo y, por el dienogest, también ayuda con el acné y la piel grasa.\nSe toma todos los días a la misma hora. Aumenta el riesgo de coágulos, más si fumás. Solo con receta." },
  // 1009
  { nombre: "Betahistina MK 16mg x 20 Tab", nota: "Betahistina 16 mg, tabletas de laboratorios MK. Caja de 20.\nPara el mareo (vértigo), los zumbidos y la pérdida de equilibrio, como en la enfermedad de Ménière.\nSe toma con comida. Con úlcera del estómago o asma, consultá antes. Solo con receta." },
  // 1010
  { nombre: "Betam x 10 Tab", nota: "Betam, tabletas de loratadina y betametasona, de Pharmedic. Caja de 10.\nAntialérgico con corticoide para la rinitis alérgica fuerte, las ronchas y la dermatitis.\nSe usa por pocos días, como indique el médico: el corticoide no es para tomar seguido." },
  // 1011
  { nombre: "Betaserc 16mg x 20 tab.", nota: "Betaserc 16 mg, comprimidos de betahistina, de Abbott. Caja de 20.\nPara el mareo (vértigo), los zumbidos y la pérdida de equilibrio, como en la enfermedad de Ménière.\nSe toma con comida. Con úlcera del estómago o asma, consultá antes. Solo con receta." },
  // 1013
  { nombre: "Biprofenid 150mg x 10 Comp.", nota: "Biprofenid 150 mg, comprimidos de ketoprofeno de liberación prolongada, de Sanofi. Caja de 10.\nAntiinflamatorio para la artritis y el dolor con inflamación de las articulaciones.\nSe toma con comida. No se usa con úlcera del estómago, en el embarazo ni si la aspirina te da asma o ronchas. Solo con indicación médica." },
  // 1014
  { nombre: "Bisoprolol MK 5mg x 30 Tab.", nota: "Bisoprolol 5 mg, tabletas de laboratorios MK. Caja de 30.\nPara la presión alta y la insuficiencia del corazón.\nNo lo dejes de golpe: puede subir la presión o dar dolor de pecho. Puede marear o cansar al principio. Solo con receta." },
  // 1015
  { nombre: "Bladuril 200mg x 20 Comp.", nota: "Bladuril 200 mg, comprimidos de flavoxato, de Asofarma. Caja de 20.\nCalma los espasmos de la vejiga: ardor, ganas urgentes y orinar seguido, como en la cistitis.\nPuede dar sueño y visión borrosa. Con glaucoma, consultá antes." },
  // 1017
  { nombre: "Bolaria 16mg x 20 Comp.", nota: "Bolaria 16 mg, comprimidos de betahistina, de Roemmers. Caja de 20.\nPara el mareo (vértigo), los zumbidos y la pérdida de equilibrio, como en la enfermedad de Ménière.\nSe toma con comida. Con úlcera del estómago o asma, consultá antes. Solo con receta." },
  // 1018
  { nombre: "Bolaria 24 x 20 Tab.", nota: "Bolaria 24 mg, comprimidos de betahistina, de Roemmers. Caja de 20.\nPara el mareo (vértigo), los zumbidos y la pérdida de equilibrio, como en la enfermedad de Ménière.\nSe toma con comida. Con úlcera del estómago o asma, consultá antes. Solo con receta." },
  // 1019
  { nombre: "Bromuro Otilonio Calox x 1 Tab. Uni.", nota: "Bromuro de otilonio, tableta de laboratorios Calox. Se vende por tableta.\nCalma los cólicos y espasmos del intestino, como en el colon irritable.\nSolo con indicación médica. Con glaucoma o problemas de próstata, consultá antes." },
  // 1020
  { nombre: "Bromuro Otilonio Calox x 30 Tab.", nota: "Bromuro de otilonio, tabletas de laboratorios Calox. Caja de 30.\nCalma los cólicos y espasmos del intestino, como en el colon irritable.\nSolo con indicación médica. Con glaucoma o problemas de próstata, consultá antes." },
  // 1021
  { nombre: "Bronchovaxom Niño x 30 Cap.", nota: "Broncho-Vaxom niños, cápsulas de lisado bacteriano 3,5 mg, de OM. Caja de 30.\nRefuerza las defensas para prevenir las infecciones respiratorias que se repiten, como bronquitis o amigdalitis.\nSe toma una al día en ayunas, por el tiempo que indique el médico. La cápsula se puede abrir y mezclar con agua o leche." },
  // 1022
  { nombre: "Bronchovaxon Adulto x 30 Cap.", nota: "Broncho-Vaxom adulto, cápsulas de lisado bacteriano 7 mg, de OM. Caja de 30.\nRefuerza las defensas para prevenir las infecciones respiratorias que se repiten, como bronquitis o sinusitis.\nSe toma una al día en ayunas, por el tiempo que indique el médico." },
  // 1026
  { nombre: "Caltrate \"D\" x 60 Tab.", nota: "Caltrate 600+D, tabletas de calcio 600 mg con vitamina D 400 UI, magnesio y zinc, de GSK. Frasco de 60.\nSuplemento de calcio para los huesos, como en la osteoporosis.\nSe toma con comida. Si tomás otros medicamentos, preguntá: el calcio les quita absorción a algunos." },
  // 1027
  { nombre: "Candesar 16mg x 30 Tab.", nota: "Candesar 16 mg, tabletas de candesartán. Caja de 30.\nPara la presión alta y la insuficiencia del corazón.\nNo se usa en el embarazo: puede dañar al bebé. Puede marear al levantarse. Solo con receta." },
  // 1028
  { nombre: "CanesOral x 1 Cap.", nota: "CanesOral 150 mg, cápsula de fluconazol, de Bayer.\nAntimicótico para la infección vaginal por hongos (candidiasis): con una sola cápsula suele alcanzar.\nSi no mejora en unos días o vuelve seguido, consultá. Solo con indicación médica." },
  // 1029
  { nombre: "Cardioaspirina x 1 Tab. Uni.", nota: "CardioAspirina, tableta de ácido acetilsalicílico 100 mg, de Bayer. Se vende por tableta.\nAspirina en dosis baja para prevenir infartos y derrames cerebrales, con indicación médica.\nPuede hacer sangrar el estómago: avisá si tenés úlcera o tomás anticoagulantes. No se da a niños ni adolescentes con fiebre o virus." },
  // Lote 12 (16 de octubre de 2026): por ventas, puestos 1030 a 1207 de
  // productos-farmacia-san-karlos.xlsx, pedido del usuario ("Sube 200 descripciones de
  // productos"). La fuente de cada una, en notas-propuestas-lote-12.xlsx.
  // 1030
  { nombre: "Cardiobloc 10mg x 30 Tab", nota: "Cardiobloc 10 mg, tabletas de amlodipino, de Pharmedic. Caja de 30.\nPara la presión alta y el dolor de pecho (angina).\nPuede hinchar los tobillos o dar dolor de cabeza al principio. Solo con receta." },
  // 1031
  { nombre: "Cardiobloc 5mg x 30 Tab.", nota: "Cardiobloc 5 mg, tabletas de amlodipino, de Pharmedic. Caja de 30.\nPara la presión alta y el dolor de pecho (angina).\nPuede hinchar los tobillos o dar dolor de cabeza al principio. Solo con receta." },
  // 1032
  { nombre: "Cardiodelor x 1Tab. Uni.", nota: "Cardio Delor, tableta de ácido acetilsalicílico (aspirina) 81 mg, de Karnel. Se vende por tableta.\nAspirina en dosis baja para prevenir infartos y derrames cerebrales, con indicación médica.\nPuede hacer sangrar el estómago: avisá si tenés úlcera o tomás anticoagulantes. No se da a niños ni adolescentes con fiebre o virus." },
  // 1033
  { nombre: "Cardiodelor x 30 Tab. //", nota: "Cardio Delor, tabletas de ácido acetilsalicílico (aspirina) 81 mg, de Karnel. Caja de 30.\nAspirina en dosis baja para prevenir infartos y derrames cerebrales, con indicación médica.\nPuede hacer sangrar el estómago: avisá si tenés úlcera o tomás anticoagulantes. No se da a niños ni adolescentes con fiebre o virus." },
  // 1035
  { nombre: "Cardiosorbide M 20 x 30 Tab.", nota: "Cardiosorbide-M 20 mg, tabletas de mononitrato de isosorbida, de Pharmedic. Caja de 30.\nPara prevenir el dolor de pecho (angina); no sirve para cortar un ataque.\nNo lo tomes con sildenafil ni tadalafil: la presión puede bajar de forma peligrosa. Puede dar dolor de cabeza. Solo con receta." },
  // 1036
  { nombre: "Cardiovital x 30 Cap.", nota: "Cardio Vital, cápsulas de ajo y vitamina E, de Farmamédica. Caja de 30.\nSuplemento natural para la circulación y el corazón.\nSi tomás anticoagulantes, consultá antes." },
  // 1037
  { nombre: "Carvedi Denk 25mg x 30 Tab", nota: "Carvedilol 25 mg, tabletas de Denk. Caja de 30.\nPara la presión alta y la insuficiencia del corazón.\nSe toma con comida. No lo dejes de golpe: puede subir la presión o dar dolor de pecho. Puede marear o cansar al principio. Solo con receta." },
  // 1038
  { nombre: "CarvediDenk 6.25mg x 30 Tab.", nota: "Carvedilol 6,25 mg, tabletas de Denk. Caja de 30.\nPara la presión alta y la insuficiencia del corazón.\nSe toma con comida. No lo dejes de golpe: puede subir la presión o dar dolor de pecho. Puede marear o cansar al principio. Solo con receta." },
  // 1039
  { nombre: "Cebion Minis x 45 Tab //", nota: "Cebion Minis, tabletas masticables de vitamina C 100 mg, de Merck. Bolsa de 45.\nSuplemento de vitamina C para los niños: ayuda a las defensas." },
  // 1040
  { nombre: "Cerebrofos x 1 Cap Uni.", nota: "Cerebrofos, cápsula blanda de López con vitaminas B1, B6 y B12, nicotinamida, magnesio, zinc y cafeína. Se vende por cápsula.\nSuplemento para el cansancio mental, la memoria y la concentración.\nLleva cafeína: mejor no tomarla de noche." },
  // 1041
  { nombre: "Cerebrofos x 30 Cap.", nota: "Cerebrofos, cápsulas blandas de López con vitaminas B1, B6 y B12, nicotinamida, magnesio, zinc y cafeína. Caja de 30.\nSuplemento para el cansancio mental, la memoria y la concentración.\nLleva cafeína: mejor no tomarla de noche." },
  // 1042
  { nombre: "Cetrine 10mg x 10 Cap.", nota: "Cetrine 10 mg, cápsulas blandas de cetirizina, de Chalver. Caja de 10.\nAntialérgico para la rinitis alérgica (estornudos, moquera, picazón de nariz y ojos) y las ronchas.\nPuede dar un poco de sueño." },
  // 1043
  { nombre: "Cetrine x 1 Cap Uni.", nota: "Cetrine 10 mg, cápsula blanda de cetirizina, de Chalver. Se vende por cápsula.\nAntialérgico para la rinitis alérgica (estornudos, moquera, picazón de nariz y ojos) y las ronchas.\nPuede dar un poco de sueño." },
  // 1045
  { nombre: "Cilostal 50mg x 30 Comp.", nota: "Cilostal 50 mg, comprimidos de cilostazol, de Merck. Caja de 30.\nMejora la circulación en las piernas: para el dolor al caminar por mala circulación.\nSe toma 30 minutos antes o 2 horas después de comer. No se usa con insuficiencia del corazón. Solo con receta." },
  // 1047
  { nombre: "Ciproxina 500mg x 1 Tab. Uni.", nota: "Ciproxina 500 mg, tableta de ciprofloxacino, de Bayer. Se vende por tableta.\nAntibiótico para infecciones por bacterias de la orina, los pulmones, la piel y el intestino.\nNo lo tomes con leche, antiácidos ni hierro cerca de la toma. Puede dañar los tendones: si duele un talón o una pierna, avisá. Terminá el tratamiento aunque te sientas mejor. Solo con receta." },
  // 1049
  { nombre: "Ciruelax Forte x 24 Tab.", nota: "Ciruelax Forte, comprimidos de sen (Cassia angustifolia) 125 mg, de Garden House. Caja de 24.\nLaxante de origen natural para el estreñimiento de vez en cuando.\nNo se usa más de una semana sin indicación médica ni en el embarazo." },
  // 1051
  { nombre: "Clarityne Cort x 10 Comp.", nota: "Clarityne Cort, comprimidos de loratadina 5 mg y betametasona 0,25 mg, de Bayer. Caja de 10.\nAntialérgico con corticoide para la rinitis alérgica fuerte y las ronchas.\nSe usa por pocos días, como indique el médico: el corticoide no es para tomar seguido." },
  // 1053
  { nombre: "Clopidrogel ASOL x 1 Tab. Uni.", nota: "Clopidogrel en tableta, genérico de ASOL. Se vende por tableta.\nEvita que se formen coágulos: para prevenir infartos y derrames, sobre todo después de uno o de un stent.\nNo lo dejes sin hablar con tu médico. Aumenta el riesgo de sangrado: avisá antes de una operación o de sacarte una muela. Solo con receta." },
  // 1055
  { nombre: "Colchimedio x 40 Tab.", nota: "Colchimedio 0,5 mg, tabletas de colchicina, de Bussie. Caja de 40.\nPara el ataque de gota y para prevenir que vuelva.\nSi da diarrea fuerte, náuseas o vómitos, dejala y consultá. No pases de la dosis indicada. Solo con receta." },
  // 1057
  { nombre: "Conflexil Plus x 10 Tab.", nota: "Conflexil Plus, tabletas de tiocolchicósido 4 mg y diclofenaco potásico 50 mg, de Gutis. Caja de 10.\nRelajante muscular con antiinflamatorio, para los dolores musculares con contractura e inflamación.\nNo se usa en el embarazo ni en la lactancia, ni con úlcera del estómago. Solo con indicación médica." },
  // 1058
  { nombre: "Controlip x 15 Cap.", nota: "Controlip 160 mg, cápsulas de fenofibrato, de Abbott. Caja de 15.\nBaja los triglicéridos y el colesterol, junto con la dieta y el ejercicio.\nSe toma con comida. Avisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  // 1064
  { nombre: "Daflon 1000 x 30 Tab.", nota: "Daflon 1000, comprimidos de fracción flavonoica (diosmina y hesperidina) 1000 mg, de Servier. Caja de 30.\nPara la mala circulación de las venas (piernas pesadas, dolor, várices) y las crisis de hemorroides.\nSi las hemorroides no mejoran en pocos días, consultá a tu médico." },
  // 1065
  { nombre: "Daflon 500mg x 30 Comp.", nota: "Daflon 500, comprimidos de diosmina 450 mg y hesperidina 50 mg, de Servier. Caja de 30.\nPara la mala circulación de las venas (piernas pesadas, dolor, várices) y las crisis de hemorroides.\nSi las hemorroides no mejoran en pocos días, consultá a tu médico." },
  // 1068
  { nombre: "Dearexin x 8 Cap.", nota: "Dearexin 400 mg, cápsulas de nifuroxazida, de Mediproducts. Caja de 8.\nAntiséptico intestinal para la diarrea aguda por bacterias.\nTomá bastante líquido o suero oral. Si hay sangre en las heces o fiebre alta, consultá." },
  // 1069
  { nombre: "Decatileno x 1 Tab. Uni.", nota: "Decatileno, tableta para chupar de decualinio (antiséptico) y dibucaína (anestésico), de Acino. Se vende por tableta.\nPara el dolor y la irritación de la garganta y la boca.\nSe deja deshacer en la boca, sin masticar. Si en unos días no mejora o hay fiebre, consultá." },
  // 1071
  { nombre: "Desloran x 10 Tab.", nota: "Desloran 5 mg, tabletas de desloratadina, de Chalver. Caja de 10.\nAntialérgico para la rinitis alérgica (estornudos, moquera, picazón de nariz y ojos) y las ronchas.\nCasi no da sueño." },
  // 1072
  { nombre: "Desloratadina Calox x 1 Tab. Uni.", nota: "Desloratadina en tableta, de laboratorios Calox. Se vende por tableta.\nAntialérgico para la rinitis alérgica (estornudos, moquera, picazón de nariz y ojos) y las ronchas.\nCasi no da sueño." },
  // 1073
  { nombre: "Devincal x 30 Cap.", nota: "Devincal, cápsulas de piracetam 400 mg y vincamina 20 mg, de Altian Pharma. Caja de 30.\nSe usa como apoyo de la memoria y la circulación del cerebro.\nSolo con indicación médica." },
  // 1074
  { nombre: "Dextrom 75mg x 30 Tab", nota: "Dextrom 75 mg, tabletas de clopidogrel, de PMB Pharma. Caja de 30.\nEvita que se formen coágulos: para prevenir infartos y derrames, sobre todo después de uno o de un stent.\nNo lo dejes sin hablar con tu médico. Aumenta el riesgo de sangrado: avisá antes de una operación o de sacarte una muela. Solo con receta." },
  // 1076
  { nombre: "Diamicron 60mg x 60 Comp.", nota: "Diamicron MR 60 mg, comprimidos de gliclazida de liberación modificada, de Servier. Caja de 60.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nPuede bajar demasiado el azúcar: no te saltes comidas y tené a mano algo dulce. Se toma con la comida y solo con receta." },
  // 1077
  { nombre: "Diclofenac MK 50mg x 1 Tab. Uni.", nota: "Diclofenaco 50 mg, tableta de laboratorios MK. Se vende por tableta.\nAntiinflamatorio para el dolor con inflamación: golpes, artritis, dolor de espalda y cólicos menstruales.\nSe toma con comida. No se usa con úlcera del estómago, en el embarazo ni si la aspirina te da asma o ronchas. Solo con indicación médica." },
  // 1078
  { nombre: "Dicynone x 1 Cap. Uni.", nota: "Dicynone 500 mg, etamsilato, de OM. Se vende por unidad.\nAyuda a frenar sangrados pequeños, como la regla muy abundante o el sangrado después de una operación.\nSolo con indicación médica." },
  // 1079
  { nombre: "Diflucan 150mg x 1 Cap.", nota: "Diflucan 150 mg, cápsula de fluconazol, de Pfizer. Una cápsula.\nAntimicótico para la infección vaginal por hongos (candidiasis): con una sola cápsula suele alcanzar.\nSi no mejora en unos días o vuelve seguido, consultá. Solo con indicación médica." },
  // 1081
  { nombre: "Diglet 1000 UI x 30 Tab", nota: "Diglet 1000 UI, comprimidos bucodispersables de vitamina D3, de Mefasa. Caja de 30.\nSuplemento de vitamina D para los huesos y las defensas.\nSe deshacen en la boca. No tomes más de lo indicado." },
  // 1083
  { nombre: "Dilantin x 1 Cap. Uni.", nota: "Dilantin, cápsula de fenitoína 100 mg, de Pfizer. Se vende por cápsula.\nPara prevenir las convulsiones (epilepsia).\nNo lo dejes de golpe: pueden volver las convulsiones. Cuidá los dientes y las encías. Solo con receta y control médico." },
  // 1084
  { nombre: "Dilantin x 100 Cap.", nota: "Dilantin, cápsulas de fenitoína 100 mg, de Pfizer. Frasco de 100.\nPara prevenir las convulsiones (epilepsia).\nNo lo dejes de golpe: pueden volver las convulsiones. Cuidá los dientes y las encías. Solo con receta y control médico." },
  // 1085
  { nombre: "Dimegan D x 10 Cap.", nota: "Dimegan-D, cápsulas de loratadina 5 mg y fenilefrina 20 mg, de Senosiain. Caja de 10.\nAlivia la alergia con nariz tapada: estornudos, moquera y picazón de nariz y ojos.\nNo lo tomes con glaucoma ni si tomás antidepresivos IMAO. Con presión alta o problemas de próstata, consultá antes." },
  // 1086
  { nombre: "Diosmil 1000 x 30 Tab.", nota: "Diosmil 1000, tabletas de diosmina 1000 mg, de Global Farma. Caja de 30.\nPara la mala circulación de las venas (piernas pesadas, dolor, várices) y las crisis de hemorroides.\nSi las hemorroides no mejoran en pocos días, consultá a tu médico." },
  // 1087
  { nombre: "Diovan 320mg x 14 Comp.", nota: "Diovan 320 mg, comprimidos de valsartán, de Novartis. Caja de 14.\nPara la presión alta y la insuficiencia del corazón.\nNo se usa en el embarazo: puede dañar al bebé. Puede marear al levantarse. Solo con receta." },
  // 1091
  { nombre: "Dixi 20 x 28 Tab", nota: "Dixi 20, tabletas de ciproterona 2 mg y etinilestradiol 0,02 mg, de Abbott. Caja de 28.\nPara el acné, la piel grasa y el exceso de vello en la mujer; también evita el embarazo.\nNo se toma junto con otro anticonceptivo. Aumenta el riesgo de coágulos, más si fumás. Solo con receta." },
  // 1092
  { nombre: "Dolgenal 10mg x 10 Comp.", nota: "Dolgenal 10 mg, comprimidos de ketorolaco, de Asofarma. Caja de 10.\nAnalgésico antiinflamatorio para el dolor moderado a fuerte de pocos días, como después de una operación o de sacar una muela.\nNo se usa más de 5 días ni con úlcera, sangrado del estómago o problemas de riñón. Solo con indicación médica." },
  // 1093
  { nombre: "Dolgenal 20mg x 10 Comp.", nota: "Dolgenal 20 mg, tabletas de ketorolaco, de Asofarma. Caja de 10.\nAnalgésico antiinflamatorio para el dolor moderado a fuerte de pocos días, como después de una operación o de sacar una muela.\nNo se usa más de 5 días ni con úlcera, sangrado del estómago o problemas de riñón. Solo con indicación médica." },
  // 1094
  { nombre: "Dolgenal 20mg x 1Tab. Uni.", nota: "Dolgenal 20 mg, tableta de ketorolaco, de Asofarma. Se vende por tableta.\nAnalgésico antiinflamatorio para el dolor moderado a fuerte de pocos días, como después de una operación o de sacar una muela.\nNo se usa más de 5 días ni con úlcera, sangrado del estómago o problemas de riñón. Solo con indicación médica." },
  // 1095
  { nombre: "Dolgenal Rapid. x 10 Comp.", nota: "Dolgenal Rapid, comprimidos de ketorolaco 10 mg, de Asofarma. Caja de 10.\nAnalgésico antiinflamatorio para el dolor moderado a fuerte de pocos días, como después de una operación o de sacar una muela.\nNo se usa más de 5 días ni con úlcera, sangrado del estómago o problemas de riñón. Solo con indicación médica." },
  // 1096
  { nombre: "Dolgenal SL x 8 Tab Sub.", nota: "Dolgenal SL, comprimidos sublinguales de ketorolaco 30 mg, de Asofarma. Caja de 8: se deshacen debajo de la lengua.\nAnalgésico antiinflamatorio para el dolor moderado a fuerte de pocos días, como después de una operación o de sacar una muela.\nNo se usa más de 5 días ni con úlcera, sangrado del estómago o problemas de riñón. Solo con indicación médica." },
  // 1101
  { nombre: "Dostinex 0.5mg x 8 Comp.", nota: "Dostinex 0,5 mg, comprimidos de cabergolina, de Pfizer. Caja de 8.\nBaja la prolactina alta y se usa para cortar la leche materna.\nPuede dar mareo, náuseas y bajar la presión. Solo con receta." },
  // 1104
  { nombre: "Emma x 28 Tabletas", nota: "Emma, anticonceptivo oral de Gutis con drospirenona 3 mg y etinilestradiol 0,02 mg. Caja de 28.\nEvita el embarazo.\nSe toma todos los días a la misma hora. Aumenta el riesgo de coágulos, más si fumás. Solo con receta." },
  // 1110
  { nombre: "Esomeprazol Calox 40mg x 28 Tab", nota: "Esomeprazol 40 mg, tabletas de laboratorios Calox. Caja de 28.\nBaja el ácido del estómago: para la gastritis, el reflujo, la acidez y las úlceras.\nSe toma antes del desayuno. Si lo usás por mucho tiempo, que lo controle el médico." },
  // 1111
  { nombre: "Esonex 20mg x 20 Tab", nota: "Esonex 20 mg, tabletas de esomeprazol, de Benessi. Caja de 20.\nBaja el ácido del estómago: para la gastritis, el reflujo, la acidez y las úlceras.\nSe toma antes del desayuno. Si lo usás por mucho tiempo, que lo controle el médico." },
  // 1112
  { nombre: "Espadol x 20 Tab", nota: "Espadol, comprimidos de Luveck: diclofenaco 50 mg, pridinol 4 mg (relajante muscular), dexametasona 1 mg y vitamina B12. Caja de 20.\nPara el dolor fuerte con contractura e inflamación, como el lumbago o la tortícolis.\nSe usa por pocos días y con comida. No se usa con úlcera del estómago ni en el embarazo. Solo con indicación médica." },
  // 1113
  { nombre: "Espontal x 30 Tab.", nota: "Espontal 0,4 mg, cápsulas de tamsulosina, de Panalab. Caja de 30.\nPara las molestias de la próstata agrandada: orinar seguido, de noche o con chorro débil.\nPuede marear al levantarse, sobre todo al principio. Antes de una operación de cataratas, avisá que lo tomás. Solo con receta." },
  // 1116
  { nombre: "Eutirox 100mg x 50 Tab.", nota: "Eutirox 100, tabletas de levotiroxina sódica 100 microgramos, de Merck. Caja de 50.\nHormona tiroidea para el hipotiroidismo (cuando la tiroides produce poca hormona).\nSe toma una vez al día en ayunas, de 30 minutos a 1 hora antes del desayuno, con agua. Solo con receta y control médico." },
  // 1117
  { nombre: "Eutirox 125mg x 50 Tab", nota: "Eutirox 125, tabletas de levotiroxina sódica 125 microgramos, de Merck. Caja de 50.\nHormona tiroidea para el hipotiroidismo (cuando la tiroides produce poca hormona).\nSe toma una vez al día en ayunas, de 30 minutos a 1 hora antes del desayuno, con agua. Solo con receta y control médico." },
  // 1118
  { nombre: "Eutirox 150mg x 50 Tab", nota: "Eutirox 150, tabletas de levotiroxina sódica 150 microgramos, de Merck. Caja de 50.\nHormona tiroidea para el hipotiroidismo (cuando la tiroides produce poca hormona).\nSe toma una vez al día en ayunas, de 30 minutos a 1 hora antes del desayuno, con agua. Solo con receta y control médico." },
  // 1119
  { nombre: "Eutirox 200mg x 50 Tab", nota: "Eutirox 200, tabletas de levotiroxina sódica 200 microgramos, de Merck. Caja de 50.\nHormona tiroidea para el hipotiroidismo (cuando la tiroides produce poca hormona).\nSe toma una vez al día en ayunas, de 30 minutos a 1 hora antes del desayuno, con agua. Solo con receta y control médico." },
  // 1120
  { nombre: "Eutirox 50mg x 50 Tab.", nota: "Eutirox 50, tabletas de levotiroxina sódica 50 microgramos, de Merck. Caja de 50.\nHormona tiroidea para el hipotiroidismo (cuando la tiroides produce poca hormona).\nSe toma una vez al día en ayunas, de 30 minutos a 1 hora antes del desayuno, con agua. Solo con receta y control médico." },
  // 1121
  { nombre: "Eutirox 75mg x 50 Tab.", nota: "Eutirox 75, tabletas de levotiroxina sódica 75 microgramos, de Merck. Caja de 50.\nHormona tiroidea para el hipotiroidismo (cuando la tiroides produce poca hormona).\nSe toma una vez al día en ayunas, de 30 minutos a 1 hora antes del desayuno, con agua. Solo con receta y control médico." },
  // 1122
  { nombre: "Eutirox 88mg x 50 Tab", nota: "Eutirox 88, tabletas de levotiroxina sódica 88 microgramos, de Merck. Caja de 50.\nHormona tiroidea para el hipotiroidismo (cuando la tiroides produce poca hormona).\nSe toma una vez al día en ayunas, de 30 minutos a 1 hora antes del desayuno, con agua. Solo con receta y control médico." },
  // 1126
  { nombre: "Femivital Advanced x 30 Cap.", nota: "Femivital Advanced, cápsulas de vitaminas para el embarazo con DHA, de Altian Pharma. Caja de 30.\nSuplemento para antes y durante el embarazo y la lactancia: vitaminas, minerales y omega 3.\nSe toma una al día, o como indique el médico." },
  // 1127
  { nombre: "Fenaxx XR x 1 Cap Uni.", nota: "Fenaxx XR, cápsula de diclofenaco potásico 150 mg de liberación prolongada, de Andifar. Se vende por cápsula.\nAntiinflamatorio para el dolor con inflamación de las articulaciones, la espalda y los músculos.\nSe toma con comida. No se usa con úlcera del estómago, en el embarazo ni si la aspirina te da asma o ronchas. Solo con indicación médica." },
  // 1132
  { nombre: "Ferrolent Folic x 30 Cap.", nota: "Ferrolent Fólico, cápsulas de fumarato ferroso 330 mg y ácido fólico 1000 mcg, de Newport. Caja de 30.\nPara prevenir y tratar la anemia por falta de hierro.\nPuede oscurecer las heces y estreñir. No lo tomes con leche, té o antiácidos. Guardalo lejos de los niños: el hierro de más es peligroso para ellos." },
  // 1135
  { nombre: "Ferrum Hausmann Mast x 30 Tab.", nota: "Ferrum Hausmann, tabletas masticables de hierro polimaltosado, de Vifor. Caja de 30.\nPara prevenir y tratar la anemia por falta de hierro.\nSe mastican durante o después de las comidas. Puede oscurecer las heces. Guardalo lejos de los niños." },
  // 1138
  { nombre: "Fixim 400mg x 1Tab. Uni.", nota: "Fixim 400 mg, tableta de cefixima, de Unipharm. Se vende por tableta.\nAntibiótico para infecciones por bacterias de la garganta, las amígdalas, el oído y la orina.\nAvisá si sos alérgico a la penicilina. Terminá el tratamiento aunque te sientas mejor. Solo con receta." },
  // 1139
  { nombre: "Flucand-T x 3 Cap.", nota: "Flucand-T, de PMB Pharma, caja de 3 tabletas: tinidazol 1 g y fluconazol 150 mg.\nPara las infecciones vaginales mixtas, por hongos y por parásitos o bacterias.\nNo tomes alcohol durante el tratamiento ni unos días después. No se usa en el embarazo. Solo con receta." },
  // 1140
  { nombre: "Fluconazol Calox 150mg x 1 Cap", nota: "Fluconazol 150 mg, cápsula de laboratorios Calox. Una cápsula.\nAntimicótico para la infección vaginal por hongos (candidiasis): con una sola cápsula suele alcanzar.\nSi no mejora en unos días o vuelve seguido, consultá. Solo con indicación médica." },
  // 1141
  { nombre: "Fluoxetina ASOL OXACT x 10 Cap.", nota: "Fluoxetina en cápsulas, genérico de ASOL. Caja de 10.\nAntidepresivo para la depresión, el trastorno obsesivo compulsivo, la bulimia y los ataques de pánico.\nTarda unas semanas en hacer efecto. No lo dejes de golpe sin hablar con tu médico. En jóvenes, avisá enseguida si aparecen pensamientos de hacerse daño. Solo con receta." },
  // 1142
  { nombre: "Fluzina 10mg x 30 Tab.", nota: "Fluzina 10 mg, tabletas de flunarizina, de Bussie. Caja de 30.\nPara prevenir la migraña y para el mareo (vértigo).\nDa sueño y puede abrir el apetito. Con depresión o Parkinson, consultá antes. Solo con receta." },
  // 1146
  { nombre: "Forziga 10mg x 30 Tab", nota: "Forxiga 10 mg, dapagliflozina, de AstraZeneca. Caja de 30.\nPara la diabetes tipo 2; también se usa en la insuficiencia del corazón y en la enfermedad de los riñones.\nTomá bastante agua. Puede dar infecciones de orina y hongos en los genitales. Solo con receta." },
  // 1148
  { nombre: "Fosfocil x 6 Cap", nota: "Fosfocil 500 mg, cápsulas de fosfomicina, de Senosiain. Caja de 6.\nAntibiótico para infecciones de las vías urinarias causadas por bacterias.\nTomalo por el tiempo que te indique tu médico, aunque te sientas mejor. Solo con receta." },
  // 1151
  { nombre: "Frenaler Forte x 16 Comp", nota: "Frenaler Forte, comprimidos de loratadina 10 mg y dexametasona 2 mg, de Roemmers. Caja de 16.\nAntialérgico con corticoide para las alergias fuertes: rinitis, ronchas y picazón.\nSe usa por pocos días, como indique el médico: el corticoide no es para tomar seguido. Con diabetes, puede subir el azúcar." },
  // 1155
  { nombre: "Gamalate B6 x 60 Tab.", nota: "Gamalate B6, grageas de Ferrer: glutamato de magnesio, GABA, GABOB y vitamina B6. Caja de 60.\nSe usa como complemento en los problemas leves a moderados de memoria y concentración.\nNo se da a menores de 6 años ni a quien toma levodopa para el Parkinson. Puede dar sueño: cuidado al manejar." },
  // 1156
  { nombre: "Gamalate x 1 Tab Uni.", nota: "Gamalate B6, gragea de Ferrer: glutamato de magnesio, GABA, GABOB y vitamina B6. Se vende por gragea.\nSe usa como complemento en los problemas leves a moderados de memoria y concentración.\nNo se da a menores de 6 años ni a quien toma levodopa para el Parkinson. Puede dar sueño: cuidado al manejar." },
  // 1157
  { nombre: "Gasveck x 1 Cap Uni.", nota: "Gasveck, cápsula de simeticona, de Luveck. Se vende por cápsula.\nPara los gases, los cólicos y la sensación de estómago inflado.\nSe toma después de las comidas y al acostarse." },
  // 1158
  { nombre: "Gemfibrozilo 600mg Lasante x 40 Tab.", nota: "Gemfibrozilo 600 mg, tabletas de laboratorios Lasante. Caja de 40.\nBaja los triglicéridos y sube el colesterol bueno, junto con la dieta y el ejercicio.\nSe toma 30 minutos antes del desayuno y de la cena. Avisá si tenés dolor muscular. Solo con receta." },
  // 1159
  { nombre: "Gesemet x 20 Tab.", nota: "Gesemet, comprimidos de doxilamina 10 mg y piridoxina (vitamina B6) 10 mg, de Mefasa. Caja de 20.\nPara las náuseas y los vómitos del embarazo.\nDa sueño: no manejes. Solo con indicación médica." },
  // 1160
  { nombre: "Geslutin 200mg x 1 Cap.", nota: "Geslutin-PNM 200 mg, cápsula blanda de progesterona, de Asofarma.\nHormona para apoyar el embarazo en sus primeras semanas, regular la regla y en la menopausia, con indicación médica.\nPuede dar sueño y mareo: mejor de noche. Solo con receta." },
  // 1163
  { nombre: "Glimepirida Calox 4mg x 30 Tab", nota: "Glimepirida 4 mg, tabletas de laboratorios Calox. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nPuede bajar demasiado el azúcar: no te saltes comidas y tené a mano algo dulce. Se toma con la comida y solo con receta." },
  // 1164
  { nombre: "Glisulin 850mg x 30 Tab.", nota: "Glisulin 850 mg, tabletas de metformina, de Merck. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nSe toma con las comidas; al principio puede dar molestias de estómago. Avisá a tu médico si tenés problemas de riñón y antes de un estudio con contraste. Solo con receta." },
  // 1165
  { nombre: "Glisulin XR 750mg x 30 Tab.", nota: "Glisulin XR 750 mg, tabletas de metformina de liberación prolongada, de Merck. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nSe toma una vez al día con la cena, sin partir ni masticar. Avisá a tu médico si tenés problemas de riñón. Solo con receta." },
  // 1166
  { nombre: "Grifoparkin x 30 Comp.", nota: "Grifoparkin, comprimidos de levodopa 250 mg y carbidopa 25 mg, de Luveck. Caja de 30.\nPara el Parkinson: mejora la rigidez, la lentitud y el temblor.\nNo lo dejes de golpe. Puede marear al levantarse. Las comidas con mucha proteína le quitan efecto. Solo con receta." },
  // 1170
  { nombre: "Heli 6 x 6 Tab.", nota: "Heli-6, tabletas de mebendazol 100 mg, de Karnel. Caja de 6.\nAntiparasitario para las lombrices y otros parásitos intestinales: una tableta 2 veces al día por 3 días.\nLo mejor es tratar a toda la familia a la vez. No se usa en el embarazo." },
  // 1174
  { nombre: "Hiperlipen x 10 Tab. Uni.", nota: "Hiperlipen 100 mg, tabletas de ciprofibrato, de Sanofi. Se vende por tableta.\nBaja los triglicéridos y el colesterol, junto con la dieta y el ejercicio.\nAvisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  // 1175
  { nombre: "Hiperlipen x 30 Tab.", nota: "Hiperlipen 100 mg, tabletas de ciprofibrato, de Sanofi. Caja de 30.\nBaja los triglicéridos y el colesterol, junto con la dieta y el ejercicio.\nAvisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  // 1177
  { nombre: "Ibandronato Calox 150mg x 1 Tab.", nota: "Ibandronato 150 mg, tableta de laboratorios Calox: una al mes.\nPara la osteoporosis después de la menopausia: fortalece los huesos.\nSe toma en ayunas, con un vaso lleno de agua, y no hay que acostarse ni comer en la hora siguiente. Solo con receta." },
  // 1180
  { nombre: "Indulan x 10 Tab", nota: "Indulan 25 mg, tabletas de dexketoprofeno, de Lancasco. Caja de 10.\nAnalgésico antiinflamatorio para el dolor de leve a moderado: muscular, de muelas, menstrual o de golpes.\nSe toma con comida. No se usa con úlcera del estómago, en el embarazo ni si la aspirina te da asma o ronchas. Solo con indicación médica." },
  // 1181
  { nombre: "Intrafer x 30 Tab.", nota: "Intrafer, tabletas de hierro 30 mg y ácido fólico 250 mcg, de Unipharm. Caja de 30.\nPara prevenir y tratar la anemia por falta de hierro.\nPuede oscurecer las heces y estreñir. No lo tomes con leche, té o antiácidos. Guardalo lejos de los niños: el hierro de más es peligroso para ellos." },
  // 1182
  { nombre: "Isoprinosine 500mg Tab. Uni.", nota: "Isoprinosine 500 mg, tableta de inosina pranobex (metisoprinol), de Newport. Se vende por tableta.\nAntiviral que refuerza las defensas, para el herpes y otras infecciones por virus.\nPuede subir el ácido úrico: con gota, consultá antes. Solo con indicación médica." },
  // 1183
  { nombre: "Isox \"15D\" x 15 Cap.", nota: "Isox 15D, cápsulas de itraconazol 100 mg, de Senosiain. Caja de 15.\nAntimicótico para las infecciones por hongos de la piel, las uñas y la vagina.\nSe toma con comida. No se usa en el embarazo ni con insuficiencia del corazón. Solo con receta." },
  // 1184
  { nombre: "Isox \"3D\" x 6 Cap.", nota: "Isox 3D, cápsulas de itraconazol 100 mg, de Senosiain. Caja de 6.\nAntimicótico para la infección vaginal por hongos y otras de la piel: es un tratamiento de 3 días.\nSe toma con comida. No se usa en el embarazo ni con insuficiencia del corazón. Solo con receta." },
  // 1185
  { nombre: "Ivexterm x 2 Tab", nota: "Ivexterm 6 mg, tabletas de ivermectina, de Grossman. Caja de 2.\nAntiparasitario para lombrices intestinales, la sarna y los piojos.\nSe toma con el estómago vacío, en la dosis que indique el médico según el peso. No se usa en el embarazo ni en niños de menos de 15 kg." },
  // 1186
  { nombre: "Kafam 40mg x 10 Tab.", nota: "Kafam 40 mg, tabletas de famotidina, de Karnel. Caja de 10.\nBaja el ácido del estómago: para la acidez, la gastritis y las úlceras.\nSe toma de noche o como indique el médico." },
  // 1187
  { nombre: "Kaler x 30 Tab", nota: "Kaler 1 mg, comprimidos de ketotifeno, de Karnel. Caja de 30.\nAntialérgico para prevenir el asma alérgico, la rinitis y las alergias de la piel; no sirve para una crisis de asma.\nDa sueño, sobre todo al principio: no manejes." },
  // 1188
  { nombre: "Kalman \"D\" x 30 Cap.", nota: "Kalman-D 600 mg, cápsulas de carbonato de calcio 600 mg con vitamina D3 200 UI, de Arsal. Caja de 30.\nSuplemento de calcio para los huesos, como en la osteoporosis.\nSe toma con comida. Si tomás otros medicamentos, preguntá: el calcio les quita absorción a algunos." },
  // 1189
  { nombre: "Kalman \"D\" x 60 Cap.", nota: "Kalman-D 600 mg, cápsulas de calcio 600 mg con vitamina D3 200 UI, de Arsal. Caja de 60.\nSuplemento de calcio para los huesos, como en la osteoporosis.\nSe toma con comida. Si tomás otros medicamentos, preguntá: el calcio les quita absorción a algunos." },
  // 1192
  { nombre: "Klaromin x 30 Tab", nota: "Klaromin 5 mg, tabletas de desloratadina, de Karnel. Caja de 30.\nAntialérgico para la rinitis alérgica (estornudos, moquera, picazón de nariz y ojos) y las ronchas.\nCasi no da sueño." },
  // 1195
  { nombre: "Lasix 40mgx 20 Tab", nota: "Lasix 40 mg, tabletas de furosemida, de Sanofi. Caja de 20.\nDiurético para la hinchazón por retención de líquidos y la presión alta.\nHace orinar mucho: tomalo temprano. Puede bajar el potasio. Solo con receta y control médico." },
  // 1203
  { nombre: "Liposan 20mg x 30 Tab.", nota: "Liposan 20 mg, comprimidos de atorvastatina, de Rooster. Caja de 30.\nBaja el colesterol malo (LDL) y los triglicéridos, junto con la dieta y el ejercicio.\nNo se usa en el embarazo. Avisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  // 1205
  { nombre: "Liposan 80mg x 30 Tab.", nota: "Liposan 80 mg, comprimidos de atorvastatina, de Rooster. Caja de 30.\nBaja el colesterol malo (LDL) y los triglicéridos, junto con la dieta y el ejercicio.\nNo se usa en el embarazo. Avisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  // 1206
  { nombre: "Litiocar x 30 Tab.", nota: "Litiocar 300 mg, comprimidos de carbonato de litio, de Quimifar. Caja de 30.\nPara el trastorno bipolar: previene las crisis de manía y de depresión.\nHay que hacerse exámenes de sangre seguidos para medir el litio. Tomá bastante agua y no cambies de golpe la sal en la comida. Solo con receta y control médico." },
  // 1207
  { nombre: "Loratadina MK x 1 Tab. Uni.", nota: "Loratadina en tableta, de laboratorios MK. Se vende por tableta.\nAntialérgico para la rinitis alérgica (estornudos, moquera, picazón de nariz y ojos) y las ronchas.\nCasi no da sueño." },
  // Lote 13 (4 de noviembre de 2026): por impresiones, los 60 primeros sin nota
  // de la cuarta lectura de Search Console, aprobadas por el usuario ("Todas van").
  // La fuente de cada una, en notas-propuestas-lote-13.xlsx. El número es el puesto
  // en impresiones entre los productos sin nota.
  // 9
  { nombre: "Naftalina Bolsita x 7", nota: "Naftalina, bolsita de 7 bolitas, para alejar las polillas de la ropa guardada.\nEs tóxica: si se traga, daña los glóbulos rojos y puede afectar otros órganos.\nGuardala lejos de los niños y las mascotas. Si alguien la traga, buscá atención médica enseguida." },
  // 12
  { nombre: "Clivan Plus Crema Vag. 20G.", nota: "Clivan Plus, crema vaginal de clindamicina 2 % y miconazol 2 %, tubo de 20 g con aplicador.\nCombina un antibiótico y un antimicótico para infecciones vaginales por bacterias y por hongos.\nSolo con receta médica. Terminá el tratamiento aunque ya estés mejor." },
  // 24
  { nombre: "Nestogeno 2 900g", nota: "Nestógeno 2, fórmula infantil de Nestlé, lata de 900 g.\nEl número va según la etapa del bebé: preguntale al pediatra cuál le corresponde.\nLa leche materna es el mejor alimento para el bebé." },
  // 25
  { nombre: "Dayamineral Jbe 240 ml.", nota: "Dayamineral, jarabe multivitamínico con minerales, frasco de 240 ml.\nTrae vitamina C, B6 y B12, niacinamida, hierro, calcio, fósforo, magnesio, manganeso, yodo e inositol, entre otros.\nEs un suplemento: no reemplaza una alimentación variada. En niños, preguntá la dosis." },
  // 26
  { nombre: "Delorflex x 1 Tab", nota: "Delor Flex, naproxeno con carisoprodol. Se vende por tableta.\nCombina un antiinflamatorio y un relajante muscular para el dolor de espalda, las torceduras y las contracturas.\nPuede dar sueño: no manejes ni tomes alcohol. El carisoprodol puede crear dependencia: solo con indicación médica." },
  // 33
  { nombre: "Higastion x 20 Amp.", nota: "Higastion, ampollas bebibles con alcachofa, rábano negro, hinojo, menta, papaya, piña, magnesio y Lactobacillus acidophilus. Caja de 20.\nEs un producto natural.\nSi tenés molestias del estómago que no se van, consultá a tu médico." },
  // 34
  { nombre: "Venda de Yeso 6 X 5", nota: "Venda de yeso de 6 pulgadas de ancho por 5 yardas de largo, por rollo.\nSe usa para hacer las férulas y los yesos que inmovilizan fracturas y torceduras.\nLa coloca el médico o el personal de salud." },
  // 40
  { nombre: "Qualizol HC Crema 25G.", nota: "Qualizol HC, crema de clotrimazol, clioquinol, neomicina e hidrocortisona, tubo de 25 g.\nPara infecciones de la piel por hongos o bacterias que vienen con inflamación y picazón.\nSolo con indicación médica. No la uses por mucho tiempo ni en la cara sin que te la indiquen." },
  // 43
  { nombre: "Viscof \"D\" Jbe 100ml", nota: "Viscof-D, jarabe de cetirizina, fenilefrina y dextrometorfano, con mentol. Frasco de 100 ml.\nPara la tos seca con alergia o resfriado: nariz tapada, estornudos y moqueo.\nPuede dar sueño. En niños, solo con indicación médica. Con presión alta, consultá antes." },
  // 46
  { nombre: "Sargenor Forte x 10 Bebibles", nota: "Sargenor Forte, aspartato de arginina 5 g por ampolla, caja de 10 ampollas bebibles.\nPreguntanos cómo se toma o consultá a tu médico." },
  // 47
  { nombre: "Clinfol Duo x 7 Ovulos", nota: "Clinfol Duo, óvulos vaginales de clindamicina con ketoconazol, caja de 7.\nCombina un antibiótico y un antimicótico para infecciones vaginales por bacterias y por hongos.\nSolo con receta médica. Terminá el tratamiento aunque ya estés mejor." },
  // 50
  { nombre: "Pozaril 1000 x 30 Cap", nota: "Pozaril 1000, cápsulas de omega 3 de 1000 mg, caja de 30.\nEs un suplemento alimenticio: no reemplaza un medicamento ni una alimentación variada." },
  // 54
  { nombre: "Rupax Jarabe 120 ml", nota: "Rupax, rupatadina en solución oral (jarabe), frasco de 120 ml.\nAntialérgico (antihistamínico) para la rinitis alérgica (estornudos, moqueo, nariz tapada, picazón de nariz y ojos) y la urticaria.\nEs para niños de 2 a 11 años: la dosis va según el peso, con indicación médica." },
  // 57
  { nombre: "N Clozapina 100mg x 30 tabletas", nota: "Clozapina 100 mg, caja de 30 tabletas.\nAntipsicótico para la esquizofrenia cuando otros tratamientos no dieron resultado.\nSolo con receta y control médico, con análisis de sangre periódicos. No la dejes sin hablar antes con tu médico." },
  // 59
  { nombre: "Diplona Tonico 180ml", nota: "Diplona, tónico capilar con resorcina, bálsamo del Perú, tintura de quina y extracto de cebolla. Frasco de 180 ml.\nSe aplica en el cuero cabelludo.\nEvitá que llegue a los ojos." },
  // Lote 14 (6 de noviembre de 2026): los productos que se ven en /catalogo sin
  // buscar (la repisa "Lo más vendido" y las doce de cada categoría) y no tenían
  // nota, a pedido del usuario. Las de los productos con foto propia salen de la
  // caja de la foto; las demás, de Punto Farma, Farmacias San Nicolás, PLM y
  // MedlinePlus. La fuente de cada una, en notas-propuestas-lote-14.xlsx. El
  // comentario dice la repisa y el puesto en ella.
  // Tabletas y cápsulas, 7
  { nombre: "Nervotiamin x 1 Tab Uni.", nota: "Nervotiamin D, tableta de doxilamina 25 mg, de Ancalmo. Se vende por tableta.\nAyuda a dormir cuando cuesta conciliar el sueño, y solo por poco tiempo: media o una tableta 30 minutos antes de acostarte.\nDa sueño: no manejes ni tomes alcohol. No es para menores de 15 años. Si la necesitás más de 2 semanas, consultá a tu médico." },
  // Jarabes y suspensiones, 3
  { nombre: "Lomeb 20/60 Susp. 10ml", nota: "Lomeb 60/20, suspensión oral de mebendazol 60 mg y quinfamida 20 mg, de Pharmaética. Frasco de 10 ml.\nAntiparasitario: el mebendazol actúa contra las lombrices intestinales y la quinfamida contra las amebas.\nAgitalo antes de usarlo. En niños pequeños y en el embarazo, solo con indicación médica." },
  // Jarabes y suspensiones, 5
  { nombre: "Broncopulmin Jbe. 120ml", nota: "Bronco Pulmín Multisíntomas, jarabe sabor cereza, frasco de 120 ml: cada 5 ml trae dextrometorfano 15 mg, guaifenesina 100 mg y clorfeniramina 4 mg.\nPara la tos, la flema, el moqueo y los estornudos de la gripe y la alergia.\nDa sueño: no manejes. No se da a menores de 4 años; en niños más grandes, preguntá la dosis." },
  // Jarabes y suspensiones, 6
  { nombre: "Muksolve \"DX\" Jbe 120ml", nota: "Muksolve DX, de Henie, frasco de 120 ml: ambroxol 15 mg y dextrometorfano 7,5 mg por 5 ml. La caja dice que es apto para diabéticos.\nPara la tos: el dextrometorfano la calma y el ambroxol afloja la flema.\nPuede dar sueño. No se da a menores de 4 años; en niños más grandes, solo con indicación médica." },
  // Jarabes y suspensiones, 7
  { nombre: "Vick 44 Jbe 120ml", nota: "Vick 44, jarabe de guaifenesina 200 mg y dextrometorfano 20 mg por cada 15 ml. Frasco de 120 ml con vasito dosificador.\nPara la tos seca y la tos con flema: calma la tos y afloja la flema del pecho.\nNo se da a menores de 4 años. Si la tos dura más de una semana o viene con fiebre, consultá a tu médico." },
  // Cremas, ungüentos y geles, 1
  { nombre: "Betaderm GC Crema 30G", nota: "Betaderm GC, crema de betametasona 0,05 %, gentamicina 0,1 % y clotrimazol 1 %. Tubo de 30 g.\nUne un corticoide, un antibiótico y un antimicótico: para inflamaciones de la piel con infección por hongos o bacterias.\nEs de uso externo: no la pongas en los ojos ni en heridas profundas, ni en bebés menores de un año. Usala solo por el tiempo que te indique tu médico." },
  // Cremas, ungüentos y geles, 3
  { nombre: "Betaderm GC Crema 15G.", nota: "Betaderm GC, crema de betametasona 0,05 %, gentamicina 0,1 % y clotrimazol 1 %. Tubo de 15 g.\nUne un corticoide, un antibiótico y un antimicótico: para inflamaciones de la piel con infección por hongos o bacterias.\nEs de uso externo: no la pongas en los ojos ni en heridas profundas, ni en bebés menores de un año. Usala solo por el tiempo que te indique tu médico." },
  // Cremas, ungüentos y geles, 5
  { nombre: "Fungifar Crema 15G.", nota: "Fungifar C, crema antimicótica de clotrimazol 1 %. Tubo de 15 g.\nPara los hongos de la piel, como el pie de atleta y la tiña del cuerpo o de la ingle.\nSe pone en la piel limpia y seca. Si no mejora en unas semanas, consultá a tu médico." },
  // Cremas, ungüentos y geles, 10
  { nombre: "Gencloben Crema 30G.", nota: "Gencloben Triple Acción, crema de gentamicina, betametasona y clotrimazol, de Caplin Point. Tubo de 30 g.\nUne un antibiótico, un corticoide y un antimicótico: para inflamaciones de la piel con infección por hongos o bacterias.\nEs de uso externo. Usala solo por el tiempo que te indique tu médico." },
  // Cremas, ungüentos y geles, 12
  { nombre: "NeoEpitel Crema 30G.", nota: "Neo-Epitel, crema de neomicina y acetato de clostebol. Tubo de 30 g.\nCicatrizante con antibiótico: el clostebol ayuda a que sanen las heridas, raspones y quemaduras leves, y la neomicina evita que se infecten.\nEs de uso externo. Ponela en poca cantidad y no en heridas grandes: la neomicina puede pasar a la sangre por la piel lastimada. En el embarazo o la lactancia, consultá antes." },
  // Higiene y cuidado personal, 11
  { nombre: "Dermizol Shampoo 60ml", nota: "Dermizol, champú anticaspa de ketoconazol 2 %. Frasco de 60 ml.\nControla la caspa, la descamación y la picazón del cuero cabelludo.\nEs de uso externo: evitá que llegue a los ojos." },
  // Inyectables, 1
  { nombre: "Alergil x 1 Vial 10ml", nota: "Alergil inyectable, difenhidramina 10 mg/ml. Vial de 10 ml, para el músculo o la vena.\nAntialérgico para reacciones alérgicas como ronchas, picazón o hinchazón.\nDa sueño. La aplica un profesional y solo con indicación médica. No se usa en niños menores de 3 años." },
  // Inyectables, 7
  { nombre: "Gynotren Depot x 1 Amp", nota: "La caja dice Gytrogen Depot: acetato de medroxiprogesterona 150 mg/ml en suspensión inyectable, de Arsal. Vial de 1 ml.\nAnticonceptivo inyectable: una inyección cada 3 meses, en el músculo.\nUsada por mucho tiempo puede bajar el calcio de los huesos. No protege de las infecciones de transmisión sexual. Solo con indicación médica." },
  // Inyectables, 11
  { nombre: "Rocefort 1G. I.M. x 1 Vial", nota: "Rocefort 1 g I.M., ceftriaxona de Vijosa: un vial de 1 g con su diluyente de lidocaína al 1 % (3,5 ml).\nAntibiótico inyectable para infecciones como neumonía, bronquitis, otitis, sinusitis, faringitis, infecciones urinarias y de la piel, y gonorrea.\nSolo con receta médica: se aplica en el músculo y la aplica un profesional. Avisá si sos alérgico a la penicilina o a otro antibiótico." },
  // Gotas y colirios, 1
  { nombre: "Tevirin Gotas x 1", nota: "Tevirin, solución oftálmica estéril de nafazolina 0,02 %, de Andifar. Frasco de 5 ml.\nRefresca y quita el rojo de los ojos irritados.\nNo lo uses más de 3 días seguidos sin indicación médica ni si tenés glaucoma. Si te duele el ojo o ves distinto, dejalo y consultá." },
  // Gotas y colirios, 3
  { nombre: "Lagrimax Colirio 10ml", nota: "Lagrimax, colirio de nafazolina 0,02 % con hidroxipropilmetilcelulosa 0,3 %, de Andifar. Frasco de 10 ml.\nQuita el rojo de los ojos irritados y los lubrica, como una lágrima artificial.\nNo lo uses más de 3 días seguidos sin indicación médica ni si tenés glaucoma. Si te duele el ojo o ves distinto, dejalo y consultá." },
  // Gotas y colirios, 7
  { nombre: "Hidroclor Colirio 5ml", nota: "Hidroclor, colirio de cloranfenicol (antibiótico) y dexametasona (corticoide). Frasco de 5 ml.\nPara infecciones de los ojos por bacterias que vienen con inflamación.\nSolo con indicación médica y por pocos días: el corticoide usado de más puede dañar el ojo. No se usa con glaucoma ni con herpes en el ojo, ni en niños menores de 3 años." },
  // Gotas y colirios, 8
  { nombre: "Nostrila Gotas 15ml", nota: "Nostrila gotas, solución salina de cloruro de sodio al 0,9 %. Frasco de 15 ml, con un aspirador nasal de perilla.\nLimpia y humedece la nariz tapada o reseca y ayuda a sacar el moco.\nNo lleva medicamento ni alcohol." },
  // Gotas y colirios, 9
  { nombre: "Aeroom Gotas 15ml", nota: "Aero-OM gotas, simeticona 100 mg/ml en suspensión oral sabor fresa, de OM. Frasco de 15 ml.\nPara los gases, la llenura y el estómago inflado.\nSe puede mezclar con un poco de agua o con la fórmula del bebé. En bebés y niños, preguntale al pediatra la dosis." },
  // Gotas y colirios, 11
  { nombre: "Nostrila Spray Nasal 30ml", nota: "Nostrila spray, solución salina de cloruro de sodio al 0,9 %. Frasco de 30 ml, unas 200 aplicaciones, con un aspirador nasal de perilla.\nLimpia y humedece la nariz tapada o reseca y ayuda a sacar el moco.\nNo lleva medicamento ni alcohol." },
  // Primeros auxilios y material médico, 7
  { nombre: "Jeringa de Prueba x 1", nota: "Jeringa desechable de 1 ml con aguja, estéril, por unidad.\nSirve para medir y aplicar dosis pequeñas.\nEs de un solo uso." },
  // Cuidado del bebé, 10
  { nombre: "Johnsons Shampoo 50ml", nota: "Champú Johnson's Baby, frasco de 50 ml.\nSuave, para lavar el pelo del bebé y de los niños.\nTamaño chico, para la pañalera o los viajes." },
  // Cuidado del bebé, 11
  { nombre: "Enfamil \"1\" 800G.", nota: "Enfamil 1, fórmula infantil de Mead Johnson, lata de 800 g.\nEl número va según la etapa del bebé: preguntale al pediatra cuál le corresponde.\nLa leche materna es el mejor alimento para el bebé." },
  // Cuidado del bebé, 12
  { nombre: "Gancho Pañal Gerber x 2 Pares", nota: "Ganchos de seguridad Gerber para el pañal de tela, 2 pares.\nSirven para cerrar el pañal de tela.\nRevisá que queden bien cerrados y guardalos lejos del alcance del bebé." },
  // Sobres y polvos, 2
  { nombre: "Sudagrip Te x 1 Sobre Uni.", nota: "Sudagrip Té, antigripal en polvo de Paill, sobre de 15 g: acetaminofén 500 mg, fenilefrina 10 mg, clorfeniramina 4 mg, amantadina 50 mg y vitamina C.\nSe disuelve en agua. Alivia el dolor de cabeza y de cuerpo, la fiebre, la nariz tapada, los estornudos y el lagrimeo de la gripe.\nDa sueño. No lo juntes con otros productos con acetaminofén. No se usa en el embarazo ni con presión alta, glaucoma o próstata agrandada." },
  // Sobres y polvos, 5
  { nombre: "Decalan x 1 Sobre de 4 Tab.", nota: "Decalan, tabletas para chupar de lidocaína 3 mg y cloruro de cetilpiridinio 1,5 mg, sabor menta. Sobre de 4 tabletas.\nAnestésico y antiséptico: alivian el dolor de garganta, la faringitis, las aftas y las molestias de la boca por gripe o catarro.\nSe dejan disolver en la boca. Si los síntomas siguen más de una semana, consultá a tu médico." },
  // Sprays e inhaladores, 2
  { nombre: "Decalan Spray 20ml", nota: "Decalan, spray nasal descongestionante de oximetazolina 0,05 %, menta fresca. Frasco de 20 ml.\nDestapa la nariz en el resfriado, la gripe o la alergia.\nNo lo uses más de 3 días seguidos: la nariz se puede volver a tapar peor. En niños o con presión alta, consultá antes." },
  // Sprays e inhaladores, 4
  { nombre: "Fri Spray 20ml", nota: "Fri, spray nasal de nafazolina 0,1 %, de Andifar.\nDescongestionante: alivia la nariz tapada.\nEs para adultos y mayores de 12 años. No lo uses más de 3 días seguidos: la nariz se puede volver a tapar peor." },
  // Sprays e inhaladores, 7
  { nombre: "Septidex Spray", nota: "Septidex, aerosol para la piel con lidocaína (anestésico) y tres antibióticos: neomicina, polimixina B y bacitracina.\nPara cortaduras, raspones y quemaduras leves: calma el dolor y ayuda a que no se infecten.\nEs de uso externo. Usalo en poca cantidad y no en heridas grandes o profundas: la neomicina puede pasar a la sangre por la piel lastimada." },
  // Sprays e inhaladores, 8
  { nombre: "Violeta Genciana Spray 120ml", nota: "Violeta de genciana en spray, frasco de 120 ml.\nAntiséptico de uso externo: un colorante que se pone sobre la piel para desinfectar.\nMancha la piel y la ropa, a veces para siempre. No la uses en la cara ni en las partes íntimas, y dejala si irrita." },
  // Sprays e inhaladores, 12
  { nombre: "Nasakem Spray", nota: "Nasakem, spray nasal descongestionante de nafazolina, de Medikem.\nPara la nariz tapada por gripe, resfriado, rinitis alérgica o sinusitis.\nNo lo uses más de 3 días seguidos: la nariz se puede volver a tapar peor. Con presión alta, en el embarazo o la lactancia, consultá antes." },
  // Cosméticos y cuidado de la piel, 6
  { nombre: "Dermacare Gel Zabila 8 Oz.", nota: "Gel de zábila (aloe vera) de Dermacare, frasco de 8 onzas.\nPara refrescar e hidratar la piel.\nEs de uso externo." },
  // Cosméticos y cuidado de la piel, 7
  { nombre: "Nivea Lata 50ml.", nota: "Crema Nivea en lata de 50 ml, la clásica.\nHidrata la piel seca de la cara, las manos y el cuerpo.\nNo protege del sol." },
  // Cosméticos y cuidado de la piel, 8
  { nombre: "Nivea Tarro 200 ml", nota: "Crema Nivea en tarro de 200 ml, la clásica.\nHidrata la piel seca de la cara, las manos y el cuerpo.\nNo protege del sol." },
  // Cosméticos y cuidado de la piel, 9
  { nombre: "Nutrine Vaselina Sol 46G.", nota: "Vaselina Nutrine (jalea pura de petróleo), tarro de 46 g.\nProtege y suaviza la piel seca, los labios partidos y la piel del bebé con pañalitis.\nRinde más si la ponés con la piel todavía húmeda. Si tenés acné, no la uses en la cara." },
  // Cosméticos y cuidado de la piel, 10
  { nombre: "Padies Algodon Facial x 100 Uni.", nota: "Algodón facial Padies, paquete de 100.\nPara desmaquillarte, limpiar la cara y aplicar tónicos o lociones.\nSe usa una vez y se bota." },
  // Cosméticos y cuidado de la piel, 11
  { nombre: "Ponds \"S\" Azul 50 G.", nota: "Crema Pond's S humectante, frasco de 50 g.\nHidrata y nutre la piel de la cara; está pensada para la piel seca a muy seca.\nNo protege del sol." },
  // Cosméticos y cuidado de la piel, 12
  { nombre: "Roatan Tropic Kids 50 SPF", nota: "Bloqueador solar Roatán Kids, FPS 50+, para niños.\nPonéselo 15 minutos antes de salir al sol y volvé a ponerlo por lo menos cada 2 horas, y más seguido si se mete al agua o suda.\nEn bebés menores de 6 meses no se recomienda: mejor sombra y ropa, y preguntale al pediatra." },
  // Vitaminas y suplementos, 4
  { nombre: "Oxido de Zinc x 1 Bolsita \"P\"", nota: "Óxido de zinc en polvo, bolsita pequeña.\nProtector de la piel: la seca un poco y alivia las irritaciones y rozaduras.\nEs de uso externo. Guardalo lejos de los niños." },
  // Vitaminas y suplementos, 5
  { nombre: "Oralectril Manzana 450ml", nota: "Oralectril sabor manzana, suero oral de Finlay: sales de rehidratación oral.\nPara prevenir y tratar la deshidratación leve o moderada por diarrea, también en niños.\nTomalo a sorbos. Si los vómitos no paran o el bebé tiene menos de un mes, consultá al médico." },
  // Vitaminas y suplementos, 6
  { nombre: "Oralectril Cereza 450ml", nota: "Oralectril sabor cereza, suero oral de Finlay: sales de rehidratación oral.\nPara prevenir y tratar la deshidratación leve o moderada por diarrea, también en niños.\nTomalo a sorbos. Si los vómitos no paran o el bebé tiene menos de un mes, consultá al médico." },
  // Vitaminas y suplementos, 7
  { nombre: "Oralectril Coco x 1 Bote", nota: "Oralectril sabor coco, suero oral de Finlay: sales de rehidratación oral. Se vende por bote.\nPara prevenir y tratar la deshidratación leve o moderada por diarrea, también en niños.\nTomalo a sorbos. Si los vómitos no paran o el bebé tiene menos de un mes, consultá al médico." },
  // Vitaminas y suplementos, 8
  { nombre: "Oralectril Diabetic 450ml", nota: "Oralectril Diabetic, suero oral de Finlay sin azúcar: sales de rehidratación oral.\nPara reponer el agua y las sales que se pierden con la diarrea, sin sumar azúcar.\nTomalo a sorbos. Si los vómitos no paran, consultá al médico." },
  // Vitaminas y suplementos, 10
  { nombre: "Oralectril Uva 450ml", nota: "Oralectril sabor uva, suero oral de Finlay: sales de rehidratación oral.\nPara prevenir y tratar la deshidratación leve o moderada por diarrea, también en niños.\nTomalo a sorbos. Si los vómitos no paran o el bebé tiene menos de un mes, consultá al médico." },
  // Vitaminas y suplementos, 12
  { nombre: "Oralectril Piña 450ml", nota: "Oralectril sabor piña, suero oral de Finlay: sales de rehidratación oral.\nPara prevenir y tratar la deshidratación leve o moderada por diarrea, también en niños.\nTomalo a sorbos. Si los vómitos no paran o el bebé tiene menos de un mes, consultá al médico." },
  // Óvulos y supositorios, 2
  { nombre: "Andivagil \"C\" 500mg x 2 Ovul.", nota: "Andi-Vagil C 500, óvulos vaginales de clotrimazol 500 mg, de Andifar. Caja de 2.\nAntimicótico para la infección vaginal por hongos (candidiasis). Se pone de noche, al acostarte.\nSi es la primera vez que tenés estos síntomas, o si estás embarazada, consultá a tu médico antes. Mientras dure el tratamiento, no uses tampones ni duchas vaginales." },
  // Óvulos y supositorios, 10
  { nombre: "Albothyl Laprin x 6 Ovul.", nota: "Albothyl, óvulos vaginales de policresuleno. Caja de 6.\nSe usan en el flujo vaginal por bacterias, tricomonas u hongos y en las erosiones del cuello del útero: ayudan a que el tejido dañado sane.\nSe pone uno de noche, al acostarte. Durante el tratamiento, evitá las relaciones sexuales y los jabones irritantes. Puede dar resequedad. Solo con indicación médica." },
  // Óvulos y supositorios, 11
  { nombre: "Andivagil \"C\" 100 mg x 1 Ovul. Uni.", nota: "Andi-Vagil C, óvulo vaginal de clotrimazol 100 mg, de Andifar. Se vende por unidad.\nAntimicótico para la infección vaginal por hongos (candidiasis): un óvulo por noche, al acostarte, 6 días seguidos.\nSi es la primera vez que tenés estos síntomas, consultá a tu médico antes. Mientras dure el tratamiento, no uses tampones ni duchas vaginales." },
  // Óvulos y supositorios, 12
  { nombre: "Andivagil \"C\" 500mg x 1 Ovul. Uni", nota: "Andi-Vagil C 500, óvulo vaginal de clotrimazol 500 mg, de Andifar. Se vende por unidad.\nAntimicótico para la infección vaginal por hongos (candidiasis). Se pone de noche, al acostarte.\nSi es la primera vez que tenés estos síntomas, o si estás embarazada, consultá a tu médico antes. Mientras dure el tratamiento, no uses tampones ni duchas vaginales." },
  // Cuidado femenino, 8
  { nombre: "Kotex Tampon x 8", nota: "Tampones Kotex, caja de 8.\nPara la menstruación: se ponen adentro de la vagina.\nCambialo por lo menos cada 8 horas y usá el de menor absorción que te sirva: así baja el riesgo del síndrome de choque tóxico." },
  // Cuidado femenino, 9
  { nombre: "Kotex Dasys x 15", nota: "Protectores diarios Kotex, paquete de 15.\nPara el flujo de todos los días o los días de poco sangrado.\nSe vende por paquete." },
  // Cuidado femenino, 10
  { nombre: "Kotex Manzanilla C/ Alas x 10", nota: "Toallas sanitarias Kotex con manzanilla y con alas, paquete de 10.\nPara la menstruación: las alas las sujetan a la ropa interior.\nSe vende por paquete." },
  // Cuidado femenino, 11
  { nombre: "Saba Protector Diario x 20", nota: "Protectores diarios Saba, paquete de 20.\nPara el flujo de todos los días o los días de poco sangrado.\nSe vende por paquete." },
  // Otros productos, 7
  { nombre: "Zorritone x 1 Barra", nota: "Caramelos Zorritone de mentol, de Ancalmo. Se vende por barra.\nRefrescan y alivian la garganta irritada.\nLlevan azúcar: con diabetes, tenelo en cuenta. No abuses: el mentol en exceso puede irritar el estómago." },
  // Otros productos, 10
  { nombre: "Mentolina x 1 Latita", nota: "Mentolina, ungüento mentolado en latita: mentol, alcanfor, eucalipto, esencia de trementina y salicilato de metilo.\nSe frota sobre la piel para aliviar la congestión del resfriado y las molestias musculares.\nEs de uso externo: el alcanfor es tóxico si se traga. No la pongas en heridas y guardala lejos de los niños." },
  // Otros productos, 11
  { nombre: "Vive Orig. x 1 Cart.", nota: "Condones Vive Original, de látex.\nBien usados de principio a fin, ayudan a prevenir el embarazo y las infecciones de transmisión sexual, incluido el VIH.\nUsá uno nuevo cada vez y no lo combines con lubricantes de aceite, que debilitan el látex." },
  // Lote 12, "Siguientes, sin publicar" (puestos 1209 a 1274 en ventas, notas-propuestas-lote-12.xlsx),
  // con su ficha de MedlinePlus. Aprobadas por el usuario el 2 de diciembre de 2026 ("hazlo ahora").
  // Afuera: N Clozapina 100 (ya tenía nota) y Nebilet (ya no está en el catálogo).
  { nombre: "Lyrica 75mg x 28 Tab.", nota: "Lyrica 75 mg, cápsulas de pregabalina, de Pfizer. Caja de 28.\nPara el dolor por daño de los nervios (como el de la diabetes o la culebrilla), la fibromialgia y algunas convulsiones.\nDa mareo y sueño: no manejes hasta saber cómo te afecta. No lo dejes de golpe. Solo con receta." },
  { nombre: "Medrol 16mg x 14 Tab.", nota: "Medrol 16 mg, tabletas de metilprednisolona, de Pfizer. Caja de 14.\nCorticoide para inflamaciones y alergias fuertes, el asma y otras enfermedades en las que hay que bajar la inflamación.\nSe toma con comida. Si lo tomaste varios días, no lo dejes de golpe: la dosis se baja de a poco. Solo con receta." },
  { nombre: "Memantina MK x 28 Tab", nota: "Memantina, tabletas de laboratorios MK. Caja de 28.\nPara la enfermedad de Alzheimer moderada a grave: ayuda con la memoria y el día a día.\nPuede dar mareo, dolor de cabeza y estreñimiento. Solo con receta." },
  { nombre: "Metformina Denk 1000mg x 30 Tab", nota: "Metformina 1000 mg, tabletas de Denk. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nSe toma con las comidas; al principio puede dar molestias de estómago. Avisá a tu médico si tenés problemas de riñón y antes de un estudio con contraste. Solo con receta." },
  { nombre: "Metformina Denk 500mg x 1Tab. Uni", nota: "Metformina 500 mg, tableta de Denk. Se vende por tableta.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nSe toma con las comidas; al principio puede dar molestias de estómago. Avisá a tu médico si tenés problemas de riñón y antes de un estudio con contraste. Solo con receta." },
  { nombre: "Metformina Denk 850mg x 30 Comp.", nota: "Metformina 850 mg, comprimidos de Denk. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nSe toma con las comidas; al principio puede dar molestias de estómago. Avisá a tu médico si tenés problemas de riñón y antes de un estudio con contraste. Solo con receta." },
  { nombre: "Metotrexate Asopharma x 20 Tab.", nota: "Metotrexato en tabletas, de Asopharma. Caja de 20.\nSe usa para la artritis reumatoide, la psoriasis fuerte y algunos tipos de cáncer.\nPara la artritis y la psoriasis se toma una vez por semana, no todos los días: tomarlo a diario por error es peligroso. No se usa en el embarazo. Solo con receta y control médico." },
  { nombre: "Montelukast \"Denk Air\" 10mg x 28 Tab", nota: "Montelukast 10 mg, tabletas de Denk (Denk Air). Caja de 28.\nPara prevenir el asma y la rinitis alérgica; no sirve para una crisis de asma.\nSe toma una vez al día, de noche. Avisá si aparecen cambios de ánimo, pesadillas o ideas raras. Solo con receta." },
  { nombre: "Natrilix SR x 30 Tab.", nota: "Natrilix SR, tabletas de indapamida de liberación prolongada, de Servier. Caja de 30.\nDiurético para la presión alta.\nSe toma en la mañana. Puede bajar el potasio. Solo con receta." },
  { nombre: "Neurontin 300mg x 30 Tab.", nota: "Neurontin 300 mg, gabapentina, de Pfizer. Caja de 30.\nPara las convulsiones y el dolor por daño de los nervios, como el que queda después de la culebrilla.\nDa mareo y sueño: no manejes hasta saber cómo te afecta. No lo dejes de golpe. Solo con receta." },
  { nombre: "Nexium 40mg x 14 Tab.", nota: "Nexium 40 mg, tabletas de esomeprazol, de AstraZeneca. Caja de 14.\nBaja el ácido del estómago: para la gastritis, el reflujo, la acidez y las úlceras.\nSe toma antes del desayuno. Si lo usás por mucho tiempo, que lo controle el médico." },
  { nombre: "Nifedipina Denk 10mg x 1 Tab Uni.", nota: "Nifedipina 10 mg, tableta de Denk. Se vende por tableta.\nPara la presión alta y el dolor de pecho (angina).\nPuede dar dolor de cabeza, calor en la cara e hinchazón de tobillos. No lo tomes con jugo de toronja. Solo con receta." },
  { nombre: "Nifedipina Denk 10mg x 30 Comp.", nota: "Nifedipina 10 mg, comprimidos de Denk. Caja de 30.\nPara la presión alta y el dolor de pecho (angina).\nPuede dar dolor de cabeza, calor en la cara e hinchazón de tobillos. No lo tomes con jugo de toronja. Solo con receta." },
  { nombre: "Nifedipina Denk 20mg x 1Tab. Uni.", nota: "Nifedipina 20 mg, tableta de Denk. Se vende por tableta.\nPara la presión alta y el dolor de pecho (angina).\nPuede dar dolor de cabeza, calor en la cara e hinchazón de tobillos. No lo tomes con jugo de toronja. Solo con receta." },
  { nombre: "Norvasc 5mg x 14 Tab.", nota: "Norvasc 5 mg, tabletas de amlodipino, de Pfizer. Caja de 14.\nPara la presión alta y el dolor de pecho (angina).\nPuede hinchar los tobillos o dar dolor de cabeza al principio. Solo con receta." },
  { nombre: "NRisperidona 3mg x 30 Tab.", nota: "Risperidona 3 mg, tabletas. Caja de 30.\nAntipsicótico para la esquizofrenia, el trastorno bipolar y la irritabilidad del autismo.\nDa sueño y puede subir de peso y el azúcar. En personas mayores con demencia aumenta el riesgo de muerte. Solo con receta y control médico." },
  // Lote 15 (5 de diciembre de 2026): las presentaciones sin nota de las búsquedas "para qué sirve", aprobadas por el usuario.
  { nombre: "Nodik 500mg x 6 Tab.", nota: "Nodik 500 mg, tabletas recubiertas de nitazoxanida. Caja de 6.\nAntiparasitario para la diarrea causada por parásitos del intestino, como la giardia.\nPuede dar dolor de barriga, náuseas o dolor de cabeza, y la orina puede verse más amarilla. Tomalo con comida y por los días que indique el médico." },
  { nombre: "Nodik Susp. 30ml", nota: "Nodik suspensión, polvo para preparar nitazoxanida 100 mg por 5 ml. Frasco de 30 ml.\nAntiparasitario para la diarrea causada por parásitos del intestino, como la giardia, en niños.\nSe prepara con agua y se agita antes de cada toma. La dosis va según la edad: pedila al médico." },
  { nombre: "Nodik Susp. 60ml", nota: "Nodik suspensión, polvo para preparar nitazoxanida 100 mg por 5 ml. Frasco de 60 ml.\nAntiparasitario para la diarrea causada por parásitos del intestino, como la giardia, en niños.\nSe prepara con agua y se agita antes de cada toma. La dosis va según la edad: pedila al médico." },
  { nombre: "Histafed Jbe. 120ml", nota: "Histafed jarabe de difenhidramina 12,5 mg por 5 ml. Frasco de 120 ml.\nAntialérgico para la moquera, los estornudos y la picazón de las alergias y el resfriado.\nDa bastante sueño: no manejes. No se da a menores de 2 años; para niños, pedí la dosis." },
  { nombre: "Menaxol Forte x 10 Tab Efervesc.", nota: "Menaxol Forte 600, tabletas efervescentes de acetilcisteína 600 mg, de Menarini. Caja de 10.\nAfloja la flema y ayuda a sacarla: para la bronquitis y otros problemas de los bronquios con flema.\nSe disuelve en un vaso de agua; una al día. No se da a menores de 2 años." },
  { nombre: "Clopafar x 1 Vial Uni.", nota: "Clopafar inyectable, metoclopramida 10 mg en 2 ml, de Andifar. Se vende por unidad.\nPara las náuseas y los vómitos.\nLa aplica un profesional, en el músculo o en la vena. Puede causar movimientos involuntarios, sobre todo en la cara. Solo con indicación médica." },
  { nombre: "Clopafar x 1 Tab. Uni.", nota: "Clopafar, tableta de metoclopramida 10 mg, de Andifar. Se vende por tableta.\nPara las náuseas, los vómitos y algunos problemas de digestión lenta.\nNo se usa en epilepsia. Puede causar movimientos involuntarios, sobre todo en la cara: no la uses más de 12 semanas y solo con indicación médica." },
  { nombre: "Dediacol Jbe 100ml", nota: "Dediacol, solución oral de aminosidina (paromomicina) 125 mg por 5 ml. Frasco de 100 ml.\nSe usa contra amebas, giardia, tenias y diarreas por infección intestinal.\nLa dosis va según el peso: pedila al médico. Solo con receta." },
  { nombre: "Dipronova 1ml x 1 Amp.", nota: "Dipronova, inyección de betametasona (fosfato 2 mg y dipropionato 5 mg por ml), de Unipharm. Ampolla de 1 ml.\nCorticoide inyectable para inflamaciones y alergias que responden a los corticoides.\nSe aplica en el músculo, la aplica un profesional y solo con indicación médica. Con diabetes, puede subir el azúcar." },
  { nombre: "Fosfocil 1G. x 1 Vial I.M.", nota: "Fosfocil I.M. 1 g, fosfomicina 1 g con lidocaína para inyección en el músculo, de Senosiain. Para adultos.\nAntibiótico para infecciones causadas por bacterias, como las de las vías urinarias.\nLa aplica un profesional. Lleva lidocaína: avisá si sos alérgico a la anestesia local. Solo con receta." },
  { nombre: "Fosfocil Susp. 60ml", nota: "Fosfocil suspensión, fosfomicina 250 mg por 5 ml, de Senosiain. Frasco de 60 ml.\nAntibiótico para infecciones causadas por bacterias, como las de las vías urinarias.\nSe agita antes de cada toma. Tomalo por el tiempo que te indique tu médico, aunque te sientas mejor. Solo con receta." },
  { nombre: "Hidroclor Ung. 4G.", nota: "Hidroclor, ungüento para los ojos de cloranfenicol (antibiótico) y dexametasona (corticoide). Tubo de 4 g.\nPara infecciones de los ojos por bacterias que vienen con inflamación.\nSolo con indicación médica y por pocos días: el corticoide usado de más puede dañar el ojo. No se usa con glaucoma ni con herpes en el ojo." },
  { nombre: "Antal 25mg x 30 Tab", nota: "Antal 25 mg, tabletas de espironolactona, de Henie. Caja de 30.\nDiurético que no hace perder potasio: para la insuficiencia del corazón, la presión alta y la retención de líquidos.\nPuede subir el potasio: no tomes suplementos de potasio ni sal light sin preguntar. Solo con receta." },
  { nombre: "Vantal Bucofaringeo 200ml", nota: "Vantal bucofaríngeo, solución de bencidamina al 0,15 %, de Grossman. Frasco de 200 ml.\nAntiinflamatorio para el dolor y la irritación de la boca y la garganta.\nSe usa en buches o gárgaras, sin tragarlo. No se usa en menores de 6 años ni por más de 7 días: si no mejora, consultá." },
  { nombre: "Kaler Jbe. 120ml", nota: "Kaler jarabe sin azúcar, ketotifeno 1 mg por 5 ml. Frasco de 120 ml.\nAntialérgico para prevenir el asma alérgico, la rinitis y las alergias de la piel; no sirve para una crisis de asma.\nDa sueño, sobre todo al principio. La dosis para niños va según la edad: pedila al médico." },
  // Lote 16 (5 de diciembre de 2026): los productos sin nota que Google más mostraba, aprobadas por el usuario.
  { nombre: "Tartarosal x 1 Sobre", nota: "Tartaro-Sal, de Laboratorio Sandoval (Honduras), en sobre.\nEs de uso veterinario: ruminatorio, tónico y reconstituyente para aves, ganado y caballos.\nNo es para personas. Para la dosis según el animal, consultá al veterinario." },
  { nombre: "Procomil Spray 15ml.", nota: "Procomil Spray, de Walter Ritter (Alemania). Frasco de 15 ml.\nSpray retardante para hombres, de uso externo: ayuda a retrasar la eyaculación.\nSolo para uso externo. Si da ardor, irritación o alergia, en vos o en tu pareja, dejalo de usar." },
  { nombre: "Tresbiot Crema 30 g", nota: "Tresbiot, ungüento de neomicina, polimixina B y bacitracina de zinc, de Caplin Point. Tubo de 30 g.\nTriple antibiótico para la piel: ayuda a prevenir infecciones en cortaduras, raspones y quemaduras leves.\nSolo en la piel. En heridas profundas, mordeduras o quemaduras grandes, consultá. Si da ronchas o picazón, dejalo de usar." },
  { nombre: "Neumotol Bolsa 100ml", nota: "Neumotol, solución de cloruro de sodio al 3 % (suero salino hipertónico). Envase de 100 ml.\nSe usa en nebulizaciones para aflojar la flema y ayudar a sacarla, como en la bronquiolitis.\nÚsalo con la indicación del médico, que dice cuánto y cada cuánto. No se inyecta." },
  { nombre: "Somazina 1000 x 5 Amp", nota: "Somazina 1000 mg, ampollas de citicolina para inyección en la vena o el músculo. Caja de 5.\nSe usa después de un derrame cerebral o un golpe en la cabeza, y en problemas de memoria de las personas mayores.\nLa aplica un profesional, con indicación médica. Solo con receta." },
  { nombre: "Venofer x 5 Ampollas", nota: "Venofer, hierro sacarosa 100 mg en 5 ml para la vena. Caja de 5 ampollas.\nPara la anemia por falta de hierro cuando el hierro tomado no alcanza o no se tolera, como en la enfermedad del riñón.\nSe aplica en la vena, en un centro de salud, porque puede dar reacciones alérgicas. Solo con receta." },
  { nombre: "Sufrexal Gel 78G.", nota: "Sufrexal, gel de ketanserina. Tubo de 78 g.\nAyuda a cicatrizar heridas, úlceras de la piel y quemaduras.\nSe aplica sobre la herida limpia, con la indicación del médico. Si la herida se pone roja, caliente o con pus, consultá." },
  { nombre: "Valpakine x 40 Tab.", nota: "Valpakine 500 mg, comprimidos recubiertos de valproato de sodio. Caja de 40.\nAntiepiléptico: previene las convulsiones; también se usa en el trastorno bipolar.\nNo se usa en el embarazo: puede dañar al bebé. No lo dejes de golpe. Avisá si tenés dolor de barriga fuerte, vómitos o piel amarilla. Solo con receta." },
  { nombre: "Recoveron Simple Ung. 40G.", nota: "Recoveron, ungüento de acexamato de sodio. Tubo de 40 g.\nAyuda a cicatrizar heridas, raspones, quemaduras leves y úlceras de la piel.\nSe aplica sobre la herida limpia. Si la herida se infecta, consultá." },
  { nombre: "Mopen Plus Susp 70ml", nota: "Mopen Plus 400/57, polvo para suspensión de amoxicilina 400 mg y ácido clavulánico 57 mg por 5 ml. Frasco de 70 ml.\nAntibiótico para infecciones de oído, garganta, pecho, piel y orina causadas por bacterias, en niños.\nNo se usa con alergia a la penicilina. Dalo por el tiempo que indique el médico, aunque mejore. Solo con receta." },
  { nombre: "Sertralina Calox 50mg x 1 Tab Uni", nota: "Sertralina 50 mg, tableta, de Calox. Se vende por tableta.\nAntidepresivo para la depresión, la ansiedad, el pánico y el trastorno obsesivo compulsivo.\nTarda unas semanas en hacer efecto y no se deja de golpe. Al principio, avisá si aparecen pensamientos de hacerse daño. Solo con receta." },
  { nombre: "Quetiapina Harb 300mg x 10 Tab.", nota: "Quetiapina 300 mg, tabletas. Caja de 10.\nAntipsicótico para la esquizofrenia y el trastorno bipolar.\nDa sueño y puede subir de peso y el azúcar. En personas mayores con demencia aumenta el riesgo de muerte. Solo con receta y control médico." },
  { nombre: "Fortrans x 4 Sobres", nota: "Fortrans, sobres de macrogol 4000 (polietilenglicol) con sales. Caja de 4.\nPara limpiar el intestino antes de una colonoscopía o una cirugía.\nCada sobre se disuelve en un litro de agua y se toma como indica el médico o el centro donde te hacen el examen." },
  { nombre: "Fenceta x 1 Tab. Uni.", nota: "Fenceta, tableta de paracetamol (acetaminofén) 500 mg e ibuprofeno 400 mg. Se vende por tableta.\nPara el dolor y la fiebre, como el dolor de cabeza, de muelas o de cuerpo.\nTomala con comida. No la juntes con otros medicamentos con acetaminofén ni ibuprofeno. Si tenés úlcera, problemas del riñón o del hígado, preguntá." },
  { nombre: "Rigresan 3G. x 1 Sobre", nota: "Rigresan 3 g, sobre de fosfomicina en granulado.\nAntibiótico para la infección de orina (cistitis): con un solo sobre suele alcanzar.\nSe disuelve en agua y se toma con el estómago vacío, mejor de noche. Solo con receta." },
  { nombre: "Tovat \"C\" Crema 30G.", nota: "Tovat C, crema de propionato de clobetasol. Tubo de 30 g.\nCorticoide fuerte para la piel: psoriasis, eccemas y dermatitis que no mejoran con cremas más suaves.\nCapa fina, por pocos días y no en la cara ni en los pliegues, salvo indicación médica. No sirve para hongos ni infecciones. Solo con receta." },
  { nombre: "Movisil Duo x 30 Sobres", nota: "Movisil Duo, sobres de glucosamina sulfato y colágeno. Caja de 30.\nSuplemento para las articulaciones, como en la artrosis.\nSe disuelve en agua, un sobre al día. Si tenés alergia a los mariscos o tomás anticoagulantes, preguntá antes." },
  { nombre: "Viusid x 1 Sobre Uni.", nota: "Viusid, sobre de 4 g con glucosamina, ácido glicirrícico (del regaliz), arginina, glicina, vitaminas y zinc. Se vende por sobre.\nSuplemento nutricional que se usa para apoyar las defensas.\nSe disuelve en agua. Es un suplemento: no reemplaza el tratamiento que te indicó el médico." },
  { nombre: "Tertalon Crema 20G.", nota: "Tertalon, crema de clotrimazol 1 % y dipropionato de betametasona. Tubo de 20 g.\nPara hongos de la piel que vienen con inflamación y picazón, como el pie de atleta y la tiña.\nCapa fina, por el tiempo que indique el médico. No se usa en la cara ni en el pañal del bebé, ni por mucho tiempo." },
  { nombre: "Nutrison Niño Jbe 240ml", nota: "Nutrison Niños, jarabe de vitaminas del complejo B (B1, B2, B6 y B12) y glicerofosfato de calcio. Frasco de 240 ml.\nSuplemento de vitaminas y calcio para niños.\nLa dosis va según la edad. Es un suplemento: no reemplaza una comida variada." },
  { nombre: "Uroberry Forte x 30 Tab", nota: "Uroberry Forte, tabletas de extracto de arándano rojo (cranberry) 144 mg y vitamina C. Caja de 30.\nSuplemento que ayuda a prevenir que vuelvan las infecciones de orina.\nNo cura una infección que ya empezó: si arde al orinar o hay fiebre, consultá. Si tomás anticoagulantes, preguntá." },
  { nombre: "Uroberry 36mg x 30 Tab", nota: "Uroberry, tabletas recubiertas de extracto de arándano rojo (cranberry) 36 mg y vitamina C 50 mg. Caja de 30.\nSuplemento que ayuda a prevenir que vuelvan las infecciones de orina.\nNo cura una infección que ya empezó: si arde al orinar o hay fiebre, consultá. Si tomás anticoagulantes, preguntá." },
  { nombre: "Isoprinosine 500mg x 20 Tab.", nota: "Isoprinosine, comprimidos de metisoprinol (inosina pranobex) 500 mg, de Newport. Caja de 20.\nRefuerza las defensas contra algunas infecciones por virus, como el herpes y las verrugas.\nPuede subir el ácido úrico: si tenés gota o piedras en el riñón, avisá. Solo con indicación médica." },
  { nombre: "Exgas Forte x 30 Tab", nota: "Ex-Gas Forte, tabletas recubiertas de simeticona y pancreatina, de MC. Caja de 30.\nPara los gases, la llenura y la digestión pesada.\nSe toma con las comidas. Si el dolor de barriga es fuerte o no se quita, consultá." },
  { nombre: "Gamesan Crema 60G.", nota: "Gamesan, crema de permetrina al 5 %, de Quimfar. Tubo de 60 g.\nPara la sarna (escabiosis).\nSe aplica en todo el cuerpo, del cuello a los pies, y se lava a las 8 a 14 horas. La picazón puede seguir unas semanas. En bebés y embarazadas, consultá." },
  { nombre: "Depurol Jbe 240ml", nota: "Depurol, jarabe de Francelia con zarzaparrilla. Frasco de 240 ml.\nProducto natural que la caja presenta como depurativo de la sangre.\nEs un producto natural: no reemplaza un tratamiento médico. En el embarazo, consultá." },
  // Lote 17 (5 de diciembre de 2026): los siguientes productos sin nota que Google más mostraba, aprobadas por el usuario.
  { nombre: "MetroAcne Gel Antiacne 20G", nota: "MetroAcne, gel de metronidazol al 0.75 % para la piel. Tubo de 20 g.\nSe usa para la rosácea (enrojecimiento y granitos en la cara) y algunos casos de acné.\nSe aplica una capa fina sobre la piel limpia, lejos de los ojos. Si irrita mucho, dejalo y consultá." },
  { nombre: "Laxol Bote 45ml", nota: "Laxol, aceite de ricino con aceite de menta. Frasco de 45 ml.\nLaxante para el estreñimiento ocasional: suele hacer efecto en 2 a 6 horas.\nNo se usa por más de unos días, en el embarazo ni con dolor de barriga sin causa conocida. Antes de dárselo a un niño, consultá." },
  { nombre: "Aceite Ricino 1 Oz.", nota: "Aceite de ricino. Frasco de 1 onza.\nLaxante para el estreñimiento ocasional: suele hacer efecto en 2 a 6 horas.\nNo se usa por más de unos días, en el embarazo ni con dolor de barriga sin causa conocida. Antes de dárselo a un niño, consultá." },
  { nombre: "Martesia 75mg x 30 Tab.", nota: "Martesia 75, pregabalina 75 mg. Caja de 30.\nSe usa para el dolor por daño en los nervios (neuropatía diabética, después del herpes), la fibromialgia y, junto con otros medicamentos, algunas convulsiones.\nPuede dar sueño y mareo: no manejes hasta saber cómo te cae, y no la dejes de golpe. Solo con receta." },
  { nombre: "Derma 3 Crema 15G.", nota: "Derma 3, crema de clotrimazol, gentamicina y betametasona. Tubo de 15 g.\nJunta un antimicótico, un antibiótico y un corticoide: para irritaciones de la piel con hongos o bacterias que pican e inflaman.\nSe usa por pocos días y en capa fina, no en la cara ni bajo vendaje, sin indicación médica." },
  { nombre: "Filtroquinona Crema 30 G.", nota: "Filtroquinona, crema de hidroquinona con filtros solares. Tubo de 30 g.\nAclara manchas oscuras de la piel (paño o melasma, manchas del sol).\nSe pone solo sobre la mancha, como indique el médico, y de día con protector solar. Si irrita o la mancha se oscurece, dejala y consultá." },
  { nombre: "Kemicol Crema 15G.", nota: "Kemicol, crema de ketoconazol al 2 %. Tubo de 15 g.\nAntimicótico para hongos de la piel: tiña, pie de atleta, pitiriasis versicolor (manchas claras) y candidiasis de la piel.\nSe aplica una o dos veces al día sobre la zona y un poco alrededor, todo el tiempo indicado aunque ya no se vea." },
  { nombre: "Ketoconazol MK Crema", nota: "Ketoconazol MK, crema de ketoconazol al 2 %. Tubo de 30 g.\nAntimicótico para hongos de la piel: tiña, pie de atleta, pitiriasis versicolor (manchas claras) y candidiasis de la piel.\nSe aplica una o dos veces al día sobre la zona y un poco alrededor, todo el tiempo indicado aunque ya no se vea." },
  { nombre: "Amikacina Ultimate 500mg x 1 Vial", nota: "Amikacina 500 mg, de Ultimate, en vial para inyectar.\nAntibiótico para infecciones graves por bacterias (de la sangre, los pulmones o las vías urinarias, entre otras).\nSe aplica en un centro de salud o por personal capacitado. Puede afectar los riñones y el oído: solo con receta y control médico." },
  { nombre: "Rupax x 10 Tab.", nota: "Rupax, tabletas de rupatadina 10 mg. Caja de 10.\nAntialérgico (antihistamínico) para la rinitis alérgica (estornudos, moqueo, picazón de nariz y ojos) y la urticaria.\nSe toma una al día, para mayores de 12 años. Puede dar algo de sueño." },
  { nombre: "LanSokids 15mg x 30 Sobres", nota: "LansoKids, lansoprazol 15 mg en polvo para preparar. Caja de 30 sobres.\nReduce el ácido del estómago: para el reflujo y la gastritis en niños.\nLa dosis va según la edad y el peso, con indicación del pediatra. Se da antes de comer." },
  { nombre: "Reversal Flex x 20 Tab.", nota: "Reversal Flex, tabletas de meloxicam 15 mg y pridinol 4 mg. Caja de 20.\nJunta un antiinflamatorio y un relajante muscular: para el dolor de espalda, contracturas y dolores musculares.\nSe toma con comida. No en el embarazo, con úlcera o problemas de riñón, ni junto con otros antiinflamatorios. Puede dar sueño." },
  { nombre: "Reversal Cort x 20 Tab", nota: "Reversal Cort, tabletas de meloxicam 7.5 mg y glucosamina 750 mg. Caja de 20.\nAntiinflamatorio con glucosamina para el dolor de las articulaciones (artrosis).\nSe toma con comida. No en el embarazo, con úlcera o problemas de riñón, ni junto con otros antiinflamatorios." },
  { nombre: "Sophipren Simple Colirio 5ml.", nota: "Sophipren, colirio de prednisolona al 1 %, de Laboratorios Sophia. Frasco de 5 ml.\nCorticoide para la inflamación del ojo (después de una operación, alergias fuertes, irritaciones).\nSolo con receta: usado mucho tiempo puede subir la presión del ojo. Agitalo antes de usar y no toques el ojo con la punta." },
  { nombre: "Venodex-B Bolsa 1000ml", nota: "Venodex-B, solución de dextrosa con vitaminas del complejo B. Bolsa de 1000 ml.\nSuero para hidratar y dar calorías y vitaminas B por la vena.\nSe aplica en un centro de salud o por personal capacitado, con indicación médica." },
  { nombre: "Zefalox Susp. 50ml", nota: "Zefalox, cefixima 100 mg por cada 5 ml en suspensión. Frasco de 50 ml.\nAntibiótico para infecciones por bacterias: de garganta, oído, vías urinarias y bronquios.\nLa dosis va según el peso, con receta. Se termina el tratamiento aunque ya se sienta mejor." },
  { nombre: "Xielas 180 x 10 tabletas", nota: "Xielas 180, tabletas de fexofenadina 180 mg. Caja de 10.\nAntialérgico (antihistamínico) para la rinitis alérgica y la urticaria; casi no da sueño.\nSe toma una al día con agua, no con jugos de fruta. Para mayores de 12 años." },
  { nombre: "Korin Gotas 30ml", nota: "Korin, gotas de dexbromfeniramina. Frasco de 30 ml.\nAntialérgico (antihistamínico) para la rinitis alérgica, el moqueo y la picazón por alergia.\nLa dosis va según la edad y el peso, con indicación médica. Puede dar sueño." },
  { nombre: "Cetaler Jarabe 60ml", nota: "Cetaler, cetirizina en jarabe. Frasco de 60 ml.\nAntialérgico (antihistamínico) para la rinitis alérgica (estornudos, moqueo, picazón) y la urticaria.\nLa dosis va según la edad, con indicación médica. Puede dar algo de sueño." },
  { nombre: "Iboprodol Ultra x 1 Tab.", nota: "Iboprodol Ultra, tableta de ibuprofeno 400 mg, acetaminofén 250 mg y cafeína 65 mg.\nPara el dolor de cabeza, de muelas, muscular y menstrual.\nSe toma con comida. No junto con otros productos con acetaminofén o antiinflamatorios, ni con úlcera o problemas de riñón." },
  { nombre: "Ryaltris Spray", nota: "Ryaltris, spray nasal de olopatadina y mometasona.\nPara la rinitis alérgica: junta un antialérgico y un corticoide para la nariz tapada, el moqueo y los estornudos.\nPara mayores de 12 años, con indicación médica. Se agita antes de usar." },
  { nombre: "Montelukast 10mg Solf x 30 Tab", nota: "Montelukast 10 mg, de SolFarma. Caja de 30 tabletas.\nSe usa para prevenir las crisis de asma y para la rinitis alérgica. No sirve para una crisis que ya empezó.\nSe toma una vez al día, de noche. Si notás cambios de ánimo, de sueño o pesadillas, avisá al médico." },
  { nombre: "Tamsulon Duo x 30 Cap.", nota: "Tamsulon Duo, cápsulas de dutasterida 0.5 mg y tamsulosina 0.4 mg. Caja de 30.\nPara la próstata agrandada (hiperplasia prostática benigna): ayuda a orinar mejor.\nSe toma una al día, 30 minutos después de la misma comida. Puede marear al pararse. Una mujer embarazada no debe tocar una cápsula rota." },
  { nombre: "Sinofludes TE x 1 Sobre", nota: "Sinofludes Té, sobre de acetaminofén, clorfeniramina, fenilefrina y vitamina C para disolver en agua caliente.\nPara los síntomas de la gripe: fiebre, dolor de cuerpo, moqueo y nariz tapada.\nNo junto con otros productos con acetaminofén. Puede dar sueño. Con presión alta, preguntanos antes." },
  { nombre: "Canesten 500mg Caja x 1 Ovulo", nota: "Canesten V 500, óvulo vaginal de clotrimazol 500 mg, de Bayer. Caja de 1.\nAntimicótico para la candidiasis vaginal (flujo blanco con picazón): una sola aplicación.\nSe pone de noche, al acostarse. Si es la primera vez, si estás embarazada o vuelve seguido, consultá al médico." },
  { nombre: "Aciclovir Calox Crema 5G.", nota: "Aciclovir Calox, crema de aciclovir al 5 %. Tubo de 5 g.\nAntiviral para el herpes de los labios (fuegos o llagas por herpes).\nSe empieza apenas se siente el ardor, cinco veces al día durante 4 días. Lavate las manos antes y después." },
  { nombre: "Belenus x 10 Sobres", nota: "Belenus, sobres bucodispersables de zinc y el probiótico Lactobacillus rhamnosus. Caja de 10.\nSe usa en la diarrea, sobre todo en niños, junto con el suero oral.\nNo reemplaza el suero: con diarrea fuerte, sangre o fiebre, consultá al médico." },
  { nombre: "Trayenta 5mg x 30 Tab.", nota: "Trayenta, tabletas de linagliptina 5 mg, de Boehringer Ingelheim. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nSe toma una al día, con o sin comida. Solo con receta y control médico." },
  { nombre: "Sophixin DX Colirio", nota: "Sophixin DX, colirio de ciprofloxacina 0.3 % y dexametasona 0.1 %, de Laboratorios Sophia. Frasco de 5 ml.\nJunta un antibiótico y un corticoide: para infecciones del ojo con inflamación.\nSolo con receta y por los días indicados. No toques el ojo con la punta del frasco." },
  { nombre: "Pressar \"D\" 300/12.5 x 30 Tab.", nota: "Pressar-D 300/12.5, tabletas de irbesartán 300 mg e hidroclorotiazida 12.5 mg. Caja de 30.\nPara la presión alta: junta un medicamento para la presión y un diurético.\nSe toma una al día. No en el embarazo. Solo con receta y control médico." },
  { nombre: "Eutirox 100mg x 1 Tab. Uni.", nota: "Eutirox 100, tableta de levotiroxina sódica 100 microgramos, de Merck. Se vende por unidad.\nHormona tiroidea para el hipotiroidismo (cuando la tiroides produce poca hormona).\nSe toma una vez al día en ayunas, de 30 minutos a 1 hora antes del desayuno, con agua. Solo con receta y control médico." },
  { nombre: "Tetraciclina MK 500mg x 1 Cap. Uni.", nota: "Tetraciclina MK, cápsula de tetraciclina 500 mg. Se vende por unidad.\nAntibiótico para infecciones por bacterias, como algunas de la piel, las vías respiratorias y las urinarias, y para el acné.\nSe toma con el estómago vacío y un vaso de agua, sin leche ni antiácidos. No en el embarazo ni en menores de 8 años. Solo con receta." },
  { nombre: "Orfenaflex x 1 Amp.", nota: "Orfenaflex, ampolla de orfenadrina 60 mg con su jeringa.\nRelajante muscular para contracturas y dolores musculares fuertes.\nSe aplica por personal capacitado, con indicación médica. Puede dar sueño y mareo." },
  { nombre: "Tonimer Spray Baby 100ml", nota: "Tonimer Baby, spray nasal de agua de mar. Frasco de 100 ml.\nLimpia y destapa la nariz del bebé con moco o resfriado; también sirve para la higiene diaria.\nNo tiene medicamento: se puede usar varias veces al día." },
  { nombre: "Musculare 10mg x 15 Comp.", nota: "Musculare, comprimidos de ciclobenzaprina 10 mg. Caja de 15.\nRelajante muscular para contracturas y espasmos, por pocos días (2 a 3 semanas como máximo).\nDa sueño y boca seca: no manejes ni tomes alcohol. Solo con indicación médica." },
  { nombre: "Lactulax Jbe. 240ml", nota: "Lactulax, jarabe de lactulosa. Frasco de 240 ml.\nLaxante suave para el estreñimiento: puede tardar 1 o 2 días en hacer efecto.\nAl principio puede dar gases y cólicos. La dosis va según la edad; con dolor de barriga fuerte, consultá." },
  { nombre: "Drenalax Jbe 60ml", nota: "Drenalax, jarabe de lactulosa. Frasco de 60 ml.\nLaxante suave para el estreñimiento: puede tardar 1 o 2 días en hacer efecto.\nAl principio puede dar gases y cólicos. La dosis va según la edad; con dolor de barriga fuerte, consultá." },
  { nombre: "Vastarel LP 80mg x 30 Tab.", nota: "Vastarel LP, trimetazidina 80 mg de liberación prolongada, de Servier. Caja de 30.\nSe usa en la angina de pecho estable, junto con otros medicamentos para el corazón.\nSe toma una al día, en el desayuno. Solo con receta y control médico." },
  { nombre: "Zamen 30mg x 10 Tab.", nota: "Zamen 30, comprimidos de deflazacort 30 mg. Caja de 10.\nCorticoide para inflamaciones y alergias fuertes, asma, artritis y otras enfermedades.\nSe toma en la mañana, con comida. No se deja de golpe si se tomó varios días. Solo con receta." },
  { nombre: "Vertizin Gotas 20ml", nota: "Vertizin Gotas, meclizina en gotas para niños. Frasco de 20 ml.\nPara el mareo y las náuseas de los viajes, y el vértigo.\nLa dosis va según la edad y el peso, con indicación médica. Puede dar sueño." },
  { nombre: "Manzanilla Sophia Colirio 15ml", nota: "Manzanilla Sophia, solución oftálmica de manzanilla, de Laboratorios Sophia. Frasco de 15 ml.\nAlivia la irritación y el enrojecimiento leve de los ojos (polvo, sol, cansancio).\nNo toques el ojo con la punta del frasco. Si hay dolor, pus o no mejora en 2 días, consultá." },
  { nombre: "Glicemet 5/500 x 30 Tab.", nota: "Glicemet 5/500, tabletas de glibenclamida 5 mg y metformina 500 mg. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2.\nSe toma con las comidas. Puede bajar demasiado el azúcar (sudor, temblor, mareo): no saltes comidas. Solo con receta." },
  { nombre: "Hidroloc Crema 20G.", nota: "Hidroloc, crema de hidrocortisona. Tubo de 20 g.\nCorticoide suave para la picazón y la inflamación de la piel: picaduras, alergias, dermatitis y eccema.\nSe usa por pocos días, en capa fina. No en heridas abiertas ni en piel con hongos." },
  { nombre: "Fungifar Ultra Crema", nota: "Fungifar Ultra, crema de butenafina al 1 %. Tubo de 15 g.\nAntimicótico para hongos de la piel: pie de atleta, tiña del cuerpo y de la ingle.\nSe aplica una vez al día, el tiempo indicado aunque ya no pique." },
  { nombre: "Betaduo x 1 Amp", nota: "Betaduo, inyección de betametasona (dipropionato y fosfato) en jeringa prellenada.\nCorticoide de acción rápida y prolongada para inflamaciones, alergias fuertes y dolores de las articulaciones.\nSe aplica por personal capacitado, solo con receta." },
  { nombre: "Viusid x 9 Sobres", nota: "Viusid, sobres de 4 g con glicina, arginina, glucosamina, regaliz, vitamina C y zinc.\nSuplemento alimenticio que el fabricante presenta como apoyo de las defensas.\nNo reemplaza un tratamiento. Con presión alta, preguntá antes: lleva regaliz." },
  { nombre: "Tinidazol 1G. Arsal x 4 Tab.", nota: "Tinidazol 1 g, de Arsal. Caja de 4 tabletas.\nAntiparasitario y antibiótico para la amebiasis, la giardiasis y la tricomoniasis, entre otras.\nSe toma con comida. No tomes alcohol durante el tratamiento ni 3 días después. Solo con receta." },
  { nombre: "Olexa 5mg x 28 Tab.", nota: "Olexa, tabletas de olanzapina 5 mg. Caja de 28.\nAntipsicótico para la esquizofrenia y el trastorno bipolar.\nSolo con receta y control médico: puede dar sueño, aumento de peso y subir el azúcar. No se deja de golpe." },
  { nombre: "Menaderm Simple Pomada 30G.", nota: "Menaderm Simple, pomada de beclometasona. Tubo de 30 g.\nCorticoide para la piel: alivia la inflamación y la picazón de dermatitis, eccemas y psoriasis.\nSe usa por pocos días, en capa fina, no en la cara ni en heridas. Solo con indicación médica." },
  { nombre: "Dicynone x 4 Amp.", nota: "Dicynone, ampollas de etamsilato. Caja de 4.\nSe usa para disminuir sangrados de vasos pequeños (en cirugías o la menstruación abundante).\nSe aplica por personal capacitado, con indicación médica." },
  { nombre: "Mucosolvan Comp. Jbe 120ml", nota: "Mucosolvan Compositum, jarabe de ambroxol y clenbuterol. Frasco de 120 ml.\nPara la tos con flema cuando los bronquios están cerrados (bronquitis, asma): afloja la flema y abre los bronquios.\nLa dosis va según la edad. Puede dar temblor o palpitaciones. Solo con indicación médica." },
  { nombre: "Vartalon Duo x 30 Sobres.", nota: "Vartalon Duo, sobres de glucosamina y condroitina. Caja de 30.\nSe usa en la artrosis (desgaste de las articulaciones), para el dolor y la movilidad, por varios meses.\nUn sobre al día, disuelto en agua. Con diabetes o si tomás anticoagulantes, preguntá al médico." },
  { nombre: "Cikalma Jbe 120ml", nota: "Cikalma, acetaminofén (paracetamol) 160 mg por cada 5 ml en jarabe. Frasco de 120 ml.\nPara la fiebre y el dolor en niños.\nLa dosis va según el peso: no más de 5 dosis en 24 horas ni junto con otros productos con acetaminofén." },
  { nombre: "Beclometasona ASOL 50mcg Nasal", nota: "Beclometasona 50 mcg, spray nasal de SolFarma.\nCorticoide para la nariz: alivia la rinitis alérgica (estornudos, moqueo, nariz tapada).\nHace efecto después de unos días de uso diario. Se agita antes de usar." },
  // Lote 18 (6 de diciembre de 2026): los siguientes productos sin nota que Google más mostraba, aprobadas por el usuario.
  { nombre: "Matricaria x 1 Caja", nota: "Matricaria, polvo de manzanilla (Matricaria chamomilla) para la dentición, de Laboratorios Mapeca.\nSe usa para calmar las molestias de las encías cuando al bebé le están saliendo los dientes.\nSeguí las indicaciones de la caja. La dentición no da fiebre ni diarrea: si el bebé las tiene, llevalo al pediatra." },
  { nombre: "Creolina Medio Litro 500ml", nota: "Creolina, desinfectante de fenoles (cresoles) con jabón. Botella de medio litro.\nSe usa diluida en agua para desinfectar y quitar el mal olor de pisos, baños, paredes y corrales.\nSin diluir quema la piel y los ojos: usá guantes. No se toma, no se pone en la piel de personas ni de gatos, y se guarda lejos de los niños." },
  { nombre: "Recoveron N Unguento 40G.", nota: "Recoverón-N, ungüento de acexamato de sodio (ácido acexámico) al 5 % y neomicina, de Armstrong. Tubo de 40 g.\nCicatrizante con antibiótico, para heridas que pueden infectarse: heridas de operaciones, úlceras de várices o de cama y quemaduras leves.\nSe pone una o dos veces al día sobre la herida limpia, mejor sobre una gasa, y no más de 3 semanas. Al ponerlo puede arder un poco." },
  { nombre: "Materna DHA x 30 Tab.", nota: "Materna, de Nestlé: vitaminas y minerales con DHA en cápsulas blandas con cubierta gastrorresistente. Caja de 30.\nSuplemento para antes de quedar embarazada, durante el embarazo y en la lactancia.\nTomalo como te indique tu médico. No reemplaza una alimentación variada." },
  { nombre: "Urogesic 3D x 3 Tab.", nota: "Urogesic 3D, tabletas de ofloxacina 400 mg. Caja de 3.\nAntibiótico para infecciones de las vías urinarias, según lo indique el médico.\nSolo con receta: tomalas todas aunque te sientas mejor. Separala 2 horas de antiácidos o hierro. Si te duele o se hincha un tendón, como el del talón, dejala y consultá." },
  { nombre: "Amoniaco Medio Litro 480ml", nota: "Amoníaco en solución (agua amoniacal), frasco de medio litro (480 ml).\nSe usa diluido en agua para limpiar grasa y manchas de vidrios, pisos y baños.\nNunca lo mezcles con cloro: se forma un gas tóxico. No se toma ni se huele de cerca; usá guantes y ventilación, y guardalo lejos de los niños." },
  { nombre: "KidCal Susp. 180ml", nota: "KidCal, suspensión de calcio 300 mg y vitamina D 100 UI por cada 5 ml, con zinc. Frasco de 180 ml, sabor fresa.\nSuplemento para los huesos de los niños, cuando la comida no les da todo el calcio que necesitan.\nLa cantidad va según la edad: preguntale al pediatra. Agitalo antes de usar." },
  { nombre: "Sal Hepatica x 1 Frasco", nota: "Sal Hepática, sal antiácida efervescente en polvo. Frasco.\nPara la acidez y la indigestión.\nSe disuelve en agua y se toma mientras burbujea. Si la acidez dura más de dos semanas o hay dolor fuerte, consultá." },
  { nombre: "Alcohol Isopropilico 240ml", nota: "Alcohol isopropílico, frasco de 240 ml.\nSe usa para limpiar la piel antes de una inyección, para desinfectar objetos y superficies, y para fricciones.\nEs de uso externo: tomarlo es muy peligroso, aunque sea poco. Es inflamable: guardalo lejos del fuego y de los niños." },
  { nombre: "Blancoderma Crema", nota: "Blancoderma, crema aclaradora del cutis y de las manchas de la piel, de Marlen Lamur. Envase de 75 g.\nPara aclarar manchas de la cara.\nUsá bloqueador solar todos los días mientras la usás: el sol vuelve a oscurecer las manchas. Si irrita, dejala." },
  { nombre: "Nan Soya 400 G.", nota: "NAN Soya, fórmula infantil a base de proteína de soya y sin lactosa, de Nestlé. Lata de 400 g.\nEs una fórmula especial, para bebés que no pueden tomar fórmulas de leche de vaca: dásela solo si el pediatra la indica.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Alcohol Quemar Quemol 500ml", nota: "Alcohol para quemar Quemol, frasco de 500 ml.\nEs combustible: para encender estufas, mecheros o lámparas.\nNo se toma ni se usa en la piel (para eso está el alcohol clínico). Es inflamable: guardalo lejos del fuego y de los niños." },
  { nombre: "Borbalan D Jarabe 120ml", nota: "Borbalán D, jarabe sabor cereza. Frasco de 120 ml.\nSegún la caja, es descongestionante, antitusivo, expectorante y antialérgico: para la gripe con tos, flema y nariz tapada.\nSi te da sueño, no manejes. En niños, preguntale al pediatra antes de dárselo." },
  { nombre: "Vick Inhalador x 1", nota: "Vick Inhalador, barra nasal con mentol y alcanfor.\nDa la sensación de nariz más despejada cuando hay resfriado o congestión.\nSe aspira por cada lado de la nariz; no se comparte. Guardalo tapado y lejos de los niños: el alcanfor es tóxico si se traga." },
  { nombre: "Predial Plus 500 x 30 Tab.", nota: "Predial Plus 500, tabletas de metformina 500 mg de liberación prolongada, de Silanes. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nSe toma una vez al día con la cena, sin partir ni masticar. Avisá a tu médico si tenés problemas de riñón. Solo con receta." },
  { nombre: "Dermizol Crema 20G.", nota: "Dermizol, crema de ketoconazol al 2 %. Tubo de 20 g.\nAntimicótico para hongos de la piel: tiña, pie de atleta, pitiriasis versicolor (manchas claras) y candidiasis de la piel.\nSe aplica una o dos veces al día sobre la zona y un poco alrededor, todo el tiempo indicado aunque ya no se vea." },
  { nombre: "Microdyn 15ml", nota: "Microdyn, desinfectante de plata coloidal para frutas y verduras. Frasco de 15 ml.\nPrimero se lavan las frutas y verduras con agua y jabón; después se dejan en agua con las gotas que dice el frasco, el tiempo que indica la etiqueta.\nSeguí las instrucciones del envase. No se toma directo y se guarda lejos de los niños." },
  { nombre: "Glizigen Spray 60ml", nota: "Glizigen, espray para la higiene íntima, de Catalysis, con ácido glicirrícico. Frasco de 60 ml.\nPara la higiene y el cuidado de la zona íntima externa.\nSi hay llagas, verrugas, flujo o picazón que no se quita, consultá al médico: este espray no las cura." },
  { nombre: "Durofil Fresa x 1 Sobres", nota: "Durofil, gel oral de sildenafil 100 mg sabor fresa, de Caplin Point. Sobre de 5 g.\nSe usa para la disfunción eréctil.\nNo se toma junto con nitratos o nitroglicerina para el corazón: la presión puede bajar mucho. Consultá a tu médico antes de usarlo." },
  { nombre: "Oxy 10 x 1 Bote", nota: "Oxy 10, gel de peróxido de benzoilo al 10 %, de Mentholatum.\nPara el acné: barros y espinillas.\nEmpezá con una capa fina una vez al día sobre la piel limpia y seca: puede resecar y arder. Decolora el pelo y la ropa, y hace la piel más sensible al sol." },
  { nombre: "Andimibe x 30 Tab", nota: "AndiMibe, tabletas de atorvastatina 20 mg y ezetimiba 10 mg, de Andifar. Caja de 30.\nBaja el colesterol malo (LDL), junto con la dieta y el ejercicio.\nNo se usa en el embarazo. Avisá a tu médico si tenés dolor o debilidad en los músculos. Solo con receta." },
  { nombre: "Nutriderm Bloqueador SPF 50", nota: "Nutriderm, bloqueador solar FPS 50+ contra los rayos UVA y UVB, para todo tipo de piel, cara y cuerpo. Tubo de 100 ml.\nProtege del sol y ayuda a prevenir quemaduras y manchas.\nPonelo 15 minutos antes de salir al sol y volvé a ponerlo cada 2 horas y después de nadar o sudar. En bebés menores de 6 meses, mejor sombra y ropa." },
  { nombre: "Magnesia Elcott x 1 Sobre", nota: "Magnesia Elcott, laxante suave en polvo saborizado, de Droguería Nacional. Sobre de 12 g (dosis doble).\nPara el estreñimiento de vez en cuando.\nSegún el sobre: adultos, la mitad; niños de 6 a 12 años, la cuarta parte, en medio vaso de agua. Si el estreñimiento sigue más de una semana, consultá." },
  { nombre: "Predial Plus 1000mg x 30 Tab", nota: "Predial Plus 1000, tabletas de metformina 1000 mg de liberación prolongada, de Silanes. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nSe toma una vez al día con la cena, sin partir ni masticar. Avisá a tu médico si tenés problemas de riñón. Solo con receta." },
  { nombre: "Beclogen Trio Crema 20G.", nota: "Beclogen Trio, crema de clotrimazol, betametasona y gentamicina. Tubo de 20 g.\nJunta un antimicótico, un antibiótico y un corticoide: para irritaciones de la piel con hongos o bacterias que pican e inflaman.\nSe usa por pocos días y en capa fina, no en la cara ni bajo vendaje, sin indicación médica." },
  { nombre: "Derminova 2% 120ml", nota: "Derminova, solución hipertónica al 2 % en spray, de Finlay. Frasco de 120 ml.\nAntiséptico para la piel: según la caja, combate las bacterias, desinflama, ayuda a regenerar la piel y quita el mal olor de las heridas.\nEs de uso externo: se rocía sobre la herida limpia. Si la herida es profunda, se ve infectada o no mejora, consultá." },
  { nombre: "Cobalin Plus Vial 10ml", nota: "Cobalin Plus, solución inyectable de cianocobalamina (vitamina B12), de Finlay. Vial de 10 ml.\nAntianémico: para la anemia y la falta de vitamina B12.\nLo aplica un profesional de la salud, como lo indique el médico." },
  { nombre: "Betasola Crema 30G.", nota: "Betasola, crema de betametasona. Tubo de 30 g.\nCorticoide para la inflamación y la picazón de la piel: dermatitis, eccema, alergias de la piel y psoriasis.\nSe pone una capa fina una o dos veces al día. No en la cara, los pliegues ni bajo vendaje, ni por más de dos semanas, sin indicación médica." },
  { nombre: "Salicilato de Metilo 4 Onzas \"G\"", nota: "Salicilato de metilo (aceite de gaulteria), frasco de 4 onzas.\nSe usa en fricciones para los dolores musculares, en poca cantidad.\nEs muy tóxico si se traga, aunque sea poco: guardalo lejos de los niños. No lo pongas en heridas ni lo tapes con vendas o calor." },
  { nombre: "Gamesan Shampoo", nota: "Gamesan champú para los piojos. Frasco de 60 ml, con un peine especial.\nMata los piojos y las liendres.\nSeguí las instrucciones de la caja y pasá el peine por todo el pelo. Revisá a toda la familia. En bebés, en el embarazo o con heridas en el cuero cabelludo, consultá antes." },
  { nombre: "Predial Plus 850mg x 30 Tab", nota: "Predial Plus 850, tabletas de metformina 850 mg de liberación prolongada, de Silanes. Caja de 30.\nPara controlar el azúcar en la diabetes tipo 2, junto con la dieta y el ejercicio.\nSe toma una vez al día con la cena, sin partir ni masticar. Avisá a tu médico si tenés problemas de riñón. Solo con receta." },
  { nombre: "Bisolvon Adulto 120ml", nota: "Bisolvon Adulto, jarabe de bromhexina 8 mg por cada 5 ml, de Sanofi. Frasco de 120 ml.\nAfloja la flema para poder sacarla cuando hay tos con mocos.\nTomá bastante agua mientras lo usás. Si salen ronchas, ampollas o la piel se pela, dejalo y consultá enseguida." },
  { nombre: "Agua Florida 118ml \"M\"", nota: "Agua Florida, agua de colonia de 118 ml.\nSe usa como colonia, para refrescarse después del baño o para perfumar la casa.\nLleva mucho alcohol: es inflamable y no se toma." },
  { nombre: "Artrosil x 30 Sobres", nota: "Artrosil, sobres de glucosamina 1800 mg, condroitina 650 mg y colágeno 600 mg. Caja de 30.\nSuplemento para las articulaciones, por ejemplo en la artrosis.\nSe toma disuelto en agua, como indica la caja. Si sos alérgico a los mariscos o tomás anticoagulantes, consultá antes." },
  { nombre: "Hirudoid Forte Gel 40 G.", nota: "Hirudoid Forte, gel de mucopolisacárido polisulfúrico al 0,445 % (un heparinoide). Tubo de 40 g.\nAlivia los moretones por golpes y la pesadez y tirantez de las piernas con várices.\nSe aplica con un masaje suave sobre la piel sana, sin heridas ni en los ojos. En niños, desde el año. Si no mejora en 5 días, consultá." },
  { nombre: "Budena 64 Spray", nota: "Budena 64, spray nasal de budesonida 64 microgramos por aplicación.\nCorticoide para la rinitis alérgica (estornudos, moqueo y nariz tapada por alergia) y los pólipos de la nariz.\nNo alivia al instante: puede tardar varios días en hacer efecto. No se usa en menores de 6 años. Solo con receta." },
  { nombre: "3A Ofteno Gotas 5ml", nota: "3A Ofteno, gotas para los ojos de diclofenaco sódico 0,1 % (1 mg por ml), de Laboratorios Sophia. Frasco de 5 ml.\nAntiinflamatorio para el dolor y la inflamación del ojo, sobre todo después de la operación de cataratas.\nSolo con receta. Puede arder un poco al ponerla. No toques el ojo con la punta del frasco." },
  { nombre: "Aeroom Gotas 60ml", nota: "Aero-OM gotas, simeticona 100 mg/ml en suspensión oral sabor fresa, de OM. Frasco de 60 ml.\nPara los gases, la llenura y el estómago inflado.\nSe puede mezclar con un poco de agua o con la fórmula del bebé. En bebés y niños, preguntale al pediatra la dosis." },
  { nombre: "Nutrilon ComfortOmneo 900 g", nota: "Nutrilon Comfort Omneo, fórmula infantil de Nutricia, lata de 900 g.\nEs una fórmula especial, para bebés con cólicos o estreñimiento: dásela solo si el pediatra la indica.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Oxido de Zinc x 1 Libra", nota: "Óxido de zinc en polvo, bolsa de 1 libra.\nProtector de la piel: la seca un poco y alivia las irritaciones y rozaduras.\nEs de uso externo. Guardalo lejos de los niños." },
  { nombre: "Dermacare Jabon Azufre/Acido Salic.100G", nota: "Jabón de azufre y ácido salicílico de 100 g, de Dermacare, una marca hondureña de cuidado de la piel hecha a mano.\nPara la piel grasa y con granitos (acné).\nPuede resecar la piel: si irrita, usalo menos seguido. Se vende por unidad." },
  { nombre: "Dermacare Jabon Manzanilla 100G.", nota: "Jabón de manzanilla de 100 g, de Dermacare, una marca hondureña de cuidado de la piel hecha a mano.\nPara el aseo diario de la cara y el cuerpo.\nSe vende por unidad." },
  { nombre: "Pressar 300mg x 30 Tab.", nota: "Pressar 300, tabletas de irbesartán 300 mg, de Pharmaetica. Caja de 30.\nPara la presión alta. También se usa para proteger los riñones en personas con presión alta y diabetes tipo 2.\nSe toma una vez al día. No se usa en el embarazo: puede dañar al bebé. Solo con receta." },
  { nombre: "Tusilexil Jbe 120ml", nota: "Tusilexil, jarabe de dextrometorfano, carbocisteína y clorfenamina. Frasco de 120 ml.\nPara la tos con flema y alergia: calma la tos, afloja la flema y seca la nariz.\nDa sueño: no manejes después de tomarlo. No lo juntes con otros antigripales. En niños, preguntale al pediatra." },
  { nombre: "Antialcoholicas x 20 Tab.", nota: "Antialcohólicas, tabletas de disulfiram 200 mg. Caja de 20.\nAyudan a dejar el alcohol: si se toma alcohol mientras se usan, dan una reacción muy fuerte (calor en la cara, dolor de cabeza, vómitos, palpitaciones).\nSolo con receta y sabiéndolo quien las toma: nunca se dan a escondidas. Nada de alcohol, ni en jarabes o enjuagues, hasta 2 semanas después de dejarlas." },
  { nombre: "Klovul x 6 Ovulos", nota: "Klovul, óvulos vaginales de metronidazol y clotrimazol con esporas de lactobacilos, de Bliss GVS para Ultimate de Honduras. Caja de 6.\nPara el flujo vaginal por infecciones de bacterias, tricomonas u hongos, según lo indique el médico.\nSe ponen en la vagina, de noche. No tomes alcohol mientras los usás ni hasta 3 días después. En el embarazo, consultá antes." },
  { nombre: "Nestogeno 2 400G.", nota: "Nestógeno 2, fórmula infantil de Nestlé, lata de 400 g.\nEl número va según la etapa del bebé: preguntale al pediatra cuál le corresponde.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Agua Florida 221ml \"G\"", nota: "Agua Florida, agua de colonia de 221 ml.\nSe usa como colonia, para refrescarse después del baño o para perfumar la casa.\nLleva mucho alcohol: es inflamable y no se toma." },
  { nombre: "Isoptin SR 240mg", nota: "Isoptin SR, tabletas de verapamilo 240 mg de liberación prolongada.\nPara la presión alta; también para algunos problemas del ritmo del corazón y la angina de pecho, según indique el médico.\nNo se mastica ni se tritura; preguntá antes de partirla. Puede dar estreñimiento. No la dejes de golpe. Solo con receta." },
  { nombre: "Dorixina Relax x 1 Tab. Uni.", nota: "Dorixina Relax, comprimido de clonixinato de lisina 125 mg y ciclobenzaprina 5 mg. Se vende por unidad.\nPara el dolor con contractura muscular, como el de espalda o cuello.\nDa sueño y boca seca: no manejes ni tomes alcohol. Se usa por pocos días. No se toma con problemas del corazón ni con algunos antidepresivos: consultá." },
  { nombre: "Andivit + Calcio 120ml", nota: "Andivit + Calcio, jarabe de vitaminas B1, B2, B12, niacinamida, C y D con calcio. Frasco de 120 ml.\nSuplemento para los niños, cuando la alimentación no alcanza.\nLa cantidad va según la edad: preguntale al pediatra." },
  { nombre: "Nestogeno 1 400G.", nota: "Nestógeno 1, fórmula infantil en polvo de Nestlé, lata de 400 g.\nPara bebés de 0 a 6 meses, cuando no pueden tomar solo leche materna.\nLa leche materna es lo mejor para el bebé: usala solo si te la indicó el pediatra." },
  { nombre: "Nestogeno 1 1,100G.", nota: "Nestógeno 1, fórmula infantil en polvo de Nestlé, lata de 1,1 kg.\nPara bebés de 0 a 6 meses, cuando no pueden tomar solo leche materna.\nLa leche materna es lo mejor para el bebé: usala solo si te la indicó el pediatra." },
  { nombre: "Nan 1 350G.", nota: "NAN 1, fórmula infantil de Nestlé, lata de 350 g.\nEl número va según la etapa del bebé: preguntale al pediatra cuál le corresponde.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Nan 1 900G.", nota: "NAN 1, fórmula infantil de Nestlé, lata de 900 g.\nEl número va según la etapa del bebé: preguntale al pediatra cuál le corresponde.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Nan 2 350G.", nota: "NAN 2, fórmula infantil de Nestlé, lata de 350 g.\nEl número va según la etapa del bebé: preguntale al pediatra cuál le corresponde.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Nan 2 900G.", nota: "NAN 2, fórmula infantil de Nestlé, lata de 900 g.\nEl número va según la etapa del bebé: preguntale al pediatra cuál le corresponde.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Nan 3 900 G.", nota: "NAN 3, fórmula infantil de Nestlé, lata de 900 g.\nEl número va según la etapa del bebé: preguntale al pediatra cuál le corresponde.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Nutrilon Premium 1 400g", nota: "Nutrilon Premium 1, fórmula infantil de Nutricia, lata de 400 g.\nEl número va según la etapa del bebé: preguntale al pediatra cuál le corresponde.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Nan AR 400G.", nota: "NAN AR, fórmula infantil antirregurgitación de Nestlé, espesada con almidón. Lata de 400 g.\nEs una fórmula especial, para bebés que devuelven la leche seguido: dásela solo si el pediatra la indica.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Nan Sin Lactosa 400G.", nota: "NAN Sin Lactosa, fórmula infantil sin lactosa de Nestlé. Lata de 400 g.\nEs una fórmula especial, para bebés que no toleran la lactosa: dásela solo si el pediatra la indica.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Nutrilon Comfort Omneo 400G.", nota: "Nutrilon Comfort Omneo, fórmula infantil de Nutricia, lata de 400 g.\nEs una fórmula especial, para bebés con cólicos o estreñimiento: dásela solo si el pediatra la indica.\nLa leche materna es el mejor alimento para el bebé." },
  { nombre: "Oxido de Zinc x 1 Bolsita \"G\"", nota: "Óxido de zinc en polvo, bolsita grande.\nProtector de la piel: la seca un poco y alivia las irritaciones y rozaduras.\nEs de uso externo. Guardalo lejos de los niños." },
  { nombre: "Pressar 300mg x 1 Tab. Uni.", nota: "Pressar 300, tableta de irbesartán 300 mg, de Pharmaetica. Se vende por unidad.\nPara la presión alta. También se usa para proteger los riñones en personas con presión alta y diabetes tipo 2.\nSe toma una vez al día. No se usa en el embarazo: puede dañar al bebé. Solo con receta." },
  { nombre: "Pressar 150mg x 30 Tab.", nota: "Pressar 150, tabletas de irbesartán 150 mg, de Pharmaetica. Caja de 30.\nPara la presión alta. También se usa para proteger los riñones en personas con presión alta y diabetes tipo 2.\nSe toma una vez al día. No se usa en el embarazo: puede dañar al bebé. Solo con receta." },
  { nombre: "Pressar \"D\" 150/12.5 x 30 Tab.", nota: "Pressar-D 150/12.5, tabletas de irbesartán 150 mg e hidroclorotiazida 12.5 mg. Caja de 30.\nPara la presión alta: junta un medicamento para la presión y un diurético.\nSe toma una al día. No en el embarazo. Solo con receta y control médico." },
  { nombre: "Pressar \"D\" 300/25 x 30 Tab.", nota: "Pressar-D 300/25, tabletas de irbesartán 300 mg e hidroclorotiazida 25 mg. Caja de 30.\nPara la presión alta: junta un medicamento para la presión y un diurético.\nSe toma una al día. No en el embarazo. Solo con receta y control médico." },
  { nombre: "Pressar Plus 300/10 x 30 Tab.", nota: "Pressar Plus 300/10, tabletas de irbesartán 300 mg y amlodipino 10 mg, de Pharmaetica. Caja de 30.\nPara la presión alta, cuando hace falta más de un medicamento para controlarla.\nNo se usa en el embarazo: puede dañar al bebé. Puede hinchar los tobillos o marear al levantarse. Solo con receta." },
  { nombre: "Beclogen Trio Crema 40G.", nota: "Beclogen Trio, crema de clotrimazol, betametasona y gentamicina. Tubo de 40 g.\nJunta un antimicótico, un antibiótico y un corticoide: para irritaciones de la piel con hongos o bacterias que pican e inflaman.\nSe usa por pocos días y en capa fina, no en la cara ni bajo vendaje, sin indicación médica." },
  { nombre: "Trazidex Ofteno 5ml.", nota: "Trazidex Ofteno, gotas para los ojos de tobramicina 0,3 % y dexametasona 0,1 %, de Laboratorios Sophia. Frasco de 5 ml.\nJunta un antibiótico y un corticoide: para infecciones del ojo por bacterias que vienen con inflamación.\nSolo con receta y por los días indicados: el corticoide usado de más puede dañar el ojo. No toques el ojo con la punta del frasco." },
  { nombre: "Tobradex Colirio 5 ml", nota: "Tobradex, suspensión para los ojos de tobramicina 0,3 % y dexametasona 0,1 %. Frasco de 5 ml.\nJunta un antibiótico y un corticoide: para infecciones del ojo por bacterias que vienen con inflamación.\nAgitalo antes de usar. Solo con receta y por los días indicados: el corticoide usado de más puede dañar el ojo. No toques el ojo con la punta del frasco." },
  { nombre: "Tobradex Ung. 3.5G.", nota: "Tobradex, ungüento para los ojos de tobramicina 0,3 % y dexametasona 0,1 %. Tubo de 3,5 g.\nJunta un antibiótico y un corticoide: para infecciones del ojo por bacterias que vienen con inflamación.\nSe pone una tira pequeña dentro del párpado de abajo; por un rato ves borroso. Solo con receta y por los días indicados: el corticoide usado de más puede dañar el ojo." },
  { nombre: "Todex Colirio 5ml", nota: "Todex, suspensión para los ojos de tobramicina 0,3 % y dexametasona 0,1 %, de Laboratorios Sophia. Frasco de 5 ml.\nJunta un antibiótico y un corticoide: para infecciones del ojo por bacterias que vienen con inflamación.\nAgitalo antes de usar. Solo con receta y por los días indicados: el corticoide usado de más puede dañar el ojo. No toques el ojo con la punta del frasco." },
  { nombre: "Gotabiotic Colirio 5ml", nota: "Gotabiotic, gotas para los ojos de tobramicina. Frasco de 5 ml.\nAntibiótico para infecciones del ojo por bacterias, como la conjuntivitis con lagañas.\nSolo con receta y por los días indicados, aunque mejore antes. No toques el ojo con la punta del frasco." },
  { nombre: "Gotabiotic Comp. Colirio", nota: "Gotabiotic Compuesto, gotas para los ojos de tobramicina, dexametasona y nafazolina.\nJunta un antibiótico, un corticoide y un descongestionante: para infecciones del ojo con inflamación y ojo rojo.\nSolo con receta y por los días indicados: el corticoide usado de más puede dañar el ojo. No toques el ojo con la punta del frasco." },
  { nombre: "Tobrex Colirio 5ml", nota: "Tobrex, gotas para los ojos de tobramicina 0,3 %. Frasco de 5 ml.\nAntibiótico para infecciones del ojo por bacterias, como la conjuntivitis con lagañas.\nSolo con receta y por los días indicados, aunque mejore antes. No toques el ojo con la punta del frasco." },
  { nombre: "Vigadexa Colirio 5ml", nota: "Vigadexa, gotas para los ojos de moxifloxacino 0,5 % y dexametasona 0,1 %. Frasco de 5 ml.\nJunta un antibiótico y un corticoide: para infecciones del ojo por bacterias que vienen con inflamación.\nSolo con receta y por los días indicados: el corticoide usado de más puede dañar el ojo. No toques el ojo con la punta del frasco." },
  { nombre: "Krytantek Ofteno 5ml", nota: "Krytantek Ofteno, gotas para los ojos de dorzolamida, timolol y brimonidina, de Laboratorios Sophia. Frasco de 5 ml.\nBaja la presión del ojo en el glaucoma o la presión alta del ojo. Junta tres medicamentos en un frasco.\nSe usa todos los días, aunque no se sienta nada, y no se deja sin hablar con el oftalmólogo. El timolol puede afectar el asma y el corazón: avisale al médico si tenés alguno de los dos." },
  { nombre: "Oculpres D Colirio 5ml", nota: "Oculpres-D, gotas para los ojos de dorzolamida 2 % y timolol 0,5 %. Frasco de 5 ml.\nBaja la presión del ojo en el glaucoma o la presión alta del ojo.\nSe usa todos los días, aunque no se sienta nada, y no se deja sin hablar con el oftalmólogo. El timolol puede afectar el asma y el corazón: avisale al médico si tenés alguno de los dos." },
  { nombre: "Agglad Colirio 5ml", nota: "Agglad, gotas para los ojos de brimonidina 0,2 %, de Laboratorios Sophia. Frasco de 5 ml.\nBaja la presión del ojo en el glaucoma o la presión alta del ojo.\nSe usa todos los días, aunque no se sienta nada, y no se deja sin hablar con el oftalmólogo. Puede dar sueño o cansancio." },
  { nombre: "Brimopress Colirio 6ml", nota: "Brimopress, gotas para los ojos de brimonidina 0,2 %.\nBaja la presión del ojo en el glaucoma o la presión alta del ojo.\nSe usa todos los días, aunque no se sienta nada, y no se deja sin hablar con el oftalmólogo. Puede dar sueño o cansancio." },
  { nombre: "Gaap Colirio 3ml", nota: "Gaap Ofteno, gotas para los ojos de latanoprost 0,005 %, de Laboratorios Sophia. Frasco de 3 ml.\nBaja la presión del ojo en el glaucoma o la presión alta del ojo.\nSe pone una gota por la noche, todos los días. Con el tiempo puede oscurecer el color del ojo y alargar las pestañas. Si usás lentes de contacto, quitátelos antes." },
  { nombre: "Patanol Colirio 5ml", nota: "Patanol, gotas para los ojos de olopatadina 0,1 %. Frasco de 5 ml.\nAntialérgico para la picazón y el ojo rojo por alergia.\nSe pone una gota en cada ojo afectado dos veces al día. Si usás lentes de contacto, quitátelos antes y esperá 10 minutos para volver a ponerlos." },
  { nombre: "Patanol S Gotas", nota: "Patanol S, gotas para los ojos de olopatadina 0,2 %.\nAntialérgico para la picazón y el ojo rojo por alergia.\nSe pone una gota al día en cada ojo afectado. Si usás lentes de contacto, quitátelos antes y esperá 10 minutos para volver a ponerlos." },
  { nombre: "Nevanac Colirio 5ml", nota: "Nevanac, suspensión para los ojos de nepafenaco 0,1 %. Frasco de 5 ml.\nAntiinflamatorio para el dolor y la inflamación del ojo después de la operación de cataratas.\nAgitalo antes de usar. Solo con receta y por los días indicados. No toques el ojo con la punta del frasco." },
  { nombre: "Predsol Forte Colirio 5ml", nota: "Predsol Forte, gotas para los ojos de prednisolona 1 %. Frasco de 5 ml.\nCorticoide para la inflamación del ojo (después de una operación, alergias fuertes, irritaciones).\nSolo con receta: usado mucho tiempo puede subir la presión del ojo. No toques el ojo con la punta del frasco." },
  { nombre: "Humylud Colirio 15ml", nota: "Humylub Ofteno, gotas lubricantes para los ojos de hialuronato de sodio y condroitín sulfato, de Laboratorios Sophia. Frasco de 15 ml.\nLágrimas artificiales para el ojo seco, cansado o irritado.\nSe ponen 1 o 2 gotas cuando haga falta. Si hay dolor o ves distinto, consultá." },
  { nombre: "Solex Plus Colirio 15ml", nota: "Solex Plus, gotas lubricantes para los ojos de hipromelosa 0,3 %. Frasco de 15 ml.\nLágrimas artificiales para el ojo seco, cansado o irritado.\nSe ponen 1 o 2 gotas cuando haga falta. Si hay dolor o ves distinto, consultá." },
  { nombre: "Naphacel Colirio", nota: "Naphacel, gotas para los ojos de nafazolina con hipromelosa. Frasco de 15 ml.\nQuita el rojo de los ojos irritados y los lubrica.\nNo lo uses más de 3 días seguidos sin indicación médica ni si tenés glaucoma. Si te duele el ojo o ves distinto, dejalo y consultá." },
  { nombre: "Nazil Gotas 15ml", nota: "Nazil Ofteno, gotas para los ojos de nafazolina 0,1 %, de Laboratorios Sophia. Frasco de 15 ml.\nDescongestiona el ojo: quita el rojo por irritaciones (polvo, viento, humo, piscina).\nNo lo uses más de 3 días seguidos sin indicación médica ni si tenés glaucoma. Si te duele el ojo o ves distinto, dejalo y consultá." },
  { nombre: "Nafazol \"A\" Colirio 10ml", nota: "Nafazol A, gotas para los ojos de nafazolina 0,1 % con pirilamina 0,1 %. Frasco de 10 ml.\nDescongestionante y antialérgico: quita el rojo y la picazón de los ojos por alergia o irritación.\nNo lo uses más de 3 días seguidos sin indicación médica ni si tenés glaucoma. Si te duele el ojo o ves distinto, dejalo y consultá." },
  { nombre: "Fenila Colirio 5 ml.", nota: "Fenila, gotas para los ojos de fluorometolona 0,1 % y tetrizolina 0,025 %. Frasco de 5 ml.\nJunta un corticoide y un descongestionante: para la inflamación y el rojo del ojo por alergia o irritación.\nSolo con receta y por pocos días: el corticoide usado de más puede subir la presión del ojo. No toques el ojo con la punta del frasco." },
  { nombre: "Vigamox Gotas 5ml", nota: "Vigamox, gotas para los ojos de moxifloxacino 0,5 %. Frasco de 5 ml.\nAntibiótico para infecciones del ojo por bacterias, como la conjuntivitis con lagañas.\nSolo con receta y por los días indicados, aunque mejore antes. No toques el ojo con la punta del frasco." },
  { nombre: "AlferXacin Gotas 7.50ml", nota: "Alfer Xacin, gotas para los ojos de ciprofloxacina 0,3 %. Frasco de 7,5 ml.\nAntibiótico para infecciones del ojo por bacterias, como la conjuntivitis con lagañas.\nSolo con receta y por los días indicados, aunque mejore antes. No toques el ojo con la punta del frasco." },
  { nombre: "AlferNol \"Olopatadina\" Gotas 5ml", nota: "Alfer Nol, gotas para los ojos de olopatadina 0,1 %. Frasco de 5 ml.\nAntialérgico para la picazón y el ojo rojo por alergia.\nSe pone una gota en cada ojo afectado dos veces al día. Si usás lentes de contacto, quitátelos antes y esperá 10 minutos para volver a ponerlos." },
  { nombre: "Brixia Gotas 6ml", nota: "Brixia, gotas para los ojos de azelastina 0,05 % con hipromelosa. Frasco de 6 ml.\nAntialérgico para la picazón de los ojos por alergia (conjuntivitis alérgica).\nSe pone en el ojo afectado dos veces al día. Con el ojo rojo no uses lentes de contacto." },
  { nombre: "Toptear Gotas 10ml", nota: "Toptear, gotas lubricantes para los ojos de hialuronato de sodio. Frasco de 10 ml.\nLágrimas artificiales para el ojo seco, cansado o irritado.\nSe ponen 1 o 2 gotas cuando haga falta. Si hay dolor o ves distinto, consultá." },
  { nombre: "Alferlubri Gotas 15ml", nota: "Alfer-Lubri, gotas lubricantes para los ojos de metilcelulosa 0,5 %. Frasco de 15 ml.\nLágrimas artificiales para el ojo seco, cansado o irritado.\nSe ponen 1 o 2 gotas cuando haga falta. Si hay dolor o ves distinto, consultá." },
  { nombre: "Alferlubri N Gotas", nota: "Alfer Lubri-N, gotas para los ojos de metilcelulosa con nafazolina. Frasco de 15 ml.\nQuita el rojo de los ojos irritados y los lubrica.\nNo lo uses más de 3 días seguidos sin indicación médica ni si tenés glaucoma. Si te duele el ojo o ves distinto, dejalo y consultá." },
  { nombre: "Visina Gotas 15ml", nota: "Visina, gotas para los ojos de tetrahidrozolina 0,05 %. Frasco de 15 ml.\nAlivia el ojo rojo y la irritación leve por el resfriado, el polen o el agua de la piscina.\nUsala como dice la caja, no más. Con una enfermedad de los ojos o del corazón, presión alta o tiroides, consultá antes." },
  { nombre: "Neopolicort Colirio 5ml.", nota: "Neo-Policort, gotas para los ojos de neomicina y polimixina B (antibióticos) y dexametasona (corticoide). Frasco de 5 ml.\nPara infecciones del ojo por bacterias que vienen con inflamación.\nSolo con receta y por los días indicados: el corticoide usado de más puede dañar el ojo. No toques el ojo con la punta del frasco." },
  { nombre: "Otomixin Gotas 10ml", nota: "Otomixin, gotas para el oído de polimixina B y neomicina (antibióticos) e hidrocortisona (corticoide). Frasco de 10 ml.\nPara la infección del oído externo por bacterias, con inflamación y picazón.\nSolo con indicación médica, hasta 10 días. No se usa con el tímpano roto. Antes de ponerlas, calentá el frasco en la mano un minuto." },
  { nombre: "Neocortand Gotas 15ml", nota: "Neo-Cortand, gotas para el oído de polimixina B y neomicina (antibióticos) e hidrocortisona (corticoide). Frasco de 15 ml.\nPara la infección del oído externo por bacterias, con inflamación y picazón.\nSolo con indicación médica, hasta 10 días. No se usa con el tímpano roto. Antes de ponerlas, calentá el frasco en la mano un minuto." },
  { nombre: "Anestil Gotas x 1", nota: "Anestil, gotas para el oído de benzocaína y antipirina. Frasco de 5 ml.\nCalman el dolor y la inflamación del oído en las infecciones del oído medio; también ayudan a sacar la cera.\nNo se usan con el tímpano roto ni con tubos en el oído. Si el dolor sigue, o hay fiebre o pus, consultá." },
  { nombre: "Otolit Gotas Oticas", nota: "Otolit, gotas para el oído de antipirina y benzocaína, con ortohidroxiquinolina (antiséptico) y glicerina. Frasco de 15 ml.\nCalman el dolor y la inflamación del oído en las infecciones del oído medio; también ayudan a sacar la cera.\nNo se usan con el tímpano roto ni con tubos en el oído. Si el dolor sigue, o hay fiebre o pus, consultá." },
  { nombre: "Iliadin Gotas Adulto 20ml", nota: "Iliadin adultos, gotas nasales de oximetazolina. Frasco de 20 ml.\nDestapa la nariz en el resfriado, la gripe o la alergia.\nNo lo uses más de 3 días seguidos: la nariz se puede volver a tapar peor. Con presión alta, consultá antes." },
  { nombre: "Acetaminofen MK Gotas", nota: "Acetaminofén MK gotas para bebés, acetaminofén 100 mg por ml. Frasco de 30 ml.\nPara la fiebre y el dolor en bebés y niños.\nLa dosis va según el peso del niño: preguntá antes y medila con el gotero de la caja. No lo des con otros productos que lleven acetaminofén." },
  { nombre: "Espaven Gotas 15ml", nota: "Espaven gotas pediátricas, dimeticona (simeticona) 100 mg por ml. Frasco de 15 ml.\nPara los gases, los cólicos y el estómago inflado.\nEn bebés y niños, preguntale al pediatra la dosis." },
  { nombre: "Vicadel Gotas 30ml", nota: "Vicadel gotas pediátricas, vitamina A 2000 UI y vitamina D3 400 UI por ml. Frasco de 30 ml.\nSuplemento de vitaminas A y D para bebés y niños.\nLa cantidad va según la edad: preguntale al pediatra. No lo juntes con otras vitaminas sin preguntar: la vitamina A de más hace daño." },
  { nombre: "Vicasol Gotas 30ml.", nota: "Vicasol gotas orales, vitaminas A, D y C. Frasco de 30 ml.\nSuplemento de vitaminas para bebés y niños.\nLa cantidad va según la edad: preguntale al pediatra. No lo juntes con otras vitaminas sin preguntar: la vitamina A de más hace daño." },
  { nombre: "FortZink Gotas 30ml", nota: "FortZink gotas, sulfato de zinc 10 mg por ml. Frasco de 30 ml.\nSuplemento de zinc.\nLa dosis va según la edad: preguntale al médico o al pediatra." },
  { nombre: "Aminocee Gotas 15 ml", nota: "Aminocee, gotas orales de vitamina C con aminoácidos. Frasco de 15 ml.\nSuplemento de vitamina C.\nLa cantidad va según la edad: preguntale al médico o al pediatra." },
  { nombre: "Nistatina Andinyst Gotas 30ml", nota: "Andinyst, suspensión oral de nistatina, 100 000 unidades por ml. Frasco de 30 ml.\nAntimicótico para los hongos de la boca (candidiasis o algodoncillo).\nSe usa como lo indique el médico, casi siempre cuatro veces al día. Agitalo antes de usar." },
  { nombre: "Nistatina Piersan Gotas 30ml", nota: "Nistatina en suspensión oral, de Piersan. Frasco de 30 ml.\nAntimicótico para los hongos de la boca (candidiasis o algodoncillo).\nSe usa como lo indique el médico, casi siempre cuatro veces al día. Agitalo antes de usar." },
  // 6 de diciembre de 2026, a pedido del usuario: el Sertal Compuesto en ampolla y el Sertal Forte en perlas. La
  // composición, de Punto Farma; el resto, como la nota de la tableta.
  { nombre: "Sertal Comp. x 1 Amp. Uni.", nota: "Sertal Compuesto, ampolla de 2 ml de propinox y clonixinato de lisina.\nAntiespasmódico y analgésico: alivia cólicos y retorcijones del estómago, la vesícula, las vías urinarias y los cólicos menstruales.\nSe aplica por personal capacitado, con indicación médica. Puede causar boca seca; no usar con úlcera activa ni glaucoma." },
  { nombre: "Sertal Comp. Forte x 3 Amp.", nota: "Sertal Compuesto Forte, ampollas de propinox 30 mg y clonixinato de lisina 100 mg. Caja de 3.\nAntiespasmódico y analgésico: alivia cólicos y retorcijones del estómago, la vesícula, las vías urinarias y los cólicos menstruales.\nSe aplica por personal capacitado, con indicación médica. Puede causar boca seca; no usar con úlcera activa ni glaucoma." },
  { nombre: "Sertal Forte x 10 Perlas", nota: "Sertal Forte, perlas (cápsulas blandas) de propinox y clonixinato de lisina. Caja de 10.\nAntiespasmódico y analgésico: alivia cólicos y retorcijones del estómago, la vesícula, las vías urinarias y los cólicos menstruales.\nPuede causar boca seca; no usar con úlcera activa ni glaucoma. Preguntá la dosis antes de tomarlo." },
  // 6 de diciembre de 2026, a pedido del usuario: Zoltum es pantoprazol (Punto Farma). El uso y los cuidados, de MedlinePlus
  // y como la nota del Pantoprazol Calox.
  { nombre: "Zoltum 40mg x 28 Tab.", nota: "Zoltum 40 mg, comprimidos recubiertos de pantoprazol. Caja de 28.\nBaja el ácido del estómago: se usa para el reflujo, las úlceras y la acidez.\nSe traga entero, sin partir ni masticar. Si lo tomás por mucho tiempo, que sea con control médico." },
];
