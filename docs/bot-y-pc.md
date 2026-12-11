# El bot de WhatsApp y el proceso de la PC de la farmacia

Sacado de CLAUDE.md el 11 de diciembre de 2026, tal cual estaba, para que no se cargue en cada sesión. Se lee cuando se toca lo que cuenta. Los "pendientes" que nombra van con la numeración vieja (el 4 de hoy era el 6, el 3 era el 4, el 5 era el 7, el 6 era el 8 y el 7 era el 9).

### El bot (prendido con el número de prueba: `backend/LEEME-bot.md`)

**La prueba piloto** (14 de noviembre de 2026): el bot corre en Render con el
número de prueba de Meta (+1 555 166 9610), y solo le puede escribir quien esté
verificado como destinatario en la app (hoy, el 9239-4205 del usuario). Un pedido
de punta a punta funcionó primero en local (cloudflared) y después en Render.
`WHATSAPP_NUMERO` sigue vacío a propósito: el sitio manda a la farmacia. Lo que se
aprendió, que no estaba en el LEEME:

- La app de Meta es "Asistente Farmacia San Karlos" (id 1455521343359001), en el
  portfolio comercial "Farmacia San Karlos", que se creó ese día (sin verificar).
- **Con la app sin publicar, Meta no entrega al webhook ni los mensajes del
  administrador**: hubo que publicarla (privacidad y borrado de datos en
  `/privacidad`, categoría "Bots de Messenger para empresas", icono de 1024 con
  fondo transparente: con fondo blanco lo rechaza).
- El token de Render es de un usuario del sistema ("Carlos", admin) y no vence.
  Sin asignarle la app y la cuenta de WhatsApp en "Asignar activos", el token no
  sirve. El temporal de la página de pruebas vence a las 24 horas.
- El webhook se configura en Webhooks › Whatsapp Business Account (no en "User"),
  con el campo `messages` suscripto. Cambiar la URL pide escribir otra vez el
  token de verificación.
- En la PC del usuario Windows reserva el puerto 3000: para probar en local,
  `PORT=8787 npm start`.

- **WhatsApp oficial (Cloud API) en un número aparte.** Compartir el 3282-8249
  entre la app y el bot ("coexistencia") solo se puede por una empresa intermediaria
  de Meta. Las librerías no oficiales (whatsapp-web.js, Baileys) son gratis y usarían
  el mismo número, pero van contra las condiciones de WhatsApp: un bloqueo se llevaría
  el número del Perfil de Google y de todo el sitio.
- **WhatsApp y no un formulario en el sitio**, porque en el sitio los precios
  tendrían que llegar al navegador, y eso rompe dos reglas (no publicar precios, no
  llamar a la API desde el navegador). Por WhatsApp los dice de a uno, como los decía
  la farmacia.
- **Costo.** Desde el 1 de octubre de 2026 Meta cobra las respuestas, con 1.000
  gratis por número y por mes; **sin forma de pago no cobra: deja de entregar**. Son
  unos 140 pedidos al mes. `atencion.js` cuenta los mensajes (`mensajes_bot`; se ven
  en el panel). Y 40 por cliente al día, porque otro bot contestándole gastaría el cupo
  en minutos.
