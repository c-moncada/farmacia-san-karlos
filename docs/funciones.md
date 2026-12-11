# Lo que se agregó para traer clientes (10 de noviembre a 11 de diciembre de 2026)

Sacado de CLAUDE.md el 11 de diciembre de 2026, tal cual estaba, para que no se cargue en cada sesión. Se lee cuando se toca lo que cuenta. Los "pendientes" que nombra van con la numeración vieja (el 4 de hoy era el 6, el 3 era el 4, el 5 era el 7, el 6 era el 8 y el 7 era el 9).

## Para traer más clientes: buscador en la portada, sitemap con fotos y `/domicilio` (10 de noviembre de 2026)

Pedido: "con los tokens que me quedan, todo lo que atraiga más clientes", solo con código (sin publicaciones para redes). Quedaba 7 % del límite semanal: se hizo en dos tandas chicas, cada una publicada apenas pasó las pruebas.

- **Buscador en la vitrina de la portada**: debajo de "¿Qué necesitás hoy?", un formulario de verdad (`htmlDeFormularioBuscar`, en `lista-html.js`, el mismo de la 404) que manda a `/catalogo?q=…`. Funciona sin JavaScript. La columna lleva `min-width:0` (`.vit-cabeza>div`): sin eso, en el teléfono la caja de 560 px se salía de la pantalla.
- **Las fotos propias van en el sitemap** (`<image:image>`, 265 ese día), para Google Imágenes: `paginaDeProducto` devuelve `imagen` y `prerender.js` la escribe. `indexnow.js` busca `<loc>` y no lee `<image:loc>`.
- **"precios" en el título** de cada categoría ("Vitaminas y suplementos: precios en Tegucigalpa, Honduras — …") y de `/catalogo` ("Catálogo y precios de medicamentos en Tegucigalpa, Honduras — …"); sus descripciones dicen "con precio y disponibilidad". En tres meses esas páginas tuvieron 322 impresiones y ningún clic. La descripción de `/catalogo` dice "Más de 2,800 productos": el número exacto, escrito a mano, se quedaba viejo. **El título y la descripción de los productos no se tocaron** (pendiente 6).
- **Novena pregunta** en "Preguntas" y en el `FAQPage`: "¿Tienen Rapibac, corresponsal de Banco de Occidente o recargas?".
- **`/domicilio`**, la página del servicio a domicilio, para la búsqueda "farmacia a domicilio en Tegucigalpa", que la portada solo contestaba en una pregunta. Es texto fijo con la plantilla de las fichas: la arma `paginaDomicilio` (`fichas-html.js`) con los textos de `DOMICILIO` (`negocio.js`), y `renderFichas()` la devuelve en `otras`, que `prerender.js` arma, controla (header, footer, titular, migas, canónica y WhatsApp), escribe y suma al sitemap. Lleva el encabezado de las categorías, los tres pasos en una sola placa con divisiones (el número en el cuadrito de cartulina), las 15 categorías, cuatro preguntas (dos son las de la portada: la receta y los pedidos desde afuera) y la barra de la lista. Sin `FAQPage`. La enlazan el pie de todas las páginas (`Footer.jsx`, con la dirección escrita para que `DOMICILIO` no viaje al navegador), la frase "Llevamos pedidos a domicilio" de cada producto (con su control en `prerender.js`) y el pie de la vitrina. No se ve en `npm run dev`: solo compilada, con `npm run preview`.
  **Solo dice lo ya confirmado**: desde el 28 de noviembre de 2026, el costo en Tegucigalpa (L 90, `NEGOCIO.envio`, con "confirmalo al pedir"). No nombra zonas, tiempos, formas de pago ni el costo a San Pedro Sula, porque la farmacia no los pasó. Cuando el usuario los pase, van en `DOMICILIO`.
- Para sumar otra página de texto: una función como `paginaDomicilio` y su entrada en `otras`.
- **Lo que más pesa para traer clientes y no es código**: las opiniones de Google, el Perfil de Empresa al día y un dominio propio.

## Páginas por necesidad, pedidos desde afuera y "Llamar" (17 de noviembre de 2026)

Pedido: "en términos de código, todo lo que puedas para conseguir más clientes", con el 17 % del límite semanal que quedaba. Se leyó Search Console y Vercel (la novena lectura, en su sección) y se hicieron cuatro cosas, ninguna con un dato inventado:

