import { PREGUNTAS } from '../data/negocio.js';

/* Las preguntas van escritas en la página, visibles, no dentro de un
   acordeón que haya que abrir. Es la parte del sitio que carga las frases
   con las que la gente busca de verdad ("a qué hora abre", "hacen entregas
   a domicilio"), y el texto tiene que estar en el HTML tal cual, sin
   depender de que alguien haga clic. Las mismas preguntas salen además
   como FAQPage en el JSON-LD.

   En escritorio el encabezado queda fijo a la izquierda y las preguntas
   corren a la derecha en una sola columna: se leen de arriba abajo, como se
   lee una lista de preguntas, y no en zigzag entre dos columnas. */
export function Preguntas() {
  return (
    <section id="preguntas">
      <div className="wrap faq-grid">
        <div className="sec-head faq-head">
          <h2>Preguntas que nos hacen seguido</h2>
          <p>Si la tuya no está acá, pasá y preguntá. Contestamos con gusto.</p>
        </div>

        <dl className="faq">
          {PREGUNTAS.map((pregunta) => (
            <div key={pregunta.q} className="faq-par">
              <dt>{pregunta.q}</dt>
              <dd>{pregunta.r}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
