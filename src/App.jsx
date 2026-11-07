import { Footer } from './components/Footer.jsx';
import { Galeria } from './components/Galeria.jsx';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { Preguntas } from './components/Preguntas.jsx';
import { ProveedorFotos } from './components/ProveedorFotos.jsx';
import { SchemaOrg } from './components/SchemaOrg.jsx';
import { Visitanos } from './components/Visitanos.jsx';
import { useMarcaCargado } from './hooks/useScroll.js';

export function App({ vitrina = '' }) {
  useMarcaCargado();

  return (
    <ProveedorFotos>
      <SchemaOrg />
      <a className="sr" href="#contenido">
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido">
        <Hero />
        {/* La vitrina por necesidad es HTML escrito al compilar
            (src/catalogo/vitrina-html.js), no componentes: armarla pide el
            catálogo entero, que no viaja en el JavaScript de la portada. En
            el servidor llega armada (entry-server.jsx) y en el navegador
            main.jsx le devuelve el mismo HTML que ya está en la página, así
            React hidrata sin diferencias y no la vacía si vuelve a dibujar. */}
        <section
          id="vitrina"
          className="vitrina"
          aria-labelledby="vitrina-titulo"
          dangerouslySetInnerHTML={{ __html: vitrina }}
        />
        <Galeria />
        <Preguntas />
        <Visitanos />
      </main>

      <Footer cenefa={false} />
      {/* El lightbox lo pone ProveedorFotos acá abajo, después del footer. */}
    </ProveedorFotos>
  );
}
