import { enlaceWhatsApp, mensajeGeneral, NEGOCIO } from '../data/negocio.js';
import { Boton } from './Boton.jsx';
import { Estado } from './Estado.jsx';
import { Icono } from './Iconos.jsx';
import { Rev } from './Revelado.jsx';

/* Un solo panel con los datos separados por una línea, y no cuatro tarjetas
   apiladas: son cuatro respuestas a la misma pregunta ("¿cómo los
   encuentro?") y en cajas sueltas parecían cuatro temas distintos. */
export function Visitanos() {
  const { direccion, horario, instagram, telefono } = NEGOCIO;

  return (
    <section id="visitanos" className="alt">
      <div className="wrap">
        <div className="sec-head">
          <Rev as="h2">Visitanos</Rev>
          <Rev as="p" i={1}>Pasá a conocernos. Te vas a ir bien atendido.</Rev>
        </div>

        <div className="visita">
          <Rev className="info">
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
              </div>
            </div>
          </Rev>

          <iframe
            className="mapa"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Ubicación de ${NEGOCIO.nombre}`}
            src={NEGOCIO.mapaEmbed}
          />
        </div>
      </div>
    </section>
  );
}