- **Cuando se acaba el cupo** (el usuario preguntó si podía redirigir directo a una
  persona). A los 1.000 ya no se puede decir nada desde ese número: Meta no lo entrega.
  Por eso todo pasa antes, a los 950:
  - El bot deja de atender y le manda a cada cliente, una vez al día, un botón al
    3282-8249 con lo anotado y lo que acaba de preguntar (`sinCupo`). Con un aviso por
    mensaje, una sola persona podía gastar 40 de los 50.
  - **El sitio pasa solo a la farmacia**, que es lo único que de verdad lleva directo a
    una persona. `/api/catalogo` trae `whatsapp`, el número del bot o `null`;
    `traer-catalogo.js` lo deja en `src/data/whatsapp-sitio.txt`, `vite.config.js` lo
    sella en `__WHATSAPP_SITIO__` (el HTML y el navegador dicen lo mismo aunque cambie
    mientras se compila) y `NEGOCIO.whatsapp` lo usa, o el teléfono de siempre si está
    vacío. Las llamadas, el JSON-LD y los textos que dicen el número no cambian: el
    3282-8249 siempre contesta. `prerender.js` controla que los botones vayan al número
    de esa compilación: un botón que sigue en el bot sin mensajes no se nota mirando
    el sitio.
  - El primer mensaje desde los 950 pide la compilación (`avisarAlSitio`); si Vercel
    falla, lo intenta con el siguiente. La vuelta al bot, el día 1, la pide una tarea
    de cron-job.org al deploy hook (`LEEME-bot.md`, paso 11). Sin esa tarea se queda en
    la farmacia hasta la próxima publicación, que es la falla segura. Esas compilaciones
    publican también lo que esté sin publicar en el panel.
  - Sin `WHATSAPP_NUMERO` en Render el sitio no le manda a nadie al bot, aunque esté
    prendido: así se prueba antes de abrirlo. Abrirlo no pide tocar código.
  - Queda sin cubrir quien ya tiene guardado el número del bot y le escribe después de
    los 1.000: no recibe nada, y solo ve la descripción del perfil (`LEEME-bot.md`,
    paso 8).
- **Sin IA**: no cuesta nada y no puede inventar, que es la misma regla de las notas.
  Una pregunta de salud, una foto de receta o un audio van a una persona. La lista
  `PREGUNTA_DE_SALUD` no puede coincidir con ningún nombre del catálogo:
  "Gripex Alergia" y "Oxa B 1 Dosis" chocaron con la primera versión, y las atrapó
  la prueba contra el catálogo real (`src/catalogo/buscar.test.js`).
- **La entrega al colaborador es un botón** (`wa.me` con el pedido escrito) que el
  cliente le manda al 3282-8249. Es gratis, llega al WhatsApp de siempre y la
  conversación sigue ahí. Escribirle directo al colaborador pediría una plantilla paga.
  Si el cliente no toca el botón, el pedido no llega. Puede editar el mensaje: se cobra
  lo que diga a2.
- **No guarda pedidos.** `conversaciones` lleva el nombre y la dirección solo mientras
  se arma; se borra al terminar, y lo que quedó a medias, al otro día. El historial está
  en el chat del 3282-8249. `public/privacidad.html` lo dice así (Meta la pide para
  publicar la app): si esto cambia, hay que cambiarla. Su enlace de WhatsApp va siempre
  al 3282-8249: el borrado lo pide una persona.
- **Sin precio también funciona**: "precio por confirmar", y el total avisa lo que falta.
  Un precio en 0 cuenta como sin precio: a2 tiene fichas muertas con todo en 0.
- **Lo posiblemente agotado** se dice igual que en el sitio y se puede pedir igual. Sale
  de `precios.hay`, no de `agotados.txt`.
- **`/salud` ya no toca la base.** Render pregunta ahí todo el tiempo que el servicio
  está despierto: con el servicio despierto todo el día, Neon no se dormiría nunca y a
  0,25 CU gastaría sus 100 horas gratis, y con eso se caerían también las compilaciones.
- Apagado mientras falte una variable: `/webhook/whatsapp` da 404. El servicio es uno
  solo, así que la cola y el "ya vi este mensaje" van en memoria (`shortcut:` en el código).
- Los botones del sitio van al 3282-8249 hasta que se cargue `WHATSAPP_NUMERO`. Lo que
  arman `mensajeProducto` y `mensajeLista` el bot lo entiende por el formato:
  `bot.test.js` usa las funciones de verdad, y también compara el teléfono, el horario y
  la dirección, que Render no puede leer de `negocio.js`.
- Para probarlo de punta a punta sin dejar nada en la base: Meta simulado con un `fetch`
  falso, `pool.query` apuntando a una sola conexión con `begin`, solo los `create table`
  nuevos (el `alter table productos` de `esquema.sql` bloquearía producción) y `rollback`.
  Y un `VERCEL_DEPLOY_HOOK` falso: el de `backend/.env` compilaría producción de verdad.

