# El bot de WhatsApp

Atiende al cliente y nada más: busca el producto, dice el precio, anota
cantidades, pide el nombre y dónde entregar, saca el total y le pasa el pedido a
la farmacia. Los precios los lee de la tabla `precios`, que escribe otro proceso
(el de la PC de la farmacia, ver `CLAUDE.md`). Sin precios también funciona: dice
"precio por confirmar" y toma el pedido igual.

El código ya está en línea, apagado. Mientras falte alguna de las cuatro variables
del paso 5, `/webhook/whatsapp` da 404 y la API sigue como siempre.

## Para prenderlo

Todo se hace con la cuenta de la farmacia. Meta cambia seguido los nombres de los
menús: si uno no aparece así, buscalo por lo que hace.

**1. Un número aparte.** Debe poder recibir un SMS o una llamada y no tener
WhatsApp: si lo tiene, primero se borra la cuenta desde la app. Sirve un chip
nuevo o el 9978-3019, si todavía es de ustedes. El 3282-8249 no: compartirlo con
el bot exige pasar por una empresa intermediaria de Meta, y dejarlo solo para el
bot le quitaría el WhatsApp a quien atiende.

**2. La app de Meta.** En developers.facebook.com: Crear app, caso de uso
"Conectar con clientes por WhatsApp" y el portafolio comercial de la farmacia. En
la Configuración de la API, Meta da un número de prueba y deja agregar el teléfono
de uno como destinatario: **se puede probar todo con ese número antes de conseguir
el otro.** Anotá el identificador del número (*Phone number ID*) y el de la cuenta
de WhatsApp (*WABA ID*).

**3. El token que no vence.** En la configuración del negocio: Usuarios del sistema,
Agregar, asignarle la app y la cuenta de WhatsApp con control total, y Generar token
con `business_management`, `whatsapp_business_messaging` y
`whatsapp_business_management`. Se ve una sola vez.

**4. La clave secreta de la app.** En la app: Configuración, Básica.

**5. Las cuatro variables en Render**, en Environment del servicio:

| Variable | Qué va |
|---|---|
| `WHATSAPP_TOKEN` | el token del paso 3 |
| `WHATSAPP_PHONE_ID` | el *Phone number ID* del paso 2 |
| `WHATSAPP_APP_SECRET` | la clave del paso 4 |
| `WHATSAPP_VERIFY_TOKEN` | una contraseña larga que inventes; es la misma del paso 6 |

**6. El webhook.** En la app: WhatsApp, Configuración. URL
`https://farmacia-san-karlos-api.onrender.com/webhook/whatsapp`, el token de
verificación del paso 5, y suscribir el campo `messages`. Si tarda en verificar,
Render está despertando: se vuelve a intentar al minuto.

**7. No cargar una tarjeta.** Sin forma de pago, Meta no puede cobrar: al llegar a
1.000 mensajes deja de entregar hasta el mes siguiente (ver "El cupo").

**8. Pasarlo al número real.** Agregar el número, verificarlo con el código y
registrarlo (el PIN lo elegís vos, seis cifras):

```bash
curl -X POST "https://graph.facebook.com/v26.0/PHONE_ID/register" -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d "{\"messaging_product\":\"whatsapp\",\"pin\":\"123456\"}"
```

Después se pone el *Phone number ID* nuevo en `WHATSAPP_PHONE_ID`.

En el perfil de ese número, en la descripción: *Asistente de Farmacia San Karlos. Si
no te contesto, escribile a la farmacia al 3282-8249.* Cuando se acaban los mensajes
del mes, es lo único que sigue a la vista (ver "El cupo").

**9. Publicar la app** (arriba, de "Desarrollo" a "Publicada"). Con la app en
desarrollo, Meta no manda los avisos de los clientes de verdad. Pide:

- Política de privacidad y borrado de datos: `https://farmacia-san-karlos.vercel.app/privacidad`
- Un icono de 1024 × 1024 y una categoría

