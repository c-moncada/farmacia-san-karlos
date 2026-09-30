import { existe, FOTOS } from '../data/fotos.js';
import { NEGOCIO } from '../data/negocio.js';
import { Foto } from './Foto.jsx';

/* Las fotos de la galería, en su orden. Solo se dibujan las que existen en
   public/img (fotos.js, `existe`), y la grilla se acomoda a cuántas son con
   data-n (.galeria en index.css): antes cada foto que faltaba dejaba una caja
   gris con "FOTO: rótulo" a la vista de cualquiera. El interior no está acá
   porque es la foto del hero. */
const MOSAICO = [FOTOS.estantes, FOTOS.fachada, FOTOS.rotulo, FOTOS.cosmeticos];

export function Galeria() {
  const { direccion } = NEGOCIO;
  const fotos = MOSAICO.filter(existe);

  return (
    <section id="local">
      <div className="wrap">
        <div className="sec-head">
          <h2>Conocé el local</h2>
          <p>
            Estamos sobre la Avenida Gutemberg, frente a banco de Occidente, en {direccion.barrio}.
          </p>
        </div>

        {fotos.length > 0 && (
          <div className="galeria" data-n={fotos.length}>
            {fotos.map((foto) => (
              <Foto key={foto.orden} foto={foto} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
