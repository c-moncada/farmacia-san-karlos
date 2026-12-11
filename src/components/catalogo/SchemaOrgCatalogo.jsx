import { rutaCategoria } from '../../catalogo/rutas.js';
import { CATEGORIAS_CATALOGO, TOTAL_PRODUCTOS } from '../../data/catalogo-categorias.js';
import { CATALOGO, NEGOCIO } from '../../data/negocio.js';

/* JSON-LD de /catalogo.
 *
 * Repite la identidad de la farmacia —el mismo @id que la portada, para que
 * Google entienda que las dos páginas son del mismo negocio— y agrega el
 * catálogo como un OfferCatalog con sus quince categorías.
 *
 * LAS CATEGORÍAS, NO LOS 2.860 PRODUCTOS. Meter cada producto acá adentro
 * duplicaría el HTML de la página para repetir en JSON lo que ya está escrito
 * como texto tres centímetros más abajo. El texto visible es lo que sirve para
 * que alguien encuentre "Abrilar jarabe Tegucigalpa"; el JSON-LD sirve para
 * decir qué es esta página, y para eso alcanzan las categorías.
 *
 * Tampoco lleva `Offer` ni `price` en ninguna parte: no hay precios en esta
 * página, y marcar ofertas sin precio es justamente lo que Google trata como
 * marcado engañoso.
 */
export function SchemaOrgCatalogo() {
  const url = `${NEGOCIO.url}catalogo`;

  const farmacia = {
    '@type': 'Pharmacy',
    /* El mismo @id de la portada, a propósito: es el mismo negocio visto
       desde otra página, no una segunda farmacia. */
    '@id': `${NEGOCIO.url}#farmacia`,
    name: NEGOCIO.nombre,
    url: NEGOCIO.url,
    telephone: NEGOCIO.telefono.tel,
  };

  const catalogo = {
    '@type': 'OfferCatalog',
    '@id': `${url}#catalogo`,
    name: `Catálogo de ${NEGOCIO.nombre}`,
    description: `${TOTAL_PRODUCTOS} productos disponibles en ${NEGOCIO.nombre}, ${NEGOCIO.direccion.barrio}, ${NEGOCIO.direccion.ciudad}. ${CATALOGO.entrada}`,
    url,
    provider: { '@id': `${NEGOCIO.url}#farmacia` },
    numberOfItems: TOTAL_PRODUCTOS,
    itemListElement: CATEGORIAS_CATALOGO.map((categoria, indice) => ({
      '@type': 'OfferCatalog',
      position: indice + 1,
      name: categoria.nombre,
      numberOfItems: categoria.cuenta,
      /* Cada categoría tiene su página (/catalogo/…): la dirección es esa y
         no el ancla de su sección acá. */
      url: `${NEGOCIO.url.replace(/\/$/, '')}${rutaCategoria(categoria.nombre)}`,
    })),
  };

  /* Las migas dicen que esta página cuelga de la portada. Sin esto, en los
     resultados de Google el catálogo aparece como una página suelta. */
  const migas = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: NEGOCIO.url },
      { '@type': 'ListItem', position: 2, name: 'Catálogo', item: url },
    ],
  };

  const datos = { '@context': 'https://schema.org', '@graph': [farmacia, catalogo, migas] };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos, null, 2).replace(/</g, '\\u003c') }}
    />
  );
}
