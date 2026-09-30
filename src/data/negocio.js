/* Datos confirmados del negocio. Fuente única: si algo cambia, cambia acá. */
export const NEGOCIO = {
  nombre: 'Farmacia San Karlos',
  /* Cambiado el 29 de septiembre de 2026 (antes 9978-3019). `tel` va en E.164
     (lo que pide schema.org); `visible` es como se muestra en pantalla. */
  telefono: {
    visible: '3282-8249',
    tel: '+50432828249',
  },
  /* El mismo número de arriba, en el formato que pide wa.me: solo dígitos,
     con código de país y sin el signo +. No se escribe aparte a propósito;
     si el teléfono cambia, cambia en un solo lugar. */
  get whatsapp() {
    return {
      numero: this.telefono.tel.replace(/\D/g, ''),
      url: `https://wa.me/${this.telefono.tel.replace(/\D/g, '')}`,
    };
  },
  nombreCorto: ['Farmacia', 'San Karlos'],
  url: 'https://farmacia-san-karlos.vercel.app/',
  instagram: {
    usuario: '@farmaciasankarlos',
    url: 'https://www.instagram.com/farmaciasankarlos/',
  },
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
     Place ID no hay ambigüedad posible, siempre es esta ficha exacta. */
  placeId: 'ChIJtzEnbnCjb48RNfKx-dlHFsM',
  /* Un solo enlace de Maps para toda la página. En el sitio estático anterior
     esta URL estaba escrita dos veces (header y panel móvil) y había que
     acordarse de cambiar las dos.
     Antes eran búsquedas por texto y el mapa embebido mostraba un pin
     genérico con "No hay opiniones" en vez del perfil real (reseñas,
     fotos, horario). Con `place_id:` en la `q` de Maps, el mapa muestra la
     ficha verificada de verdad. */
  mapaBusqueda: 'https://www.google.com/maps/place/?q=place_id:ChIJtzEnbnCjb48RNfKx-dlHFsM',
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
  /* Lun-sáb 8:00-19:00, domingo cerrado. En minutos desde medianoche,
     porque así lo compara el reloj de useEstadoTienda. */
  horario: {
    abreMin: 8 * 60,
    cierraMin: 19 * 60,
    abreTexto: '8:00 a.m.',
    cierraTexto: '7:00 p.m.',
    zona: 'America/Tegucigalpa',
    filas: [
      ['Lunes a sábado', '8:00 a.m. a 7:00 p.m.'],
      ['Domingo', 'Cerrado'],
    ],
  },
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
  { href: '#que-encontras', texto: 'Qué encontrás' },
  { href: '#por-que', texto: 'Por qué aquí' },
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

export const CATEGORIAS = [
  'Medicamentos de marca',
  'Genéricos',
  'Cosméticos',
  'Cuidado de la piel',
  'Vitaminas',
  'Primeros auxilios',
  'Servicio a domicilio',
];

/* `ico` es el nombre de un trazo de components/Iconos.jsx, no un emoji:
   el emoji lo dibuja cada sistema operativo a su manera y salía con un
   color y un peso distintos en cada teléfono. */
export const RUBROS = [
  {
    ico: 'capsula',
    titulo: 'Medicamentos de marca y genéricos',
    texto:
      'Siempre te mostramos la alternativa genérica equivalente para que tu tratamiento sea accesible.',
  },
  {
    ico: 'gota',
    titulo: 'Cosméticos y cuidado de la piel',
    texto:
      'Te asesoramos según tu tipo de piel, con honestidad y sin empujarte productos que no necesitás.',
  },
  {
    ico: 'hoja',
    titulo: 'Vitaminas y suplementos',
    texto: 'Multivitamínicos, hierro, calcio y suplementos para acompañar tu día a día.',
  },
  {
    ico: 'frasco',
    titulo: 'Cuidado personal',
    texto: 'Higiene, cuidado del bebé, productos de uso diario para toda la familia.',
  },
  {
    ico: 'botiquin',
    titulo: 'Primeros auxilios',
    texto: 'Vendas, gasas, antisépticos y todo lo básico para tener el botiquín de la casa listo.',
  },
  {
    ico: 'moto',
    titulo: 'Servicio a domicilio',
    texto: 'Te llevamos el pedido hasta la puerta. Consultanos por la cobertura en tu zona.',
  },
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
    r: 'Abrimos de lunes a sábado, de 8:00 a.m. a 7:00 p.m. Los domingos permanecemos cerrados.',
  },
  {
    q: '¿Hacen entregas a domicilio?',
    r: `Sí, llevamos el pedido hasta tu puerta. Escribinos por WhatsApp al ${NEGOCIO.telefono.visible} o pasá a preguntar por la cobertura en tu zona.`,
  },
  {
    q: '¿Tienen medicamentos genéricos?',
    r: 'Sí. Siempre te mostramos la opción genérica equivalente al lado de la de marca para que decidás vos. Y si no lo tenemos, lo conseguimos y te avisamos apenas llegue.',
  },
  {
    q: '¿Qué más puedo encontrar aparte de medicinas?',
    r: 'Cosméticos, cuidado de la piel, vitaminas y suplementos, cuidado personal e higiene, productos para el bebé y todo lo de primeros auxilios para el botiquín de la casa.',
  },
  {
    q: '¿Puedo preguntar cómo tomar un medicamento?',
    r: 'Para eso estamos. Te explicamos la dosis, los horarios y las precauciones las veces que haga falta, sin apurarte.',
  },
];

