import { Header } from './components/Header.jsx';
import { SchemaOrgCatalogo } from './components/catalogo/SchemaOrgCatalogo.jsx';
import { enlaceWhatsApp, mensajeGeneral, NAV_CATALOGO, NAV_FICHA } from './data/negocio.js';
import { useMarcaCargado } from './hooks/useScroll.js';

/* La página del catálogo está partida en tres pedazos de HTML, y ninguno de los
 * tres es un capricho:
 *
 *   #root      esto: el header, el JSON-LD y el enlace de saltar. NADA MÁS.
 *   #catalogo  el titular, el buscador, los filtros y los 2.860 productos,
 *              escritos como texto por el pre-renderizado (catalogo/lista-html.js)
 *   #pie       el footer
 *
 * Las dos razones de la división:
 *
 * 1. Peso. Si la lista estuviera dentro del árbol de React, los 2.860 nombres
 *    tendrían que viajar al navegador una segunda vez —dentro del bundle— para
 *    que React pudiera volver a dibujarlos al filtrar. Medido: 26 KB
 *    comprimidos se convertían en 52.
 *
 * 2. `position: sticky`. Un elemento pegajoso no puede salirse de su contenedor.
 *    Con el header y el titular juntos en #root, ese contenedor medía unos
 *    500px de una página de 45.000, así que tanto el header como el buscador se
 *    despegaban a los dos scrolls. Ahora #root tiene el header solo y se pega
 *    él entero contra el <body>; y el buscador, que vive dentro de #catalogo,
 *    se pega contra la lista completa.
 *
 * Este componente es, entonces, nada más que el header y sus metadatos.
 */
export function ParteAlta() {
  useMarcaCargado();

  return (
    <>
      <SchemaOrgCatalogo />
      <a className="sr" href="#catalogo">
        Saltar al catálogo
      </a>

      {/* Desde el catálogo el logo vuelve a la portada, y el botón de la
          derecha es WhatsApp: es la acción de esta página, y como el header
          queda pegado arriba, está a mano en cualquier punto de la lista. */}
      <Header
        nav={NAV_CATALOGO}
        inicio="/"
        cta={{
          href: enlaceWhatsApp(mensajeGeneral()),
          texto: 'Escribinos por WhatsApp',
          icono: 'whatsapp',
          externo: true,
        }}
      />
    </>
  );
}

/* Lo mismo para las páginas de cada categoría y de cada producto
 * (catalogo/fichas-html.js), con dos diferencias:
 *
 * - El JSON-LD no va acá sino en el <head>, escrito por el pre-renderizado.
 *   Cada página lleva el suyo, con el nombre del producto, y si estuviera en
 *   este árbol el navegador tendría que recibir los datos de esa página para
 *   hidratarlo igual. Así este componente es idéntico en todas las páginas y
 *   main-ficha.jsx lo hidrata sin saber en cuál está.
 * - El menú suma "Catálogo": desde un producto, la vuelta natural es al
 *   buscador.
 */
export function ParteAltaFicha() {
  useMarcaCargado();

  return (
    <>
      <a className="sr" href="#catalogo">
        Saltar al contenido
      </a>
      <Header
        nav={NAV_FICHA}
        inicio="/"
        cta={{
          href: enlaceWhatsApp(mensajeGeneral()),
          texto: 'Escribinos por WhatsApp',
          icono: 'whatsapp',
          externo: true,
        }}
      />
    </>
  );
}
