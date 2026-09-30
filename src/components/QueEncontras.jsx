import { enlaceWhatsApp, mensajeGeneral, RUBROS } from '../data/negocio.js';
import { Boton } from './Boton.jsx';
import { Icono } from './Iconos.jsx';
import { Rev } from './Revelado.jsx';

/* Un mosaico y no seis tarjetas iguales. Seis cajas idénticas decían que los
   seis rubros pesan lo mismo, y no es así:

   - el primero (medicamentos) es la razón por la que se entra a una farmacia
     y lo que más llena el catálogo, así que va grande y lleva al catálogo;
   - el servicio a domicilio es lo único de la lista que se pide, no se
     compra en el mostrador, así que va en verde y con el botón de WhatsApp.

   Cuál es cuál sale de `ico` y del orden de RUBROS en negocio.js: si cambia el
   orden, cambia el mosaico. Los otros cuatro no son enlaces y por eso no se
   mueven al pasar el mouse: una caja que reacciona promete un clic. */
export function QueEncontras() {
  return (
    <section id="que-encontras">
      <div className="wrap">
        <div className="sec-head">
          <Rev as="h2">Todo lo que buscás, en un solo lugar</Rev>
          <Rev as="p" i={1}>
            Desde la receta del médico hasta la crema que te faltaba. Si no lo tenemos, lo
            conseguimos y te avisamos apenas llegue.
          </Rev>
        </div>

        <div className="rubros">
          {RUBROS.map((rubro, indice) => {
            const grande = indice === 0;
            const domicilio = rubro.ico === 'moto';
            const clase = ['rubro', grande && 'rubro-grande', domicilio && 'rubro-domicilio']
              .filter(Boolean)
              .join(' ');

            return (
              <Rev key={rubro.titulo} i={indice} className={clase}>
                <Icono nombre={rubro.ico} className="rubro-ico" />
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
              </Rev>
            );
          })}
        </div>
      </div>
    </section>
  );
}
