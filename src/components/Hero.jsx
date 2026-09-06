import { useRef } from 'react';
import { FOTOS } from '../data/fotos.js';
import { NEGOCIO } from '../data/negocio.js';
import { useParallax } from '../hooks/useScroll.js';
import { Boton } from './Boton.jsx';
import { Estado } from './Estado.jsx';
import { Foto } from './Foto.jsx';
import { Icono } from './Iconos.jsx';
import { Cortina, Rev, Split } from './Revelado.jsx';

export function Hero() {
  const { direccion, horario } = NEGOCIO;
  const refZona = useRef(null);
  const refFoto = useRef(null);
  useParallax(refFoto, refZona);

  return (
    <section className="hero" ref={refZona}>
      <div className="wrap hero-grid">
        <div>
          <Rev as="span" i={0} className="eyebrow">
            Barrio Guanacaste · Tegucigalpa
          </Rev>

          <Split as="h1">
            Tu farmacia de barrio, con atención <span className="destaca">de verdad</span>.
          </Split>

          <Rev as="p" i={1} className="lead">
            Medicamentos de marca y genéricos, cosméticos, cuidado de la piel, vitaminas y primeros
            auxilios. Acá no sos un número de fila: te explicamos, te escuchamos y te ayudamos a
            encontrar lo que necesitás.
          </Rev>

          <Rev i={2} className="cta">
            <Boton href="#visitanos">Ver horario y ubicación</Boton>
            <Boton href={NEGOCIO.instagram.url} variante="s" externo>
              Seguinos en Instagram
            </Boton>
          </Rev>

          <Estado rev i={3} />
        </div>

        <div className="hero-media">
          {/* La cortina va en el envoltorio y no en el <figure>: el parallax le
              escribe un transform a la figura, y transform + clip-path en el
              mismo nodo se pelean. */}
          <Cortina>
            <Foto foto={FOTOS.heroLocal} className="foto-hero" refFigura={refFoto} />
          </Cortina>

          {/* Los dos datos que la gente vino a buscar, arriba del pliegue y
              sin scroll. La tarjeta entera es el enlace a Maps: un blanco de
              129px de alto se toca mejor en un teléfono que un renglón. */}
          <Rev i={4}>
            <a
              className="hero-datos"
              href={NEGOCIO.mapaBusqueda}
              target="_blank"
              rel="noopener"
            >
              <span className="hero-dato">
                <Icono nombre="pin" />
                <span>
                  {`${direccion.calle}, ${direccion.referencia}, ${direccion.barrio}.`}
                </span>
              </span>
              <span className="hero-dato">
                <Icono nombre="reloj" />
                <span>
                  {`${horario.filas[0][0]} de ${horario.abreTexto} a ${horario.cierraTexto} Domingo cerrado.`}
                </span>
              </span>
              <span className="hero-datos-pie">Abrir en Google Maps</span>
            </a>
          </Rev>
        </div>
      </div>
    </section>
  );
}
