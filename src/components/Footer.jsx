import { conMayuscula, enlaceWhatsApp, mensajeGeneral, NEGOCIO } from '../data/negocio.js';

/* Cierra con el logo grande, en claro: la página termina donde termina el
   local.

   `cenefa` es la hilera de borde del piso que marca el umbral. En el catálogo
   el footer viene después de la lista, sobre cemento, y la lleva; en la
   portada viene justo después del piso de "Visitanos", y una hilera de piezas
   chicas pegada a un piso de piezas grandes se leía como dos pisos distintos. */
export function Footer({ cenefa = true }) {
  const { direccion, horario, instagram, facebook, youtube, tiktok, telefono } = NEGOCIO;
  const anio = __ANIO__; // lo inyecta vite.config.js al compilar

  return (
    <footer>
      {cenefa && <div className="cenefa" aria-hidden="true" />}
      <div className="wrap f-cuerpo">
        <p className="f-logo">
          <img
            src="/logo-claro.svg"
            alt={NEGOCIO.nombre}
            width={588}
            height={155}
            loading="lazy"
            decoding="async"
          />
        </p>

        <div className="f-grid">
          <div>
            <p className="f-desc">{NEGOCIO.descripcionCorta}</p>
            {/* En todas las páginas: el camino de Google (y de la gente) a la
                página del servicio a domicilio. La dirección va escrita y no
                sale de DOMICILIO, que así no viaja al navegador. */}
            <a href="/domicilio">Servicio a domicilio</a>
            {/* Y a la de los pedidos desde Estados Unidos o España. */}
            <a href="/desde-afuera">Pedidos desde afuera</a>
            {/* Y a la de los genéricos (/genericos). */}
            <a href="/genericos">Genéricos y otras marcas</a>
          </div>

          <div>
            {/* h2 y no h4: en las páginas de producto y en la 404 el título
                anterior es el h1 o un h2, y saltar a h4 es un error de
                accesibilidad (Lighthouse, 4 de noviembre de 2026). */}
            <h2>Dónde estamos</h2>
            <p>{direccion.calle}</p>
            <p>{conMayuscula(direccion.referencia)}</p>
            <p>
              {direccion.barrio}, {direccion.ciudad}
            </p>
          </div>

          <div>
            <h2>Horario</h2>
            <p>{horario.filas[0][0]}</p>
            <p>{horario.filas[0][1]}</p>
            <p>{horario.filas[1][0]}</p>
            <p>{horario.filas[1][1]}</p>
          </div>

          <div>
            <h2>Contacto</h2>
            <a href={`tel:${telefono.tel}`}>{telefono.visible}</a>
            <a href={enlaceWhatsApp(mensajeGeneral())} target="_blank" rel="noopener">
              WhatsApp
            </a>
            {/* Las opiniones son lo que más pesa para salir en Maps: el cuadro
                para escribir una, en todas las páginas (como en Visitanos). */}
            <a href={NEGOCIO.resenas} target="_blank" rel="noopener">
              Dejanos tu opinión
            </a>
            <a href={instagram.url} target="_blank" rel="noopener">
              Instagram
            </a>
            <a href={facebook.url} target="_blank" rel="noopener">
              Facebook
            </a>
            <a href={youtube.url} target="_blank" rel="noopener">
              YouTube
            </a>
            <a href={tiktok.url} target="_blank" rel="noopener">
              TikTok
            </a>
          </div>
        </div>

        <div className="f-bot">
          <span>
            © {anio} {NEGOCIO.nombre}
          </span>
          <span>
            {direccion.ciudad}, {direccion.pais}
          </span>
        </div>
      </div>
    </footer>
  );
}