- **Una página por necesidad de la vitrina**: `/para/diabetes`, `/para/presion-y-corazon`, `/para/ninos-y-bebes`, `/para/gripe-y-alergia`, `/para/dolor-y-fiebre` y `/para/estomago`, con todos los productos del bloque (la vitrina muestra 24 como mucho): 20, 48, 118, 91, 97 y 59 ese día, 433 en total. Las arma `paginasDeNecesidades` (`fichas-html.js`) con `productosPorNecesidad(...).todos`, la misma regla de la vitrina (sin agotados ni controlados, por ventas), en la grilla de las categorías con precio, si hay y "Agregar". Cada caja lleva el `data-tipo` de su categoría (la opción `tipo` de `htmlDeProducto`), y el título no se pega (`.nec-lista`): no hay buscador debajo del cual pegarse. El titular es la `frase` de cada necesidad en `NECESIDADES` ("Medicamentos para la diabetes en Tegucigalpa"); título, descripción y aviso, en `NECESIDAD_PAGINA` (dice que la lista no reemplaza la indicación del médico, y "traé tu receta"). Llevan `OfferCatalog` y migas, el botón de la receta, las otras necesidades y las 15 categorías. Las enlazan el título de cada bloque de la portada y el "Hay N más. Ver los N de …" (antes iba a `/catalogo`). La dirección sale del título (`rutaNecesidad`, `rutas.js`). Para buscar "medicamentos para la presión en Tegucigalpa" no había una página, y así 433 productos quedan a dos clics de la portada, la página más fuerte (posición 3).
- **`/desde-afuera`**, para quien vive en Estados Unidos, España u otro país y pide lo de su familia en Tegucigalpa (de esos dos países sale el 9 % de los clics de Google). Es la misma página que `/domicilio`: las dos las arma `paginaDeServicio` (`fichas-html.js`) con sus textos (`DOMICILIO` y `DESDE_AFUERA`, de la misma forma), y `paginaDomicilio` y `paginaDesdeAfuera` son una línea cada una. **Solo dice lo confirmado**: WhatsApp al +504, la entrega coordinada en Tegucigalpa y solo lempiras. Desde el 28 de noviembre de 2026 dice también el envío en Tegucigalpa (L 90). No dice cómo se paga desde afuera: cuando el usuario lo pase, va en `DESDE_AFUERA`. La enlazan el pie de todas las páginas ("Pedidos desde afuera", debajo de "Servicio a domicilio") y la respuesta de la pregunta de Estados Unidos en la portada y en `/domicilio` (`enlace` en `PREGUNTAS`, que no va al `FAQPage`).
- **"Llamar al 3282-8249"** (`tel:`) en cada producto, al lado de "Cómo llegar" (`FICHAS.productoLlamar`): en el Perfil de Google las llamadas (65) le ganan a los chats (38). Es lo único que cambió en el cuerpo de los productos; el título y la descripción siguen como el 11 de noviembre (ver el pendiente 6).
- **"Lo más buscado"** suma Mentis, Tibonella y Bolaria, los que subieron esa semana.
- `prerender.js`: `ENLACE_INTERNO` revisa también los enlaces a `/para/…` (la portada no puede enlazar a una necesidad sin página), y en las `otras` que traen productos (`cuantos`) cuenta los renglones y que cada uno sea un enlace, como en las categorías. Las escribe con `mkdir`, porque `/para/` es una carpeta. `npm test` prueba las páginas de necesidad con productos inventados (`fichas-html.test.js`).
- `buscar.test.js` esperaba Similac al buscar "leche para bebe" y una crema de afeitar: se ocultaron el 15 de noviembre con los 130 que nunca salieron en Google, y la prueba fallaba por los datos. Ahora espera Nestógeno, y la de afeitar salió.
- El sitemap pasó a 2.780 direcciones (2.755 productos visibles ese día). Publicado el mismo día y revisado en producción con Chrome (`/para/presion-y-corazon` y `/desde-afuera`); `npm run indexnow` respondió 200 con las 2.780.
- **Las enlazan los productos y las categorías** (la segunda tanda del mismo día): cada producto que entra en una necesidad lleva, debajo de "Llamar", "Mirá también:" con el enlace a su página (`FICHAS.productoPara`, `.ficha-para`), también los que no hay, que es cuando más sirven las otras opciones; y cada una de las 15 categorías, "Por necesidad" al pie de la lista (`navDeNecesidades`, `.nec-enlaces`), y `/catalogo`, después de las repisas y antes de los avisos (`htmlDeNecesidades`, el parámetro `pie` de `htmlDeLista`). Para saber las de cada producto con agotados incluidos, la regla de la vitrina pasó a `entra()` (`vitrina-html.js`), que usan `productosPorNecesidad` y `necesidadesPorProducto`. Un controlado no lleva el enlace. Lo prueba `fichas-html.test.js`.
- Para sumar una necesidad, alcanza con su entrada en `NECESIDADES` con su `frase`: la página sale sola.
- **Falta pedir la indexación** de las siete páginas nuevas y de la portada (que las enlaza) en Search Console (Inspección de URLs › Solicitar indexación). El mismo 17 de noviembre, con el permiso del usuario, Search Console contestó "Cuota superada": la cuota diaria ya se había usado. Mientras tanto Google las encuentra por el sitemap y por los enlaces de la portada. El sitemap se volvió a enviar ese mismo día (Sitemaps › `sitemap.xml`, con el permiso del usuario): la fecha de envío pasó al 17 de noviembre, y la última lectura seguía en el 12, con 2.903 páginas descubiertas (la cuenta vieja; la nueva da 2.780).

## Para pedir más fácil: total, cantidades, voz, recordatorio y compartir (22 de noviembre de 2026)

Pedido: "todo lo que puedas en código para atraer clientes", y que también se le propongan
tecnologías o herramientas nuevas para el catálogo (las propuestas van en el chat de ese
día, no acá). Lo que se hizo apunta a que quien ya llegó pida, vuelva y traiga a otro:

- **La lista suma** (ver "La lista de consulta"): cantidades, precio por renglón y total, y
  el mensaje de WhatsApp lleva `- 2 x Nombre` y el renglón "Total según la página: L …".
  El bot lo entiende (`nombresDelSitio` en `backend/src/bot.js` lee el `N x`; un producto
  solo con cantidad entra directo al pedido, sin preguntar cuántos). Ningún nombre del
  catálogo empieza con "N x " (comprobado ese día); si alguno llegara a empezar así, el bot
  lo leería como cantidad. `bot.test.js` prueba el formato con las funciones de verdad.
- **Buscar con la voz** (`dictado.js`): un micrófono en el buscador de `/catalogo`, de cada
  categoría y de la 404, con el reconocimiento de voz del navegador en `es-HN` (Chrome en
  Android, Safari desde iOS 14.5). Lo agrega el JavaScript y solo donde existe (en Firefox
  no aparece); escribe lo dicho en el campo y el buscador hace lo de siempre. El audio lo
  procesa el navegador (en Chrome, los servidores de Google), no la farmacia.
- **"Recordármelo en un mes"** en cada producto (`recordatorio.js`): un evento a las 9:00
  a.m. de Tegucigalpa dentro de 30 días, con el enlace de WhatsApp del producto adentro. En
  iPhone y Mac baja un `.ics` (renglones partidos antes de los 75 bytes); en los demás abre
  Google Calendar con el evento escrito. Sin servidor y sin guardar nada. Viene `hidden` en
  el HTML: sin JavaScript no aparece. `recordatorio.test.js` prueba la fecha, el `.ics` y
  el enlace.
- **"Mandáselo a alguien"** en cada producto: `wa.me/?text=` sin número (WhatsApp abre los
  contactos) con el nombre, el precio y la dirección de la página. Para el que lo paga o la
  familia de afuera. Un controlado va sin el precio, como en Google.
- Los dos van en `.ficha-mas`. Hasta el 28 de noviembre de 2026 iban al pie de todo, y en el
  teléfono no se veían; desde ese día son los accesos de la caja de pedido, debajo de los dos
  botones (ver "La caja de pedido en la página del producto").