### El proceso de la PC de la farmacia (8 de noviembre de 2026: escrito, falta instalarlo allá)

Pedido: que cada hora lea a2 y actualice los precios y las unidades, trabajando sobre una
copia para no afectar a2, con un punto de restauración antes. Está en `pc-farmacia/`, en
PowerShell 5.1, que viene con Windows 10 y 11: allá no se instala nada. Lo que recibe el
servidor está en `backend/src/a2.js` (`POST /api/a2`). Cómo se instala:
`pc-farmacia/LEEME.md`. Se escribió desde esta PC, que no tiene a2.

- **El formato** (DBISAM 4) sale de las notas de PyDBISAM: encabezado de 512 bytes, 768
  por campo desde 0x200 y fichas de largo fijo con la marca de borrada adelante. PyDBISAM
  no se usa: se cae entero con un tipo de campo que no conoce (un memo, por ejemplo), su
  chequeo de vacío no anda (pregunta por una tupla, que siempre es verdadera) y pediría
  instalar Python. El lector propio decodifica por el byte bajo del tipo y muestra en
  crudo lo que no conoce. Se comprobó con las tablas reales el 8 de noviembre de 2026
  (`a2 reconocer` en la PC de la farmacia): son DBISAM 4 sin cifrar y las lee todas,
  menos `a2Conversion`, que tiene otro formato y no hace falta.
- **Cómo no molesta a a2**: abre cada `.dat` solo para leer, con `FileShare` ReadWrite y
  Delete (a2 sigue leyendo, escribiendo y renombrando), lo lee dos veces seguidas y sigue
  solo si las dos lecturas dan la misma huella; si no, espera 10 s, y a la tercera saltea
  la pasada. Lee de la copia, en una carpeta temporal que borra. Lo único que podría
  chocar es que a2 abra una tabla en exclusiva (reindexar) en ese mismo instante.
- **Qué campo es cada cosa no se adivina**: `config.json` dice `Tabla.Campo` para el
  nombre, el precio y la existencia, y el campo del código de cada tabla si están en
  tablas distintas. Con varias fichas por código (depósitos), las unidades se suman y el
  precio es el de la primera. Se llena allá con `a2 reconocer` (la estructura de todas las
  tablas, sin datos) y `a2 buscar` (todos los campos de una ficha), mirando un producto
  cuyo precio y unidades se conocen.
- **Lo que dicen las tablas reales** (8 de noviembre de 2026, con `a2 buscar` sobre el
  Acetaminofen ASOL 500mg, código 02084, que a2 muestra a 1.50 con 276 unidades, y la
  Media Spanel, 139.13 con 3):
  - `Sinventario` (2.871 fichas) tiene el código (`FI_CODIGO`) y el nombre
    (`FI_DESCRIPCION`, 40 letras). Ni precio ni unidades.
  - **Las unidades están en `SinvDep`**, una ficha por lote y depósito (`FT_CODIGOPRODUCTO`,
    `FT_EXISTENCIA`): sumadas dan lo que muestra a2 (276). `SFixed.FX_EXISTENCIA` daba 361
    para el mismo producto: no es la existencia de hoy y no se usa. `Sinvlote.FL_EXISTENCIA`
    (BCD) está en 0 en todos los lotes: a2 no la mantiene.
  - **El precio está en `Sinvlote`, un lote por compra y cada uno con su precio**
    (`FL_CODIGO`, `FL_PRECIO` con ISV y `FL_PRECIOSINIMPUESTO`). El Acetaminofen tenía
    un lote viejo a 1.00 y uno nuevo a 1.50: va el de la ficha más nueva
    (`BASE_AUTOINCREMENT` más alto). El "Precio1" que muestra la lista de a2 es el del
    lote más nuevo **sin** ISV; se manda `FL_PRECIO`, con ISV, que es lo que paga el
    cliente (la Media Spanel: 139.13 + 20.87 = 160.00). Las medicinas no llevan ISV y dan
    lo mismo. Un producto sin lote va con precio 0 ("sin precio"), para que sus unidades
    lleguen igual.
  - Un lote de `Sinvlote` y su ficha de `SinvDep` se cruzan por `FL_RANDOM` =
    `FT_LOTEAUTOINCREMENT` (no hace falta: se suman todas).
  - Los datos de a2 están en `C:\a2_Basico_Farmacia_SanKarlos\Empre001\Data` (1,5 GB).
    Hay copias viejas en `C:\Respaldo\a2Basico-PRINCIPAL` (de 2010 a 2024). El respaldo de
    la instalación quedó en `C:\farmacia-a2\respaldo-a2-<fecha>`, y el punto de
    restauración, "a2precioscarlos", lo hizo el usuario a mano (5 GB de tope; el disco
    tenía 44 GB libres).
