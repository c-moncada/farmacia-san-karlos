import { conMayuscula, NEGOCIO } from '../data/negocio.js';

export function Footer() {
  const { direccion, horario, nombreCorto } = NEGOCIO;
  const anio = __ANIO__; // lo inyecta vite.config.js al compilar

  return (
    <footer>
      <div className="wrap">
        <div className="f-grid">
          <div>
            <div className="f-logo">
              {nombreCorto[0]}
              <br />
              {nombreCorto[1]}
            </div>
            <p>{NEGOCIO.descripcionCorta}</p>
          </div>

          <div>
            <h4>Dónde estamos</h4>
            <p>{direccion.calle}</p>
            <p>{conMayuscula(direccion.referencia)}</p>
            <p>
              {direccion.barrio}, {direccion.ciudad}
            </p>
          </div>

          <div>
            <h4>Horario</h4>
            <p>{horario.filas[0][0]}</p>
            <p>{horario.filas[0][1]}</p>
            <p>Domingo cerrado</p>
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