- **Seis páginas por necesidad más** (la segunda tanda del mismo día, pedido del usuario:
  "cosas que traigan clientes y que sean gratis"): `/para/planificacion-familiar` (25 ese
  día: pastillas e inyecciones anticonceptivas, condones y pruebas de embarazo),
  `/para/colesterol` (10), `/para/tiroides` (9), `/para/desparasitantes` (12),
  `/para/hongos` (44) y `/para/acne` (5). Son entradas de `NECESIDADES` con `soloPagina:
  true`: tienen su página y salen en "Por necesidad" de cada categoría y en "Mirá también"
  de cada producto, pero **no son bloques de la portada** (`htmlDeVitrina` las salta; la
  portada siguió pesando lo mismo). Van al final de la lista para no mover las seis de la
  vitrina. Se revisó a mano lo que cae en cada una; un lubricante no entra en
  planificación (`excepto`) y la isotretinoína no entra en acné. El sitemap pasó a 2.786.
  `vitrina-html.test.js` las prueba aparte de los seis bloques.
- **El precio por unidad se probó y se sacó el mismo día.** Las cajas de varias ("x 30
  Comp.") llegaron a mostrar "L 8.27 cada comprimido" al lado del precio, dividiendo el
  precio de a2 por la cantidad del nombre. El usuario no sabía si en todas el precio de a2
  es el de la caja entera ("no sé si hay cajas que vendan por unidad") y pidió dejarlas
  como estaban: cada producto muestra solo su precio. La planilla que se armó para
  preguntarlo (`precio-por-unidad-para-revisar.xlsx`, en la raíz, sin versionar: 551
  productos) quedó sin uso. **No volver a ponerlo** sin que la farmacia confirme, caja por
  caja, que el precio de a2 es el de la caja.
- **Se puede instalar como app**: `public/manifest.webmanifest` (nombre, ícono, inicio en
  la portada, atajos al catálogo y al domicilio) e `icono-192.png` / `icono-512.png` (la
  copa del favicon al 62 % sobre blanco, para que entre en la zona segura de un ícono
  "maskable"; se generaron con el Chrome de `redes/reels/`). Enlazado en `index.html`,
  `catalogo.html` y `ficha.html`. En la página de un producto, cuando Chrome ofrece
  instalarla (`beforeinstallprompt`, en Android), aparece "Instalar la app" en la fila de
  "Mandáselo a alguien" (`ofrecerInstalar`, `main-ficha.jsx`). En el iPhone se instala
  desde Compartir › Agregar a inicio. El único service worker es el del aviso automático
  ("Avisame cuando llegue", abajo), que no guarda páginas: uno que las guarde podría
  mostrar precios viejos, y Chrome ya no lo exige para instalar. **No se probó en un
  teléfono**: el visor de la app no ofrece instalar.
- **"Lo buscan y no lo tienen"** (hecho el mismo día): `lo-buscan-y-no-lo-tienen.xlsx` (en
  la raíz, sin versionar), los 72 productos agotados que más salieron en Google (13 veces
  o más en 90 días hasta el 20 de noviembre; 153 salieron al menos una vez), con una
  columna para que el dueño marque si los vuelve a pedir. Arriba: Kemicol Shampoo (174),
  Ulticlox suspensión (114), Traxil (103), Calcigenol Doble (75) y Mentis (71, con 8 clics
  en la posición 3). Se leyó con Claude in Chrome, sin bajar archivos (lo pidió el
  usuario): la tabla de páginas de Search Console filtrada por `*/producto/` y ordenada
  por impresiones trae las 1.000 filas en el DOM; el texto de cada fila no siempre viene
  separado por tabuladores, así que se lee celda por celda (`td`), y el cruce con los
  agotados se hizo en la misma página para no traer las 1.000 filas.
- **Google Merchant Center: Honduras no está habilitado.** Con el permiso del usuario ("Sí,
  creala") se empezó a crear la cuenta desde su Chrome, y con "Honduras" como país Google
  avisó "Es posible que no esté permitido agregar productos a Google en tu región". No se
  terminó de crear (una cuenta sin productos no sirve, y poner otro país sería mentir).
  Quedó lista la lista de productos que pediría (`src/catalogo/merchant.js`, que
  `prerender.js` escribe en `dist/merchant/productos.tsv`: lo que no es medicamento, con
  foto propia y con precio y dato de a2; 46 ese día; `merchant.test.js`), sin uso hasta
  que Google habilite Honduras. Los productos igual salen con su precio en la Búsqueda por
  el marcado `Product` de cada página.
- **"Avisame cuando llegue"**: en las 323 páginas de producto que no hay (a2 en 0 o
  "posiblemente agotado"), una pastilla más en `.ficha-mas`, primera, que abre WhatsApp a la
  farmacia con "¿Me avisan cuando les llegue …?" (`mensajeAvisame`). Avisa una persona: es
  la versión que funciona en todo teléfono y la que queda escrita en el HTML.
  **El aviso automático** (el mismo día, a pedido del usuario: "Sí, hacela"): donde el
  navegador recibe notificaciones (Chrome y Samsung en Android, Chrome, Edge y Firefox en la
  computadora; en el iPhone solo con la página instalada), `src/catalogo/avisos.js` cambia
  ese enlace por un botón con una campana. Al tocarlo: pide el permiso, pide la clave
  pública a `GET /api/avisos`, registra `public/sw.js`, suscribe el navegador y manda la
  suscripción con el nombre del producto a `POST /api/avisos`; el botón dice "Listo: te
  avisamos en este teléfono cuando llegue". Si algo falla (sin permiso, sin red, Render
  dormido más de 90 s), vuelve el enlace de WhatsApp con "Pedí el aviso por WhatsApp"; con
  el permiso ya negado, el enlace ni se cambia. **Solo en los que a2 da en 0** (`hay ===
  false`, la clase `ficha-avisame`): un "posiblemente agotado" sin dato de a2 nunca va a
  llegar por a2, así que ahí queda el enlace de WhatsApp.
  - **El servidor** (`backend/src/avisos.js`, tabla `avisos`): guarda la suscripción solo
    para un producto visible, hasta 30 por teléfono, y borra las de más de 90 días. Cuando
    la PC de la farmacia manda que un producto visible pasó a haber (`llegaron`, en
    `guardarDeA2`), `/api/a2` borra sus avisos y manda cada uno una vez: "Ya llegó", "<el
    producto> ya está en Farmacia San Karlos. Tocá para ver el precio y pedirlo.", y al
    tocarla se abre la página del producto. La respuesta de `/api/a2` dice cuántos
    (`avisados`).
  - **En el panel**, la pestaña "Esperan aviso (N)" lista los productos que la gente
    espera, cuántas personas y desde cuándo, con el enlace a la página
    (`GET /api/admin/avisos`, `esperanAviso` en `avisos.js`): es lo que conviene volver
    a pedir al proveedor, al día y sin armar una planilla. Solo nombres y cuentas, nada
    de quién.
  - **Web Push sin dependencias** (`backend/src/push.js`, `node:crypto`): el cifrado
    aes128gcm (RFC 8291) y la firma VAPID (RFC 8292). Solo se le manda a los servicios de
    los navegadores (`fcm.googleapis.com`, `push.services.mozilla.com`, `push.apple.com`,
    `notify.windows.com`): el servidor hace un POST a la dirección que trae la
    suscripción, y no puede ser una cualquiera.
  - **La clave no la escribió nadie**: Render genera `VAPID_PRIVADA` (`generateValue` en
    `render.yaml`) y de ahí salen la privada (su SHA-256) y la pública. Si se borra o se
    cambia, las suscripciones guardadas dejan de servir (hay que volver a pedir el aviso).
    Sin ella, `/api/avisos` da 404 y el botón vuelve al enlace.
  - **CORS**: `/api/avisos` solo acepta pedidos de `https://farmacia-san-karlos.vercel.app`.
    En `npm run preview` el botón aparece, pero al tocarlo vuelve al enlace de WhatsApp. Si
    un día hay dominio propio, se suma ahí.
  - **El service worker** solo muestra la notificación y abre la página al tocarla: no
    tiene `fetch`, así que no se mete en ninguna carga del sitio, y no guarda páginas (un
    caché mostraría precios viejos). Se registra recién al tocar el botón.
  - **Probado** con Chrome sin ventana y puppeteer: una suscripción de verdad en FCM, el
    aviso cifrado por `push.js` con una clave de prueba (FCM contestó 201 y el service
    worker lo mostró con las tildes bien), y el botón sobre la página compilada con la API
    reemplazada por respuestas falsas: con permiso, con el servidor fallando y con el
    permiso negado. **No se probó en un teléfono de verdad** ni contra la base: el primer
    aviso real va a ser el de un producto que vuelva a haber.
  - `public/privacidad.html` dice qué se guarda (la dirección que da el navegador, no el
    número ni el nombre), cuándo se borra y cómo cancelarlo.
- **Waze**: el 22 de noviembre la farmacia no figuraba (buscarla deja un pin suelto en la
  Av. Gutemberg); se agrega desde la app, en el lugar, y lo aprueba un editor de Waze.
- **"Ahora estamos cerrados…"**: en la página de un producto, si la farmacia está cerrada
  en ese momento (hora de Tegucigalpa), un renglón debajo de los botones dice cuándo
  contestan ("te contestamos mañana desde las 8:00 a.m."). Lo pone `avisarSiCerrado`
  (`main-ficha.jsx`) con `estadoTienda()`, la misma cuenta del "Abierto ahora", que se
  exportó de `useEstadoTienda.js` para usarla fuera de React. No está en el HTML (depende
  de la hora de quien mira). **No sabe de feriados**, como el resto del sitio (pendiente 9).
- **"Mismo componente: metformina 850 mg"** (`equivalentes.js`): en la página de un
  medicamento, una repisa con las otras marcas, genéricos y presentaciones del catálogo con
  el mismo principio activo, la misma dosis y la misma forma, de la más barata a la más
  cara, antes de "Más en …". Es lo que promete la descripción del Perfil ("siempre te
  mostramos la opción genérica equivalente"). El 22 de noviembre de 2026 salió en **120
  páginas** (49 grupos): metformina 850 (L 3 la tableta suelta contra L 248-262 la caja),
  Anuar-T contra Flucand-T (L 592 y L 172, la misma combinación), sildenafil, fluconazol…
  - **La regla es estricta, a propósito** (información de salud): el mismo conjunto de
    principios activos (`ACTIVOS`, ~200, con sinónimos: acetaminofén y paracetamol), la
    misma dosis (del nombre, o del primer renglón de la nota; "por ml" es concentración;
    el peso del envase, de 5 g para arriba, no cuenta; desde el 5 de diciembre de 2026,
    si el nombre y la nota dan los mismos números con otra unidad, como "Eutirox 100mg" y
    "100 microgramos", manda la nota), la misma categoría (la forma) y
    liberación prolongada solo con prolongada. No entran: "Otros productos", "Vitaminas y
    suplementos", los controlados, los que no tienen dosis y los que tienen un solo
    principio activo reconocido pero señas de llevar algo más (`MEZCLA`: "+", "/", "con",
    "plus", vitaminas, cafeína…). En las combinaciones el título dice "en la misma dosis",
    sin números: el orden de las dosis no se sabe.
  - Lo que se cayó al revisarlo con el catálogo real, y por eso está la regla: la
    simeticona sola junto a Muvett S (trimebutina y simeticona), el ácido fólico junto a dos
    con hierro, el Panadol Niño de 80 mg junto al acetaminofén de 500, los tubos de 30 g
    leídos como "30000 mg", y la Gentamicina A-160 ("80 mg por ml") junto a un vial de 80 mg.
  - El aviso al pie: "Antes de cambiar de marca, preguntanos o consultá con tu médico."
  - Usa los estilos de la repisa de vecinos (`ficha-vecinos ficha-equivalentes`); por eso
    `mostrarVecinosCercanos` (`main-ficha.jsx`) busca `.ficha-vecinos:not(.ficha-equivalentes)`.
  - `equivalentes.test.js` prueba, con productos inventados, lo que junta y todo lo que no.
    Para sumar un principio activo, un renglón en `ACTIVOS`; conviene volver a mirar los
    grupos con el catálogo real antes de publicar.
- Probado el mismo día en el build local (375 px): la lista con cantidad 2 da "L 220.00" y
  el mensaje correcto, el foco se queda en el "+", la barra no desborda, la lista pasa de una
  página a otra con su total y el micrófono aparece. **No se probó** el dictado de verdad ni
  el `.ics` en un iPhone.

## La caja de pedido en la página del producto (28 de noviembre de 2026)

Pedido: que "Mandáselo a alguien", "Recordármelo" e "Instalar la app" aparecieran arriba
"porque en móvil no aparecen", con "un balance… para que siempre se muestre toda", y "siempre
se debe de mostrar la descripción del producto también".

- **La caja** (`.ficha-acciones`): una placa con los dos botones y, debajo de una línea, los
  accesos (`.ficha-mas`): cuadros iguales con el icono arriba (el aviso, mandárselo, el
  recordatorio, instalar). Con cuatro, en el teléfono el cuarto ("Instalar") va debajo a lo
  ancho (`:nth-child(4)`); el aviso guardándose o guardado ocupa la fila. El nombre y el precio
  van juntos en `.ficha-cabeza`, y la descripción (nota o texto de siempre) justo después de la caja.
- **En el teléfono la foto va al lado del nombre** (`clamp(108px,34vw,160px)`; sin foto, el
  icono de 88), no a todo el ancho: así no entraba todo. `.ficha-texto` va con
  `display:contents`, así que ahí adentro los márgenes no se pliegan. Los botones van a media
  fila: "Preguntar" (" por WhatsApp" en `.ficha-resto`, solo para el lector de pantalla) y
  "Agregar". Las migas, en un renglón con "…". "Ahora estamos cerrados…" va antes del horario.
- Medido con puppeteer, de noche, en 360×660 y 390×664: los accesos terminan entre 403 y 526 px y
  la descripción empieza entre 441 y 564 (de 4 a 9 renglones a la vista), también con foto,
  nota, "No disponible" y cuatro accesos. En 320×568 no entra todo. **No se probó en un teléfono.**

## Más caminos hasta los productos (1 de diciembre de 2026)

Pedido: "hasta que no llegues al limite de 5 horas no pares de hacer mejoras en el código que
atraigan mas clientes". Cada cambio se publicó apenas pasó las pruebas y la compilación:

- **Cinco necesidades más** con página y sin bloque en la portada (`soloPagina`):
  `/para/ojos` (35 ese día), `/para/antibioticos` (59), `/para/embarazo-y-lactancia` (15),
  `/para/hemorroides-y-varices` (13) y `/para/piojos-y-sarna` (5). Revisadas a mano contra el
  catálogo: el spray nasal de nafazolina no es de los ojos (`excepto`) y Bencobal, un complejo B,
  no es prenatal. Llevan el "traé tu receta" de todas. `vitrina-html.test.js` las prueba.
- **`/genericos`**: todas las repisas de "Mismo componente" (`equivalentes.js`, con su regla
  estricta) en una página, por orden alfabético del componente: 49 grupos y 120 medicamentos ese
  día. `gruposDeEquivalentes` es la cuenta que usan la página y la repisa de cada producto. La
  liberación prolongada va en el título ("diclofenaco 75 mg, de liberación prolongada"), también
  en esa repisa; si el mismo título cae en dos formas, la página le suma la categoría. La enlazan
  el pie de "Mismo componente" en cada producto, el footer ("Genéricos y otras marcas") y la
  pregunta de genéricos de la portada (`enlace`); `ENLACE_INTERNO` de `prerender.js` la revisa.
- **`/llms.txt`** (`src/catalogo/llms.js`, lo escribe `prerender.js`): el resumen para los
  buscadores con IA en el formato de llmstxt.org, con la dirección, el horario, el teléfono, el
  domicilio, los pagos, las páginas, las necesidades, las categorías y las preguntas (las que
  vencieron, no). Lighthouse lo daba por faltante. Vercel lo sirve en UTF-8; `vite preview` no, y
  ahí las tildes se ven mal.
- **El buscador lleva a la necesidad.** "diabetes", "azúcar", "colesterol", "lombrices",
  "hongos", "antibiótico", "genéricos"… daban cero, y otras engañaban: "presión" traía una pinza
  de cejas y "sarna" se corregía a Sartax, un medicamento para la presión. Cada necesidad tiene
  sus `claves` (normalizadas) y GENERICOS las suyas; `/catalogo` y cada categoría traen, debajo
  del contador, la lista de enlaces escrita y escondida (`htmlDeSugerencias`), y `buscar.js`
  muestra el que nombra lo escrito: "Te puede servir: Medicamentos para la diabetes". Con una
  sugerencia a la vista no se corrige la palabra, y esas palabras se sumaron a `SIN_CORREGIR`
  (`backend/src/busqueda.js`), que usa también el bot. Lleva a la página de una clase de
  medicamentos, no recomienda uno: "infección" no lleva a los antibióticos, a propósito.
- **La portada enlaza las once `soloPagina`** en "Por necesidad", al pie de la vitrina, entre
  "Lo más buscado" y las categorías. Antes no enlazaba ninguna.
- **JSON-LD**: `specialOpeningHoursSpecification` con el 24, 25 y 31 de diciembre y el 1 de enero
  (`horario.especiales`, provisional como la pregunta de fin de año), solo los que no pasaron
  (`__HOY__`). Lo mismo que el horario especial del Perfil de Google.
- **Footer**: "Dejanos tu opinión" (`NEGOCIO.resenas`) en todas las páginas.
- **La foto del hero se ve apenas baja.** `.foto.sin-foto img{opacity:0}` la escondía hasta que
  React la marcaba cargada: en un teléfono lento la foto ya bajada seguía invisible esperando al
  JavaScript. Ahora se esconden solo las `loading="lazy"`. Medido en la compilación local con
  Slow 4G y el procesador ×4 (chrome-devtools): el LCP de la portada pasó de 2,57 s a 1,89 s (la
  espera después de bajar la foto, de 785 a 101 ms) y el CLS sigue en 0. La página de un producto
  da 2,0 s; lo que la frena es la hoja de estilos, y de noche el aviso "Ahora estamos cerrados…"
  corre lo de abajo (CLS 0,05, dentro de lo bueno).
- **"Mandale la lista a alguien"**, debajo del total de la lista de consulta: WhatsApp sin número
  (elige el contacto) con los productos, el total, el +504 3282-8249 y `/catalogo`
  (`mensajeListaCompartida`). Para quien la paga o la retira. `mensajeLista`, el que lee el bot,
  no cambió: lo prueba `negocio.test.js`.
- **En cada página de categoría**, por ventas con lo que no hay al final (`faltaEnFicha`): siguen
  en la página, pero la primera pantalla muestra lo que se puede pedir hoy. `/catalogo` no cambia:
  su `data-orden` cuenta con el orden de ventas adentro de cada categoría.
- **Lo que hay, primero.** Al buscar, entre igual de parecidos, lo que hay va antes que lo "No
  disponible" o "Posiblemente agotado" (`falta`, de `data-nohay`/`data-agotado`); en "Mismo
  componente" y `/genericos`, primero las que hay, de la más barata a la más cara.
- **Cómo se dice acá.** Daban cero teniendo el producto: "pañitos" (y "pañitos húmedos", "toallas
  húmedas": las Toallitas), "tiritas", "electrolitos", "pañuelos", "mamila", "leche de magnesia",
  "gotas para los ojos" y "para el oído", "lágrimas artificiales", "crema humectante", "crema para
  bebé" (Baby), "repelente de mosquitos", "zancudos" y "leche Nan" (`SINONIMOS` y `FRASES` en
  `backend/src/busqueda.js`; los prueba `buscar.test.js`). Siguen en cero porque no están en el
  catálogo: alcohol en gel, tensiómetro, muletas, sal de frutas.
- **Correcciones peligrosas, bloqueadas** (`SIN_CORREGIR`): "flujo" iba a fluconazol, "canas" a
  Canesten, "covid" a Povidine, "zika" a Cikalma, "cólico" a ácido fólico, "lancetas" a
  Lanzogastric, "depresión" y "erección" a una pinza de cejas, "riñón" a Rinotapp. Para buscar
  más: correr el corrector con una lista de síntomas y mirar a qué producto caen. Las que caen en
  un producto que se llama así ("menopausia" → Menopause Care, "cicatriz" → Cicatricure) quedan.
- **`/para/botica`** (33 productos): creolina, agua destilada, perlas de éter, bórax, alumbre,
  azufre, glicerina, alcanfor… La portada salía en Google para "dónde comprar creolina" (y agua
  destilada, perlas de éter, alcohol isopropílico, bórax, amoníaco) y no había una página que los
  juntara. Lleva `soloNombre`: la regla mira solo el nombre, porque por la composición entraban
  Alka-Seltzer (bicarbonato), Vick (alcanfor) y cremas con vaselina.
- **Cada producto** enlaza a `/desde-afuera` ("¿Vivís fuera de Honduras?"), al lado de "Llamar".
- **Una pregunta más en la portada** (y en el `FAQPage`): "¿Puedo ver los precios antes de
  pedir?", con el enlace al catálogo. Son 12.
- **`/para/adulto-mayor`** (21): pañales de adulto, Ensure y Glucerna, Centrum Silver, Corega y
  Fixodent, bastón, rodilleras, tobilleras, muñequeras y el pastillero. `soloNombre`, porque
  "Adulto" solo es la presentación de Gripex, Tosan o Afrin. Lo que se compra para los papás,
  también desde afuera.
- **`/para/relajantes-musculares`** (6): metocarbamol, tiocolchicósido, Conflexil Plus, Delorflex
  y Espadol. Poco, pero "relajante muscular" daba cero. Con eso son 19 necesidades con página.
- **"Lo que más se pide"** (`htmlDeMasPedidos`, en `fichas-html.js`): los 12 más vendidos que hay,
  sin controlados, en `/domicilio`, `/desde-afuera` y la 404, con "Agregar" y la barra de la
  lista. Quien llega a esas páginas desde Google puede armar el pedido sin ir al catálogo.
  `prerender.js` cuenta esas cajas (`cuantos`).
- **Al compartir una página por necesidad o de categoría**, el `og:image` es la foto propia de su
  producto más vendido que la tiene, no la fachada.
- **"Lo más buscado"** suma creolina, agua destilada, perlas de éter, alcohol isopropílico, bórax
  y piedra de alumbre (`MAS_BUSCADOS`): la portada salía para "dónde comprar" cada uno.
- **"Genéricos"** va al final de cada fila "Por necesidad" (`navDeNecesidades` y la de la
  portada): `/catalogo`, las categorías, las necesidades y la vitrina.
- **El producto que no hay** lleva, debajo de los botones, el de mismo componente y dosis que sí
  hay ("Con el mismo componente y la misma dosis, sí hay: Sildenafil Finlay… (L 42.00). Antes de
  cambiar de marca, preguntanos."), el primero de su repisa de equivalentes. Eran 13 de 328 ese
  día (Viagra, Diflucan, Glisulin, Antal…); lo prueba `fichas-html.test.js`.
- **Más principios activos en `ACTIVOS`** (`equivalentes.js`): sucralfato, fosfomicina,
  rupatadina, diosmina, hesperidina, otilonio, flunarizina, betahistina, ácido acetilsalicílico,
  tiocolchicósido, ciprofibrato, pancreatina, dobesilato de calcio, subsalicilato de bismuto,
  bromfeniramina, y la butilescopolamina como otro nombre de la hioscina; el bicarbonato y el
  ácido cítrico para que Alka-Seltzer no se junte con una aspirina sola. De 49 a 56 grupos, sin
  que cambiara ninguno de antes: Andilisyn con Buscapina, Bolaria con Betaserc y la MK, Dovec con
  Doxium, Sucrassyl con Sucramal. **Afuera a propósito** los hormonales (anticonceptivos,
  medroxiprogesterona) y los psiquiátricos (quetiapina…): ahí un equivalente mal leído es más
  delicado. Para buscar más: las palabras con terminación de fármaco de las notas que aparecen
  en dos o más productos y no están en `ACTIVOS`, y comparar los grupos antes y después.
- **El buscador también busca por el principio activo** que dice la nota (el primer renglón, la
  composición aprobada): cada producto de `/catalogo` y de las categorías cuya nota nombra uno de
  `ACTIVOS` que su nombre no dice lleva `data-a` (`activosDe`, en `activos.js`), y `buscar.js` lo
  suma a su clave. "fluconazol" trae Diflucan, CanesOral y Baten; "sildenafil", Viagra; "hioscina",
  Buscapina y Andilisyn. 351 productos ese día, 12 KB más en `/catalogo`. El `textContent` sigue
  siendo el nombre solo. Lleva el nombre principal del activo, no sus otros nombres:
  "butilhioscina" no encuentra Buscapina. `ACTIVOS` se mudó de `equivalentes.js` a `activos.js`
  para que `lista-html.js` lo use sin importar `equivalentes.js` (que importa `vitrina-html.js`,
  que importa `lista-html.js`).
- **2 de diciembre de 2026, a la mañana**: `activosDe` devuelve todos los nombres del componente
  (`ACTIVOS` guarda `nombres`), así "butilhioscina" encuentra Buscapina. Esa mañana la API de
  Render no despertó en los tres intentos de 2 minutos de `traer-catalogo.js` (Neon contestaba
  bien y Render no tenía incidentes); a los minutos despertó en 44 s. Una compilación que cae por
  eso deja en línea la versión anterior: se vuelve a compilar y listo.
- **3 de diciembre de 2026**: `activosDe` también reconoce ~110 componentes que solo sirven para buscar
  (`SOLO_BUSCADOR` en `activos.js`: clonazepam, ebastina, levodopa, estradiol, zinc…), sacados de las
  palabras del primer renglón de las notas. No entran en `ACTIVOS`, así que "Mismo componente" y
  `/componente/…` no cambian. De 798 productos con nota, 460 llevan `data-a` (eran 357); el resto dice el
  componente en el nombre o no es un medicamento. **Un producto sin nota solo se encuentra por su nombre**:
  el componente sale de la nota aprobada, no se adivina.
- **6 de diciembre de 2026, al armar el lote 18 de notas**: la **tobramicina** entra en `ACTIVOS`. Sin
  ella, Tobradex, Todex y Trazidex (tobramicina con dexametasona) se juntaban como "dexametasona 0,1 % +
  0,3 %", porque una combinación de la que se reconoce un solo componente pasa por ese componente solo.
  Al sumar notas de combinaciones, cada componente tiene que estar en `ACTIVOS`, o la nota tiene que
  decir "con" ("nafazolina 0,1 % con pirilamina"). "Ciprofloxacino" y "moxifloxacino" pasan a ser otros
  nombres de la ciprofloxacina y la moxifloxacina: Ciproxina (su nota dice "ciprofloxacino") se junta
  con la Ciprofloxacina ASOL de 500 mg y entra en Antibióticos, que suma también ofloxacina,
  moxifloxacina y tobramicina. **"Ojos"** reconoce "Ofteno" (la línea de Laboratorios Sophia) y "para los
  ojos" (como lo dicen las notas): entraron 3A Ofteno, Krytantek, Trazidex, Hidroclor ungüento y Ojo de
  Águila, que el nombre no dice colirio. **"Dolor y fiebre" deja afuera las gotas para los ojos**: el
  diclofenaco de 3A Ofteno es para después de una operación de cataratas. Entran también en `ACTIVOS`
  la olopatadina y la brimonidina (con las notas del lote, Alfer Nol se junta con Patanol y Agglad con
  Brimopress), y el timolol y la dorzolamida, que no arman grupo pero hacen falta para que Krytantek
  (dorzolamida, timolol y brimonidina) no pase por brimonidina sola. El buscador suma los componentes de
  los otros colirios (latanoprost, azelastina, nepafenaco, fluorometolona, tetrizolina, hipromelosa,
  metilcelulosa), la antipirina de las gotas para el oído y la ofloxacina, el verapamilo, el disulfiram,
  el peróxido de benzoilo, la ciclobenzaprina, la glucosamina y el acexamato. Lo prueban `equivalentes.test.js` y
  `vitrina-html.test.js`. **El "con" de `MEZCLA` se dejó como está**: saca a 16 productos de un solo
  componente, casi todos mezclas de verdad ("con lanolina") o el envase ("con jeringa"); los que se
  juntarían bien (Irbesartan ASOL con Pressar 300, dos Panadol) no pagan una regla más fina en algo de
  salud. Esas notas se corrigen en el panel.
- **Marcas de afuera → su genérico** (`SINONIMOS`): Motrin, Prilosec, Losec, Glucophage, Lipitor,
  Zithromax, Flagyl, Keflex, Singulair, Cialis, Celebrex, Arcoxia, Mobic, Epamin, Zyloprim,
  Mycostatin, Zoloft, Prozac y Lexapro llevan a los productos con ese principio activo (el mismo
  componente, no una clase). "Zithromax" se corregía a Citrolax, un laxante, y "Epamin" a
  heparina. Una pasada del corrector con todos los `ACTIVOS` que no están en ningún nombre no
  encontró otra corrección peligrosa.
- **Las categorías también se sugieren** (`CLAVES_CATEGORIAS`, en `negocio.js`): "vitaminas",
  "suplementos", "cosméticos", "maquillaje", "piel", "botiquín", "inyecciones", "íntimo" e
  "higiene" muestran "Te puede servir: Vitaminas y suplementos (47)". "vitaminas" traía 10 de 47:
  Centrum o Ensure no lo dicen en el nombre. Por el nombre exacto de la categoría, que viene de la
  base: si se renombra, la entrada deja de usarse sola.
- **max-image-preview:large** en el `<head>` de los tres HTML: Google puede mostrar la foto grande
  en los resultados y en Discover. La 404 conserva su `noindex` (Google junta las dos).
- **"¿Buscás otro producto?"** (`htmlDeBuscarOtro`) también al pie de cada necesidad y de
  `/genericos`, no solo en cada producto.
- **Las flechas de las repisas, solo con mouse** (`estantes.js`): en el teléfono no se ven, pero el
  código las creaba y medía cada repisa al cargar, y eso obligaba a calcular la página entera
  (200 a 280 ms con el procesador ×4, en `/catalogo`). Ahora no corre sin `(hover: hover) and
  (pointer: fine)`, la misma condición del CSS.
- **Lighthouse en el teléfono** (local, ese día): la portada, `/para/botica`, `/domicilio` y un
  producto dan 100 en accesibilidad, SEO y navegación por agentes, y 96 en buenas prácticas por el
  script de Analytics, que en local da 404.
- **Indexación** (2 de diciembre de 2026): `/genericos` y las ocho `/para/` nuevas ya estaban en
  Google sin pedirlo: las rastreó esa madrugada, por el sitemap y por la portada. Bing las tiene
  por IndexNow (200, 2.835 direcciones). Claude in Chrome no estaba conectado esa noche: la lectura
  de Search Console se hizo el 2 (la decimocuarta).

## Heridas y quemaduras (11 de diciembre de 2026)

Pedido: "todo lo posible para en código atraer nuevos clientes". En diciembre y enero crecen las quemaduras por pólvora, y buscar "quemadura" en el sitio daba cero (está en `SIN_CORREGIR`). Entró `/para/heridas-y-quemaduras` (`soloPagina`, 21 productos ese día): sulfadiazina de plata (Cori, Sulfaplata, Dermazin; no las tabletas de sulfadiazina), Recoverón en ungüento (el granulado no), Neobol, Neo-Epitel, Tresbiot, Septidex, Sufrexal, Microdacyn, Povidine (el bucal no), agua oxigenada, Mertiolate y el gel de zábila. Sus `claves` (quemadura, pólvora, herida, cortada, raspón, antiséptico) hacen que el buscador la sugiera. Revisada a mano contra el catálogo; la prueban `vitrina-html.test.js` y `buscar.test.js`. **Para compilar desde una sesión en la nube** hace falta el entorno "farmacia-san-karlos" (permite `farmacia-san-karlos-api.onrender.com`) y `NODE_USE_ENV_PROXY=1`: el `fetch` de Node no usa el proxy solo.

## Una página por principio activo (2 de diciembre de 2026)

Pedido: "necesito que sigas haciendo cambios en el código que traigan más clientes" (y, después
de una pausa, "termina lo que no terminaste"). En la decimocuarta lectura de Search Console se
buscaba mucho el nombre genérico con el precio ("metformina 850 precio en honduras",
"atorvastatina 40 mg precio honduras", "pregabalina precio en honduras"), y para eso solo estaba
la página de cada marca.

- **78 páginas `/componente/…`** (`/componente/metformina`, `/componente/acetaminofen`…), una por
  principio activo de `ACTIVOS`: todo lo del catálogo que lo lleva, solo o combinado, en
  cualquier dosis y forma, lo que hay primero y, entre eso, por ventas. Las arma
  `paginasDeComponentes` (`fichas-html.js`) con `productosPorComponente` (`equivalentes.js`); la
  dirección sale de `rutaComponente` (`rutas.js`) y los textos de `COMPONENTES` y
  `mensajeComponente` (`negocio.js`). La más grande ese día, acetaminofén, con 35 productos; las
  más chicas, 3.
- **La regla** es la de la vitrina (`claveDe`: el nombre y el primer renglón de la nota), no la
  de "Mismo componente": dice qué llevan, no que sean equivalentes. Afuera: los controlados
  (`NO_EN_VITRINA`), los anticonceptivos y hormonales (`HORMONAL`: el Perla, con sus tabletas de
  hierro, caía entre los suplementos de hierro), los que solo acompañan a otro (`ACOMPANANTES`:
  cafeína, bicarbonato, ácido cítrico, tiamina, piridoxina, hesperidina y ácido clavulánico) y
  los que tienen menos de tres productos (`MINIMO_POR_COMPONENTE`: la página diría lo mismo que la
  del producto). Losartán no tiene: el catálogo tiene dos.
- **Cada página**: el titular "Metformina en Tegucigalpa", las migas Inicio › Genéricos, un texto
  con cuántos productos, sus otros nombres ("acetaminofén (paracetamol)", "hioscina
  (butilhioscina, butilescopolamina)"), "desde" el precio más bajo de lo que hay y el aviso de no
  cambiar de marca ni de dosis sin preguntar; WhatsApp y "Ver los genéricos"; la grilla de las
  necesidades (`nec-lista`), cada caja con el color de su categoría; "Por necesidad", las
  categorías y "¿Buscás otro producto?". El título es "Metformina: precios en Tegucigalpa,
  Honduras — …", el JSON-LD lleva `OfferCatalog` y migas, y al compartirla sale la foto propia del
  primero que la tiene. Pesan de 15 a 26 KB.
- **Las enlazan** cada producto que lleva el componente ("Mirá también: Medicamentos para la
  diabetes · Todo con metformina"), el índice "Por componente" al pie de `/genericos` (las 78,
  por orden alfabético) y `/llms.txt` ("## Por componente"). La portada no: serían 78 enlaces
  más. El buscador tampoco las sugiere: buscar "metformina" ya trae todos sus productos.
- `prerender.js` las controla como a las demás `otras` (header, footer, titular, migas,
  canónica, WhatsApp, la cuenta de cajas y que cada una sea un enlace), y `ENLACE_INTERNO` revisa
  también los enlaces a `/componente/…`. `npm test` las prueba con productos inventados
  (`fichas-html.test.js`). `falta` (`equivalentes.js`) se exporta: la usan el orden de estas
  páginas y el "desde".
- Publicado el mismo día (commit 31be4ac): el sitemap pasó a 2.914 direcciones e IndexNow
  respondió 200. Revisado en producción en 375 px con el navegador de la app, porque Claude in
  Chrome no se conectó: no se sale de la pantalla y no falla ningún archivo.
- **Indexación** (2 de diciembre de 2026): `/genericos` y las ocho `/para/` del 1 de diciembre ya
  estaban en Google (las rastreó esa madrugada). `/componente/metformina` daba "Google no reconoce
  esta URL", y al pedir su indexación Search Console contestó "Cuota superada", como el 17 y el 24
  de noviembre. Se volvió a enviar el sitemap (Sitemaps › `sitemap.xml`): Google lo había leído por
  última vez el 28 de noviembre, con 2.823 direcciones y sin las 78 de componente. **Falta** mirar
  en unos días que Sitemaps diga unas 2.914 y, si alguna sigue afuera, pedir la indexación de
  metformina, atorvastatina, pregabalina y acetaminofén (la cuota es de unas 10 por día).
