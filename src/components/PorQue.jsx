import { existe, FOTOS } from '../data/fotos.js';
import { RAZONES } from '../data/negocio.js';
import { Foto } from './Foto.jsx';
import { Icono } from './Iconos.jsx';

/* La pared del local: mostaza, con el zócalo de madera abajo (.pared en
   index.css). Es la sección donde habla la gente del local, y la pared es lo
   que se ve detrás del mostrador. */
export function PorQue() {
  /* Sin la foto del mostrador, las cuatro razones van solas en dos columnas,
     grandes. Antes quedaba al lado una caja gris con "FOTO: mostrador", que es
     lo que más vacía se veía la página. Cuando la foto exista (vite.config.js
     la detecta al compilar), vuelve la lista con la foto fija al lado. */
  const conFoto = existe(FOTOS.mostrador);

  return (
    <section id="por-que" className="pared">
      <div className={conFoto ? 'wrap razones' : 'wrap razones razones-solas'}>
        <div>
          <div className="sec-head">
            <h2>Por qué la gente vuelve</h2>
            <p>Somos una farmacia atendida por su propietario. Eso cambia cómo te tratan.</p>
          </div>

          {/* Sin 01, 02, 03: el orden no dice nada, son cuatro cosas que
              pasan a la vez. Cada una en una tarjeta clara sobre la pared, con
              su icono al lado del título (no encima, en una cajita: ese es el
              molde de tarjeta de plantilla). */}
          <ul className="lista">
            {RAZONES.map((razon) => (
              <li key={razon.titulo}>
                <strong>
                  <Icono nombre={razon.ico} />
                  {razon.titulo}
                </strong>
                <p>{razon.texto}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* En escritorio esta foto queda fija (position:sticky) mientras
            pasan las cuatro razones. */}
        {conFoto && <Foto foto={FOTOS.mostrador} className="foto-alta" />}
      </div>
    </section>
  );
}
