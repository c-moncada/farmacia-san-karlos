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
 * Las de abajo son las "Lista para revisar" de los lotes 1 a 4 (puestos 201
 * a 400 en ventas), buscadas el 13 y el 14 de octubre de 2026, cada una con
 * su fuente en la planilla (notas-propuestas-lote-1.xlsx a -4). El
 * usuario aprobó subirlas el 14 de octubre sin esperar la lectura del dueño:
 * está en el pendiente 6 de CLAUDE.md. Las dudosas no están acá.
 *
 * Los nombres salen de la copia del catálogo del 29 de septiembre. Los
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
];
