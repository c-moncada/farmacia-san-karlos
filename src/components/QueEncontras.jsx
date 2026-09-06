import { RUBROS } from '../data/negocio.js';
import { Icono } from './Iconos.jsx';
import { Rev, Split } from './Revelado.jsx';

export function QueEncontras() {
  return (
    <section id="que-encontras">
      <div className="wrap">
        <div className="sec-head">
          <Split>Todo lo que buscás, en un solo lugar</Split>
          <Rev as="p">
            Desde la receta del médico hasta la crema que te faltaba. Si no lo tenemos, lo
            conseguimos y te avisamos apenas llegue.
          </Rev>
        </div>

        <div className="cards">
          {RUBROS.map((rubro, indice) => (
            <Rev key={rubro.titulo} i={indice} className="card">
              <div className="ico">
                <Icono nombre={rubro.ico} />
              </div>
              <h3>{rubro.titulo}</h3>
              <p>{rubro.texto}</p>
            </Rev>
          ))}
        </div>
      </div>
    </section>
  );
}
