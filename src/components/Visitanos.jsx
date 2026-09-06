import { NEGOCIO } from '../data/negocio.js';
import { Boton } from './Boton.jsx';
import { Estado } from './Estado.jsx';
import { Icono } from './Iconos.jsx';
import { Rev, Split } from './Revelado.jsx';

export function Visitanos() {
  const { direccion, horario, instagram, telefono } = NEGOCIO;

  return (
    <section id="visitanos" className="alt">
      <div className="wrap">
        <div className="sec-head">
          <Split>Visitanos</Split>
          <Rev as="p">Pasá a conocernos. Te vas a ir bien atendido.</Rev>
        </div>

        <div className="visita">
          <div className="info">
            <Rev i={0} className="bloque">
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
                Abrir en Google Maps
              </Boton>
            </Rev>

            <Rev i={1} className="bloque">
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
            </Rev>

            <Rev i={2} className="bloque">
              <h3>
                <Icono nombre="telefono" />
                Llamanos
              </h3>
              <p>
                <a className="tel" href={`tel:${telefono.tel}`}>
                  {telefono.visible}
                </a>
              </p>
            </Rev>

            <Rev i={3} className="bloque">
              <h3>
                <Icono nombre="instagram" />
                Seguinos
              </h3>
              <p>
                <a className="ig" href={instagram.url} target="_blank" rel="noopener">
                  {instagram.usuario}
                </a>
              </p>
            </Rev>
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
    </section>
  );
}
