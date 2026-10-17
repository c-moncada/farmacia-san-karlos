import { rutaCategoria } from '../catalogo/rutas.js';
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
     compra en el mostrador, así que va en la pieza negra y con WhatsApp;
   - los otros cuatro llevan a la página de su categoría (`categoria` en
     RUBROS). El título es el enlace y su ::after cubre la pieza entera, así
     que en el teléfono se toca en cualquier lado. La portada es la página que
     Google ya muestra, y estos enlaces son el camino más corto desde ahí
     hasta las categorías; el texto del enlace es el nombre del rubro.

   Cuál es cuál sale de `ico` y del orden de RUBROS en negocio.js: si cambia el
   orden, cambia el mosaico. Ninguna pieza se mueve al pasar el mouse: en las
   que son enlaces, lo que se mueve es la flecha del título. */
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
            Desde la receta del médico hasta la crema que te faltaba. Escribinos por WhatsApp
            y te decimos al momento si lo tenemos.
          </p>
        </div>

        <div className="rubros">
          {RUBROS.map((rubro, indice) => {
            const grande = indice === 0;
            const domicilio = rubro.ico === 'moto';
            const enlace = rubro.categoria && rutaCategoria(rubro.categoria);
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
                  <h3>
                    {enlace ? (
                      <a className="rubro-titulo" href={enlace}>
                        <TituloConFlecha texto={rubro.titulo} />
                      </a>
                    ) : (
                      rubro.titulo
                    )}
                  </h3>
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

/* La flecha va pegada a la última palabra: suelta, cuando el título se parte
   en dos renglones podía quedar sola en el de abajo. */
function TituloConFlecha({ texto }) {
  const corte = texto.lastIndexOf(' ') + 1;
  return (
    <>
      {corte > 0 && texto.slice(0, corte)}
      <span className="rubro-titulo-fin">
        {texto.slice(corte)}
        <Icono nombre="flecha" />
      </span>
    </>
  );
}
