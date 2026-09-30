import { FOTOS } from '../data/fotos.js';
import { RAZONES } from '../data/negocio.js';
import { Foto } from './Foto.jsx';
import { Rev } from './Revelado.jsx';

export function PorQue() {
  return (
    <section id="por-que" className="alt">
      <div className="wrap razones">
        <div>
          <div className="sec-head">
            <Rev as="h2">Por qué la gente vuelve</Rev>
            <Rev as="p" i={1}>
              Somos una farmacia atendida por su propietario. Eso cambia cómo te tratan.
            </Rev>
          </div>

          {/* Sin 01, 02, 03: el orden no dice nada, son cuatro cosas que
              pasan a la vez. La frase es lo que pesa, por eso va grande. */}
          <ul className="lista">
            {RAZONES.map((razon, indice) => (
              <Rev as="li" key={razon.titulo} i={indice}>
                <strong>{razon.titulo}</strong>
                <p>{razon.texto}</p>
              </Rev>
            ))}
          </ul>
        </div>

        {/* En escritorio esta foto queda fija (position:sticky) mientras
            pasan las cuatro razones. */}
        <Foto foto={FOTOS.mostrador} className="foto-alta" cortina />
      </div>
    </section>
  );
}
