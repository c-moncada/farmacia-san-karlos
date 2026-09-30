import { useRef } from 'react';
import { FOTOS } from '../data/fotos.js';
import { enlaceWhatsApp, mensajeGeneral, NEGOCIO } from '../data/negocio.js';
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
          {/* Sin rótulo en mayúsculas arriba del titular: el barrio va dicho
              en el párrafo, que es donde Google y la gente lo leen. */}
          <Split as="h1">
            Tu farmacia de barrio, con atención <span className="destaca">de verdad</span>.
          </Split>

          <Rev as="p" i={1} className="lead">
            Medicamentos de marca y genéricos, cosméticos y vitaminas en {direccion.barrio}. Acá
            no sos un número de fila: te escuchamos y te explicamos.
          </Rev>

          {/* WhatsApp es lo que resuelve algo sin salir de casa (precio,
              disponibilidad, domicilio). Cómo llegar ya está en la tarjeta de
              la derecha y en el header, no hace falta un tercer botón. */}
          <Rev i={2} className="cta">
            <Boton href={enlaceWhatsApp(mensajeGeneral())} externo>
              <Icono nombre="whatsapp" />
              Escribinos por WhatsApp
            </Boton>
            <Boton href="/catalogo" variante="s">
              Ver el catálogo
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
              <span className="hero-datos-pie">
                Cómo llegar
                <Icono nombre="flecha" />
              </span>
            </a>
          </Rev>
        </div>
      </div>
    </section>
  );
}
