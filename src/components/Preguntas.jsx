import { PREGUNTAS } from '../data/negocio.js';
import { Rev, Split } from './Revelado.jsx';

/* Las preguntas van escritas en la página, visibles, no dentro de un
   acordeón que haya que abrir. Es la parte del sitio que carga las frases
   con las que la gente busca de verdad ("a qué hora abre", "hacen entregas
   a domicilio"), y el texto tiene que estar en el HTML tal cual, sin
   depender de que alguien haga clic. Las mismas preguntas salen además
   como FAQPage en el JSON-LD. */
export function Preguntas() {
  return (
    <section id="preguntas">
      <div className="wrap">
        <div className="sec-head">
          <Split>Preguntas que nos hacen seguido</Split>
          <Rev as="p">
            Si la tuya no está acá, pasá y preguntá. Contestamos con gusto.
          </Rev>
        </div>

        <dl className="faq">
          {PREGUNTAS.map((pregunta, indice) => (
            <Rev key={pregunta.q} i={indice} className="faq-par">
              <dt>{pregunta.q}</dt>
              <dd>{pregunta.r}</dd>
            </Rev>
          ))}
        </dl>
      </div>
    </section>
  );
}
