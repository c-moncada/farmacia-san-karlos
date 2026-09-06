import { Cinta } from './components/Cinta.jsx';
import { Footer } from './components/Footer.jsx';
import { Galeria } from './components/Galeria.jsx';
import { Header } from './components/Header.jsx';
import { Hero } from './components/Hero.jsx';
import { PorQue } from './components/PorQue.jsx';
import { Preguntas } from './components/Preguntas.jsx';
import { ProveedorFotos } from './components/ProveedorFotos.jsx';
import { QueEncontras } from './components/QueEncontras.jsx';
import { SchemaOrg } from './components/SchemaOrg.jsx';
import { Visitanos } from './components/Visitanos.jsx';
import { useMarcaCargado } from './hooks/useScroll.js';

export function App() {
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
        <Cinta />
        <QueEncontras />
        <PorQue />
        <Galeria />
        <Preguntas />
        <Visitanos />
      </main>

      <Footer />
      {/* El lightbox lo pone ProveedorFotos acá abajo, después del footer. */}
    </ProveedorFotos>
  );
}
