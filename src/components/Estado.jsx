import { useEstadoTienda } from '../hooks/useEstadoTienda.js';
import { Rev } from './Revelado.jsx';

/* Badge "Abierto ahora / Cerrado".

   No se dibuja nada hasta que el navegador calcula la hora de Tegucigalpa, y
   por eso tampoco sale en el HTML pre-renderizado: es un dato que depende del
   momento en que se mira la página, no del momento en que se compiló. */
export function Estado({ rev = false, i = 0 }) {
  const estado = useEstadoTienda();
  if (!estado) return null;

  const clase = `estado ${estado.abierta ? 'abierta' : 'cerrada'}`;
  const adentro = (
    <>
      <span className="punto" />
      <span className="estado-txt">{estado.texto}</span>
    </>
  );

  if (rev) {
    return (
      <Rev as="p" i={i} className={clase}>
        {adentro}
      </Rev>
    );
  }
  return <p className={clase}>{adentro}</p>;
}
