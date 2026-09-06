import { useEffect, useState } from 'react';
import { NEGOCIO } from '../data/negocio.js';

/* Abierto / cerrado ahora mismo, en hora de Tegucigalpa y NO en la del
   visitante: si alguien abre la página desde Madrid tiene que ver el horario
   real de la farmacia. Lun a sáb 8:00-19:00, domingo cerrado. */
function calcular() {
  const { horario } = NEGOCIO;
  let formato;
  try {
    formato = new Intl.DateTimeFormat('en-US', {
      timeZone: horario.zona,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  } catch {
    return null; // navegador sin esa zona horaria: mejor no mostrar nada
  }

  const partes = {};
  for (const parte of formato.formatToParts(new Date())) partes[parte.type] = parte.value;

  const hora = parseInt(partes.hour, 10) % 24;
  const minuto = parseInt(partes.minute, 10);
  if (Number.isNaN(hora) || Number.isNaN(minuto)) return null;

  const min = hora * 60 + minuto;
  const domingo = partes.weekday === 'Sun';
  const sabado = partes.weekday === 'Sat';

  if (!domingo && min >= horario.abreMin && min < horario.cierraMin) {
    return { abierta: true, texto: `Abierto ahora · cierra a las ${horario.cierraTexto}` };
  }

  let cuando;
  if (domingo) cuando = `abre mañana a las ${horario.abreTexto}`;
  else if (min < horario.abreMin) cuando = `abre hoy a las ${horario.abreTexto}`;
  else if (sabado) cuando = `abre el lunes a las ${horario.abreTexto}`;
  else cuando = `abre mañana a las ${horario.abreTexto}`;

  return { abierta: false, texto: `Cerrado · ${cuando}` };
}

/* null hasta que corre en el navegador. El componente Estado no dibuja nada
   mientras sea null, así que el HTML pre-renderizado no se contradice con lo
   que calcula el cliente. Se refresca cada minuto. */
export function useEstadoTienda() {
  const [estado, setEstado] = useState(null);

  useEffect(() => {
    const pintar = () => setEstado(calcular());
    pintar();
    const reloj = setInterval(pintar, 60000);
    return () => clearInterval(reloj);
  }, []);

  return estado;
}
