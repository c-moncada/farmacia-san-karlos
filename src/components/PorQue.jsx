import { FOTOS } from '../data/fotos.js';
import { RAZONES } from '../data/negocio.js';
import { Foto } from './Foto.jsx';

export function PorQue() {
  return (
    <section id="por-que">
      <div className="wrap razones">
        <div>
          <div className="sec-head">
            <h2>Por qué la gente vuelve</h2>
            <p>Somos una farmacia atendida por su propietario. Eso cambia cómo te tratan.</p>
          </div>

          {/* Sin 01, 02, 03: el orden no dice nada, son cuatro cosas que
              pasan a la vez. La frase es lo que pesa, por eso va grande. */}
          <ul className="lista">
            {RAZONES.map((razon) => (
              <li key={razon.titulo}>
                <strong>{razon.titulo}</strong>
                <p>{razon.texto}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* En escritorio esta foto queda fija (position:sticky) mientras
            pasan las cuatro razones. */}
        <Foto foto={FOTOS.mostrador} className="foto-alta" />
      </div>
    </section>
  );
}
