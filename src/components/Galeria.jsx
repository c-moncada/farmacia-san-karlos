import { FOTOS } from '../data/fotos.js';
import { NEGOCIO } from '../data/negocio.js';
import { Foto } from './Foto.jsx';

/* Cuatro fotos, cuatro celdas (.galeria en index.css): los estantes alto a la
   izquierda, la fachada ancha arriba y dos chicas abajo. El interior no está
   acá porque es la foto del hero. */
const MOSAICO = [FOTOS.estantes, FOTOS.fachada, FOTOS.rotulo, FOTOS.cosmeticos];

export function Galeria() {
  const { direccion } = NEGOCIO;

  return (
    <section id="local">
      <div className="wrap">
        <div className="sec-head">
          <h2>Conocé el local</h2>
          <p>
            Estamos sobre la Avenida Gutemberg, frente a banco de Occidente, en {direccion.barrio}.
          </p>
        </div>

        <div className="galeria">
          {MOSAICO.map((foto) => (
            <Foto key={foto.orden} foto={foto} />
          ))}
        </div>
      </div>
    </section>
  );
}
