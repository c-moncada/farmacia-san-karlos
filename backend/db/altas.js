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
];