Si después de publicar no llegan los mensajes:

```bash
curl -X POST "https://graph.facebook.com/v26.0/WABA_ID/subscribed_apps" -H "Authorization: Bearer TOKEN"
```

**10. Que no se duerma.** El plan gratis de Render duerme el servicio a los 15
minutos y el primer mensaje esperaría un minuto o más. En cron-job.org (gratis):
un pedido a `https://farmacia-san-karlos-api.onrender.com/salud` cada 10 minutos,
de 7:45 a.m. a 7:15 p.m., hora de Honduras. Son unas 345 horas de las 750 gratis
de Render. Fuera de ese horario el bot contesta igual, solo que tarda más. Si Render
un día deja de permitirlo, el bot sigue funcionando con esa demora.

**11. Mandar a la gente al bot.** Hasta acá, nadie lo conoce. Cuando funcione:

- En Render, `WHATSAPP_NUMERO`: el número del bot con el 504 (`504XXXXXXXX`). Después,
  "Publicar cambios" en el panel: los botones de WhatsApp de todo el sitio pasan al
  bot, sin tocar código. Las llamadas y Google siguen con el 3282-8249, que también
  es adonde el bot le pasa los pedidos. Los mensajes que arma el catálogo el bot ya
  los entiende.
- En cron-job.org, una tarea más: la URL del *deploy hook* de Vercel (la de
  `VERCEL_DEPLOY_HOOK` en Render), el día 1 de cada mes a las 12:10 a.m., hora de
  Honduras. Es la que devuelve los botones al bot cada mes (ver "El cupo"). Esa URL
  es como una contraseña: quien la tenga puede compilar el sitio.
- En el WhatsApp Business del 3282-8249, el mensaje de bienvenida puede decir que
  para precios y pedidos escriban al otro número. Eso es gratis y no lleva código.

## El cupo

Desde octubre de 2026, Meta regala 1.000 mensajes por número y por mes; los cuenta
cuando los manda el bot, no cuando los manda el cliente. Un pedido de un producto
gasta unos 7, así que son unos 140 pedidos al mes, o más si hay consultas sueltas.
El panel muestra cuántos van.

| Mensajes del mes | Qué pasa |
|---|---|
| Hasta 949 | El bot atiende normal. |
| De 950 a 999 | Deja de atender. A cada cliente le manda, una vez al día, un botón al 3282-8249 con lo que llevaba anotado y lo que acaba de preguntar. Y el sitio compila otra vez: sus botones de WhatsApp pasan al 3282-8249, así que quien entra por ahí llega directo a una persona. |
| Desde 1.000 | Meta ya no entrega nada, ni siquiera un aviso: el bot se calla hasta el mes siguiente. Quien le escriba a ese número solo ve la descripción del perfil. |

El día 1 el contador vuelve a cero y el bot atiende solo. Los botones del sitio
vuelven con la tarea del paso 11: sin ella, siguen en la farmacia hasta la próxima
vez que se publique. Cada una de esas compilaciones publica también lo que esté sin
publicar en el panel, igual que "Publicar cambios".

Si no alcanza, se carga una tarjeta en Meta (cerca de US$ 0.0113 por cada mensaje de
más, unos US$ 11 por mil; confirmalo en la tarifa de Meta para Honduras) y se sube
`CUPO_MES` en `src/atencion.js`.

## Lo que hay que saber

- **El cliente puede editar el mensaje** antes de mandarlo, total incluido. Se
  cobra lo que diga a2, no lo que diga el mensaje.
- **Si no toca el botón, el pedido no llega.** El bot no guarda pedidos: al terminar
  borra el nombre y la dirección.
- **El total no incluye el envío**, porque no hay un precio fijo. Tampoco se sabe
  todavía si los precios de a2 traen el ISV: hay que verlo al leer las tablas.
- **No aconseja.** Una pregunta de salud, una foto de receta o un audio van a una
  persona. No es un olvido: es información de salud.
