/* Datos confirmados del negocio. Fuente única: si algo cambia, cambia acá. */
export const NEGOCIO = {
  nombre: 'Farmacia San Karlos',
  /* Cambiado el 29 de septiembre de 2026 (antes 9978-3019). `tel` va en E.164
     (lo que pide schema.org); `visible` es como se muestra en pantalla. */
  telefono: {
    visible: '3282-8249',
    tel: '+50432828249',
  },
  /* El número de los botones de WhatsApp, en el formato que pide wa.me: solo
     dígitos, con código de país y sin el signo +. Es el mismo de arriba, y no se
     escribe aparte a propósito; si el teléfono cambia, cambia en un solo lugar.
     La excepción es el bot, mientras le queden mensajes del mes: eso lo decide la
     API y lo sella vite.config.js al compilar. El `typeof` es porque fuera de Vite
     (las pruebas) no existe. Las llamadas y Google siguen con `telefono`. */
  get whatsapp() {
    const numero =
      (typeof __WHATSAPP_SITIO__ === 'string' && __WHATSAPP_SITIO__) || this.telefono.tel.replace(/\D/g, '');
    return { numero, url: `https://wa.me/${numero}` };
  },
  url: 'https://farmacia-san-karlos.vercel.app/',
  instagram: {
    usuario: '@farmaciasankarlos',
    url: 'https://www.instagram.com/farmaciasankarlos/',
  },
  /* La página de negocio (creada el 14 de octubre de 2026), no un perfil
     personal. Mismo usuario que Instagram. */
  facebook: {
    url: 'https://www.facebook.com/farmaciasankarlos',
  },
  /* Con videos desde el 24 de noviembre de 2026 (los reels de redes/reels/):
     van en el pie y en el sameAs del JSON-LD. */
  youtube: { url: 'https://www.youtube.com/@farmaciasankarlos' },
  tiktok: { url: 'https://www.tiktok.com/@farmaciasankarlos' },
  direccion: {
    calle: 'Avenida Gutemberg, calle principal',
    /* En minúscula porque casi siempre va en medio de la dirección
       ("...calle principal, frente a banco de Occidente, Barrio..."). Donde
       arranca una línea suelta, el footer la capitaliza con conMayuscula(). */
    referencia: 'frente a banco de Occidente',
    barrio: 'Barrio Guanacaste',
    ciudad: 'Tegucigalpa',
    departamento: 'Francisco Morazán',
    pais: 'Honduras',
    codigoPais: 'HN',
  },
  /* El Place ID del Perfil de Empresa ya verificado. Antes los enlaces de
     abajo buscaban por texto ("Farmacia San Karlos Avenida Gutemberg..."), y
     eso es ambiguo: existe una "Farmacia San Carlos" (con C) sin ninguna
     relación, y una búsqueda por nombre puede mezclar las dos. Con el
     Place ID no hay ambigüedad posible, siempre es esta ficha exacta.
     Es la misma ficha del mapa embebido: el Place ID es base64 y, decodificado,
     trae el par 0x8f6fa3706e2731b7:0xc31647d9f9b1f235 que va en el `!1s` de
     mapaEmbed, donde Google la rotula "Farmacia San Karlos". */
  placeId: 'ChIJtzEnbnCjb48RNfKx-dlHFsM',
  /* Un solo enlace de Maps para toda la página: el "Cómo llegar" del header,
     de Visitanos y de cada página de producto, la placa del hero y el
     `hasMap` del JSON-LD. Se arma con el Place ID de arriba, que así queda
     escrito una sola vez.
     Antes eran búsquedas por texto y el mapa embebido mostraba un pin
     genérico con "No hay opiniones" en vez del perfil real (reseñas,
     fotos, horario).
     Es el formato que documenta Google (Maps URLs: `api=1`, `query` y
     `query_place_id`), el que Google promete que abre igual en el navegador y
     en la app de Maps del teléfono, que es donde lo toca casi todo el que
     entra. Hasta octubre de 2026 era `/maps/place/?q=place_id:…`, un atajo
     que Google no documenta; el mismo atajo ya falló una vez en este sitio,
     en el mapa embebido (ver abajo).
     Maps abre la ficha del Place ID y solo usa `query` si no la encuentra.
     Por eso `query` son las coordenadas y no el nombre: si un día falla, cae
     un pin donde está la farmacia y no una búsqueda por texto que podría dar
     con la "San Carlos". */
  get mapaBusqueda() {
    const { lat, lng } = this.geo;
    return `https://www.google.com/maps/search/?api=1&query=${lat}%2C${lng}&query_place_id=${this.placeId}`;
  },
  /* Abre directo el cuadro para escribir una opinión en el Perfil de Empresa.
     Pide el Place ID en formato ChIJ (el CID hexadecimal de la URL de Maps da
     404 ahí). Las opiniones son lo que más pesa para salir en Maps: 29 el 4
     de noviembre de 2026. Se pide a todos por igual, sin "si te gustó": filtrar
     a quién se le pide va contra las reglas de Google. */
  get resenas() {
    return `https://search.google.com/local/writereview?placeid=${this.placeId}`;
  },
  /* Este es el código de inserción oficial, sacado de "Compartir > Incorporar
     un mapa" en el propio Maps. OJO: `...?q=place_id:XXX&output=embed` NO
     sirve — ese endpoint se traga el place_id y cae a la vista del mundo
     entero. El formato `pb=` es el único que centra el mapa y muestra la
     ficha del negocio sin necesidad de una clave de API. Los números `!2d` y
     `!3d` son la longitud y la latitud. */
  mapaEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3869.509239106193!2d-87.1993166!3d14.1061231!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f6fa3706e2731b7%3A0xc31647d9f9b1f235!2sFarmacia%20San%20Karlos!5e0!3m2!1ses-419!2shn!4v1788293111957!5m2!1ses-419!2shn',
  /* Coordenadas reales, tomadas del código de inserción de Google (no
     inventadas). Van al JSON-LD como `geo`. */
  geo: { lat: 14.1061231, lng: -87.1993166 },
  /* Lun-sáb 8:00-19:00, domingo 8:00-14:00 (el domingo abre a la misma
     hora y cierra antes). En minutos desde medianoche, porque así lo
     compara el reloj de useEstadoTienda. */
  horario: {
    abreMin: 8 * 60,
    cierraMin: 19 * 60,
    abreTexto: '8:00 a.m.',
    cierraTexto: '7:00 p.m.',
    domingo: { cierraMin: 14 * 60, cierraTexto: '2:00 p.m.' },
    zona: 'America/Tegucigalpa',
    filas: [
      ['Lunes a sábado', '8:00 a.m. a 7:00 p.m.'],
      ['Domingo', '8:00 a.m. a 2:00 p.m.'],
    ],
    /* Los feriados de fin de año, con el horario de siempre: provisional
       ("ponle que sí abre y luego corregimos", 1 de diciembre de 2026), como
       la pregunta de fin de año de PREGUNTAS y el horario especial del Perfil
       de Google. Van al JSON-LD (SchemaOrg.jsx) mientras no pasen. Si un día
       cierra o abre distinto, se corrige acá, en esa pregunta y en el Perfil. */
    especiales: ['2026-12-24', '2026-12-25', '2026-12-31', '2027-01-01'],
  },
  /* Lo que cobra la farmacia por llevar un pedido dentro de Tegucigalpa. Lo
     dijo el usuario el 28 de noviembre de 2026 ("es lo que hemos estado
     cobrando"), con un pedido: "que siempre consulten". Por eso todo texto que
     lo nombra pide confirmarlo al pedir. A San Pedro Sula no aplica: ese costo
     no se pasó. */
  envio: 'L 90',
  /* Cómo se paga, dicho por el usuario el 1 de diciembre de 2026 (las
     tarjetas estaban en el Perfil de Google desde el 15 de octubre): en la
     farmacia, efectivo o tarjeta de débito o de crédito; a domicilio, solo
     efectivo o transferencia, y la transferencia antes del envío. Va al
     JSON-LD como `paymentAccepted`; la pregunta de la tarjeta (PREGUNTAS) y la
     del pago en /domicilio (DOMICILIO) lo dicen con palabras. */
  pagos: 'Efectivo, tarjeta de débito, tarjeta de crédito, transferencia bancaria',
  descripcionCorta:
    'Tu farmacia de barrio en Barrio Guanacaste, Tegucigalpa. Medicamentos, cosméticos y cuidado personal, con atención de verdad.',
  descripcionSeo:
    'Farmacia de barrio en Barrio Guanacaste, Tegucigalpa. Medicamentos de marca y genéricos, cosméticos, cuidado de la piel, vitaminas, cuidado personal y primeros auxilios. Servicio a domicilio.',
};

/* Solo la primera letra: nada de capitalizar palabra por palabra, que
   convertiría "frente a banco de Occidente" en un título. */
