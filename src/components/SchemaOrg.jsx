import { rutaCategoria } from '../catalogo/rutas.js';
import { existe, FOTOS } from '../data/fotos.js';
import { CATEGORIAS_CATALOGO } from '../data/catalogo-categorias.js';
import { NEGOCIO, PREGUNTAS } from '../data/negocio.js';

/* JSON-LD schema.org/Pharmacy. Es lo que lee Google para entender qué es
   este negocio, dónde queda y a qué hora abre.

   Va dentro del árbol de React, no suelto en index.html, para que salga de
   los mismos datos que el texto visible y no haya dos versiones de la
   dirección. Termina en el HTML estático porque el build pre-renderiza; el
   script scripts/prerender.js aborta la compilación si no lo encuentra.

   `telephone` y `geo` salen de negocio.js. Las coordenadas NO se inventan:
   son las que da el propio código de inserción de Google Maps. */
export function SchemaOrg() {
  const { direccion, horario } = NEGOCIO;
  const especiales = horario.especiales.filter((dia) => typeof __HOY__ !== 'string' || dia >= __HOY__);

  const farmacia = {
    '@type': 'Pharmacy',
    '@id': `${NEGOCIO.url}#farmacia`,
    name: NEGOCIO.nombre,
    url: NEGOCIO.url,
    telephone: NEGOCIO.telefono.tel,
    description: NEGOCIO.descripcionSeo,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${direccion.calle}, ${direccion.referencia}, ${direccion.barrio}`,
      addressLocality: direccion.ciudad,
      addressRegion: direccion.departamento,
      addressCountry: direccion.codigoPais,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: NEGOCIO.geo.lat,
      longitude: NEGOCIO.geo.lng,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: reloj(horario.abreMin),
        closes: reloj(horario.cierraMin),
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Sunday',
        opens: reloj(horario.abreMin),
        closes: reloj(horario.domingo.cierraMin),
      },
    ],
    /* Los feriados de fin de año (horario.especiales), los que todavía no
       pasaron: __HOY__ es la fecha de la compilación, la misma en el HTML y
       en el navegador. Con esto Google y los asistentes contestan "¿abre el
       25?" con lo mismo que dicen la pregunta de fin de año y el Perfil. */
    ...(especiales.length && {
      specialOpeningHoursSpecification: especiales.map((dia) => ({
        '@type': 'OpeningHoursSpecification',
        validFrom: dia,
        validThrough: dia,
        opens: reloj(horario.abreMin),
        closes: reloj(horario.cierraMin),
      })),
    }),
    /* La ficha del Perfil de Empresa por Place ID, el mismo enlace de
       "Cómo llegar": ata esta página a esa ficha y no a la "San Carlos". */
    hasMap: NEGOCIO.mapaBusqueda,
    /* Las fotos del local (solo las que existen, como en la página) y el
       logo: la copa cuadrada de 180 px, porque Google pide al menos 112×112. */
    image: Object.values(FOTOS).filter(existe).map((foto) => new URL(foto.src, NEGOCIO.url).href),
    logo: new URL('/apple-touch-icon.png', NEGOCIO.url).href,
    sameAs: [NEGOCIO.instagram.url, NEGOCIO.facebook.url, NEGOCIO.youtube.url, NEGOCIO.tiktok.url],
    /* Hasta dónde llegamos y en qué idioma atendemos: son los datos con los
       que Google decide si mostrarnos ante un "farmacia cerca de mí" hecho
       desde Tegucigalpa. */
    areaServed: [
      {
        '@type': 'City',
        name: direccion.ciudad,
        containedInPlace: { '@type': 'AdministrativeArea', name: direccion.departamento },
      },
      /* Envíos a San Pedro Sula, desde el 13 de noviembre de 2026. */
      { '@type': 'City', name: 'San Pedro Sula', containedInPlace: { '@type': 'AdministrativeArea', name: 'Cortés' } },
    ],
    knowsLanguage: 'es-HN',
    currenciesAccepted: 'HNL',
    paymentAccepted: NEGOCIO.pagos,
    /* El catálogo sale de las mismas categorías que la portada enlaza al pie
       de la vitrina ("¿Buscás otra cosa?"): no hay una lista para Google y
       otra para la gente. Cada una lleva su página. */
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Productos de ${NEGOCIO.nombre}`,
      itemListElement: CATEGORIAS_CATALOGO.filter((categoria) => categoria.cuenta > 0).map((categoria) => ({
        '@type': 'OfferCatalog',
        name: categoria.nombre,
        url: new URL(rutaCategoria(categoria.nombre), NEGOCIO.url).href,
      })),
    },
  };

  /* Las mismas preguntas que están escritas en la sección "Preguntas",
     marcadas para que Google entienda que son preguntas y respuestas. Si
     alguna vez el texto de la página y el de acá dejaran de coincidir sería
     un problema, por eso los dos leen PREGUNTAS. */
  const faq = {
    '@type': 'FAQPage',
    '@id': `${NEGOCIO.url}#preguntas`,
    mainEntity: PREGUNTAS.map((pregunta) => ({
      '@type': 'Question',
      name: pregunta.q,
      acceptedAnswer: { '@type': 'Answer', text: pregunta.r },
    })),
  };

  /* El nombre que Google escribe arriba de cada resultado, en todas las
     páginas del sitio. Sin esto lo adivina, y puede poner la dirección de
     vercel.app en vez del nombre. */
  const sitio = {
    '@type': 'WebSite',
    '@id': `${NEGOCIO.url}#sitio`,
    name: NEGOCIO.nombre,
    url: NEGOCIO.url,
  };

  const datos = { '@context': 'https://schema.org', '@graph': [sitio, farmacia, faq] };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos, null, 2).replace(/</g, '\\u003c') }}
    />
  );
}

/* Minutos desde medianoche al "HH:MM" que pide schema.org. */
function reloj(minutos) {
  const hora = String(Math.floor(minutos / 60)).padStart(2, '0');
  const minuto = String(minutos % 60).padStart(2, '0');
  return `${hora}:${minuto}`;
}
