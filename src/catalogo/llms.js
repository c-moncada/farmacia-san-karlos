/* /llms.txt (1 de diciembre de 2026): el resumen del sitio para los
 * buscadores con IA (ChatGPT, Perplexity, Copilot, el modo IA de Google), en el
 * formato de llmstxt.org: un título, un resumen y listas de enlaces. Un tercio
 * de las impresiones de Search Console ya son citas de la IA de Google.
 *
 * Lo escribe prerender.js en cada compilación, con los mismos datos del sitio
 * (NEGOCIO, PREGUNTAS, las categorías y las necesidades que tienen página):
 * escrito a mano en public/ se quedaría viejo, como el sitemap.
 */

/**
 * @param {{ negocio: object, whatsapp: string, sitio: string, total: number,
 *   paginas: [string, string, string?][], necesidades: [string, string, string][],
 *   componentes?: [string, string, string][], categorias: [string, string, number][], preguntas: {q: string, r: string}[] }} datos
 *   Cada enlace es [título, ruta, nota].
 */
export function textoLlms({ negocio, whatsapp, sitio, total, paginas, necesidades, componentes = [], categorias, preguntas }) {
  const { direccion: d, horario: h } = negocio;
  const enlace = ([titulo, ruta, nota]) => `- [${titulo}](${sitio}${ruta})${nota ? `: ${nota}` : ''}`;
  return [
    `# ${negocio.nombre}`,
    '',
    `> ${negocio.descripcionSeo}`,
    '',
    `- Dirección: ${d.calle}, ${d.referencia}, ${d.barrio}, ${d.ciudad}, ${d.departamento}, ${d.pais}.`,
    `- Horario (hora de Honduras): ${h.filas.map(([dias, horas]) => `${dias.toLowerCase()}, de ${horas}`).join('; ')}`,
    `- Teléfono: +504 ${negocio.telefono.visible}. WhatsApp: https://wa.me/${whatsapp}`,
    `- Cómo llegar (Google Maps): ${negocio.mapaBusqueda}`,
    `- Servicio a domicilio a toda ${d.ciudad} (el envío cuesta ${negocio.envio}; se confirma al pedir) y envíos a San Pedro Sula.`,
    `- Pagos: ${negocio.pagos.toLowerCase()}; a domicilio, solo efectivo o transferencia. Solo lempiras (HNL).`,
    '- Precios: cada producto del catálogo dice su precio en lempiras y si hay, según el sistema de la farmacia, que se actualiza cada hora. No es una venta en línea: se pide por WhatsApp y la farmacia lo confirma.',
    '',
    '## Páginas principales',
    '',
    enlace(['Catálogo', '/catalogo', `los ${total.toLocaleString('es-HN')} productos, con precio y disponibilidad`]),
    ...paginas.map(enlace),
    '',
    '## Por necesidad',
    '',
    ...necesidades.map(enlace),
    '',
    ...(componentes.length ? ['## Por componente', '', ...componentes.map(enlace), ''] : []),
    '## Categorías del catálogo',
    '',
    ...categorias.map(([titulo, ruta, cuantos]) => enlace([titulo, ruta, `${cuantos} productos`])),
    '',
    '## Preguntas frecuentes',
    '',
    ...preguntas.flatMap(({ q, r }) => [`### ${q}`, '', r, '']),
    '## Optional',
    '',
    enlace(['Sitemap', '/sitemap.xml', 'todas las direcciones del sitio, una por producto']),
    `- [Instagram](${negocio.instagram.url})`,
    `- [Facebook](${negocio.facebook.url})`,
    '',
  ].join('\n');
}