export function conMayuscula(texto) {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

/* El catálogo va primero: es lo único del menú que lleva a otra página y lo
   que más gente viene a buscar. Ojo, con seis enlaces el menú ya no entra a
   900px y por eso CORTE_MOVIL (Header.jsx e index.css) subió a 1040. */
export const NAV = [
  { href: '/catalogo', texto: 'Catálogo' },
  { href: '#vitrina', texto: 'Qué necesitás' },
  { href: '#local', texto: 'El local' },
  { href: '#preguntas', texto: 'Preguntas' },
  { href: '#visitanos', texto: 'Visitanos' },
];

/* El menú de /catalogo. No lleva las secciones del catálogo (son quince
   categorías: no entran en una barra) sino la vuelta al sitio. Los enlaces
   salen con la ruta escrita porque desde /catalogo un "#visitanos" pelado
   buscaría un ancla que en esa página no existe. */
export const NAV_CATALOGO = [
  { href: '/', texto: 'Inicio' },
  { href: '/#preguntas', texto: 'Preguntas' },
  { href: '/#visitanos', texto: 'Dónde estamos' },
];

/* El menú de las páginas de cada categoría y de cada producto. Lleva
   "Catálogo" porque desde ahí la vuelta natural es al buscador, no a la
   portada. Son cuatro enlaces: entran de sobra antes del corte de 1040px. */
export const NAV_FICHA = [
  { href: '/', texto: 'Inicio' },
  { href: '/catalogo', texto: 'Catálogo' },
  { href: '/#preguntas', texto: 'Preguntas' },
  { href: '/#visitanos', texto: 'Dónde estamos' },
];

export const CATEGORIAS = [
  'Medicamentos de marca',
  'Genéricos',
  'Cosméticos',
  'Cuidado de la piel',
  'Vitaminas',
  'Primeros auxilios',
  'Servicio a domicilio',
];

/* Preguntas frecuentes.

   No son de adorno: es el texto que hace que la página aparezca cuando
   alguien busca "farmacia en Barrio Guanacaste", "farmacia con servicio a
   domicilio Tegucigalpa" o "a qué hora abre la farmacia". La gente no busca
   con las palabras del sitio, busca con las suyas, y estas respuestas son el
   único lugar donde esas frases aparecen escritas tal cual.

   Van también al JSON-LD como FAQPage (components/SchemaOrg.jsx). Toda
   respuesta tiene que ser verdad y salir de los datos de arriba: nada de
   inventar cobertura, precios ni servicios que no damos. */
export const PREGUNTAS = [
  {
    q: '¿Dónde queda Farmacia San Karlos?',
    r: 'Estamos sobre la Avenida Gutemberg, calle principal, frente a banco de Occidente, en el Barrio Guanacaste de Tegucigalpa, Honduras.',
  },
  {
    q: '¿A qué hora abren? ¿Abren los domingos?',
    r: 'Sí. De lunes a sábado abrimos de 8:00 a.m. a 7:00 p.m., y los domingos de 8:00 a.m. a 2:00 p.m.',
  },
  /* Fin de año (1 de diciembre de 2026). El usuario: "ponle que sí abre y
     luego corregimos". Son jueves y viernes, así que es el horario de siempre
     y el "Abierto ahora" ya lo dice bien. `hasta` es el último día en que
     sale (ver el filtro al final). Si alguno cierra o abre distinto, además de
     esta respuesta hay que enseñárselo a estadoTienda (useEstadoTienda.js),
     que no sabe de feriados. */
  {
    q: '¿Abren en Navidad y en Año Nuevo?',
    r: `Sí. El 24, el 25 y el 31 de diciembre de 2026 y el 1 de enero de 2027 abrimos en el horario de siempre: de ${NEGOCIO.horario.abreTexto} a ${NEGOCIO.horario.cierraTexto}`,
    hasta: '2027-01-01',
  },
  {
    q: '¿Hacen entregas a domicilio?',
    r: `Sí, a toda Tegucigalpa, hasta tu puerta, y también hacemos envíos a San Pedro Sula. En Tegucigalpa el envío cuesta ${NEGOCIO.envio}: confirmalo siempre al hacer tu pedido. Escribinos por WhatsApp al ${NEGOCIO.telefono.visible} con tu colonia o tu ciudad.`,
  },
  /* 1 de diciembre de 2026: lo que piden las búsquedas con "precio" (965 al
     mes en Search Console), dicho en la portada y en el FAQPage. */
  {
    q: '¿Puedo ver los precios antes de pedir?',
    r: 'Sí. En el catálogo cada producto dice su precio en lempiras y si hay, según el sistema de la farmacia, que se actualiza cada hora. Al pedir por WhatsApp te lo confirmamos.',
    enlace: ['/catalogo', 'Ver el catálogo con precios'],
  },
  /* La del botón "Mandanos la foto de tu receta" de la vitrina y del
     catálogo (7 de noviembre de 2026). */
  {
    q: '¿Puedo mandar la foto de mi receta por WhatsApp?',
    r: `Sí. Mandanos la foto al ${NEGOCIO.telefono.visible} y te decimos al momento qué tenemos y cuánto cuesta.`,
  },
  /* Confirmado por el usuario el 4 de noviembre de 2026: de Estados Unidos y
     España salen 1.580 impresiones en Search Console. Solo aceptan lempiras,
     ni dólares ni euros (lo pidió el usuario el mismo día): coincide con el
     `currenciesAccepted: 'HNL'` del JSON-LD. El +504 es porque desde afuera el
     número sin código de país no funciona. */
  {
    q: '¿Puedo hacer un pedido desde Estados Unidos o España para mi familia en Tegucigalpa?',
    r: `Sí. Escribinos por WhatsApp al +504 ${NEGOCIO.telefono.visible} desde donde estés, decinos qué necesitás y coordinamos con vos el lugar de entrega en Tegucigalpa. Solo aceptamos pagos en lempiras: no recibimos dólares ni euros.`,
    /* Después de la respuesta, en la portada y en /domicilio; no va al FAQPage. */
    enlace: ['/desde-afuera', 'Cómo pedir desde afuera'],
  },
  {
    q: '¿Tienen medicamentos genéricos?',
    r: 'Sí. Siempre te mostramos la opción genérica equivalente al lado de la de marca para que decidás vos.',
    /* Desde el 1 de diciembre de 2026: la página que los junta a todos. */
    enlace: ['/genericos', 'Ver los genéricos con su precio'],
  },
  {
    q: '¿Qué más puedo encontrar aparte de medicinas?',
    r: 'Cosméticos, cuidado de la piel, vitaminas y suplementos, cuidado personal e higiene, productos para el bebé y todo lo de primeros auxilios para el botiquín de la casa.',
  },
  /* Los trámites del lead del hero, con las palabras con que se buscan
     ("rapibac", "corresponsal banco de occidente", "recargas"). */
  {
    q: '¿Tienen Rapibac, corresponsal de Banco de Occidente o recargas?',
    r: 'Sí. Además de la farmacia tenemos Rapibac, corresponsal de Banco de Occidente y recargas Tigo y Claro, todo en el mismo lugar.',
  },
  /* NEGOCIO.pagos, con palabras. */
  {
    q: '¿Puedo pagar con tarjeta?',
    r: 'Sí. En la farmacia aceptamos tarjeta de débito y de crédito, además de efectivo. A domicilio no recibimos tarjeta: pagás en efectivo, o por transferencia antes del envío.',
  },
  {
    q: '¿Puedo preguntar cómo tomar un medicamento?',
    r: 'Para eso estamos. Te explicamos la dosis, los horarios y las precauciones las veces que haga falta, sin apurarte.',
  },
].filter(
  /* Las que tienen fecha (`hasta`) dejan de salir solas en la primera
     compilación después de ese día: __HOY__ es la fecha de la compilación
     (vite.config.js), así el HTML y el navegador dicen lo mismo. Fuera de Vite
     (las pruebas, prerender.js) no existe, y salen todas. */
  (pregunta) => !pregunta.hasta || typeof __HOY__ !== 'string' || pregunta.hasta >= __HOY__,
);

/* ---------------------------------------------------------------------------
   La vitrina de la portada (#vitrina, src/catalogo/vitrina-html.js)

   Desde el 7 de noviembre de 2026 la portada muestra productos en vez de
   explicar: seis bloques por necesidad, cada uno con los más vendidos del
   catálogo que le tocan. Reemplazó a "Qué encontrás" y a "Por qué la gente
   vuelve", a pedido del usuario.

   Un producto entra a un bloque cuando su nombre, o el primer renglón de su
   nota (la composición, escrita con su fuente y aprobada), nombra un
   principio activo o un aparato de `regla`. No es una recomendación ni una
   búsqueda por síntoma (el buscador no la hace, a propósito): es la clase de
   cada principio activo, la que trae cualquier vademécum. `excepto` mira solo
   el nombre ("Pañal Adulto" no es de niños, "Cardiodelor" no es para el
   dolor) y `categoria` suma una categoría entera del catálogo. Las reglas van
   sobre normalizar() (mayúsculas, sin tildes), como las de categorías.

   `texto` nombra lo que hay adentro: si un día se ocultan todos los de un
   tipo, hay que sacarlo de la frase, como en INTRO_CATEGORIAS. `tono` es el
   color del bloque (.vit-bloque[data-tono] en index.css).

   `claves` (1 de diciembre de 2026) son las palabras con que la gente
   nombra esa necesidad en el buscador ("azúcar", "lombrices"), ya
   normalizadas: buscar una muestra arriba de los resultados el enlace a su
   página (buscar.js). Ningún nombre del catálogo las dice, y daban cero. */
export const NECESIDADES = [
  {
    id: 'diabetes',
    claves: 'DIABETES DIABETICO DIABETICOS DIABETICA AZUCAR GLUCOSA GLICEMIA INSULINA LANCETA LANCETAS',
    titulo: 'Diabetes',
    frase: 'Medicamentos para la diabetes',
    texto: 'Metformina, glibenclamida, insulina, jeringas, el glucómetro y sus tiras.',
    tono: 'agua',
    regla:
      /\b(METFORMINA|GLIBENCLAMIDA|GLIMEPIRIDA|GLICLAZIDA|SITAGLIPTINA|VILDAGLIPTINA|LINAGLIPTINA|DAPAGLIFLOZINA|EMPAGLIFLOZINA|PIOGLITAZONA|INSULINA|INSULEX|GLUCOMETRO|LANCETAS?|GLUCERNA|TIRAS REACTIVAS|TIRAS TRUE)\b/,
  },
  {
    id: 'corazon',
    claves: 'PRESION HIPERTENSION HIPERTENSO HIPERTENSA CORAZON CARDIACO ARTERIAL TENSION',
    titulo: 'Presión y corazón',
    frase: 'Medicamentos para la presión y el corazón',
    texto: 'Losartán, irbesartán, enalapril, amlodipino, atorvastatina y la cardioaspirina.',
    tono: 'madera',
    regla:
      /\b(LOSARTAN|IRBESARTAN|VALSARTAN|CANDESARTAN|TELMISARTAN|OLMESARTAN|AZILSARTAN|ENALAPRIL|CAPTOPRIL|LISINOPRIL|RAMIPRIL|AMLODIPINO|AMLODIPINA|NIFEDIPINA|ATENOLOL|METOPROLOL|BISOPROLOL|CARVEDILOL|PROPRANOLOL|NEBIVOLOL|HIDROCLOROTIAZIDA|CLORTALIDONA|INDAPAMIDA|ESPIRONOLACTONA|FUROSEMIDA|ATORVASTATINA|ROSUVASTATINA|SIMVASTATINA|PRAVASTATINA|EZETIMIBA|FENOFIBRATO|GEMFIBROZILO|CLOPIDOGREL|ISOSORBIDE|ISOSORBIDA|DIGOXINA|TENSIOMETRO|CARDIO\w*)\b/,
  },
  {
    id: 'ninos',
    claves: 'NINO NINOS NINA BEBE BEBES INFANTIL',
    titulo: 'Niños y bebés',
    frase: 'Productos para niños y bebés',
    texto: 'Leches, Pedialyte, Gerber, pañales, mamaderas y medicina para niños.',
    tono: 'mostaza',
    categoria: 'Cuidado del bebé',
    regla:
      /\b(NINO|NINOS|NINA|INFANTIL|INFANTILES|PEDIATRIC|PEDIATRICO|PEDIATRICA|KIDS|BEBE|BEBES|BABY|GERBER|NESTOGENO|ENFAMIL|SIMILAC|NAN|NIDO|PEDIASURE|PEDIALYTE|PANAL|PANALES|HUGGIES|PAMPERS|CHUPETE|CHUPON|TETINAS?|MAMADERA|PACHA|BIBERON|MORDEDOR)\b/,
    /* "Aspirina Niño" es la de 100 mg de Bayer (ver el tercer lote de fotos en
       CLAUDE.md), y la aspirina no se le da a un niño: no va acá aunque el
       nombre diga "Niño". Sigue en el catálogo. */
    excepto: /\b(ADULTO|ASPIRINA)\b/,
  },
  {
    id: 'gripe',
    claves: 'GRIPE GRIPA RESFRIADO RESFRIO CATARRO TOS ALERGIA ALERGIAS CONGESTION SINUSITIS',
    titulo: 'Gripe y alergia',
    frase: 'Medicamentos para la gripe y la alergia',
    texto: 'Antigripales, jarabes para la tos, Vick y antialérgicos como loratadina y cetirizina.',
    tono: 'verde',
    regla:
      /\b(GRIPEX|TABCIN|COLDEX|ANTIGRIPAL|RESFRIADO|RESFRIOS?|ZEPOL|VICK|VAPORUB|SINUFAR|ALICOL|VISCOF|MUKSOLVE|BROMHEXINA|AMBROXOL|DEXTROMETORFANO|GUAIFENESINA|CARBOCISTEINA|ACETILCISTEINA|LORATADINA|DESLORATADINA|CETIRIZINA|LEVOCETIRIZINA|FEXOFENADINA|CLORFENAMINA|CLORFENIRAMINA|DIFENHIDRAMINA|FENILEFRINA|PSEUDOEFEDRINA|OXIMETAZOLINA|HEDERA|HIEDRA|SINUS|MULTISINT|MULTISINTOMAS)\b/,
    excepto: /\bMUSCULAR\b/,
  },
  {
    id: 'dolor',
    claves: 'DOLOR DOLORES FIEBRE CALENTURA ANALGESICO ANALGESICOS MIGRANA JAQUECA',
    titulo: 'Dolor y fiebre',
    frase: 'Medicamentos para el dolor y la fiebre',
    texto: 'Acetaminofén, ibuprofeno, diclofenaco, Panadol y Doloneurobión.',
    tono: 'noche',
    regla:
      /\b(ACETAMINOFEN|PARACETAMOL|IBUPROFENO|NAPROXENO|DICLOFENACO?|KETOROLACO|KETOPROFENO|DEXKETOPROFENO|METAMIZOL|DIPIRONA|ASPIRINA|CELECOXIB|ETORICOXIB|MELOXICAM|NIMESULIDA|PANADOL|ADVIL|DOLO|DOLOFIN)\b/,
    /* La aspirina del corazón y la de 100 mg que el sistema llama "Niño" no
       son para el dolor ni para la fiebre de un niño, y el diclofenaco en
       gotas para los ojos (3A Ofteno) es para después de una operación. */
    excepto: /\bCARDIO|\bASPIRINA NINO\b|\b(COLIRIO|OFTENO|OFTALMIC\w*|PARA LOS OJOS)\b/,
  },
  {
    id: 'estomago',
    claves: 'ESTOMAGO GASTRITIS ACIDEZ AGRURAS DIARREA ESTRENIMIENTO INDIGESTION REFLUJO VOMITO NAUSEAS GASES ANTIACIDO ANTIACIDOS LAXANTE LAXANTES COLITIS ULCERA',
    titulo: 'Estómago',
    frase: 'Medicamentos para el estómago',
    texto: 'Omeprazol, antiácidos, Peptobismol, sueros orales y fibra.',
    tono: 'gris',
    regla:
      /\b(OMEPRAZOL|ESOMEPRAZOL|PANTOPRAZOL|LANSOPRAZOL|LANZOPRAZOL|RABEPRAZOL|RANITIDINA|FAMOTIDINA|SUCRALFATO|MAGNESIA|ALKA|ANDREWS|TUMS|PEPTO|PEPTOBISMOL|SUBSALICILATO|LOPERAMIDA|METOCLOPRAMIDA|DOMPERIDONA|SIMETICONA|DIMETICONA|HIOSCINA|BUTILHIOSCINA|BUSCAPINA|LACTULOSA|BISACODILO|PSYLLIUM|METAMUCIL|FIBRAFLAT|PEDIALYTE|ORALECTRIL|ELECTROLIT\w*|RACECADOTRILO)\b/,
    excepto: /\bCHICLE\b/,
  },
  /* Desde el 22 de noviembre de 2026, necesidades con su página (/para/…) y
     sin bloque en la portada (`soloPagina`): lo que la gente busca en Google
     y no tenía una página que lo juntara. Van al final para no mover las seis
     de la vitrina (elegirArriba recorre en este orden). Salen solas en el
     sitemap, en "Por necesidad" de cada categoría y en "Mirá también" de
     cada producto. `texto` nombra solo lo que había adentro ese día. */
  {
    id: 'planificacion',
    claves: 'ANTICONCEPTIVO ANTICONCEPTIVOS ANTICONCEPTIVA ANTICONCEPTIVAS PLANIFICACION PLANIFICAR',
    titulo: 'Planificación familiar',
    frase: 'Anticonceptivos y planificación familiar',
    texto: 'Pastillas e inyecciones anticonceptivas, condones y pruebas de embarazo.',
    tono: 'madera',
    soloPagina: true,
    regla:
      /\b(ANTICONCEPTIV\w*|LEVONORGESTREL|ETINILESTRADIOL|DESOGESTREL|DROSPIRENONA|GESTODENO|NORETISTERONA|NORETINDRONA|NORGESTIMATO|MEDROXIPROGESTERONA|DIENOGEST|CIPROTERONA|CLORMADINONA|MESIGYNA|CYCLOFEMINA|DEPO PROVERA|MICROGYNON|YASMIN|DIANE|CONDON|CONDONES|PRESERVATIVOS?|DUREX|PRUEBA DE EMBARAZO|PRUEBA EMBARAZO)\b/,
    excepto: /\bLUBRICANTE\b/,
  },
  {
    id: 'colesterol',
    claves: 'COLESTEROL TRIGLICERIDOS',
    titulo: 'Colesterol',
    frase: 'Medicamentos para el colesterol',
    texto: 'Atorvastatina, ezetimiba, fenofibrato y ciprofibrato.',
    tono: 'agua',
    soloPagina: true,
    regla: /\b(ATORVASTATINA|ROSUVASTATINA|SIMVASTATINA|PRAVASTATINA|LOVASTATINA|PITAVASTATINA|EZETIMIBA|FENOFIBRATO|GEMFIBROZILO|BEZAFIBRATO|CIPROFIBRATO)\b/,
  },
  {
    id: 'tiroides',
    claves: 'TIROIDES HIPOTIROIDISMO HIPERTIROIDISMO',
    titulo: 'Tiroides',
    frase: 'Medicamentos para la tiroides',
    texto: 'Levotiroxina (Eutirox) en todas sus dosis y metimazol.',
    tono: 'verde',
    soloPagina: true,
    regla: /\b(LEVOTIROXINA|EUTIROX|SYNTHROID|METIMAZOL|TIAMAZOL|TAPAZOL|PROPILTIOURACILO)\b/,
  },
  {
    id: 'desparasitantes',
    claves: 'PARASITOS PARASITO LOMBRICES DESPARASITANTE DESPARASITANTES DESPARASITAR',
    titulo: 'Desparasitantes',
    frase: 'Desparasitantes',
    texto: 'Albendazol, mebendazol, ivermectina y piperazina, en tabletas, sobres y suspensión.',
    tono: 'mostaza',
    soloPagina: true,
    regla: /\b(ALBENDAZOL|MEBENDAZOL|NITAZOXANIDA|IVERMECTINA|PRAZICUANTEL|PIRANTEL|PIPERAZINA|ZENTEL|VERMOX|DESPARASITANTE)\b/,
  },
  {
    id: 'hongos',
    claves: 'HONGO HONGOS MICOSIS ANTIMICOTICO ANTIMICOTICOS CANDIDIASIS ATLETA',
    titulo: 'Hongos',
    frase: 'Medicamentos para los hongos',
    texto: 'Clotrimazol, ketoconazol, fluconazol y terbinafina: cremas, óvulos, cápsulas y champú.',
    tono: 'gris',
    soloPagina: true,
    regla:
      /\b(CLOTRIMAZOL|KETOCONAZOL|MICONAZOL|TERBINAFINA|FLUCONAZOL|ITRACONAZOL|NISTATINA|TOLNAFTATO|GRISEOFULVINA|ECONAZOL|SERTACONAZOL|BIFONAZOL|TIOCONAZOL|ISOCONAZOL|AMOROLFINA|CICLOPIROX|ANTIMICOTICO|ANTIFUNGICO)\b/,
  },
  {
    id: 'acne',
    claves: 'ACNE ESPINILLAS BARROS',
    titulo: 'Acné',
    frase: 'Productos para el acné',
    texto: 'Jabones, geles y cremas para el acné.',
    tono: 'noche',
    soloPagina: true,
    regla: /\b(ACNE|ANTIACNE|ASEPXIA|ADAPALENO|PEROXIDO DE BENZOILO|BENZOILO|METROACNE|TEPEZ)\b/,
    excepto: /\bISOTRETINOINA\b/,
  },
  /* 1 de diciembre de 2026: cinco más, revisadas a mano contra el catálogo. */
  {
    id: 'ojos',
    claves: 'OJO OJOS VISTA CONJUNTIVITIS',
    titulo: 'Ojos',
    frase: 'Colirios y gotas para los ojos',
    texto: 'Lágrimas artificiales, colirios con nafazolina, antibióticos y para el glaucoma.',
    tono: 'agua',
    soloPagina: true,
    /* "Ofteno" es la línea de gotas para los ojos de Laboratorios Sophia; "para los ojos", como lo dicen las notas. */
    regla: /\b(COLIRIO|LAGRIMAS?|LAGRIMAX|OFTALMIC\w*|OFTENO|PARA LOS OJOS)\b/,
    excepto: /\b(SPRAY|NASAL)\b/,
  },
  {
    id: 'antibioticos',
    claves: 'ANTIBIOTICO ANTIBIOTICOS',
    titulo: 'Antibióticos',
    frase: 'Antibióticos',
    texto: 'Amoxicilina, azitromicina, ciprofloxacina, cefalexina, metronidazol y más, en tabletas, suspensión e inyectables.',
    tono: 'verde',
    soloPagina: true,
    regla:
      /\b(AMOXICILINA|AMPICILINA|AZITROMICINA|CLARITROMICINA|ERITROMICINA|CIPROFLOXACIN\w*|LEVOFLOXACINA|OFLOXACIN\w*|MOXIFLOXACIN\w*|TOBRAMICINA|CEFALEXINA|CEFADROXILO|CEFTRIAXONA|CEFIXIMA|CEFUROXIMA|DICLOXACILINA|DOXICICLINA|CLINDAMICINA|TRIMETOPRIM\w*|SULFAMETOXAZOL|NITROFURANTOINA|METRONIDAZOL|TINIDAZOL|PENICILINA|BENZATINICA)\b/,
  },
  {
    id: 'embarazo',
    claves: 'EMBARAZO EMBARAZADA EMBARAZADAS PRENATAL PRENATALES LACTANCIA',
    titulo: 'Embarazo y lactancia',
    frase: 'Vitaminas prenatales, ácido fólico y lactancia',
    texto: 'Ácido fólico, prenatales, hierro con ácido fólico, el extractor de leche y protectores de lactancia.',
    tono: 'mostaza',
    soloPagina: true,
    regla: /\b(PRENATAL\w*|PREN|MATERNA|ACFOL|FOLIMEN|ACIDO FOLICO|FOLIC|FERFOLI|EXTRACTOR|LACTANCIA)\b/,
    excepto: /\bBENCOBAL\b/,
  },
  {
    id: 'hemorroides',
    claves: 'HEMORROIDES ALMORRANAS VARICES',
    titulo: 'Hemorroides y várices',
    frase: 'Medicamentos para las hemorroides y las várices',
    texto: 'Diosmina (Daflon, Diosmil, Flacyrs), Cyclo 3 Forte, Dovec y cremas rectales.',
    tono: 'madera',
    soloPagina: true,
    regla: /\b(HEMORROID\w*|RECTAL|PROCTO\w*|DOVEC|DOXIPROCT|DAFLON|DIOSMINA|DIOSMIL|CYCLO 3)\b/,
  },
  {
    id: 'piojos',
    claves: 'PIOJO PIOJOS LIENDRES SARNA ESCABIOSIS',
    titulo: 'Piojos y sarna',
    frase: 'Productos para los piojos y la sarna',
    texto: 'Permetrina, gamabenceno en champú, crema y sobre, loción y jabón escabicida.',
    tono: 'gris',
    soloPagina: true,
    regla: /\b(PIOJOS?|PEDICULICIDA|PERMETRINA|GAMABENCENO|ESCABICIDA|LINDANO|BENZOATO DE BENCILO)\b/,
  },
  /* Lo de botica (1 de diciembre de 2026): la portada salía en Google para
     "dónde comprar creolina", "agua destilada", "perlas de éter", "bórax"…
     y no había una página que los juntara. No son medicamentos de receta: el
     aviso de la página sobra, pero no estorba. Los jabones y cremas de marca
     con azufre o manzanilla no van. */
  {
    id: 'botica',
    claves: 'BOTICA',
    titulo: 'Botica',
    frase: 'Productos de botica',
    texto: 'Creolina, agua destilada, perlas de éter, alcohol isopropílico, bórax, piedra de alumbre, azufre, glicerina, bicarbonato, ácido bórico, alcanfor, aceite de ricino, violeta de genciana, sal inglesa y más.',
    tono: 'gris',
    soloPagina: true,
    soloNombre: true,
    regla:
      /\b(CREOLINA|AGUA DESTILADA|PERLA ETER|PERLA BACALAO|ISOPROPILICO|BORAX|AMONIACO|ALUMBRE|NAFTALINA|AZUFRE X|GLICERINA|BICARBONATO|ACIDO BORICO|ALCANFOR|MANTECA DE CACAO|ACEITE RICINO|ACEITE MINERAL|VIOLETA (DE )?GENCIANA|TINTURA DE ARNICA|SAL INGLESA|AGUA FLORIDA|VINAGRE|ALCOHOL QUEMAR|VASELINA)\b/,
    excepto: /\bDERMACARE\b/,
  },
  /* Lo que se compra para los papás o los abuelos (1 de diciembre de 2026),
     también desde afuera. Por el nombre: "Adulto" solo es la presentación
     de Gripex, Tosan o Afrin, y no va. */
  {
    id: 'adulto-mayor',
    claves: 'MAYOR MAYORES ANCIANO ANCIANOS ANCIANA ABUELO ABUELOS ABUELA ABUELAS ABUELITO ABUELITA',
    titulo: 'Adulto mayor',
    frase: 'Productos para el adulto mayor',
    texto: 'Pañales de adulto, Ensure y Glucerna, Centrum Silver, Corega y Fixodent para la dentadura, bastón, rodilleras, tobilleras, muñequeras y pastillero semanal.',
    tono: 'agua',
    soloPagina: true,
    soloNombre: true,
    regla: /\b(PANAL ADULTO|ENSURE|GLUCERNA|CENTRUM SILVER|COREGA|FIXODENT|BASTON|RODILLERA|TOBILLERA|MUNEQUERA|PASTILLERO)\b/,
  },
  {
    id: 'relajantes',
    claves: 'MUSCULAR MUSCULARES MUSCULO MUSCULOS RELAJANTE RELAJANTES CONTRACTURA',
    titulo: 'Relajantes musculares',
    frase: 'Relajantes musculares',
    texto: 'Metocarbamol, tiocolchicósido y las combinaciones con relajante muscular, como Conflexil Plus, Delorflex y Espadol.',
    tono: 'noche',
    soloPagina: true,
    regla:
      /\b(METOCARBAMOL|TIOCOLCHICOSIDO|ORFENADRINA|CARISOPRODOL|CLORZOXAZONA|TIZANIDINA|PRIDINOL|CICLOBENZAPRINA|BACLOFENO|RELAJANTES? MUSCULAR(ES)?|MIORRELAJANTE)\b/,
  },
  /* Heridas y quemaduras (11 de diciembre de 2026): en diciembre y enero
     crecen las quemaduras por pólvora, y buscar "quemadura" en el sitio no
     daba nada (está en SIN_CORREGIR: se corregía a la levadura de cerveza).
     Por el principio activo, como las demás: la sulfadiazina de plata (no
     las tabletas de sulfadiazina, que son otro medicamento), el acexamato,
     el clostebol, la ketanserina, la triple antibiótica en crema, la
     solución superoxidada y los antisépticos. Sin gotas ni colirios. */
  {
    id: 'heridas',
    claves: 'QUEMADURA QUEMADURAS QUEMADO QUEMADA POLVORA HERIDA HERIDAS CORTADA CORTADAS RASPON RASPONES ANTISEPTICO ANTISEPTICOS',
    titulo: 'Heridas y quemaduras',
    frase: 'Cremas y antisépticos para heridas y quemaduras',
    texto: 'Sulfadiazina de plata, Recoverón, Neobol, Neo-Epitel, Tresbiot, Microdacyn, povidona yodada, agua oxigenada y gel de zábila.',
    tono: 'madera',
    soloPagina: true,
    regla:
      /\b(SULFADIAZINA DE PLATA|SULFAPLATA|DERMAZIN|ACEXAMATO|RECOVERON|CLOSTEBOL|KETANSERINA|BACITRACINA|SUPEROXIDADA|MICRODACYN|POVIDONA YODADA|POVIDINE|AGUA OXIGENADA|PEROXIDO DE HIDROGENO|MERTIOLATE|GEL ZABILA)\b/,
    excepto: /\b(OFTALMIC\w*|COLIRIO|OTIC\w*|GOTAS|OVULOS?|VAGINAL|BUCAL|GRANULADO)\b/,
  },
];

/* Lo que nunca va en la vitrina aunque coincida: los controlados (opioides,
   benzodiacepinas, ergotamina, misoprostol). Siguen en el catálogo; la
   portada no los muestra (ver el pendiente 4 de CLAUDE.md). */
export const NO_EN_VITRINA =
  /\b(TRAMADOL|TRAMACET|CODEINA|OXICODONA|MORFINA|CLONAZEPAM|RIVOTRIL|ALPRAZOLAM|DIAZEPAM|LORAZEPAM|BROMAZEPAM|MEXAZOLAM|MELEX|CLORDIAZEPOXIDO|ZOLPIDEM|FENTERMINA|TERFAMEX|ERGOTAMINA|AVAMIGRAN|MISOPROSTOL|CYTOTEC|FENOBARBITAL)\b/;

/* "Lo más buscado", al pie de la vitrina: los productos que Google más mostró
   (Search Console, 28 días hasta el 9 de noviembre de 2026, por impresiones),
   por su dirección. Casi todos estaban entre la posición 7 y la 10, el fondo
   de la primera página: un enlace desde la portada, que es la página más
   fuerte del sitio, es el empujón más corto. Elegidos a mano: sin los
   controlados (Rebasin, Traxil, Etizepan, Terfamex, Tramadol). El que se
   renombre, se oculte o se agote deja de salir solo (vitrina-html.js). Con
   una lectura nueva de Search Console se rehace la lista. */
export const MAS_BUSCADOS = [
  'kemicol-shampoo-120-ml',
  'rubadol-forte-x-1-tab-uni',
  'tartarosal-x-1-sobre',
  'dermicosis-g-c-crema-15-g',
  'mirticir-x-14-amp',
  'daflon-1000-x-30-sobres',
  'enantyum-x-1-bebible-uni',
  'atorvastatina-asol-40-mg-x-30-tab',
  'fenoket-m-crema-30-g',
  'depurol-jbe-240-ml',
  'microdacyn-spray-120-ml',
  'tusifar-jbe-120-ml',
  'dovec-h-crema-20-g',
  'nucleo-cmp-forte-x-3-amp-im',
  'pasinerva-natural-x-30-cap',
  'naftalina-bolsita-x-7',
  'cyclo-3-forte-x-30-cap',
  'exgas-forte-x-30-tab',
  'durofil-fresa-x-1-sobres',
  'sulfadiazina-de-plata-crema-cori-40-g',
  'dermizol-shampoo-60-ml',
  'bencobal-x-30-cap',
  'torvafar-fb-10-160-x-30-tab',
  'higastion-x-20-amp',
  /* Los que subieron en Search Console y en Vercel la semana del 17 de
     noviembre de 2026. */
  'mentis-x-24-cap',
  'tibonella-x-28-tab',
  'bolaria-16-mg-x-20-comp',
  /* Los que más subieron del 15 al 21 de noviembre de 2026 (Search Console,
     contra la semana anterior) y los que más cita la IA de Google. Rebasin
     subió igual, pero es controlado; Pulmicort, agotado. */
  'tresbiot-crema-30-g',
  'procomil-spray-15-ml',
  'recoveron-simple-ung-40-g',
  'somazina-1000-x-5-amp',
  'neurofortan-infantil-240-ml',
  'diclosona-x-1-amp',
  'vitamina-k-x-1-amp',
  'astymin-3-200-ml-inyectable',
  'dayamineral-jbe-240-ml',
  'enterogermina-plus-x-5-ampollas',
  'kalman-d-x-30-cap',
  /* Los que más subieron del 21 al 27 de noviembre de 2026 (Search Console,
     contra la semana anterior y sin contar las citas de la IA de Google):
     casi todos entre la posición 5 y la 16, con pocos clics o ninguno.
     Rebasin y Traxil subieron igual, pero son controlados. */
  'liposan-plus-20-10-x-30-tab',
  'sulfabismuto-x-4-sobre',
  'qlaira-x-28-comp',
  'liposan-40-mg-x-30-comp',
  'neumotol-bolsa-100-ml',
  'reumapirin-forte-x-1-tab-uni',
  'nostrila-spray-nasal-30-ml',
  'diglet-gotas-15-ml',
  'sulfato-ferroso-hemofer-x-100-tab',
  'mupiral-crema-15-g',
  'flacyrs-x-30-tab',
  'sargenor-forte-x-10-bebibles',
  'reumazolon-x-1-tab-uni',
  'ivermectina-calox-x-1-tab',
  'viusid-x-21-sobres',
  'recoveron-n-unguento-40-g',
  'jardianz-25-mg-x-30-tab',
  'gabex-plus-x-30-tab',
  /* 1 de diciembre de 2026: la botica. La portada salía para "dónde comprar
     creolina", agua destilada, perlas de éter, alcohol isopropílico y bórax
     (decimotercera lectura): el enlace lleva esas búsquedas al producto. */
  'creolina-medio-litro-500-ml',
  'agua-destilada-500-ml',
  'perla-eter-bolsita-x-10',
  'alcohol-isopropilico-480-ml',
  'borax-x-1-bolsa-g-y-libra',
  'piedra-de-alumbre-sol-x-4-sobres',
];

/* El botón de la receta, igual en la vitrina y en el catálogo: un nombre por
   acción. */
export const BOTON_RECETA = 'Mandanos la foto de tu receta';

export const VITRINA = {
  titulo: '¿Qué necesitás hoy?',
  texto: 'Lo que más se lleva para cada necesidad. Tocá un producto para verlo y preguntanos por WhatsApp.',
  catalogo: 'Ver todo el catálogo',
  buscar: 'Buscar',
  cuantos: (cuantos) => `${cuantos} productos`,
  verMas: (cuantos) => `Ver ${cuantos} más`,
  resto: (cuantos) => `Hay ${cuantos} más.`,
  /* El enlace de "Hay N más" a la página de la necesidad (/para/…). */
  todos: (cuantos, titulo) => `Ver los ${cuantos} de ${titulo.toLowerCase()}`,
  verMenos: 'Ver menos',
  otraCosa: '¿Buscás otra cosa?',
  masBuscado: 'Lo más buscado',
  aviso: 'Para los medicamentos que la requieren, traé tu receta.',
  /* Después del aviso, con el enlace a /domicilio. */
  domicilioPregunta: '¿No podés venir?',
  domicilio: 'Te lo llevamos a domicilio',
};

/* La página de cada necesidad (/para/diabetes…, paginasDeNecesidades en
   fichas-html.js, desde el 17 de noviembre de 2026): todos los productos del
   bloque de la vitrina, que muestra 24, con precio y si hay. Las enlaza el
   título de cada bloque. `frase` (en NECESIDADES) es su titular. */
export const NECESIDAD_PAGINA = {
  titulo: (frase) => `${frase}: precios en ${NEGOCIO.direccion.ciudad}, Honduras — ${NEGOCIO.nombre}`,
  descripcion: (texto, cuantos) =>
    `${texto} Son ${cuantos} productos con precio y disponibilidad en ${NEGOCIO.nombre}, ${NEGOCIO.direccion.barrio}, ${NEGOCIO.direccion.ciudad}. Pedí por WhatsApp o mandanos la foto de tu receta.`,
  lead: 'El precio y si hay salen del sistema de la farmacia y se actualizan cada hora: confirmalo por WhatsApp. Esta lista no reemplaza la indicación de tu médico, y para los medicamentos que la requieren, traé tu receta.',
  otras: 'Otras necesidades',
  /* Al pie de cada categoría. */
  porNecesidad: 'Por necesidad',
  categorias: 'Mirá por categoría',
};

/* Las palabras que nombran una categoría del catálogo y no están en los
   nombres de sus productos (1 de diciembre de 2026): "vitaminas" traía 10
   productos de 47, porque Centrum o Ensure no lo dicen. Como las `claves` de
   NECESIDADES, muestran arriba de los resultados el enlace a la página de la
   categoría. Por el nombre exacto de la categoría, que viene de la base: si
   un día se renombra, la entrada deja de usarse sola. */
export const CLAVES_CATEGORIAS = {
  'Vitaminas y suplementos': 'VITAMINA VITAMINAS SUPLEMENTO SUPLEMENTOS MULTIVITAMINICO MULTIVITAMINICOS',
  'Cosméticos y cuidado de la piel': 'COSMETICO COSMETICOS COSMETICA COSMETICAS MAQUILLAJE PIEL',
  'Cuidado femenino': 'FEMENINO FEMENINA INTIMO INTIMA',
  'Primeros auxilios y material médico': 'BOTIQUIN AUXILIOS CURACION',
  Inyectables: 'INYECCION INYECCIONES INYECTABLE INYECTABLES',
  'Higiene y cuidado personal': 'HIGIENE ASEO',
};

/* /genericos (1 de diciembre de 2026, paginaGenericos en fichas-html.js):
   todas las repisas de "Mismo componente" juntas. Es lo que promete el Perfil
   de Google ("siempre te mostramos la opción genérica equivalente"), en una
   página que se puede encontrar buscando "genérico de …". Los grupos salen de
   equivalentes.js, con su regla estricta. */
export const GENERICOS = {
  ruta: '/genericos',
  miga: 'Genéricos',
  titulo: `Genéricos y otras marcas con el mismo componente: precios en ${NEGOCIO.direccion.ciudad}, Honduras — ${NEGOCIO.nombre}`,
  descripcion: (cuantos) =>
    `${cuantos} medicamentos agrupados por principio activo, dosis y forma, del más barato al más caro, en ${NEGOCIO.nombre}, ${NEGOCIO.direccion.barrio}, ${NEGOCIO.direccion.ciudad}. Preguntá por el genérico por WhatsApp.`,
  h1: 'Genéricos y otras marcas',
  h1Destacado: 'con el mismo componente',
  lead: 'Cada repisa junta los medicamentos del catálogo con el mismo principio activo, la misma dosis y la misma forma: primero los que hay, del más barato al más caro. El precio y si hay salen del sistema de la farmacia y se actualizan cada hora. Antes de cambiar de marca, preguntanos o consultá con tu médico, y para los que la requieren, traé tu receta.',
  boton: 'Preguntá por el genérico',
  catalogo: 'Ver todo el catálogo',
  /* Al pie de la repisa "Mismo componente" de cada producto. */
  enlace: 'Ver todos los genéricos',
  /* Las del buscador, como las de NECESIDADES. */
  claves: 'GENERICO GENERICOS',
};

/* La página de cada principio activo (/componente/metformina…,
   paginasDeComponentes en fichas-html.js, 2 de diciembre de 2026): todo lo del
   catálogo que lo lleva, en cualquier dosis y forma. Search Console trae búsquedas por el
   nombre genérico con el precio ("metformina 850 precio en honduras",
   "atorvastatina 40 mg precio honduras", "pregabalina precio en honduras") y
   solo había la página de cada marca. Dice qué llevan, no para qué sirven. */
export const COMPONENTES = {
  titulo: (componente) => `${conMayuscula(componente)}: precios en ${NEGOCIO.direccion.ciudad}, Honduras — ${NEGOCIO.nombre}`,
  descripcion: (componente, cuantos, desde) =>
    `${conMayuscula(componente)} en ${NEGOCIO.nombre}: ${cuantos} productos de distintas marcas y presentaciones${desde ? `, desde ${desde}` : ''}, con precio y disponibilidad. ${NEGOCIO.direccion.barrio}, ${NEGOCIO.direccion.ciudad}. Pedí por WhatsApp.`,
  /* `tambien`: sus otros nombres ("paracetamol"), o nada. */
  lead: (componente, tambien, cuantos, desde) =>
    `Los ${cuantos} productos del catálogo que llevan ${componente}${tambien ? ` (${tambien})` : ''}, solo o combinado, de distintas marcas, dosis y presentaciones${desde ? `, desde ${desde}` : ''}. El precio y si hay salen del sistema de la farmacia y se actualizan cada hora: confirmalo por WhatsApp. Antes de cambiar de marca o de dosis, preguntanos o consultá con tu médico, y para los medicamentos que la requieren, traé tu receta.`,
  boton: 'Preguntar por WhatsApp',
  genericos: 'Ver los genéricos',
  /* En "Mirá también" de cada producto que lo lleva. */
  enlace: (componente) => `Todo con ${componente}`,
  /* El índice, al pie de /genericos. */
  indice: 'Por componente',
};

export function mensajeComponente(componente) {
  return `Hola, les escribo desde la página. Quiero preguntar por los productos con ${componente}.`;
}

/* ---------------------------------------------------------------------------
   Catálogo (/catalogo)

   Los textos viven acá por la misma razón que el resto: para que no aparezcan
   dos veces diciendo cosas distintas. La lista de productos NO está acá: vive
   en la base del backend y scripts/traer-catalogo.js la trae al compilar.
--------------------------------------------------------------------------- */
export const CATALOGO = {
  titulo: 'Todo lo que tenemos',
  tituloDestacado: 'en el estante',
  /* La promesa de la página en una línea. Desde el 8 de noviembre de 2026
     cada producto dice su precio y si hay, que salen de a2 cada hora: lo
     dice, y que se confirma por WhatsApp, porque puede tener una hora. */
  entrada:
    'Buscá lo que necesités: el precio y si hay salen de nuestro sistema y se actualizan cada hora. Escribinos y te lo confirmamos al momento.',
  /* Lo que se lee debajo del titular. `entrada` de arriba va también al
     JSON-LD, donde no tiene sentido decir "tocá": por eso son dos textos. */
  comoPedir:
    'Agregá los que necesitás a tu lista y mandánosla por WhatsApp: te confirmamos al momento si los tenemos y cuánto es en total.',
  /* Corto a propósito: en un teléfono de 375px entran unos 30 caracteres y
     el anterior se cortaba a la mitad de un ejemplo. */
  placeholder: 'Buscá: gasa, jarabe, pañales…',
  etiquetaBuscador: 'Buscar un producto en el catálogo',
  todas: 'Todo el catálogo',
  /* El contador arriba de la lista mientras no se busca nada. Dice el orden
     para que nadie busque la "A" al principio: ya no es alfabético. Lo
     escriben igual el pre-renderizado y el buscador, o cambiaría al cargar. */
  conteo: (cuantos) => `${cuantos} productos, los más vendidos primero`,
  /* La primera repisa de /catalogo: los más vendidos de todo el catálogo. La
     salida, al final de la repisa, va a WhatsApp con el nombre de siempre. */
  vitrina: 'Lo más vendido',
  vitrinaSalida: '¿Buscás otro? Escribinos por WhatsApp',
  /* La lista de consulta: la barra que aparece abajo cuando se elige algo. */
  ayudaProducto: 'Suma o quita el producto de tu lista de consulta.',
  listaTitulo: 'Tu lista',
  /* El nombre del botón que suma un producto a la lista en las páginas de
     categoría y de producto, donde el nombre es un enlace y no el botón. Lo
     que se ve ("Agregar" o "Agregado") lo pone el CSS según aria-pressed. */
  listaAgregar: 'Agregar a tu lista',
  listaVaciar: 'Vaciar la lista',
  listaEnviar: 'Enviar por WhatsApp',
  listaCompartir: 'Mandale la lista a alguien',
  /* El total de la lista (22 de noviembre de 2026), con los precios que ya
     muestra la página: el de a2 al compilar, que la farmacia confirma. */
  listaSinPrecio: 'Precio por confirmar',
  listaTotal: 'Total',
  listaTotalParcial: 'Total de lo que tiene precio',
  listaTotalAviso: (sinPrecio) =>
    `Con los precios de la página. ${sinPrecio ? `${sinPrecio === 1 ? 'El que falta te lo dicen' : 'Los que faltan te los dicen'} por WhatsApp, junto con` : 'Te confirmamos por WhatsApp'} si hay y el envío (en Tegucigalpa, ${NEGOCIO.envio}).`,
  /* El renglón del total en el mensaje: lo escribe el cliente. */
  listaTotalMensaje: (total, sinPrecio) =>
    sinPrecio ? `Total según la página, sin lo que no tiene precio: ${total}` : `Total según la página: ${total}`,
  /* Lo que se ve cuando la búsqueda no encuentra nada. No es un callejón sin
     salida: puede estar con otro nombre, y la farmacia contesta por WhatsApp.
     Sin "si no lo tenemos, lo conseguimos": el usuario aclaró que no es así
     (17 de octubre de 2026). */
  vacioTitulo: 'No encontramos nada con eso',
  vacioTexto:
    'Puede que lo tengamos con otro nombre, o que no esté en la lista todavía. Escribinos igual y te decimos al momento si lo tenemos.',
  vacioBoton: 'Preguntar por WhatsApp',
  aviso:
    'Esta lista sale del inventario de la farmacia y es solo informativa: no es una venta en línea ni reemplaza la indicación de tu médico. Para los medicamentos que la requieren, traé tu receta.',
  /* Solo se ve con JavaScript desactivado. La lista se lee igual —está escrita
     en el HTML— y cada producto lleva a su página, donde "Preguntar por
     WhatsApp" es un enlace de verdad; lo que no funciona es armar la lista. */
  sinJs:
    `Tenés JavaScript desactivado, así que el buscador y la lista de consulta no funcionan. Tocá un producto para ver su página y preguntarnos por WhatsApp, o escribinos al ${NEGOCIO.telefono.visible}.`,
};

/* ---------------------------------------------------------------------------
   Las páginas de cada categoría (/catalogo/…) y de cada producto (/producto/…)

   Existen para que Google encuentre la farmacia cuando alguien busca un
   producto concreto ("Pedialyte en Tegucigalpa"): con los 2.860 en una sola
   página, Google veía una página y no 2.860 resultados. Las arma
   catalogo/fichas-html.js al compilar.

   Ningún código del navegador lee este objeto, y tiene que seguir así: lo
   que usa el navegador viaja en el bundle que comparten las tres páginas,
   portada incluida, y estos textos ya van escritos en el HTML.
--------------------------------------------------------------------------- */
export const FICHAS = {
  /* El título de la pestaña y del resultado de Google. El nombre del negocio
     va al final y sin agregados: esa regla es del Perfil de Empresa.
     "precio" y "Honduras" porque es como busca la gente: en Search Console
     (3 meses hasta el 1 de noviembre de 2026) "honduras" sale en 112
     consultas y "tegucigalpa" en 20. */
  /* Con precio, el título lo dice (9 de diciembre de 2026): las búsquedas que
     piden el precio pasaron de 784 a 1.740 impresiones con la descripción con
     precio (28 días antes y después del 9 y 10 de noviembre), pero el CTR
     quedó en 0,5 % en la posición 7,3. Sin precio (o un controlado), el de antes. */
  tituloProducto: (producto, precio) => precio
    ? `${producto}: precio ${precio} en ${NEGOCIO.direccion.ciudad}, ${NEGOCIO.direccion.pais} — ${NEGOCIO.nombre}`
    : `${producto}: precio en ${NEGOCIO.direccion.ciudad}, ${NEGOCIO.direccion.pais} — ${NEGOCIO.nombre}`,
  /* "precios" desde el 10 de noviembre de 2026: cada caja de la lista dice el
     suyo desde el 8, y en tres meses estas páginas tuvieron 322 impresiones y
     ningún clic. */
  tituloCategoria: (categoria) => `${categoria}: precios en ${NEGOCIO.direccion.ciudad}, ${NEGOCIO.direccion.pais} — ${NEGOCIO.nombre}`,
  /* Lo que Google muestra debajo del título; en el teléfono corta a ~120
     caracteres. El precio va primero porque es lo que más se busca junto al
     nombre ("nexium 40 mg precio honduras", Search Console, octubre 2026). */
  descripcionProducto: (producto, precio, hay) => {
    const donde = `${NEGOCIO.nombre}, ${NEGOCIO.direccion.barrio}, ${NEGOCIO.direccion.ciudad}`;
    /* Sin precio (a2 no lo tiene, o es un controlado: fichas-html.js no lo
       pasa), la de antes. */
    if (!precio) {
      return `${producto}: preguntá el precio por WhatsApp al ${NEGOCIO.telefono.visible} y te lo decimos al momento. ${donde}. Llevamos pedidos a domicilio.`;
    }
    /* Con precio, lo dice (11 de noviembre de 2026, decisión del usuario): la
       página lo muestra desde el 8 y esto seguía diciendo "preguntá el
       precio", con una de cada cuatro búsquedas visibles pidiéndolo. Sale
       de a2 en cada compilación, igual que el de la página. */
    const estado = hay === true ? 'Disponible en' : hay === false ? 'Por ahora no disponible en' : 'En';
    return `Precio de ${producto}: ${precio}. ${estado} ${donde}, ${NEGOCIO.direccion.pais}. Escribinos por WhatsApp al ${NEGOCIO.telefono.visible}; llevamos pedidos a domicilio.`;
  },
  descripcionCategoria: (categoria, cuantos, intro) =>
    `${cuantos} productos de ${categoria.toLowerCase()}, con precio y disponibilidad, en ${NEGOCIO.nombre}, ${NEGOCIO.direccion.barrio}, ${NEGOCIO.direccion.ciudad}. ${intro} Pedilos por WhatsApp.`,

  /* El precio y si hay van arriba, junto al nombre, y salen de a2 cada hora:
     pueden tener una hora, así que la farmacia lo confirma por WhatsApp.
     Abre con el nombre y el precio (11 de noviembre de 2026): era la misma
     frase en las casi tres mil páginas, y una de cada cuatro búsquedas que
     Search Console deja ver pide el precio ("tartarosal precio honduras").
     Ahora la página lo contesta con palabras, y con "Honduras". `precio` es
     el texto ya armado ("L 160.00"), o nada si a2 no lo tiene. */
  productoLead: (producto, precio) => {
    const donde = `${NEGOCIO.nombre}, sobre la ${NEGOCIO.direccion.calle.split(',')[0]}, ${NEGOCIO.direccion.barrio}, ${NEGOCIO.direccion.ciudad}, ${NEGOCIO.direccion.pais}`;
    return precio
      ? `${producto} cuesta ${precio} en ${donde}. El precio y si hay salen de nuestro sistema y se actualizan cada hora: escribinos y te lo confirmamos al momento.`
      : `${producto} está en el catálogo de ${donde}. Escribinos y te decimos al momento el precio y si lo tenemos.`;
  },
  /* Sin punto después del domingo: el de "p.m." ya cierra la oración. */
  productoHorario: `Abrimos de lunes a sábado, de ${NEGOCIO.horario.abreTexto} a ${NEGOCIO.horario.cierraTexto}, y los domingos hasta las ${NEGOCIO.horario.domingo.cierraTexto} Llevamos pedidos a domicilio: en ${NEGOCIO.direccion.ciudad}, el envío cuesta ${NEGOCIO.envio} (confirmalo al pedir).`,
  productoNotaTitulo: (producto) => `¿Qué es y para qué sirve ${producto}?`,
  productoPreguntar: 'Preguntar por WhatsApp',
  /* Al lado de "Cómo llegar": en el Perfil de Google las llamadas (65) le
     ganan a los chats (38), y en el teléfono es un toque. */
  productoLlamar: `Llamar al ${NEGOCIO.telefono.visible}`,
  /* El 9 % de los clics de Google viene de Estados Unidos y España: la página
     de los pedidos desde afuera, al lado de "Llamar" (1 de diciembre de 2026). */
  productoDesdeAfuera: '¿Vivís fuera de Honduras?',
  /* Debajo de todo, dos cosas chicas (22 de noviembre de 2026). Mandárselo a
     alguien por WhatsApp: el que lo paga, o la familia de afuera (un tercio
     de las visitas de la semana es de Estados Unidos). Y un recordatorio en
     el calendario del teléfono para volver a pedirlo: lo arma
     catalogo/recordatorio.js, sin servidor. */
  productoCompartir: 'Mandáselo a alguien',
  /* Solo en los que no hay: el cliente le pide a la farmacia que le avise. Donde
     el navegador recibe notificaciones, el aviso es automático
     (catalogo/avisos.js) y el botón pasa por estos tres textos. */
  productoAvisame: 'Avisame cuando llegue',
  /* Si no hay y otro con el mismo componente sí (1 de diciembre de 2026). */
  productoAlternativa: 'Con el mismo componente y la misma dosis, sí hay:',
  productoAlternativaAviso: 'Antes de cambiar de marca, preguntanos.',
  avisoGuardando: 'Guardando el aviso…',
  avisoListo: 'Listo: te avisamos en este teléfono cuando llegue',
  avisoFallo: 'Pedí el aviso por WhatsApp',
  productoCompartirTexto: (producto, precio, url) =>
    `${producto}${precio ? `: ${precio}` : ''} en ${NEGOCIO.nombre}, ${NEGOCIO.direccion.barrio}, ${NEGOCIO.direccion.ciudad}. ${url}`,
  productoRecordar: 'Recordármelo en un mes',
  /* Solo aparece cuando el navegador ofrece instalar la página (main-ficha.jsx). */
  instalarApp: 'Instalar la app',
  /* La foto del producto es un enlace a sí misma: un toque la abre en grande
     (main-ficha.jsx). Es el nombre del enlace para el lector de pantalla; a la
     vista, la lupa de la esquina. */
  verFotoGrande: 'Ver la foto más grande',
  /* Debajo de los botones, solo si la farmacia está cerrada en ese momento
     (lo calcula el navegador, en hora de Tegucigalpa): que quien escribe de
     noche sepa cuándo le contestan. */
  cerradoAhora: (cuando) =>
    `Ahora estamos cerrados. Escribinos igual: te contestamos ${cuando} desde las ${NEGOCIO.horario.abreTexto}`,
  /* La repisa "Mismo componente" (catalogo/equivalentes.js): el principio
     activo y la dosis van en el título, y el aviso, al pie. Lo que promete la
     descripción del Perfil de Google: mostrar la opción genérica equivalente. */
  equivalentesTitulo: (componente) => `Mismo componente: ${componente}`,
  equivalentesAviso:
    'Otras marcas y presentaciones con el mismo componente, la misma dosis y la misma forma: primero las que hay, de la más barata a la más cara. Antes de cambiar de marca, preguntanos o consultá con tu médico.',
  recordatorioTitulo: (producto) => `Comprar ${producto}`,
  recordatorioDetalle: (whatsapp, url) =>
    `Pedilo a ${NEGOCIO.nombre} por WhatsApp: ${whatsapp}\n\nPrecio y si hay: ${url}`,
  /* Antes del enlace a la página de su necesidad (/para/…), si tiene. */
  productoPara: 'Mirá también:',
  /* Al final de la página, antes de los avisos (1 de diciembre de 2026): casi
     todos llegan desde Google buscando este producto, y si no era o necesitan
     algo más, buscan sin volver atrás. Es el formulario de la 404. */
  buscarOtro: '¿Buscás otro producto?',
  /* Los que el último inventario daba en 0 (src/data/agotados.txt). Ese
     corte es de un mes puntual, así que "posiblemente", y la invitación a
     preguntar igual. Sin "si no lo tenemos, lo conseguimos": el usuario
     aclaró que no siempre es así. La etiqueta de las listas dice lo mismo
     que `productoAgotado`, escrita en el CSS. */
  productoAgotado: 'Posiblemente agotado',
  productoAgotadoTexto: 'Puede que ya haya llegado: preguntanos igual.',
  /* Si hay o no según a2, que la PC de la farmacia manda cada hora. El 8 de
     noviembre de 2026 el usuario pidió primero el número de unidades y el
     mismo día lo cambió: "solo disponible o no disponible". Las listas dicen
     lo mismo, escrito en el CSS ([data-hay], [data-nohay]). */
  productoDisponible: 'Disponible',
  productoNoDisponible: 'No disponible',
  /* Los vecinos del producto en orden alfabético (las listas van por
     ventas): otras presentaciones del mismo producto, casi siempre. */
  masEn: (categoria) => `Más en ${categoria}`,
  verTodos: (cuantos, categoria) => `Ver los ${cuantos} productos de ${categoria}`,

  categoriaComoPedir:
    'Agregá los que necesitás a tu lista y mandánosla por WhatsApp: te decimos al momento si los tenemos y cuánto cuestan.',
  placeholderCategoria: 'Buscá en esta categoría…',

  /* La 404. Casi siempre llega acá alguien que tenía guardada la dirección
     de un producto que después se renombró o se ocultó en el panel: la
     dirección sale del nombre. Por eso lo primero es el buscador, con el
     nombre ya escrito (lo saca de la dirección main-ficha.jsx). */
  noEncontradaTitulo: `Página no encontrada — ${NEGOCIO.nombre}`,
  noEncontradaH1: 'No encontramos',
  noEncontradaDestacado: 'esta página',
  noEncontradaTexto:
    'Puede que el producto haya cambiado de nombre o que ya no esté en el catálogo. Buscalo por su nombre o preguntanos por WhatsApp.',
  noEncontradaBoton: 'Buscar',
};

/* Una o dos frases por categoría, arriba de su lista. Es lo único escrito a
   mano en esas páginas, y lo que hace que no sean todas iguales con otro
   título. Cada cosa nombrada acá estaba en el inventario al escribirlo
   (contado sobre los 2.860, octubre de 2026); si un día se ocultan todos los
   de un tipo, hay que sacarlo de la frase. Una categoría nueva sin texto acá
   usa el de `introCategoria` de abajo. */
export const INTRO_CATEGORIAS = {
  'Tabletas y cápsulas':
    'Tabletas, cápsulas y grageas de marca y genéricas. Muchas se venden sueltas: son las que dicen "Uni." en el nombre.',
  'Jarabes y suspensiones':
    'Jarabes, suspensiones y elixires de marca y genéricos. En la lista vas a ver "Jbe" por jarabe y "Susp" por suspensión: así están cargados en el sistema de la farmacia.',
  'Cremas, ungüentos y geles': 'Cremas, ungüentos, geles y pomadas, de marca y genéricos.',
  'Higiene y cuidado personal':
    'Pasta y cepillos de dientes, jabones, champú, talco, desodorantes y lo de todos los días para toda la familia.',
  Inyectables:
    'Ampollas y viales de marca y genéricos. Para los que la requieren, traé la receta de tu médico.',
  'Gotas y colirios': 'Colirios y gotas para los ojos, los oídos y la nariz, y gotas orales.',
  'Primeros auxilios y material médico':
    'Gasas, vendas, curitas, alcohol, agua oxigenada, algodón, jeringas, guantes y termómetros: lo básico para el botiquín de la casa.',
  'Cuidado del bebé':
    'Pañales, toallitas, mamaderas, fórmulas infantiles y sueros orales como Pedialyte, para el cuidado de todos los días.',
  'Sobres y polvos': 'Medicamentos en sobre, en polvo y efervescentes, y sales de rehidratación.',
  'Sprays e inhaladores': 'Sprays, inhaladores y aerosoles de marca y genéricos.',
  'Cosméticos y cuidado de la piel':
    'Bloqueadores solares, cremas faciales y humectantes, y cuidado de la piel de marcas como Nivea y Pond\'s.',
  'Vitaminas y suplementos':
    'Multivitamínicos, complejo B, zinc, magnesio, omega y suplementos nutricionales como Ensure.',
  'Óvulos y supositorios': 'Óvulos y supositorios de marca y genéricos.',
  'Cuidado femenino': 'Toallas sanitarias, protectores diarios, tampones y pruebas de embarazo.',
  'Otros productos':
    'Aceites, aguas, sales y todo lo que no entra en las otras categorías. Si no encontrás algo, preguntanos: puede estar cargado con otro nombre.',
};

export function introCategoria(categoria) {
  return INTRO_CATEGORIAS[categoria] ?? `Todo lo de ${categoria.toLowerCase()} que tenemos en el catálogo.`;
}

/* ---------------------------------------------------------------------------
   /domicilio: la página del servicio a domicilio (10 de noviembre de 2026)

   Existe para la búsqueda "farmacia a domicilio en Tegucigalpa", que la
   portada solo contestaba en una pregunta. La arma catalogo/fichas-html.js
   como texto, con la plantilla de las fichas. Todo lo que dice sale de lo ya
   confirmado (PREGUNTAS, el horario): toda Tegucigalpa y envíos a San Pedro
   Sula (13 de noviembre de 2026) y el costo en Tegucigalpa, NEGOCIO.envio
   (28 de noviembre de 2026), siempre con "confirmalo al pedir". Cómo se paga,
   desde el 1 de diciembre de 2026. No nombra tiempos ni el costo a San Pedro
   Sula porque la farmacia todavía no los pasó. Cuando los pase, van acá. Ningún código del navegador
   lee este objeto.
--------------------------------------------------------------------------- */
export const DOMICILIO = {
  ruta: '/domicilio',
  miga: 'Servicio a domicilio',
  /* Las del buscador, como las de NECESIDADES (6 de diciembre de 2026): "domicilio" daba cero. */
  claves: 'DOMICILIO ENVIO ENVIOS DELIVERY',
  titulo: `Farmacia a domicilio en ${NEGOCIO.direccion.ciudad}: pedí por WhatsApp — ${NEGOCIO.nombre}`,
  descripcion: `${NEGOCIO.nombre} lleva tu pedido a domicilio a toda ${NEGOCIO.direccion.ciudad} por ${NEGOCIO.envio} de envío y hace envíos a San Pedro Sula. Escribinos por WhatsApp al ${NEGOCIO.telefono.visible} con lo que necesitás o la foto de tu receta y te confirmamos precio, disponibilidad y entrega.`,
  h1: 'Farmacia a domicilio',
  h1Destacado: `en ${NEGOCIO.direccion.ciudad}`,
  lead: `Pedí por WhatsApp tus medicamentos, lo del bebé o lo que necesités, y te lo llevamos hasta tu puerta en cualquier colonia de Tegucigalpa, por ${NEGOCIO.envio} de envío. También hacemos envíos a San Pedro Sula.`,
  boton: 'Escribinos por WhatsApp',
  catalogo: 'Ver el catálogo',
  pasosTitulo: 'Cómo pedir',
  pasos: [
    [
      'Escribinos',
      `Mandanos por WhatsApp al ${NEGOCIO.telefono.visible} lo que necesitás: los nombres, tu lista del catálogo o la foto de tu receta.`,
    ],
    ['Te confirmamos', `Te decimos al momento qué tenemos y cuánto es en total, con el envío (en Tegucigalpa, ${NEGOCIO.envio}).`],
    ['Te lo llevamos', 'Coordinamos con vos el lugar de entrega y te lo llevamos hasta tu puerta.'],
  ],
  pedirTitulo: 'Qué podés pedir',
  /* La repisa de los más vendidos que hay (1 de diciembre de 2026). */
  masPedidos: 'Lo que más se pide',
  pedirTexto:
    'Todo lo del catálogo: medicamentos de marca y genéricos, cosméticos, cuidado de la piel, vitaminas, cuidado personal y primeros auxilios. Ahí está el precio de cada producto y si hay, actualizados cada hora.',
  categorias: 'Mirá por categoría',
  preguntasTitulo: 'Preguntas sobre el servicio a domicilio',
  /* Las dos últimas son las de la portada (la receta y los pedidos desde
     afuera), para no escribirlas dos veces. */
  preguntas: [
    {
      q: '¿Hasta dónde llegan?',
      r: `A toda ${NEGOCIO.direccion.ciudad}, a cualquier colonia, y también hacemos envíos a San Pedro Sula. Decinos por WhatsApp tu colonia o tu ciudad y te confirmamos el costo del envío.`,
    },
    {
      q: '¿Cuánto cuesta el envío?',
      r: `En ${NEGOCIO.direccion.ciudad}, ${NEGOCIO.envio}, a cualquier colonia. Confirmalo siempre al hacer tu pedido por WhatsApp. El de San Pedro Sula te lo decimos al momento.`,
    },
    /* NEGOCIO.pagos, lo de domicilio (1 de diciembre de 2026). */
    {
      q: '¿Cómo pago el pedido?',
      r: 'En efectivo, o por transferencia antes del envío. A domicilio no recibimos tarjeta: con tarjeta se paga en la farmacia.',
    },
    {
      q: '¿A qué hora puedo pedir?',
      r: `En el horario de la farmacia: de lunes a sábado de ${NEGOCIO.horario.abreTexto} a ${NEGOCIO.horario.cierraTexto}, y los domingos de ${NEGOCIO.horario.abreTexto} a ${NEGOCIO.horario.domingo.cierraTexto}`,
    },
    ...PREGUNTAS.filter((pregunta) => /receta|Estados Unidos/.test(pregunta.q)),
  ],
};

/* /desde-afuera (17 de noviembre de 2026): para quien vive en Estados Unidos,
   España u otro país y pide lo que necesita su familia en Tegucigalpa
   (confirmado por el usuario el 4 de noviembre de 2026, solo en lempiras).
   Misma forma que DOMICILIO y la misma página (paginaDeServicio en
   fichas-html.js). Solo dice lo confirmado: el envío en Tegucigalpa
   (NEGOCIO.envio, el mismo del domicilio), pero no cómo se paga desde afuera,
   que se coordina por WhatsApp. */
export const DESDE_AFUERA = {
  ruta: '/desde-afuera',
  miga: 'Pedidos desde afuera',
  titulo: `Pedí desde Estados Unidos o España para tu familia en ${NEGOCIO.direccion.ciudad} — ${NEGOCIO.nombre}`,
  descripcion: `¿Vivís afuera? Escribinos por WhatsApp al +504 ${NEGOCIO.telefono.visible} con lo que necesita tu familia y coordinamos la entrega en ${NEGOCIO.direccion.ciudad}. Los precios están en lempiras y solo aceptamos pagos en lempiras.`,
  h1: 'Pedí desde afuera',
  h1Destacado: `para tu familia en ${NEGOCIO.direccion.ciudad}`,
  lead: `¿Vivís en Estados Unidos, España u otro país? Escribinos por WhatsApp al +504 ${NEGOCIO.telefono.visible}, decinos qué necesita tu familia y coordinamos con vos la entrega en ${NEGOCIO.direccion.ciudad}.`,
  boton: 'Escribinos por WhatsApp',
  catalogo: 'Ver el catálogo',
  pasosTitulo: 'Cómo pedir desde afuera',
  pasos: [
    [
      'Escribinos',
      `Mandanos por WhatsApp al +504 ${NEGOCIO.telefono.visible} lo que necesita tu familia: los nombres, la lista del catálogo o la foto de la receta.`,
    ],
    ['Te confirmamos', `Te decimos al momento qué tenemos y cuánto es en total, en lempiras, con el envío (en Tegucigalpa, ${NEGOCIO.envio}).`],
    ['Lo entregamos', `Coordinamos con vos el lugar de entrega en ${NEGOCIO.direccion.ciudad}.`],
  ],
  pedirTitulo: 'Qué podés pedir',
  masPedidos: DOMICILIO.masPedidos,
  pedirTexto: DOMICILIO.pedirTexto,
  categorias: 'Mirá por categoría',
  preguntasTitulo: 'Preguntas sobre los pedidos desde afuera',
  preguntas: [
    ...PREGUNTAS.filter((pregunta) => /Estados Unidos/.test(pregunta.q)),
    {
      q: '¿Puedo pagar en dólares o en euros?',
      r: 'No. Solo aceptamos pagos en lempiras: no recibimos dólares ni euros. Los precios del catálogo están en lempiras.',
    },
    {
      q: '¿A qué hora puedo pedir?',
      r: `En el horario de la farmacia, en hora de Honduras: de lunes a sábado de ${NEGOCIO.horario.abreTexto} a ${NEGOCIO.horario.cierraTexto}, y los domingos de ${NEGOCIO.horario.abreTexto} a ${NEGOCIO.horario.domingo.cierraTexto}`,
    },
    ...PREGUNTAS.filter((pregunta) => /receta/.test(pregunta.q)),
  ],
};

export function mensajeDomicilio() {
  return 'Hola, les escribo desde la página. Quiero hacer un pedido a domicilio.';
}

export function mensajeGenerico() {
  return 'Hola, les escribo desde la página. Quiero saber si tienen el genérico de un medicamento.';
}

export function mensajeDesdeAfuera() {
  return 'Hola, les escribo desde la página. Vivo fuera de Honduras y quiero hacer un pedido para mi familia en Tegucigalpa.';
}

/* El texto con el que se abre WhatsApp. Va en primera persona del cliente —es
   él quien escribe— así que no lleva el voseo del sitio. */
export function mensajeProducto(producto) {
  return mensajeLista([producto]);
}

/* "Avisame cuando llegue" (22 de noviembre de 2026), en la página de un
   producto que no hay: la farmacia le escribe cuando llega. */
export function mensajeAvisame(producto) {
  return `Hola, les escribo desde la página. ¿Me avisan cuando les llegue ${producto}?`;
}

/* Uno o varios productos, uno por renglón con "- " (WhatsApp lo dibuja como
   viñeta y el bot lee esos renglones). Cada uno es el nombre, o
   { nombre, cantidad }: con más de uno, "2 x " adelante, como escribe el bot
   su resumen (y como lo lee: nombresDelSitio en backend/src/bot.js). `total`
   es el renglón del total, si la lista lo sabe. */
const renglonesDeLista = (productos) =>
  productos
    .map((producto) => (typeof producto === 'string' ? { nombre: producto, cantidad: 1 } : producto))
    .map(({ nombre, cantidad }) => `- ${cantidad > 1 ? `${cantidad} x ` : ''}${nombre}`)
    .join('\n');

export function mensajeLista(productos, total = '') {
  return `Hola, les escribo desde el catálogo de la página.\n\n*Quisiera pedir:*\n${renglonesDeLista(productos)}${total ? `\n\n${total}` : ''}\n\nGracias.`;
}

/* "Mandale la lista a alguien" (1 de diciembre de 2026): la misma lista para
   quien la paga o la va a retirar (la familia de afuera, alguien de la casa),
   con cómo pedirla. Va de persona a persona: el número lleva el +504 y no
   pasa por el bot. */
export function mensajeListaCompartida(productos, total = '') {
  return (
    `Te paso mi lista de ${NEGOCIO.nombre} (${NEGOCIO.direccion.barrio}, ${NEGOCIO.direccion.ciudad}):\n\n` +
    `${renglonesDeLista(productos)}${total ? `\n\n${total}` : ''}\n\n` +
    `Se pide por WhatsApp al +504 ${NEGOCIO.telefono.visible}. Los precios están en ${NEGOCIO.url}catalogo`
  );
}

export function mensajeBusquedaSinResultados(texto) {
  return `Hola, busqué "${texto}" en el catálogo de la página y no me apareció. ¿Lo pueden conseguir?`;
}

export function mensajeGeneral() {
  return 'Hola, les escribo desde la página. Quiero hacer una consulta.';
}

/* El botón de la receta (la vitrina y el catálogo). La foto la manda el
   cliente después, en el mismo chat, y la lee una persona: el bot, si está
   prendido, pasa las fotos a la farmacia. */
export function mensajeReceta() {
  return 'Hola, les escribo desde la página. Les mando la foto de mi receta para saber si tienen los medicamentos y cuánto cuestan.';
}

/* wa.me con el mensaje ya escrito. El único lugar donde se arma esa URL. */
export function enlaceWhatsApp(mensaje) {
  return `${NEGOCIO.whatsapp.url}?text=${encodeURIComponent(mensaje)}`;
}
