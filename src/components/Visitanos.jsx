import { enlaceWhatsApp, mensajeGeneral, NEGOCIO } from '../data/negocio.js';
import { Boton } from './Boton.jsx';
import { Estado } from './Estado.jsx';
import { Icono } from './Iconos.jsx';

/* Un solo panel con los datos separados por una línea, y no cuatro tarjetas
   apiladas: son cuatro respuestas a la misma pregunta ("¿cómo los
   encuentro?") y en cajas sueltas parecían cuatro temas distintos.

   El panel va apoyado sobre el piso del local: es la sección que habla del
   lugar, y el piso aparece justamente donde se habla del lugar. El
   encabezado queda afuera, sobre cemento, porque sobre el piso no se lee. */
export function Visitanos() {
  const { direccion, horario, instagram, facebook, telefono } = NEGOCIO;

  return (
    <section id="visitanos">
      <div className="wrap">
        <div className="sec-head">
          <h2>Visitanos</h2>
          <p>Pasá a conocernos. Te vas a ir bien atendido.</p>
        </div>
      </div>

      <div className="visita-piso">
        <div className="wrap">
          <div className="visita">
            <div className="info">
              <div className="bloque">
                <h3>
                  <Icono nombre="pin" />
                  Dirección
                </h3>
                <p>
                  {direccion.calle},<br />
                  {direccion.referencia},<br />
                  {direccion.barrio}, {direccion.ciudad}, {direccion.pais}.
                </p>
                <Boton href={NEGOCIO.mapaBusqueda} externo>
                  Cómo llegar
                  <Icono nombre="flecha" />
                </Boton>
              </div>

              <div className="bloque">
                <h3>
                  <Icono nombre="reloj" />
                  Horario
                </h3>
                <table className="horario">
                  <tbody>
                    {horario.filas.map(([dias, franja]) => (
                      <tr key={dias}>
                        <td>{dias}</td>
                        <td>{franja}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <Estado />
              </div>

              <div className="bloque bloque-par">
                <div>
                  <h3>
                    <Icono nombre="telefono" />
                    Llamanos o escribinos
                  </h3>
                  <p>
                    <a className="tel" href={`tel:${telefono.tel}`}>
                      {telefono.visible}
                    </a>
                  </p>
                  <p>
                    <a
                      className="ig"
                      href={enlaceWhatsApp(mensajeGeneral())}
                      target="_blank"
                      rel="noopener"
                    >
                      Por WhatsApp
                    </a>
                  </p>
                </div>
                <div>
                  <h3>
                    <Icono nombre="instagram" />
                    Seguinos
                  </h3>
                  <p>
                    <a className="ig" href={instagram.url} target="_blank" rel="noopener">
                      {instagram.usuario}
                    </a>
                  </p>
                  <p>
                    <a className="ig" href={facebook.url} target="_blank" rel="noopener">
                      Facebook
                    </a>
                  </p>
                </div>
              </div>

              <div className="bloque">
                <h3>
                  <Icono nombre="estrella" />
                  ¿Ya nos visitaste?
                </h3>
                <p>Contá cómo te atendimos. Tu opinión ayuda a que más vecinos nos encuentren en Google.</p>
                <p>
                  <a className="ig" href={NEGOCIO.resenas} target="_blank" rel="noopener">
                    Dejanos tu opinión en Google
                  </a>
                </p>
              </div>
            </div>

            <iframe
              className="mapa"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Ubicación de ${NEGOCIO.nombre}`}
              src={NEGOCIO.mapaEmbed}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