- **Lo que sale de esa PC**: nombre, precio y unidades. El costo, no. La clave la arma el
  servidor con `normalizar`, que sigue siendo una sola definición. Lo renombrado en el
  panel o en a2 queda en `precios` sin producto, y el registro lo avisa con ejemplos.
- **Cuando a2 y el sitio llaman distinto al mismo producto** (22 de noviembre de 2026):
  `backend/db/alias-a2.js` tiene cada nombre de a2, escrito como clave, con el producto
  del sitio que es, y `filasDeA2` le pone esa clave antes de guardar. No se renombra nada
  y ninguna dirección cambia. Entra al guardar la siguiente lectura que mande la PC (si
  a2 no cambió, la PC no manda: en la práctica, con la primera venta del día). Solo
  pares que son el mismo producto sin duda: un cruce equivocado publica el precio de
  otro. Para ver los que faltan, en la base: los visibles sin renglón en `precios`, y
  los renglones de `precios` sin producto (`precios left join productos … where
  productos.clave is null`), en una transacción `read only`. Lo nuevo de a2 que el
  sitio no tiene se da de alta en `db/altas.js` con un nombre que dé la misma clave: así
  el precio ya está en la base y sale en la primera compilación. Si el dueño renombra en
  el panel un producto del sitio como está en a2, su par deja de usarse solo:
  `recibirDeA2` le pasa a `filasDeA2` los nombres de a2 de la lista que ya tienen
  producto propio, y esos van a su nombre (sin eso, el precio iría al nombre viejo,
  que ya no existe).
- **El servidor** (`guardarDeA2`) escribe en una sola sentencia y solo lo que cambió (`on
  conflict … where (precio, existencia) is distinct from …`). Dos fichas que dan la misma
  clave suman unidades y se quedan con el precio más alto. La PC no manda nada si la
  lectura dio lo mismo que la última vez (`ultimo-envio.txt` guarda una huella), así que
  sin ventas ni Render ni Neon se despiertan. Probado en Neon dentro de un `begin …
  rollback`: inserta, la segunda vez no cambia nada y una unidad menos cambia una fila.
- **La clave** es `A2_CLAVE`, aparte de la del panel. La genera Render; si el servicio no
  la tomó del Blueprint, se crea a mano. Sin ella, `/api/a2` da 404. Comparte con el panel
  el bloqueo de 10 intentos por IP.
- **La tarea**: cada hora de 8:00 a.m. a 8:00 p.m., como SYSTEM (sin ventana encima de a2
  y sin guardar contraseñas), que corre apenas se puede si la PC estaba apagada, con 15
  minutos de tope. Si los datos de a2 están en la red, SYSTEM no los ve y `a2 instalar` no
  instala nada. Antes de todo va `a2 respaldo`: el punto de restauración y una copia de la
  carpeta de datos, porque el punto de restauración no vuelve atrás los datos de a2. Si la
  protección del sistema está apagada, abre la ventana para prenderla; prenderla lo hace
  la persona, no el script.
- **`precios.existencia`** es nueva (`numeric(12,3)`, puede quedar negativa) y de ella sale
  `hay`: la página muestra si hay, no cuántas (ver "El precio y si hay, en la página",
  abajo).
