import { existe, FOTOS } from '../data/fotos.js';
import { enlaceWhatsApp, mensajeGeneral, RUBROS } from '../data/negocio.js';
import { Boton } from './Boton.jsx';
import { Icono } from './Iconos.jsx';

/* Un pedazo del piso del local: cada rubro es una pieza de ladrillo, con la
   cinta blanca entre pieza y pieza y un taco negro en cada cruce (los dibuja
   el CSS, ver .rubros en index.css). Y no seis tarjetas iguales, porque los
   seis rubros no pesan lo mismo:

   - el primero (medicamentos) es la razón por la que se entra a una farmacia
     y lo que más llena el catálogo, así que va grande, con la foto de los
     estantes de verdad, y lleva al catálogo;
   - el servicio a domicilio es lo único de la lista que se pide, no se
     compra en el mostrador, así que va en la pieza negra y con WhatsApp.

   Cuál es cuál sale de `ico` y del orden de RUBROS en negocio.js: si cambia el
   orden, cambia el mosaico. Las piezas que no son enlaces no reaccionan al
   mouse: una caja que se mueve promete un clic. */
export function QueEncontras() {
  /* La foto de la pieza grande es la misma de la galería, recortada en la
     parte de las cartulinas de los laboratorios. Va como <img> perezosa y no
     como fondo de CSS, para que no se descargue antes de hacer falta; con
     alt vacío, porque la galería ya la describe. */
  const conFoto = existe(FOTOS.estantes);

  return (
    <section id="que-encontras">
      <div className="wrap">
        <div className="sec-head">
          <h2>Todo lo que buscás, en un solo lugar</h2>
          <p>
            Desde la receta del médico hasta la crema que te faltaba. Si no lo tenemos, lo
            conseguimos y te avisamos apenas llegue.
          </p>
        </div>

        <div className="rubros">
          {RUBROS.map((rubro, indice) => {
            const grande = indice === 0;
            const domicilio = rubro.ico === 'moto';
            const clase = [
              'rubro',
              grande && 'rubro-grande',
              grande && conFoto && 'con-img',
              domicilio && 'rubro-domicilio',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <div key={rubro.titulo} className={clase}>
                {grande && conFoto ? (
                  <img
                    className="rubro-img"
                    src={FOTOS.estantes.src}
                    alt=""
                    width={FOTOS.estantes.w}
                    height={FOTOS.estantes.h}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <Icono nombre={rubro.ico} className="rubro-ico" />
                )}
                <div className="rubro-txt">
                  <h3>{rubro.titulo}</h3>
                  <p>{rubro.texto}</p>
                </div>
                {grande && (
                  <a className="rubro-enlace" href="/catalogo">
                    Ver el catálogo
                    <Icono nombre="flecha" />
                  </a>
                )}
                {domicilio && (
                  <Boton href={enlaceWhatsApp(mensajeGeneral())} variante="claro" externo>
                    <Icono nombre="whatsapp" />
                    Escribinos por WhatsApp
                  </Boton>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
