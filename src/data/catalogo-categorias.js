/* GENERADO POR scripts/generar-catalogo.js — NO EDITAR A MANO.
 *
 * Sale del inventario real que la farmacia exportó de a2, pasado por el
 * adaptador de reportes del proyecto de inteligencia comercial.
 * Regenerar: node scripts/generar-catalogo.js
 *
 * Acá no hay precios, existencias ni costos, y no es un olvido: los da la
 * farmacia por WhatsApp. Un precio publicado se queda viejo solo, y el corte
 * de inventario del que sale esta lista es de un mes puntual: decir "hay 3"
 * en la página sería mentir a los pocos días.
 */

/* Se llama CATEGORIAS_CATALOGO y no CATEGORIAS porque negocio.js ya exporta
   una CATEGORIAS: la lista de rubros que corre en la marquesina de la portada.
   Son dos cosas distintas y en algún archivo iban a encontrarse.

   "nombre" es lo que se ve, "cuenta" va en el chip del filtro y "ancla" es el
   id de la sección en la lista, para que #c0-tabletas-y-capsulas sea un enlace
   que se puede compartir. */
export const CATEGORIAS_CATALOGO = [
  { nombre: "Tabletas y cápsulas", cuenta: 807, ancla: "c0-tabletas-y-capsulas" },
  { nombre: "Jarabes y suspensiones", cuenta: 302, ancla: "c1-jarabes-y-suspensiones" },
  { nombre: "Cremas, ungüentos y geles", cuenta: 225, ancla: "c2-cremas-unguentos-y-geles" },
  { nombre: "Higiene y cuidado personal", cuenta: 171, ancla: "c3-higiene-y-cuidado-personal" },
  { nombre: "Inyectables", cuenta: 162, ancla: "c4-inyectables" },
  { nombre: "Gotas y colirios", cuenta: 134, ancla: "c5-gotas-y-colirios" },
  { nombre: "Primeros auxilios y material médico", cuenta: 109, ancla: "c6-primeros-auxilios-y-material-medico" },
  { nombre: "Cuidado del bebé", cuenta: 100, ancla: "c7-cuidado-del-bebe" },
  { nombre: "Sobres y polvos", cuenta: 99, ancla: "c8-sobres-y-polvos" },
  { nombre: "Sprays e inhaladores", cuenta: 72, ancla: "c9-sprays-e-inhaladores" },
  { nombre: "Cosméticos y cuidado de la piel", cuenta: 58, ancla: "c10-cosmeticos-y-cuidado-de-la-piel" },
  { nombre: "Vitaminas y suplementos", cuenta: 36, ancla: "c11-vitaminas-y-suplementos" },
  { nombre: "Óvulos y supositorios", cuenta: 36, ancla: "c12-ovulos-y-supositorios" },
  { nombre: "Cuidado femenino", cuenta: 11, ancla: "c13-cuidado-femenino" },
  { nombre: "Otros productos", cuenta: 538, ancla: "c14-otros-productos" },
];

export const TOTAL_PRODUCTOS = 2860;
