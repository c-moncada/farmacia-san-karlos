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
 * Las de abajo son las "Lista para revisar" de los lotes 1 y 2 (puestos 201
 * a 300 en ventas), buscadas el 13 de octubre de 2026, cada una con su
 * fuente en la planilla (notas-propuestas-lote-1.xlsx y -2.xlsx). El usuario
 * aprobó subirlas el 14 de octubre sin esperar la lectura del dueño: está en
 * el pendiente 6 de CLAUDE.md. Las dudosas no están acá.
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
];