/* `ico` es un trazo de components/Iconos.jsx, como en RUBROS. */
export const RAZONES = [
  {
    ico: 'persona',
    titulo: 'Acá no sos un número de fila',
    texto: 'Nos tomamos el tiempo que haga falta. Preguntá con confianza, para eso estamos.',
  },
  {
    ico: 'charla',
    titulo: 'Te explicamos cómo tomarlo',
    texto: 'Dosis, horarios y precauciones, las veces que necesités escucharlo.',
  },
  {
    ico: 'capsula',
    titulo: 'Siempre te ofrecemos el genérico',
    texto: 'Si existe la alternativa equivalente más accesible, te la mostramos. Vos decidís.',
  },
  {
    ico: 'corazon',
    titulo: 'Si volvés, te reconocemos',
    texto: 'Te atiende siempre la misma gente. Con el tiempo ya sabemos qué usás.',
  },
];

/* ---------------------------------------------------------------------------
   Catálogo (/catalogo)

   Los textos viven acá por la misma razón que el resto: para que no aparezcan
   dos veces diciendo cosas distintas. La lista de productos NO está acá: vive
   en la base del backend y scripts/traer-catalogo.js la trae al compilar.
--------------------------------------------------------------------------- */
export const CATALOGO = {
  titulo: 'Todo lo que tenemos',
  tituloDestacado: 'en el estante',
  /* La promesa de la página en una línea. Dice explícitamente que no hay
     precios y por qué, para que nadie se vaya buscando algo que no está. */
  entrada:
    'Buscá lo que necesités y escribinos: te decimos al momento si lo tenemos y cuánto cuesta. El precio no lo publicamos porque cambia seguido y preferimos decírtelo bien.',
  /* Lo que se lee debajo del titular. `entrada` de arriba va también al
     JSON-LD, donde no tiene sentido decir "tocá": por eso son dos textos. */
  comoPedir:
    'Tocá los que necesitás para armar tu lista y mandánosla por WhatsApp: te decimos al momento si los tenemos y cuánto cuestan. El precio no lo publicamos porque cambia seguido.',
  /* Corto a propósito: en un teléfono de 375px entran unos 30 caracteres y
     el anterior se cortaba a la mitad de un ejemplo. */
  placeholder: 'Buscá: gasa, jarabe, pañales…',
  etiquetaBuscador: 'Buscar un producto en el catálogo',
  todas: 'Todo el catálogo',
  /* La lista de consulta: la barra que aparece abajo cuando se elige algo. */
  ayudaProducto: 'Suma o quita el producto de tu lista de consulta.',
  listaTitulo: 'Tu lista',
  listaVaciar: 'Vaciar la lista',
  listaEnviar: 'Enviar por WhatsApp',
  /* Lo que se ve cuando la búsqueda no encuentra nada. No es un callejón sin
     salida: la farmacia consigue lo que no tiene, y eso es justamente lo que
     dice la descripción publicada en Google. */
  vacioTitulo: 'No encontramos nada con eso',
  vacioTexto:
    'Puede que lo tengamos con otro nombre, o que no esté en la lista todavía. Escribinos igual: si no lo tenemos, lo conseguimos.',
  vacioBoton: 'Preguntar por WhatsApp',
  aviso:
    'Esta lista sale del inventario de la farmacia y es solo informativa: no es una venta en línea ni reemplaza la indicación de tu médico. Para los medicamentos que la requieren, traé tu receta.',
  /* Solo se ve con JavaScript desactivado. La lista se lee igual —está escrita
     en el HTML—, lo que no funciona son los botones. */
  sinJs:
    `Tenés JavaScript desactivado, así que el buscador y los botones de consulta no funcionan. La lista se lee completa igual; para preguntar por un producto escribinos al ${NEGOCIO.telefono.visible}.`,
};

/* El texto con el que se abre WhatsApp. Va en primera persona del cliente —es
   él quien escribe— así que no lleva el voseo del sitio. */
export function mensajeProducto(producto) {
  return `Hola, les escribo desde el catálogo de la página. ¿Tienen ${producto}? Quisiera saber el precio y si hay disponible.`;
}

/* Varios productos en un solo mensaje, uno por renglón. Con uno solo, la
   frase de siempre: una lista de un renglón se lee rara. */
export function mensajeLista(productos) {
  if (productos.length === 1) return mensajeProducto(productos[0]);
  const renglones = productos.map((producto) => `- ${producto}`).join('\n');
  return `Hola, les escribo desde el catálogo de la página. ¿Tienen estos productos? Quisiera saber el precio y si hay disponible:\n${renglones}`;
}

export function mensajeBusquedaSinResultados(texto) {
  return `Hola, busqué "${texto}" en el catálogo de la página y no me apareció. ¿Lo pueden conseguir?`;
}

export function mensajeGeneral() {
  return 'Hola, les escribo desde la página. Quiero hacer una consulta.';
}

/* wa.me con el mensaje ya escrito. El único lugar donde se arma esa URL. */
export function enlaceWhatsApp(mensaje) {
  return `${NEGOCIO.whatsapp.url}?text=${encodeURIComponent(mensaje)}`;
}
