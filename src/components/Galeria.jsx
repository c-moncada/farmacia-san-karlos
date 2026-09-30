import { FOTOS } from '../data/fotos.js';
import { NEGOCIO } from '../data/negocio.js';
import { Foto } from './Foto.jsx';
import { Rev } from './Revelado.jsx';

/* La primera del mosaico ocupa 2x2 en la grilla (regla .galeria .foto:first-child),
   por eso el interior va primero. */
const MOSAICO = [
  FOTOS.interior,
  FOTOS.rotulo,
  FOTOS.estantes,
  FOTOS.cosmeticos,
  FOTOS.galeriaFachada,
];

export function Galeria() {
  const { direccion } = NEGOCIO;

  return (
    <section id="local">
      <div className="wrap">
        <div className="sec-head">
          <Rev as="h2">Conocé el local</Rev>
          <Rev as="p" i={1}>
            Estamos sobre la Avenida Gutemberg, frente a banco de Occidente, en {direccion.barrio}.
          </Rev>
        </div>

        <div className="galeria">
          {MOSAICO.map((foto) => (
            <Foto key={foto.orden} foto={foto} cortina />
          ))}
        </div>
      </div>
    </section>
  );
}
