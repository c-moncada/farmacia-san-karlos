import { FOTOS } from '../data/fotos.js';
import { RAZONES } from '../data/negocio.js';
import { Foto } from './Foto.jsx';
import { Rev, Split } from './Revelado.jsx';

export function PorQue() {
  return (
    <section id="por-que" className="alt">
      <div className="wrap razones">
        <div>
          <div className="sec-head">
            <Split>Por qué la gente vuelve</Split>
            <Rev as="p">
              Somos una farmacia atendida por su propietario. Eso cambia cómo te tratan.
            </Rev>
          </div>

          <ul className="lista">
            {RAZONES.map((razon, indice) => (
              <Rev as="li" key={razon.titulo} i={indice}>
                {/* 01, 02, 03… con cero adelante para que las dos cifras
                    ocupen lo mismo dentro del círculo. */}
                <span className="num">{String(indice + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{razon.titulo}</strong>
                  <p>{razon.texto}</p>
                </div>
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
