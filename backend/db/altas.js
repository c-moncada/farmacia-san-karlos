/* Productos que se dan de alta desde el repositorio y no desde el panel.
 *
 * Lo normal es agregarlos en el panel ("Agregar un producto"). Esto es para
 * cuando quien carga no tiene el panel a mano: una sesión de Claude en la nube
 * no llega a la base ni a la API. Se escriben acá y `npm run migrar`, que
 * Render corre en cada arranque (render.yaml), los inserta.
 *
 * CADA ALTA SE APLICA UNA SOLA VEZ (tabla `altas`, db/esquema.sql). Si después
 * se renombra, se cambia de categoría o se oculta en el panel, el arranque
 * siguiente no la vuelve a crear con lo que dice acá. Si el producto ya estaba
 * en la base (misma clave), no se toca. Por eso esta lista no sirve para
 * corregir un nombre: eso se hace en el panel.
 *
 * El nombre va como lo escribe la farmacia en su sistema ("Magnesio Denk x 50
 * Cap"): producto, marca, cantidad. La categoría tiene que ser una de
 * CATEGORIAS (src/categorias.js), escrita igual.
 */
export const ALTAS = [
  /* De los estados de WhatsApp de la farmacia del 13 de octubre de 2026. Las
     fotos están en public/img/productos/ del sitio, con la dirección de cada
     uno como nombre de archivo. */
  { nombre: 'CeraVe Hydrating Cleanser 236ml', categoria: 'Cosméticos y cuidado de la piel' },
  // Al lado de la de 15 Oz, que ya estaba en esta categoría.
  { nombre: 'Crema Keri Original 20 Oz.', categoria: 'Cremas, ungüentos y geles' },
  // Antimicótico de uso tópico: junto a Lamisil y el clotrimazol.
  { nombre: 'Bifonaderm Solucion Topica 30ml', categoria: 'Cremas, ungüentos y geles' },
  { nombre: 'Vitamina "E" Kurantis 1000 UI x 60 Cap', categoria: 'Vitaminas y suplementos' },
  { nombre: 'Vitamina "E" Kurantis 400 UI x 60 Cap', categoria: 'Vitaminas y suplementos' },
  { nombre: 'Gummi Kids Multivitaminico x 60 Gomitas', categoria: 'Vitaminas y suplementos' },
  { nombre: 'Magnesio Fitamin x 60 Cap', categoria: 'Vitaminas y suplementos' },
  { nombre: 'Melatonina Fitamin x 60 Gomitas', categoria: 'Vitaminas y suplementos' },
  { nombre: 'Myo D-Chiro Inositol Fitamin x 120 Cap', categoria: 'Vitaminas y suplementos' },
  { nombre: 'Colageno C/Acido Hialuronico Pharmatek x 100 Cap', categoria: 'Vitaminas y suplementos' },
  { nombre: 'Omega 3-6-9 Vesa x 100 Cap', categoria: 'Vitaminas y suplementos' },

  /* De las fotos de producto que mandó la farmacia el 28 de octubre de 2026,
     las que no estaban en el catálogo. Los nombres siguen a los de al lado
     ("Metamucil Blanco 504G.", "FibraFlat 400G. Natural"). */
  // El de adulto está en "Otros productos"; este va con los otros rocíos nasales.
  { nombre: 'Brisa Marina Manzanilla 20ml', categoria: 'Sprays e inhaladores' },
  // El "Sabor Natural" de 210 g; el sistema llama "Blanco" al de 504.
  { nombre: 'Metamucil Blanco 210G.', categoria: 'Otros productos' },
  // En la foto no se lee el peso: el frasco es del tamaño del Natural de 400 g.
  { nombre: 'FibraFlat 400G. Manzana', categoria: 'Otros productos' },
  { nombre: 'Psyllium Natural 200G.', categoria: 'Otros productos' },
  // Gentamicina, betametasona, tolnaftato y clioquinol: otra fórmula que la de 30 g.
  { nombre: 'Gencloben Forte Crema 20G.', categoria: 'Cremas, ungüentos y geles' },
  // La caja de 100 que salía arriba de la Nipro en esas fotos; se llama como la Nipro.
  { nombre: 'Jeringa Insulina x 1 Hospro', categoria: 'Primeros auxilios y material médico' },

  /* De las fotos que mandó la farmacia el 4 de noviembre de 2026 (carpetas
     "Fotos nuevas 2" y "fotoschat"): los productos que no estaban en el
     catálogo. Los nombres siguen a los de al lado ("Dermacare Jabon Miel
     100G.", "Gancho Pañal Gerber x 2 Pares"). */
  { nombre: 'Jabon Miel SolFarma 100G.', categoria: 'Higiene y cuidado personal' },
  { nombre: 'Jabon Neutro Hipoalergenico SolFarma 100G.', categoria: 'Higiene y cuidado personal' },
  { nombre: 'Sanibon Jabon Neutro 85G.', categoria: 'Higiene y cuidado personal' },
  { nombre: 'Sanibon Jabon Intimo 85G.', categoria: 'Higiene y cuidado personal' },
  { nombre: 'Chupete Applebear Silicona x 1', categoria: 'Cuidado del bebé' },
  { nombre: 'Tetinas Latex First Essentials x 3', categoria: 'Cuidado del bebé' },
  { nombre: 'Alfileres Pañal First Essentials x 4', categoria: 'Cuidado del bebé' },
  { nombre: 'Extractor Manual Leche Noor x 1', categoria: 'Cuidado del bebé' },

  /* Lo que la farmacia tiene en a2, con unidades, y el sitio no (22 de
     noviembre de 2026): productos que entraron al sistema después de la
     carga de agosto. El nombre da la misma clave que el de a2, así el precio
     y si hay que manda la PC entran solos desde la primera compilación; los
     dos que en a2 tienen un error de tipeo ("EUTIROX 100 MGX", "PAPEL
     SCOOT") van bien escritos y con su par en db/alias-a2.js. Quedaron
     afuera los que pueden ser un segundo renglón de un producto que ya está
     (Aseptosan "Bote", Genta+Beta+Clotri 30 g, Mentolina lata 12 g, Gynotren
     "Hospi"), los dudosos (Carbotussin, Centrum Men, Tonimer 120 ml), Neobes
     (anorexígeno controlado) y Mentolina Sueño, que dice "x 1 Cap" a L 132. */
  { nombre: 'Agua Oxigenada 480ml', categoria: 'Primeros auxilios y material médico' },
  { nombre: 'Alcohol Clinico Midence Frasco 240ml', categoria: 'Primeros auxilios y material médico' },
  { nombre: 'Alcohol Isopropilico 240ml', categoria: 'Primeros auxilios y material médico' },
  { nombre: 'Jeringa 5/21 x 1', categoria: 'Primeros auxilios y material médico' },
  { nombre: 'Aliviol Flex x 1 Tab Uni.', categoria: 'Tabletas y cápsulas' },
  { nombre: 'Atorvasterol MC 20mg x 30 Tab.', categoria: 'Tabletas y cápsulas' },
  { nombre: 'Bodiflex x 1 Cap. Uni.', categoria: 'Tabletas y cápsulas' },
  { nombre: 'Eutebrol 10mg x 30 Tab.', categoria: 'Tabletas y cápsulas' },
  { nombre: 'Eutirox 100mg x 1 Tab. Uni.', categoria: 'Tabletas y cápsulas' },
  { nombre: 'Hicet x 10 Tab.', categoria: 'Tabletas y cápsulas' },
  { nombre: 'Memantina MK 10mg x 30 Tab.', categoria: 'Tabletas y cápsulas' },
  { nombre: 'Nixol 500mg x 6 Tab.', categoria: 'Tabletas y cápsulas' },
  { nombre: 'Pregabalina 150mg x 1 Cap. Uni.', categoria: 'Tabletas y cápsulas' },
  { nombre: 'Tamsulon Relax x 30 Tab.', categoria: 'Tabletas y cápsulas' },
  { nombre: 'Cikalma Fiebre Jbe 120ml', categoria: 'Jarabes y suspensiones' },
  { nombre: 'Finadol Jarabe 100ml', categoria: 'Jarabes y suspensiones' },
  // Sucralfato en suspensión, para tomar: las reglas lo dejaban en "Otros".
  { nombre: 'Sucrassyl Solucion 200ml', categoria: 'Jarabes y suspensiones' },
  { nombre: 'Somazina 1000 x 6 Sobres', categoria: 'Sobres y polvos' },
  { nombre: 'Balsamo Andifar Tarro 120G.', categoria: 'Cremas, ungüentos y geles' },
  { nombre: 'Ginna Crema Vag. 40G.', categoria: 'Cremas, ungüentos y geles' },
  { nombre: 'Inhalador Vapo x 1', categoria: 'Sprays e inhaladores' },
  { nombre: 'Complejo "B" Dimed x 1 Vial', categoria: 'Vitaminas y suplementos' },
  // Para adultos y niños: con las vitaminas, no con lo del bebé.
  { nombre: 'Vitadek Adulto e Infantil x 2 Ampollas', categoria: 'Vitaminas y suplementos' },
  // Leche para quien tiene los riñones enfermos: un suplemento, no "Otros".
  { nombre: 'Renalcare Novalife Leche 360G.', categoria: 'Vitaminas y suplementos' },
  { nombre: 'Colgate Pasta Luminus White 75ml', categoria: 'Higiene y cuidado personal' },
  { nombre: 'Sensodyne Pasta "Repara y Whitening"', categoria: 'Higiene y cuidado personal' },
  { nombre: 'Koleston # 50 Castaño Claro', categoria: 'Higiene y cuidado personal' },
  // Con el papel higiénico que ya estaba.
  { nombre: 'Papel Scott 1000 Hojas x 1', categoria: 'Higiene y cuidado personal' },
  { nombre: 'Nutrine Vaselina 92G. Sol', categoria: 'Cosméticos y cuidado de la piel' },
  { nombre: 'Johnsons Jabon Verde 75G.', categoria: 'Cuidado del bebé' },
  // El de 1,1 kg; el 1 es la etapa, como en los de 400 y 900 g.
  { nombre: 'Nestogeno 1 1,100G.', categoria: 'Cuidado del bebé' },
  // Va con el pañal de adulto que ya estaba, en la misma categoría.
  { nombre: 'Pañal Adulto L Pega x 10 Unid.', categoria: 'Cuidado del bebé' },
  { nombre: 'Tozz Control x 1 Blister', categoria: 'Otros productos' },

  /* Lo nuevo en a2 desde el 22 de noviembre, con unidades (1 de diciembre de
     2026). El nombre da la misma clave que el de a2, como los de arriba.
     Quedaron afuera, para que los confirme la farmacia, los que pueden ser un
     segundo renglón de un producto que ya está: Oddent Gingival "Naran" (pasta
     y enjuague), Alergil "Hosp", Albendazol ASOL Susp 10 ml, Andimibe 20/10 y
     "Nrisperaron" 3 mg. */
  { nombre: 'Antigripal Flufin ASOL x 1 Tab. Uni.', categoria: 'Tabletas y cápsulas' },
  // Otra marca que el Genial, que se acabó: con lo del bebé, como el chupete.
  { nombre: 'Mordedor Agua Minitree x 1', categoria: 'Cuidado del bebé' },
  // Desodorante en crema: con los talcos Nodor, no con las cremas de la piel.
  { nombre: 'Nodor Crema Tarro 60G.', categoria: 'Higiene y cuidado personal' },
  // En a2 es un renglón aparte del de 1 litro, y los dos tienen unidades.
  { nombre: 'Alcohol Clinico 980ml', categoria: 'Primeros auxilios y material médico' },
];
