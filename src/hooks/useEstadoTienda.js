import { useEffect, useState } from 'react';
import { NEGOCIO } from '../data/negocio.js';

/* Abierto / cerrado ahora mismo, en hora de Tegucigalpa y NO en la del
   visitante: si alguien abre la página desde Madrid tiene que ver el horario
   real de la farmacia. Abre todos los días a las 8:00; cierra a las 19:00 de
   lunes a sábado y a las 14:00 el domingo. La usa también la página de cada
   producto (main-ficha.jsx), que no es React, para avisar que se contesta al
   abrir. */
export function estadoTienda() {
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
  const { cierraMin, cierraTexto } = partes.weekday === 'Sun' ? horario.domingo : horario;

  if (min >= horario.abreMin && min < cierraMin) {
    return { abierta: true, texto: `Abierto ahora · cierra a las ${cierraTexto}` };
  }

  const cuando = min < horario.abreMin ? 'hoy' : 'mañana';
  return { abierta: false, cuando, texto: `Cerrado · abre ${cuando} a las ${horario.abreTexto}` };
}

/* null hasta que corre en el navegador. El componente Estado no dibuja nada
   mientras sea null, así que el HTML pre-renderizado no se contradice con lo
   que calcula el cliente. Se refresca cada minuto. */
export function useEstadoTienda() {
  const [estado, setEstado] = useState(null);

  useEffect(() => {
    const pintar = () => setEstado(estadoTienda());
    pintar();
    const reloj = setInterval(pintar, 60000);
    return () => clearInterval(reloj);
  }, []);

  return estado;
}
