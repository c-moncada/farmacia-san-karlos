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
  // El catálogo tenía la de 0.05% y la "H"; esta es de 0.025% (tretinoína, 30 g).
  { nombre: 'Betarretin Crema 0.025%', categoria: 'Cremas, ungüentos y geles' },
  { nombre: 'Chupete Applebear Silicona x 1', categoria: 'Cuidado del bebé' },
  { nombre: 'Tetinas Latex First Essentials x 3', categoria: 'Cuidado del bebé' },
  { nombre: 'Alfileres Pañal First Essentials x 4', categoria: 'Cuidado del bebé' },
  { nombre: 'Extractor Manual Leche Noor x 1', categoria: 'Cuidado del bebé' },
];
