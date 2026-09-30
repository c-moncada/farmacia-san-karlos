import { useEstadoTienda } from '../hooks/useEstadoTienda.js';

/* "Abierto ahora / Cerrado".

   No se dibuja nada hasta que el navegador calcula la hora de Tegucigalpa, y
   por eso tampoco sale en el HTML pre-renderizado: es un dato que depende del
   momento en que se mira la página, no del momento en que se compiló. */
export function Estado() {
  const estado = useEstadoTienda();
  if (!estado) return null;

  return (
    <p className={`estado ${estado.abierta ? 'abierta' : 'cerrada'}`}>
      <span className="punto" />
      <span className="estado-txt">{estado.texto}</span>
    </p>
  );
}
