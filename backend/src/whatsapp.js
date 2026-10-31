/* El idioma de Meta: cómo se comprueba que un aviso viene de ellos, qué mensajes
 * trae y cómo se escribe uno de vuelta. Sin base ni red, para poder probarlo
 * (whatsapp.test.js).
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

/* Meta firma el cuerpo tal como llega, por eso va en bytes y no ya leído. */
export function firmaValida(cuerpo, firma, secreto) {
  const esperada = Buffer.from(`sha256=${createHmac('sha256', secreto).update(cuerpo).digest('hex')}`);
  const dada = Buffer.from(String(firma ?? ''));
  return dada.length === esperada.length && timingSafeEqual(dada, esperada);
}

/* Fotos, audios y documentos se pasan a una persona; una reacción o un sticker
   no piden respuesta. */
const PARA_UNA_PERSONA = new Set(['image', 'audio', 'video', 'document']);

/* Los mensajes de un aviso: los que no son mensajes (entregado, leído) no traen
   `messages`. `cliente` es el teléfono o, si la persona usa nombre de usuario y
   no le escribió antes a este número, el id que le asigna Meta: `from` puede no
   venir desde 2026. */
export function mensajesDe(aviso) {
  const salida = [];
  for (const { changes = [] } of aviso?.entry ?? []) {
    for (const { value } of changes) {
      for (const m of value?.messages ?? []) {
        const cliente = m.from ?? m.from_user_id;
        if (!cliente) continue;
        if (m.type === 'text') salida.push({ id: m.id, cliente, texto: String(m.text?.body ?? '') });
        else if (m.type === 'location') {
          const ubicacion = `https://maps.google.com/?q=${Number(m.location?.latitude)},${Number(m.location?.longitude)}`;
          salida.push({ id: m.id, cliente, ubicacion });
        } else if (PARA_UNA_PERSONA.has(m.type)) salida.push({ id: m.id, cliente });
      }
    }
  }
  return salida;
}

export function cuerpoDeMensaje(cliente, { texto, boton, url }) {
  return {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    ...(/^\d+$/.test(cliente) ? { to: cliente } : { recipient: cliente }),
    ...(boton
      ? {
          type: 'interactive',
          interactive: {
            type: 'cta_url',
            body: { text: texto },
            action: { name: 'cta_url', parameters: { display_text: boton, url } },
          },
        }
      : { type: 'text', text: { body: texto } }),
  };
}
