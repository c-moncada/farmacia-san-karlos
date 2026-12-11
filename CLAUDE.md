# Farmacia San Karlos — landing page

Landing page de una sola pantalla para Farmacia San Karlos (Tegucigalpa, Honduras).
React + Vite, con **pre-renderizado a HTML estático** en el paso de compilación. Se despliega en Vercel.

## Datos del negocio (confirmados)

- **Nombre exacto:** Farmacia San Karlos (con K — no corregir a "Carlos")
- **Dirección:** Avenida Gutemberg, calle principal, frente a banco de Occidente, Barrio Guanacaste, Tegucigalpa, Honduras
- **Horario:** Lunes a sábado 8:00 a.m. – 7:00 p.m. Domingo 8:00 a.m. – 2:00 p.m. (confirmado por el usuario el 15 de octubre de 2026; hasta entonces el sitio decía "domingo cerrado" y el Perfil de Empresa, el horario de domingo)
- **Fin de año:** el 24, 25 y 31 de diciembre de 2026 y el 1 de enero de 2027, el horario de siempre (son jueves y viernes), **provisional**: el usuario dijo el 1 de diciembre de 2026 "ponle que sí abre y luego corregimos" (ver el pendiente 9). Lo dice la pregunta "¿Abren en Navidad y en Año Nuevo?" de la portada (y su `FAQPage`), que deja de salir sola en la primera compilación después del 1 de enero: lleva `hasta`, y `PREGUNTAS` se filtra con `__HOY__`, la fecha de la compilación que sella `vite.config.js`. En el Perfil de Google está cargado igual, como horario especial (el mismo día, con el permiso del usuario).
- **Pagos:** en la farmacia, efectivo y tarjeta de débito o de crédito; **a domicilio, solo efectivo o transferencia, y la transferencia antes del envío** (los dos, dichos por el usuario el 1 de diciembre de 2026; las tarjetas estaban en el Perfil de Google desde el 15 de octubre). Viven en `NEGOCIO.pagos` (el `paymentAccepted` del JSON-LD) y los dicen la pregunta "¿Puedo pagar con tarjeta?" de la portada (y su `FAQPage`) y "¿Cómo pago el pedido?" de `/domicilio`. Cómo paga alguien desde afuera no se pasó: `/desde-afuera` solo dice que en lempiras.
- **Rubro:** medicamentos de marca y genéricos, cosméticos, cuidado de la piel, vitaminas, cuidado personal, primeros auxilios
- **Servicio a domicilio:** sí, a toda Tegucigalpa, y **envíos a San Pedro Sula** (los dos, dichos por el usuario el 13 de noviembre de 2026, al pedir el reel de `redes/reels/envios/`). **El envío dentro de Tegucigalpa cuesta L 90** (dicho por el usuario el 28 de noviembre de 2026: "es lo que hemos estado cobrando", con un pedido: "que siempre consulten"). Vive en `NEGOCIO.envio` y todo texto que lo nombra pide confirmarlo al pedir: la pregunta de domicilio de la portada (y su `FAQPage`), `/domicilio` (la descripción, la entrada, los pasos y "¿Cuánto cuesta el envío?"), `/desde-afuera`, el renglón "Llevamos pedidos a domicilio" de cada producto y el aviso del total de la lista. La descripción de los productos no lo lleva: no se toca hasta medirla en diciembre (pendiente 6). El tiempo y el costo y cómo viaja a San Pedro Sula no se pasaron (las formas de pago sí, el 1 de diciembre: ver "Pagos"): ahí el sitio sigue diciendo que se confirma por WhatsApp. Desde el 13 de noviembre lo dicen la pregunta de domicilio de la portada (y su `FAQPage`), `/domicilio` (`DOMICILIO` en `negocio.js`) y el `areaServed` del JSON-LD, que lista Tegucigalpa y San Pedro Sula (Cortés). El bot (`backend/src/bot.js`) sigue diciendo que la cobertura la confirma la farmacia.
- **Pedidos desde afuera:** sí (confirmado por el usuario el 4 de noviembre de 2026). Quien vive en Estados Unidos, España u otro país escribe por WhatsApp y se coordina el lugar de entrega en Tegucigalpa. **Solo aceptan lempiras**, ni dólares ni euros (lo pidió el usuario el mismo día): la respuesta lo dice, y coincide con el `currenciesAccepted: 'HNL'` del JSON-LD. Es la quinta pregunta de "Preguntas" (la cuarta es la de la receta, desde el 7 de noviembre de 2026), con el número en `+504`, porque desde afuera sin el código no funciona.
- **Instagram:** @farmaciasankarlos. **Conectada a la página de Facebook desde el 6 de diciembre de 2026** (la conectó Claude a pedido del usuario, en `facebook.com/settings/?tab=linked_instagram` › Conectar cuenta, con el acceso a los mensajes en la bandeja de Business Suite; las dos quedaron en el portfolio comercial "Farmacia San Karlos"). Desde ahí los reels se programan en Business Suite (Crear reel; "Publicar en" trae Facebook e Instagram marcados: se desmarca Facebook si allá ya salió). El mismo día se programaron **21 reels en Instagram**, uno por día a las 22:00 del 7 al 27 de diciembre, con el texto de `redes/reels/LEEME.md` como descripción (intercambio, maleta, frío, botiquín, caro, zoom, cantaleta, emojis, baño, quinientos, olores, bebé, cartera, adulto, domicilio, envíos, catálogo, historia, cinco cosas, buscados y más de L 200; no van diabetes ni "Ahora tenemos página web", trivia no tiene texto). Los que muestran precios sin fecha llevan "(Los precios son del día en que se grabó; los de hoy, en la página.)". Comprobado en Contenido › Programadas. Cada llamada de subida desde Chrome admite hasta ~10 MB en total: un video por vez.
- **Facebook:** facebook.com/farmaciasankarlos, página de negocio creada el 14 de octubre de 2026 (categorías Farmacia, Tienda de cosméticos y Salud/belleza; dirección, horario y área de servicio cargados). Vive en `NEGOCIO.facebook`, sale en el footer, en "Visitanos" y en el `sameAs` del JSON-LD. La administra un perfil personal: conviene sumar a otra persona como administradora. Faltan el botón y la conexión de WhatsApp. Se intentó el 13 de noviembre de 2026 (Configuración › Cuentas vinculadas › WhatsApp, `facebook.com/settings/?tab=linked_whatsapp`): Facebook no manda el código porque **el 3282-8249 no está en WhatsApp Business** ("Ingresa un número de WhatsApp Business válido"). Primero hay que pasar ese número a la app WhatsApp Business en el teléfono (gratis, mismo número, sin perder chats); después el código llega por WhatsApp a ese teléfono. Hasta el 28 de octubre de 2026 tenía 9 publicaciones, todas del 14 (la presentación fijada, domicilio, piel, vitaminas, catálogo, cómo llegar, Keri y "Si volvés"); las 10 que faltaban de la segunda tanda (`redes/facebook/publicaciones/`) se programaron el 28 de octubre en el Planificador, una por día del 29 de octubre al 7 de noviembre, a las 12:00 (ver `TEXTOS.md`). Si una lleva horarios en el texto, Facebook pregunta "¿Organizas un evento?": se elige "Realizar publicación original", o no queda programada. El 30 de octubre se programó también el primer reel, "Ahora tenemos página web", para ese día a las 17:00 (cómo se hizo y cómo se sube otro: `redes/reels/LEEME.md`). La tercera tanda (`redes/facebook/tercera-tanda/`, 9 publicaciones) la programó Claude el 4 de noviembre de 2026 desde Business Suite, con Claude in Chrome y el permiso del usuario: una por día del 8 al 16 de noviembre, a las 12:00 (comprobado en el Planificador). **Marketplace** (14 de noviembre de 2026): 7 productos de cosmética e higiene de más de L 100, más baratos que en Punto Farma, desde el perfil de Erick Rodríguez y a 20 grupos cada uno. Los medicamentos no van: Meta los prohíbe en Marketplace. Todo en `redes/facebook/marketplace.md`. **La tanda de cinco reels del 24 de noviembre de 2026** (`redes/reels/`: bano, emojis, quinientos, olores y maleta, a pedido de "5 videos… a todas las plataformas") la programó Claude esa noche en Business Suite (Crear reel, con el `-ligero.mp4`), a las 22:00 y también como historia: el 26, 28 y 30 de noviembre y el 2 y 4 de diciembre (comprobado en Contenido › Programadas). Al prender "Compartir como historia" sale un diálogo con "Compartir historias siempre" ya marcado, que cambia la configuración de la página para todo lo que venga: se elige "Compartir esta historia".
- **YouTube:** youtube.com/@farmaciasankarlos, canal creado el 24 de noviembre de 2026 por Claude, a pedido del usuario, como cuenta de marca dentro de la cuenta de Google de Carlos (la que tiene también su canal personal, que se dejó como el activo en YouTube). Lleva el logo de la copa (`redes/google/logo-720.png`), una descripción con la dirección, los rubros, el domicilio, el horario, el 3282-8249 y el catálogo, y cuatro enlaces: el sitio, WhatsApp, Facebook e Instagram. **Los reels** (24 de noviembre de 2026, a pedido del usuario): 12 programados como Shorts, uno por día a las 7:00 p.m. (GMT-6) del 24 de noviembre al 5 de diciembre, con el texto de `redes/reels/LEEME.md` adaptado (sin "etiquetá", con el enlace a la página de cada uno y, si el video muestra precios, la fecha en que se grabó). Domicilio e intercambio se subieron el 25 de noviembre de 2026 y quedaron programados para el 6 y el 7 de diciembre, a las 7:00 p.m. (14 en total); el 24 no entraron porque un canal sin verificar tiene un tope de subidas por día ("Alcanzaste el límite diario de cargas", en el 13.º). No van el de diabetes (compara con el precio de otra farmacia de un día) ni "Ahora tenemos página web" (el sitio de octubre, sin precios). En "Uso de la IA" se contestó No: son animaciones con voz sintética, sin imitar a una persona ni un lugar real. Desde Chrome entran archivos de menos de 10 MB: las versiones `-ligero.mp4` (cartera, cinco cosas y domicilio se hicieron ese día con `ffmpeg-static`, CRF 25). Para subir: YouTube › la foto de arriba a la derecha › Cambiar de cuenta › Farmacia San Karlos. Desde el 29 de noviembre de 2026, con videos publicados, va en el pie de todas las páginas y en el `sameAs` del JSON-LD (`NEGOCIO.youtube`). Para que otra persona lo administre: YouTube Studio › Configuración › Permisos. **La tanda del 24 de noviembre de 2026** (bano, emojis, quinientos, olores y maleta) no se pudo subir: a las 0:00 del 25 el tope diario seguía. Queda pendiente con domicilio e intercambio: se propone domicilio el 6 de diciembre, intercambio el 7 y los cinco del 8 al 12, a las 7:00 p.m. El "Mi mamá de la nada" (cantaleta) llevaba 1.100 vistas en sus primeras 4 horas y media, con el 68 % del video visto en promedio. **La tanda del 24 de noviembre quedó programada el 25 de noviembre de 2026** (el tope diario ya no estaba): baño el 8 de diciembre, emojis el 9, quinientos el 10, olores el 11 y maleta el 12, a las 7:00 p.m., con "#shorts" en el título (comprobado en Contenido › Shorts; 19 en total). Para subir: `studio.youtube.com/channel/UC5gDqX7_AufAP-UKXNOVw-A/videos/short?d=ud` abre el diálogo de subida directo.
- **TikTok:** tiktok.com/@farmaciasankarlos, en el pie y en el `sameAs` desde el 29 de noviembre de 2026 (`NEGOCIO.tiktok`). La cuenta ya existía (sesión abierta en el Chrome del usuario), con la descripción puesta y un solo video, "Ahora tenemos página web", del 31 de octubre (3 vistas). El 24 de noviembre de 2026, a pedido del usuario, Claude programó desde TikTok Studio (`tiktok.com/tiktokstudio/upload`) los **14 reels**, uno cada dos días a las 7:00 p.m. (GMT-6) del 25 de noviembre al 21 de diciembre: cantaleta, intercambio, frío, cartera, adulto, trivia, catálogo, bebé, más de L 200, buscados, envíos, domicilio, cinco cosas e historia (no van diabetes ni la página web). El texto es el de `redes/reels/LEEME.md` con "etiquetá" cambiado por "mandáselo", y los que muestran precios suman "(Los precios son del día en que se grabó; los de hoy, en la página.)". Todos van marcados como **"Tu marca"** (Avisar sobre el contenido › Tu marca: TikTok lo pide cuando un video promociona el negocio propio) y sin la etiqueta de IA (animaciones, como en YouTube). TikTok deja programar hasta 30 días adelante. Cómo se hizo, porque el editor pelea con la automatización: la descripción entra **pegando** (un evento `paste` con el texto) después de seleccionar el nombre del archivo que trae puesto; escribir con el teclado la desordena o tumba la página. La fecha y la hora son selectores propios (`.calendar-wrapper span.day`, `.tiktok-timepicker-option-item`): la hora y los minutos solo cambian con un clic de verdad. La primera vez pregunta si se permite guardar el video para programarlo: "Permitir". **El nombre del perfil sigue siendo "farmaciasankarlos"**: se intentó cambiar a "Farmacia San Karlos" desde la web y no quedó; se cambia desde la app (Perfil › Editar perfil › Nombre; una vez cada 7 días). El enlace al sitio en la biografía no está: TikTok lo da a las cuentas de empresa o con 1.000 seguidores. **La tanda del 24 de noviembre de 2026** (bano, emojis, quinientos, olores y maleta) se programó esa noche en los días libres que quedaban entre los otros: 26, 28 y 30 de noviembre y 2 y 4 de diciembre, a las 7:00 p.m., con "Tu marca" y sin la etiqueta de IA (comprobado en la lista de Publicaciones). Si al tocar "Programar" TikTok todavía está revisando el contenido ("Comprobación en curso… unos 10 minutos"), pregunta "¿Seguir con la publicación?" y solo ofrece "Publicar ahora": se cancela, se espera a que diga "No se han detectado problemas" y se programa otra vez.
- **Teléfono:** 3282-8249 (+504), desde el 29 de septiembre de 2026; antes era 9978-3019. Vive en `NEGOCIO.telefono` (`src/data/negocio.js`), sale en la sección "Visitanos" con `tel:`, en el JSON-LD (`telephone`), en el aviso sin JavaScript del catálogo y es **también el número de WhatsApp** de todos los botones de consulta (hasta que el bot esté prendido: ver "El bot de WhatsApp"). El Perfil de Empresa de Google ya lo tiene, con WhatsApp como chat (confirmado el 15 de octubre de 2026): si un día cambia, se cambia en los dos, porque si el sitio y el perfil dicen números distintos Google desconfía de los dos.
- **Propietario:** el papá de Carlos. Farmacia atendida por su dueño.

Todo esto vive en un solo lugar: `src/data/negocio.js`. No repetir estos textos dentro de los componentes.

## Estado del proyecto

**Sitio en vivo: https://farmacia-san-karlos.vercel.app**
Cuenta Vercel `c-moncada`, proyecto `farmacia-san-karlos`.
Repositorio (privado): https://github.com/c-moncada/farmacia-san-karlos
**Si alguna vez se hace público, antes hay que sacar del historial** `img nuevas/`
(etiquetas con el precio a mano y papelitos de la familia en la pared),
`productos-farmacia-san-karlos.xlsx` y el catálogo de antes del commit 4f6f4c5
(unidades vendidas).

**Publicar es hacer `git push` a `main`**: Vercel está conectado al repositorio
y compila solo. Cualquier otra rama da un despliegue de vista previa, no toca
producción. `npx vercel --prod --yes` sigue funcionando para publicar sin commit.

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # compila + pre-renderiza todas las páginas a dist/
npm run preview      # sirve dist/ en http://localhost:4173
npm run catalogo     # vuelve a traer src/data/catalogo-*.js desde la API
npm test             # el buscador contra el catálogo real
npm run indexnow     # DESPUÉS de publicar: le avisa a Bing de todas las direcciones
git push             # publica en producción
```

Son **dos páginas** escritas a mano, la portada (`/`) y el catálogo
(`/catalogo`), y **2.875 generadas** al compilar desde la base: una por
categoría (`/catalogo/vitaminas-y-suplementos`) y una por producto
(`/producto/pedialyte-coco-500-ml`), más la 404. El catálogo y las generadas
tienen sus secciones propias más abajo.

## Agentes: Opus piensa, Haiku lee, Sonnet escribe (9 de diciembre de 2026)

Para que el límite semanal de Opus rinda, hay dos agentes en `.claude/agents/`.
**Se usan sin que el usuario lo pida** (lo pidió así: "no quiero estar
teniéndote que dar la orden, hazlo tú solo"):

- **`Explore`** (Haiku, solo lectura): toda búsqueda o lectura que pida
  recorrer varios archivos, el catálogo o la historia de git, y de la que
  baste la conclusión.
- **`implementer`** (Sonnet): el cambio ya planeado, mecánico o largo (varios
  archivos, una página nueva con un patrón que ya existe, una tanda de altas).
  Opus revisa el diff, corre `npm test` y `npm run build` y publica.
- **Se queda en Opus**: lo chico (una edición, unas pocas lecturas), lo que
  toca salud (notas de medicamentos, `NO_EN_VITRINA`, `ACTIVOS`, textos que
  dicen qué es un producto), precios, el buscador, las reglas de abajo y
  cualquier decisión de diseño.

## Frontend y backend

```
/            el sitio (frontend). Vercel. HTML estático pre-renderizado.
backend/     la API, el panel y el bot. Render (plan gratis, Ohio). Blueprint: render.yaml
             la base: Neon, proyecto farmacia-san-karlos (fragrant-shape-13966302),
             aws-us-east-2, base "farmacia"
pc-farmacia/ el proceso de la PC de la farmacia: lee a2 cada hora y manda precios y
             unidades a la API. PowerShell, se copia a C:\farmacia-a2 (ver su LEEME.md)
```

**Los productos viven en la base, no en el repositorio.** El sitio los pide a
`GET /api/catalogo` **al compilar** (`scripts/traer-catalogo.js`, primer paso
de `npm run build`) y los escribe en el HTML como siempre. No hay una sola
llamada a la API desde el navegador de un visitante, y tiene que seguir así:

- Google sigue recibiendo el HTML con los 2.860 productos escritos.
- El plan gratis de Render duerme el servicio a los 15 minutos. El minuto que
  tarda en despertar lo paga la compilación (tres intentos de 2 minutos), nunca
  un cliente.
- Si la API no responde, **la compilación se cae** y Vercel deja en línea la
  versión anterior. No agregar un "si falla, usá lo de antes": un catálogo viejo
  publicado en silencio es el mismo problema que uno vacío.

`src/data/catalogo-*.js` **ya no se versionan** (están en `.gitignore`): los
escribe `traer-catalogo.js` en cada compilación. `npm run dev` los trae solo si
faltan; `npm run catalogo` los refresca. La URL de la API sale de `CATALOGO_API`
y, sin eso, de `https://farmacia-san-karlos-api.onrender.com`.

### El panel (`/admin` del backend)

Una clave (`ADMIN_CLAVE`, la genera Render: se lee en Environment). Deja
buscar, editar el nombre (doble clic), escribir la nota de cada producto,
cambiar la categoría, ocultar/mostrar,
agregar productos, revisar fotos y **"Publicar cambios"**, que llama al *deploy
hook* de Vercel (`VERCEL_DEPLOY_HOOK`). Sin publicar, lo editado está en la base
pero no en el sitio: el sitio es estático.

- Ocultar en vez de borrar: el panel no borra productos a propósito.
- **Altas desde el repositorio** (13 de octubre de 2026): para cuando quien
  carga no tiene el panel a mano (una sesión de Claude en la nube no llega a
  la base ni a la API), los productos nuevos se escriben en
  `backend/db/altas.js` (nombre y categoría) y `npm run migrar`, que Render
  corre en cada arranque, los inserta. Llegan a la base cuando el cambio
  llega a `main` y Render redespliega el backend. **Cada alta se aplica una
  sola vez** (tabla `altas`): si después se renombra u oculta en el panel, el
  arranque siguiente no la vuelve a crear; si la clave ya existía, no la
  toca. Si entró alguna, `migrar` llama al deploy hook de Vercel (lo mismo
  que "Publicar cambios") y lo anota en `publicaciones`. Una alta mal escrita
  se avisa y se saltea: si `migrar` fallara, no arrancaría la API y con ella
  se caería cada compilación del sitio. Después de entrar, el producto se
  edita en el panel como cualquier otro; esa lista no sirve para corregir
  nombres.
- **Notas desde el repositorio** (14 de octubre de 2026): lo mismo para las
  notas, en `backend/db/notas.js` (nombre exacto y nota). `migrar` busca el
  producto por su clave y escribe la nota **solo si no tiene una**: nunca
  pisa la que escribió la farmacia. Cada una se intenta **una sola vez**
  (tabla `notas_cargadas`): si después se edita o se borra en el panel, no
  vuelve. La marca y la nota van en una sola sentencia. Una nota cuyo
  producto ya no existe con ese nombre se avisa en el registro de Render.
  Las reglas (500 caracteres, sin precios) están en `backend/src/notas.js`
  y las usan el panel y `migrar` por igual. Si entró una nota o una alta,
  `migrar` llama una vez al deploy hook.
- **La nota** ("Agregar nota", debajo del nombre) son dos o tres renglones
  que la farmacia escribe sobre el producto: qué es, la presentación, si pide
  receta. Sale en la página del producto, bajo los botones, un párrafo por
  renglón. 500 caracteres como máximo, y el servidor **rechaza la que trae un
  precio** (`L. 150`, `Lps`, `lempiras`, `$`): la nota es texto libre y es por
  donde un precio se publicaría sin querer. **No se escriben con una búsqueda
  automática ni con IA**: es información de salud, y para Google una página de
  medicamentos con datos inventados es peor que una sin nota. La excepción
  son las que buscó Claude con fuente y el usuario aprobó (pendiente 6): la
  regla de no inventar sigue, y la que no tiene fuente firme no se publica.
  La descripción del resultado de Google no la usa (ver
  `FICHAS.descripcionProducto`).
- 10 claves erradas desde una IP la dejan afuera 15 minutos.
- Todo lo que viene de la base o de las fuentes de fotos se escribe con
  `textContent`, nunca `innerHTML`: los títulos de Open Food Facts los carga
  cualquiera.

### Fotos de producto

`npm run imagenes` (en `backend/`) busca candidatas en **Open Beauty Facts** y
**Open Food Facts**, bases con licencia CC BY-SA: se pueden publicar con
atribución, que el sitio escribe al pie del catálogo (`.cat-creditos`). **No se
buscan en Google ni en sitios de fabricantes**: tienen derechos de autor.

- **Ninguna foto se publica sin revisión.** La búsqueda deja candidatos
  `pendiente`; en el panel se elige uno o "Ninguna sirve". Un medicamento con la
  foto de otra presentación es peor que uno sin foto. En las primeras pruebas,
  "Agua Oxigenada 120ml" trajo una de 250 ml de otra marca: pasa seguido.
- Solo busca en categorías de consumo (bebé, higiene, cosméticos, vitaminas,
  primeros auxilios, otros). En tabletas, jarabes o inyectables esas bases no
  tienen nada y una coincidencia sería casi seguro equivocada. `--todas` lo
  fuerza.
- Pide dos palabras en común con el nombre (una, si el nombre tiene una sola).
  Con una sola alcanzaba para que "Curitas Larga" encontrara "Semita Larga", un
  pan.
- Esas bases permiten 10 búsquedas por minuto. En la práctica sale a ~20 s por
  producto: unas 5-6 horas para las ~1.000 de consumo. Se corta y se retoma
  (cada producto queda marcado como buscado).
- El buscador viejo de Open Food Facts (`/cgi/search.pl`) responde 503: ahí se
  usa `search.openfoodfacts.org` y la foto se pide a la ficha del candidato.
- En el sitio la foto va **dentro** del enlace del producto con `alt=""` y
  `loading="lazy"`: el `textContent` del enlace sigue siendo el nombre exacto
  (lo que indexa el buscador y lo que va a WhatsApp). Sin foto, el recuadro vacío lo dibuja el CSS
  (`::before`), no el HTML.
- Las fotos se sirven desde los servidores de esas bases (no se copian). Si
  algún día hace falta, se copian a un almacenamiento propio y se cambia la URL
  en la base.

**Fotos de internet quitadas** (4 de noviembre de 2026, a pedido del usuario): se sacaron de la base las 56 aprobadas (37 de Open Food Facts y 19 de Open Beauty Facts) para que el sitio quede solo con fotos propias; los candidatos aprobados pasaron a rechazados. Respaldo para volver atrás: `redes/respaldo-fotos-internet.json` (id, URLs y fuente de cada una). Con eso el crédito `.cat-creditos` deja de salir. **Si se vuelve a correr `npm run imagenes`, que no se aprueben de nuevo sin que el usuario lo pida.**

**Fotos propias** (13 de octubre de 2026): las que la farmacia le saca al
producto en el local, como las de sus estados de WhatsApp. Van en
`public/img/productos/`, en dos tamaños, y **el nombre del archivo es la
dirección del producto** (lo que va después de `/producto/`):
`griin-skin-x-14-sobres.200.jpg` y `griin-skin-x-14-sobres.400.jpg`. Al
compilar, `scripts/traer-catalogo.js` las cruza con el catálogo y **le ganan a
la foto de la base**: son el producto que está en el estante, no uno parecido.

- No pasan por el panel: el panel no las ve y "Quitar foto" no las saca. Para
  sacar una se borran sus dos archivos.
- Una foto que no encuentra su producto (se renombró, se ocultó, el archivo
  está mal nombrado o le falta el otro tamaño) **no tumba la compilación**: el
  registro del build dice `AVISO, foto propia sin usar` y la foto no sale. Si
  tumbara el build, ocultar un producto en el panel dejaría de publicar sin que
  nadie se entere.
- No llevan crédito: `creditosDe` (`fichas-html.js`) las salta.
- **Antes de subir una se borran las etiquetas de precio** que traiga
  (las del local tienen el precio escrito a mano): es la misma regla de no
  publicar precios. Se recorta solo el producto (sin la barra de WhatsApp ni el
  texto del estado), el lado largo a 200 y a 400 px, sin agrandar, JPG ~80.
  En las primeras siete, el "220" de la Omega 3 y la etiqueta de la tapa del
  Nivea Sun.
- La misma regla de las otras: **la presentación tiene que coincidir**. La
  Keri del estado era de 20 oz y el catálogo tenía la de 15: no se le puso a
  esa, se dio de alta la de 20 como producto aparte.
- Para tapar una etiqueta sin dejar un manchón se usó *inpainting* (OpenCV,
  `cv2.inpaint` con Telea) sobre la forma de la etiqueta, en un entorno de
  Python aparte: no es dependencia del proyecto. Sirve en fondos lisos (el
  frasco blanco, la tapa de una caja). Sobre una etiqueta grande encima de
  letras arrastra el blanco de las letras vecinas y deja un manchón: ahí (28
  de octubre de 2026) cada fila del hueco se rellenó con el color de fondo de
  los dos costados, sin contar letras blancas ni bordes negros, y se suavizó.
  Antes de borrar conviene dibujar la máscara sobre la foto ampliada: un borde
  de etiqueta que queda medio milímetro afuera se ve como una rayita blanca.
  Lo que la etiqueta tapaba no se inventa: queda el fondo liso. Las dos
  excepciones son de forma, no de texto: la raya blanca de Minot se completó
  copiando el tramo que quedó a la vista, y la "U" de Umbrella Gel se
  redibujó como la de Umbrella Crema (es el mismo logo).

**Por qué no van en un bucket de Neon** (19 de noviembre de 2026, lo
preguntó el usuario). Neon tiene Object Storage (compatible con S3, listo
para producción desde el 17 de septiembre de 2026, 5 GB gratis para
guardar), y para las fotos que muestra el sitio se descartó:

- **Comparte el cupo con la base.** En el plan gratis, los 5 GB de
  transferencia al mes de cada proyecto son uno solo para Postgres, Object
  Storage y Functions, y si se acaban Neon suspende la base hasta el mes
  siguiente (lo dice su página de precios). Cada foto bajada de un bucket
  público gastaría de ahí: un pico de visitas pararía la base, y con ella las
  compilaciones (el sitio queda congelado en la última versión), el panel, el
  bot y los precios que manda la PC.
- **Más lento en el teléfono.** La dirección pública es otro dominio
  (`<rama>.storage.c-<N>.us-east-2.aws.neon.tech/<bucket>/<archivo>`), sale
  de Ohio y la documentación no menciona CDN. Hoy salen de la CDN de Vercel,
  del mismo dominio que la página.
- **Se pierde lo que hoy viene solo**: la foto y el HTML se publican y se
  deshacen juntos, `traer-catalogo.js` las controla leyendo la carpeta, y sus
  direcciones (sitemap, `og:image`, `Product`) no dependen del id de una rama.

El peso no es motivo: las 752 fotos son menos de 10 MB (lo pesado del
repositorio son los mp4 de `redes/reels/` y las capturas de `.impeccable/`).
Un bucket **privado** sí serviría para los originales con precios a mano
(una carpeta de Drive hace lo mismo sin código) o si un día el panel deja
subir fotos, porque Render no conserva los archivos que se le suben. Aun así,
la compilación las copiaría a `public/img/productos/` para que ningún
visitante las baje de Neon, y esa copia también gasta del cupo en cada
compilación. Se vuelve a mirar si el proyecto pasa a un plan pago o si Neon
deja de compartir el cupo.

Las primeras 18 salieron de los estados del 13 de octubre de 2026. Siete
eran de productos que ya estaban: Griin Skin, Depilex Avena, Nivea Sun 50+,
Nivea Crema Bote 400 ml, Vitamina E bote x 50 (Procaps), Omega 3 bote x 100
(Vesa) y Blancoderma (la original). Las otras once son de los productos que
se dieron de alta ese día desde `backend/db/altas.js` (ver "El panel").
Se cruzaron con la copia del catálogo del 29 de septiembre (la red de la
sesión de Claude no llegaba a la API): si alguno se renombró desde entonces,
el aviso aparece en el build de Vercel. Ver el pendiente 7.

**El segundo lote** (28 de octubre de 2026): 51 fotos que la farmacia sacó
en el mostrador, cada caja parada contra la laptop (la carpeta `img nuevas`,
versionada desde el 30 de octubre de 2026), y una más que el usuario mandó después por el chat
(Irbesartan 300 mg). Dieron 58 productos: 53 que ya estaban y 5 que se
dieron de alta (ver el pendiente 7). Lo que se decidió con el usuario:

- **"ASOL" es, en el sistema de la farmacia, la línea de genéricos
  SolFarma** (cajas SolFarma y Caplin Point). Por eso Amoxicilina + Clav.,
  Amoxicilina en suspensión, Trimetroprin jarabe, Loratadina, Irbesartan,
  Beclometasona nasal y Glibenclamida "ASOL" llevan la foto de esas cajas.
- Lo que se vende suelto ("x 1 Tab. Uni.", la jeringa de insulina Nipro, las
  "Curitas Larga x 1 Uni.") lleva la foto de la caja de donde sale. Las
  curitas largas son las CureBand Venditas Standard.
- La caja de jeringas de insulina Hospro quedó afuera ese día (el catálogo solo
  tenía la Nipro) y se dio de alta el 1 de noviembre de 2026, a pedido del
  usuario: revisadas las 51 fotos otra vez, era el único producto de la carpeta
  que faltaba. El recorte termina arriba de la solapa, que trae dos letras
  escritas a mano.
- Se borraron las etiquetas de Minot, Daflon 1000, las dos Umbrella,
  Sarpiol, Calamina Lancasco, Fixodent, Lactibón Fem, Gencloben Forte y las
  de la tapa de las cajitas de Brisa Marina y Decalan spray.
- En la pared, detrás del mostrador, hay papelitos con anotaciones de la
  familia: los recortes de Fleet, Decalan tabletas y Alka-Seltzer se cortaron
  justo debajo. Mirar eso en cada foto nueva antes de recortar.

**El tercer lote** (4 de noviembre de 2026): 34 fotos de la carpeta
`Fotos nuevas 2` (sin versionar), de las que entraron 33: 31 productos que ya
estaban (jarabes, genéricos ASOL, jeringas, Sudagrip, Viscof…) y las dos
jeringas de insulina, que **reemplazan** las de las cajas de 100 de Hospro y
Nipro por la jeringa suelta, que es lo que se vende "x 1". Ninguna traía
etiquetas de precio. Dudosas, para que el dueño las confirme: "Ibuprofeno
ASOL .600mg" (la caja no dice la dosis ni la marca; se asignó por las
tabletas grandes y el estilo de la caja), "Aspirina Niño x 1 Tab." (la caja
es la Aspirina de Bayer de 100 mg) y "Sudagrip Te x 1 Sobre Uni." (el sobre
granulado de Paill). La foto de Lomeb trae las dos cajas (60/10 y 60/20): se
recortó la de 60/20, que es la del catálogo. **Sin producto**: el
Diclofenaco potásico 50 mg en cápsulas de Caplin Point, que el catálogo no
tiene (solo el de 100 mg en cápsulas y el de 50 mg en tabletas).

**El cuarto lote** (4 de noviembre de 2026): las 35 fotos nuevas de `Fotos nuevas 2`
(las `1.49.xx`, que ya están en git) y las 18 de `fotoschat` que no estaban en
ninguna otra carpeta (`fotoschat` no se versiona: trae videos y capturas). Se
comparó todo con un hash de imagen: 120 de las 145 fotos de `fotoschat` eran copias
exactas de `img nuevas` y `Fotos nuevas 2`. Entraron 52 fotos: 43 de productos que ya
estaban y 9 **altas nuevas** (8 hoy: el Betarretin 0.025 % se ocultó en la base a pedido del usuario el mismo día y se quitó su foto) en `backend/db/altas.js` (Jabón de Miel y Neutro
Hipoalergénico SolFarma, Sanibon Neutro e Íntimo, el chupete
Applebear, las tetinas y los alfileres First Essentials, el extractor de leche Noor).
Los precios de las tapas de las cajas se evitaron recortando debajo de la tapa; los
que estaban en el frente (Betarretin, Pedialyte Uva y Manzana, Applebear, tetinas,
alfileres, Genial, el envase de leche, los Gerber) se tapan con interpolación o
*inpainting*. **Dudosas, para que el dueño confirme**: "Gynotren Depot x 1 Amp" (la
caja dice Gytrogen Depot, medroxiprogesterona de Arsal; se asumió que es la misma),
"Gerber Paso Frutas Mix" y "Gerber Paso 2 Manzana" (los frascos dicen Puré 6+), la
caja de Dipirona y la de Diclofenaco ASOL en ampolla (son cajas de 100: se usa la caja
con la ampolla para el "x 1"), y "Mordedor Genial x 1" (el único Genial del catálogo).
**Sin producto o sin usar**: la cinta 3M Transpore (el catálogo tiene el esparadrapo
de 1/2 y de 1 pulgada y la foto no dice el ancho), un esparadrapo de tela, la caja de
Irbesartan (ya tenía foto) y una foto movida de Dermacover Baby.

**El quinto lote** (8 de noviembre de 2026): 56 fotos de la carpeta `imagen carlos` (sin versionar: traen precios a mano), de las que salieron 67 productos, todos con su producto ya en el catálogo (226 con foto propia). Estantes recortados caja por caja; las cajas torcidas o giradas (Albendazol MK, X-Acto, Ácido Fólico) se enderezaron con perspectiva, y los precios a mano de las latas Nestogeno y NAN, del Povidine de 240 y de la caja de Acetaminofén MK se borraron con OpenCV (relleno por filas en Nestogeno 2 de 900 g). Las de cajas apiladas (Alopur, Bisopress, Candesar, Oxivasc, Rosulip, Hi-Lip, Ara-C, Neo-Epitel) son solo la tapa, a la vista. **Quedaron afuera** (precio a mano encima, cortadas, tapadas o sin producto igual en el catálogo): Betaderm S y GC, Vantal, Oxobron Jbe, Roxidine, Etimycin BC, Eticlin, Megliben, Sildenafil Calox, Cutivate, Gentacam, Metrowin, Panadol Extra Fuerte, Cerenervon (la caja dice 250 ml y el catálogo 265), Broncomed, Bronco Pulmin, Mentolina Sueño, Nan 1 de 900 g (el precio tapa el logo), Nestogeno 1 de 1,1 kg (no está en el catálogo), la gentamicina con betametasona y clotrimazol de SolFarma (no está) y las cajas de Kotex y Saba, que no se sabe a qué presentación van. **Dudosas, para que el dueño confirme**: "Acido Folico ASOL x 10 Tab." (la caja es de 100 tabletas), "Trimebac Susp. 60ml", "Nocetan Jarabe 120ml" y "Sinhistan D Jarabe" (se asignaron por la caja, que no dice la presentación del catálogo).

**Lista para el sexto lote** (13 de noviembre de 2026): `redes/fotos-por-sacar.md`, los 50 productos con más impresiones en Search Console (28 días hasta el 10 de noviembre) sin foto propia, sin controlados y con existencia en a2, agrupados por categoría, más 4 para cuando lleguen. Con foto, la página entra en las fichas de comerciantes de Google (pide `image`) y en Google Imágenes. Se armó cruzando la tabla de Search Console con `public/img/productos/` y `catalogo-productos.js`; con una lectura nueva se rehace igual. **Rehecha el 26 de noviembre de 2026** con los 28 días hasta el 24: los 53 que salieron 25 veces o más, 15 con menos impresiones que ya traen clics y 13 para cuando lleguen; los que ya traen clics van con ★. **Rehecha el 9 de diciembre de 2026** con los 28 días hasta el 7 de diciembre: 89 productos con 25 impresiones o más, existencia y precio (las páginas con 15 o más se leen en la tabla de Search Console con 500 filas; el texto se escribe en un `<article>` de la página y se lee con `get_page_text`, que no corta a los 1.000 caracteres como el resultado de un script). Los controlados se sacan con `NO_EN_VITRINA` y, por la marca, Rebasin, Traxil, Etizepan, Obeclox y Sedatival, que su composición no nombra.

**El sexto lote** (13 de noviembre de 2026): 142 fotos de `img 13-11-2026` y `img 13-11-2026 2` (sin versionar: traen precios a mano), sacadas en buena parte con la lista de `redes/fotos-por-sacar.md` (36 de esa lista ya tienen foto). Salieron 115 fotos: 111 productos que no tenían (376 con foto propia) y 4 que **reemplazan** la anterior, porque la vieja era un recorte cortado de la caja y la nueva la muestra entera (Andi-Vagil C 500 x 2, Andi-Vagil Duo, Andizol Combi y Liposan 20; pedido del usuario: "si las de ahora son mejores, cambialas"). La de X-Acto se dejó: la nueva estaba torcida. Las cajas acostadas se giraron para que el nombre se lea derecho, y los precios a mano y las etiquetas (condones Durex, Heros, Vive y Piel, NO-AD, Nutriderm, Roatan, Ilana crema, Saba, Valerpan, Higastion, Mirticir, Torvafar, Anginovag, la prueba SolFarma, las tapas de Pond's, Vaselina y Sulfaplata, los Oralectril) se borraron con *inpainting* de OpenCV. Del estante de Oralectril salieron cinco sabores, botella por botella; Ademar C (infantil y adulto) y Suero Ancalmo (frutas y coco) salieron de una foto cada par. **Quedaron afuera**: Nivea lata de 50 ml y Saba clásica sin alas (el precio tapaba el logo y el borrado se notaba), Qlaira y Urogesic 3D (la etiqueta tapa la fórmula), los Kotex de toalla y protector y los Saba diarios de 16 (no se sabe a qué presentación van), Suerox (la botella dice 630 ml y el catálogo 650), Litodex, Oralectril Diabetic (pajillas y un "gratis" encima), y lo que no está en el catálogo con esa presentación: Compfenac bebible, Vitadek C, Pond's Clarant B3 de 100 g y en tubo, Nutrine vaselina de 92 g, Nivea Tono Natural, algodón Swisspers, Gel de Zábila SolFarma, Panadol Extra Fuerte, el carminativo Finlay en roll-on, el té McCormick, Benzoato de Sodio, la naftalina en frasco, Sedillot regulador, el sulfato ferroso de Pharma Internacional (no dice Hemofer), la sulfadiazina de Coriafar de 30 g, el Dovec-H ungüento rectal de 30 g y el aceite carminativo Árbol de Coco (no se lee si es de 5 o de 25 ml). De los Polvos Matricaria llegó solo el reverso, con un precio a mano, pero aclara el pendiente 6: la "Matricaria x 1 Caja" es el polvo para la dentición de Laboratorios Mapeca. **Dudosas, para que el dueño confirme**: "Durex XL y Sens" (la caja es la XL), "Complejo B Pharma Inte x 1 Tab." (la caja no dice el laboratorio), las dos Vaselina Harbatec chicas (2 oz "P" y 4 oz "G", asignadas por el tamaño del tarro), "Mupiral Crema 15G." (la caja dice ungüento), "Fungifar Crema 15G." (la caja dice Fungifar-C), "Roatan Tropic Kids 50 SPF" (el catálogo tiene también "Roatan Bloqueador SPF 50 KID"), "Pino Blanco 240ml" (el jarabe Sedillot de Francelia), "Bicarbonato x 1 Bolsita" (el sobre de 40 g), "Zorritone Caramelo x 1 Unidad" (la foto es la bolsa grande) y los Vive "x 1 Cart." (las cajas son de la línea Vive Más).

**El séptimo lote** (28 de noviembre de 2026): 70 fotos de `Fotos 28-11-2026` (sin versionar: traen precios a mano), sacadas con la lista de `redes/fotos-por-sacar.md` del 26 de noviembre (46 de la lista ya tienen foto: van marcados con [x], y los que fallaron dicen por qué). Entraron 62: 61 le dan foto a 62 productos que no tenían (438 con foto propia; la caja de Cardio Delor va en el de 30 y en el suelto) y la de Kaler Jbe 120 ml **reemplaza** la anterior, que era un recorte del estante. Cada foto se recortó con un rectángulo y un giro (las cajas acostadas, para que el nombre se lea derecho) con un script de OpenCV fuera del repositorio. Las etiquetas de la tapa (Mopen Plus, Transpulmin, Kaler, Meticel, Naphacel) se evitaron recortando debajo de la tapa; las del frente se borraron con *inpainting* (el mapa, Sal Hepática, vitamina K, Provera, Ponstan, Redoxitos, el cortador, Marschall y Camay). Dos rellenos nuevos para cuando Telea deja manchón: **por columnas** en el mapa (la etiqueta cortaba el palo de la "T" roja, que es vertical: cada columna se interpola entre arriba y abajo) y **por filas** en Depo-Provera (fondo liso entre dos costados sin letras). En Depo-Provera la etiqueta tapaba "150 mg/mL": se borró el renglón entero, con el "15" que asomaba, y queda el fondo liso. La "NAFTALINA" escrita con marcador en la tapa del frasco, debajo de la bolsita, también se borró. **Quedaron afuera**: Microdacyn y Vantal Spray (la etiqueta de Farinter tapa el nombre y el borrado se notaba), Urogesic 3D y Qlaira (otra vez con las etiquetas encima), el Dovec "H" ungüento rectal de 30 g (otra vez) y la sulfadiazina de plata de Corinfar de 20 g (el catálogo tiene la crema de 20 g y la de 40 g), el Irish Spring de 113 g (no está en el catálogo) y el Dove original de 135 g (el catálogo tiene el de 90 g). **Dudosas, para que el dueño confirme**: "Jabon Creolina 125G." (la caja está en chino, 白花药皂, un jabón medicinal de 125 g; es lo que la farmacia mandó para ese renglón de la lista), "Mamadera Bambi x 1" (la caja dice Tetina Bambi), "Somazina 1000 x 6 Sobres" (la foto es el reverso de la caja y no dice cuántos sobres), "Materna DHA x 30 Tab." (la caja dice cápsulas blandas), "Kalman 600mg x 30 Tab" (la caja dice cápsulas y no lleva la "D": el Kalman "D" de la lista sigue sin foto), "Tresbiot Crema 30 g" (la caja dice ungüento), "Redoxitos x 25 Gomitas" (la bolsa dice Redoxitos Plus y no dice cuántas), "Iboprodol 400mg x 1 Tab. Uni." (la caja, la común, no dice la dosis), "Curita "Mariposa" x 1" (la caja de 10 tiras de cierre de Airroom) y "Sulfabismuto x 4 Sobre" (un sobre de 3 g, recortado al ras).

## La regla que sostiene todo: el HTML sale escrito

El objetivo del proyecto es que **Google entienda que acá hay una farmacia, dónde queda y a qué hora abre**. Una SPA normal entrega un `<div id="root">` vacío y deja que el rastreador ejecute JavaScript para enterarse.

Por eso `npm run build` **no termina en `vite build`**. Son cinco pasos encadenados:

0. `node scripts/traer-catalogo.js` → le pide los productos a la API del backend y escribe `src/data/catalogo-*.js` (y `whatsapp-sitio.txt`: a qué número van los botones de WhatsApp).
1. `vite build` → los bundles del navegador, los dos HTML con los contenedores vacíos y la plantilla `ficha.html`.
2. `vite build --ssr src/entry-server.jsx --outDir .ssr` → la portada compilada para Node.
3. `vite build --ssr src/entry-server-catalogo.jsx --outDir .ssr-catalogo` → ídem el catálogo, y las páginas de cada categoría y cada producto.
4. `node scripts/prerender.js` → los renderiza a texto y los escribe dentro de sus contenedores; copia la plantilla una vez por categoría, por producto y para la 404; escribe el sitemap entero. Borra la plantilla y los dos `.ssr*` al terminar.

El resultado son 74 KB de HTML en la portada (13 comprimidos; 31 antes de la vitrina), 522 KB (53 KB comprimidos) en el catálogo y unos 13 KB (4 comprimidos) en cada página de producto, con todo el texto, la dirección, el JSON-LD y los 2.860 productos ya escritos; el React que se descarga después solo **hidrata** lo que ya está. En total, `dist/` son unos 47 MB y 2.900 archivos, y el build entero tarda unos 7 segundos más lo que tarde en despertar la API.

`scripts/prerender.js` tiene una lista de `CONTROLES` por página (el JSON-LD, la dirección, el horario, el titular, el enlace a Maps, el `FAQPage`, el enlace al catálogo, la vitrina, un enlace a un producto y los de las categorías; del lado del catálogo, el `OfferCatalog`, el buscador, los chips, la lista y un producto conocido). Además cuenta los `.cat-item` del HTML y los compara con `TOTAL_PRODUCTOS`: eso es lo que atrapa una lista escrita a medias, que ningún control de texto vería. Los enlaces los busca como `<a href>` de verdad y no como un `href="…"` suelto, que también está dentro de un `data-href`; y en todas las páginas cada renglón de producto tiene que empezar con su `<a href="/producto/…">`, porque un renglón que llevara a su página con JavaScript seguiría contando como `.cat-item`. A las páginas generadas les controla en cada una el header, el footer, el titular, la canónica exacta, las migas, el aviso y la barra de la lista; en las de producto, que el titular sea el nombre y que esté el enlace a WhatsApp; en las de categoría, que la cuenta de renglones sea la de la categoría. Cuenta que haya una página por producto y por categoría, que ninguna dirección se repita y que **todo enlace a `/catalogo/…` o `/producto/…` apunte a una página que existe**. Si algo falta, **la compilación se cae a propósito**. Publicar un HTML vacío sin enterarse sería peor que no compilar. No aflojar esos controles para "que pase el build": si fallan, algo se rompió de verdad.

Esto es lo primero que se pierde si alguien agrega un router, mueve contenido a `useEffect` o trae una librería que solo corre en el navegador. Cualquier cosa que se dibuje únicamente después de montar **no la ve Google**.

## Cómo entran las fotos (importante)

**No hay que tocar componentes.** Las 6 fotos están declaradas en `src/data/fotos.js` (nombre de archivo, alt, medidas, orden del visor, pie y ayuda). Solo hay que copiar los archivos a `public/img/` con esos nombres — ver `public/img/LEEME.txt` — y **volver a compilar** (en `npm run dev`, reiniciarlo).

**Las fotos que no existen no se dibujan.** `vite.config.js` lista `public/img` al compilar y lo sella en `__FOTOS_DISPONIBLES__`; `existe(foto)` (`fotos.js`) lo consulta. Como lo leen igual el build del navegador y el del pre-renderizado, el HTML y la hidratación coinciden. La galería se acomoda a cuántas hay (`data-n`) y "Por qué la gente vuelve" va sin foto mientras no exista `mostrador.jpg`. Antes cada foto faltante dejaba a la vista una caja gris con "FOTO: rótulo": era lo más vacío de la página y el usuario lo notó.

`src/components/Foto.jsx`, para las que sí se dibujan:

- Mientras carga (`pendiente`) se ve una placa lisa del color del suelo, **sin texto**. Solo si el archivo declarado falla (`falta`) aparece la cámara con lo que hay que subir, y eso lo dibuja el cliente: el texto "FOTO: …" ya no sale en el HTML pre-renderizado, donde Google lo leía como parte de la página.
- El CSS oculta la imagen que no cargó con `opacity:0`, **no** con `display:none`. Una imagen lazy en `display:none` nunca entra en viewport, nunca carga, y el mecanismo se traba para siempre.
- Hay un `useEffect` que consulta `img.complete` al montar: si la imagen venía de caché, terminó de cargar antes de que React enganchara `onLoad` y ese evento ya no vuelve a dispararse.
- `ProveedorFotos` lleva la cuenta de las que sí cargaron; el visor solo recorre esas.

**Nada de JPGs de prueba en `public/img/`.** Un archivo de 1×1 px cuenta como foto cargada: se traga el placeholder y deja una caja blanca. Si no hay foto real, que no haya archivo.

Las fotos que faltan ya no se piden: la página no genera ningún 404 por ellas.

## Cómo está armado

```
index.html                    portada: cabecera, meta, JSON-LD del <head>, <noscript>
catalogo.html                 catálogo: lo mismo, y sus tres contenedores
ficha.html                    PLANTILLA de las páginas de categoría, de producto y la 404; no se publica
src/main.jsx                  portada: hidrata si el HTML vino escrito, monta de cero en dev
src/main-catalogo.jsx         catálogo: ídem, arma la lista en dev y engancha el buscador
src/main-ficha.jsx            categoría/producto/404: hidrata header y footer, engancha lista y buscador
src/entry-server.jsx          lo que usa el pre-renderizado de la portada
src/entry-server-catalogo.jsx ídem del catálogo (las tres partes por separado) y renderFichas()
src/App.jsx                   el orden de las secciones de la portada, nada más
src/AppCatalogo.jsx           el header del catálogo, el de las fichas y por qué la página está partida
src/data/negocio.js           textos y datos del negocio, los menús, WhatsApp, FICHAS, INTRO_CATEGORIAS
src/data/fotos.js             las 6 fotos
src/data/catalogo-*.js        GENERADOS al compilar desde la API, no versionados
src/data/whatsapp-sitio.txt   GENERADO al compilar: el número del bot, o vacío si los botones van a la farmacia
src/data/agotados.txt         los que el inventario daba en 0: "Posiblemente agotado"
src/catalogo/lista-html.js    arma los 2.860 productos como texto HTML, sin React (y sus piezas)
src/catalogo/fichas-html.js   arma cada página de categoría y de producto, y la 404, como texto; también /domicilio, /desde-afuera, /para/…, /genericos y /componente/…
src/catalogo/vitrina-html.js  la vitrina de la portada: los productos por necesidad, como texto, al compilar
src/catalogo/rutas.js         la dirección de cada categoría y cada producto, sacada del nombre
src/catalogo/buscar.js        el buscador, trabajando sobre el DOM (lo que entiende, en backend/src/busqueda.js)
src/catalogo/estantes.js      las flechas de las repisas, solo con mouse
src/catalogo/dictado.js       el micrófono del buscador: buscar con la voz, donde el navegador sabe escuchar
src/catalogo/recordatorio.js  "Recordármelo en un mes" en cada producto: .ics en el iPhone, Google Calendar en los demás
src/catalogo/avisos.js        "Avisame cuando llegue" automático: suscribe el navegador (public/sw.js) y lo manda a la API
src/catalogo/equivalentes.js  "Mismo componente" (mismo principio activo, dosis y forma), para cada medicamento y /genericos; y lo que lleva cada principio activo, para /componente/…
src/catalogo/llms.js          /llms.txt, el resumen del sitio para los buscadores con IA (lo escribe prerender.js)
src/catalogo/activos.js       los principios activos que se reconocen (ACTIVOS) y activosDe, para Mismo componente y el buscador
src/catalogo/renombres.js     la página que lleva de la dirección vieja de un producto renombrado a la nueva
src/catalogo/normalizar.js    la normalización (buscador, direcciones); aparte para que la portada no cargue el buscador. La definición está en backend/src/normalizar.js
src/components/               una sección por archivo + Foto, Piso, Lightbox, Iconos
src/components/catalogo/      el JSON-LD del catálogo
src/hooks/                    useEstadoTienda, useScroll (header compacto, <body class=cargado>)
src/index.css                 todo el CSS, en un archivo
scripts/traer-catalogo.js     el primer paso del build: la API → src/data/catalogo-*.js
scripts/prerender.js          el último paso del build: todas las páginas y el sitemap
scripts/indexnow.js           le avisa a Bing de las direcciones del sitemap en línea (a mano, después de publicar)
public/                       logo.svg, logo-claro.svg, favicon.svg, apple-touch-icon.png, robots.txt, privacidad.html, sw.js, manifest.webmanifest, img/, fonts/
public/img/productos/         las fotos propias de producto, con la dirección del producto como nombre
DESIGN.md                     el sistema visual: el piso del local (tokens, reglas)
PRODUCT.md                    la verdad del producto, resumida para trabajo de diseño
.impeccable/briefs/sitio.md   el contrato de la dirección visual (solo desarrollo)
backend/src/servidor.js       la API y las rutas del panel (node:http, sin framework)
backend/src/admin.html        el panel, HTML y JS sin dependencias
backend/src/categorias.js     las reglas de categoría
backend/src/normalizar.js     normalizar(): la clave de cada producto, el buscador, el bot y las direcciones del sitio
backend/src/busqueda.js       cómo se entiende lo que escribe la gente (equivalencias, plural, errores de tipeo); lo usan el buscador y el bot
backend/src/bot.js            el bot: la conversación con el cliente, sin base ni red
backend/src/whatsapp.js       el idioma de Meta: la firma, los mensajes de un aviso, cómo se escribe uno
backend/src/atencion.js       el bot en marcha: el webhook, la base y los envíos
backend/src/publicar.js       pedirle a Vercel una compilación (el deploy hook): lo usan el panel y el bot
backend/src/avisos.js         "Avisame cuando llegue": guarda las suscripciones y avisa cuando vuelve a haber
backend/src/push.js           Web Push sin dependencias: el cifrado (RFC 8291) y la firma VAPID (RFC 8292)
backend/LEEME-bot.md          cómo se prende el bot: Meta, las variables, el cupo
backend/db/esquema.sql        productos, candidatos (fotos), publicaciones, altas, notas_cargadas, precios, conversaciones, mensajes_bot, avisos
backend/db/altas.js           productos dados de alta desde el repositorio (los inserta migrar, una vez)
backend/db/notas.js           notas cargadas desde el repositorio (migrar las escribe una vez, si no hay otra)
backend/db/alias-a2.js        los productos que en a2 se llaman distinto que en el sitio: nombre de a2 → producto del sitio
backend/src/notas.js          las reglas de la nota (500 caracteres, sin precios), para el panel y migrar
backend/src/ventas.js         lee el reporte de ventas de a2 (para scripts/ventas.js; lo prueba npm test)
backend/scripts/              migrar, sembrar (carga inicial), buscar-imagenes, ventas
backend/src/a2.js             lo que manda la PC de la farmacia: la clave de cada producto y la sentencia que guarda precios y unidades
pc-farmacia/a2.ps1            el proceso de la PC de la farmacia: copia y lee las tablas de a2, y lo instala (a2.cmd, LEEME.md)
render.yaml                   el Blueprint de Render
```

Sigue **sin haber router**: son dos HTML de entrada en `vite.config.js` (más
la plantilla) y `cleanUrls` de Vercel sirve `catalogo.html` en `/catalogo`,
`catalogo/inyectables.html` en `/catalogo/inyectables` y
`producto/abrilar-jbe-100-ml.html` en `/producto/abrilar-jbe-100-ml`. Quien entra a ver el
horario no descarga 2.860 productos, y quien busca un producto no espera la
galería de fotos.

Las páginas se enlazan con `<a href>` comunes, escritos en el HTML: es lo
único que Google sigue. No hace falta `<Link>`: el de Next y el de React Router
terminan escribiendo ese mismo `<a>`. Un botón que navegue con `onClick` o
`router.push` dejaría a Google sin camino. Por eso los controles de
`prerender.js` buscan el `<a>` y no un `href` suelto.

Sin router, sin librería de estado, sin CSS-in-JS, sin partir el bundle: es una sola página y cada round-trip extra se paga en datos móviles. Las dos únicas dependencias del sitio son `react` y `react-dom`; la del backend es `pg`.

### Hecho

- Secciones de la portada (desde el 7 de noviembre de 2026): hero, la vitrina por necesidad (ver "La vitrina de la portada"), galería mosaico, "Preguntas" (12 preguntas frecuentes desde el 1 de diciembre de 2026; la de fin de año, hasta el 1 de enero), "Visitanos" con horario y mapa, footer. "Qué encontrás" (el mosaico de 6 rubros) y "Por qué la gente vuelve" salieron ese día, a pedido del usuario.
- **Segunda página `/catalogo`** con los 2.860 productos reales y consulta por WhatsApp. Tiene su propia sección más abajo.
- `Header.jsx` recibe `nav`, `inicio` y `cta`, porque el header se usa en las dos páginas y no dicen lo mismo: en la portada el logo lleva al tope y el botón es "Cómo llegar"; en el catálogo el logo vuelve a la portada y el botón es WhatsApp.
- JSON-LD `schema.org/Pharmacy`: nombre, dirección, horario (Mo-Sa 08:00-19:00 y Su 08:00-14:00), Instagram, `telephone` y `geo`. Las coordenadas (14.1061231, -87.1993166) **no se inventaron**: salen del código de inserción que da el propio Google Maps.
- **El logo es el de la farmacia** (3 de octubre de 2026), en lugar del cuadrito verde con una copa redibujada y el nombre en Archivo, que el usuario llamó "logo genérico". La única versión que había era la foto de perfil (una captura de 1054×918 donde el logo mide 588×155 px), así que se vectorizó con potrace (ampliada 8 veces, suavizada y con umbral en 130, que es donde la tinta del trazo iguala la del original) y se corrigió una sola cosa: "an Karlos" estaba 2,5 px más arriba que "Farmacia" y ahora comparten la línea base. **No se compuso con una fuente**: se probaron unas 40 serifas de Google Fonts y las más parecidas (Andada Pro, PT Serif) fallan en alguna letra. Son cuatro archivos en `public/`: `logo.svg` (tinta, el header, 48 px de alto y 182 de ancho, lo mismo que la marca de antes, así que la cuenta del corte de la hamburguesa no cambia), `logo-claro.svg` (el footer, hasta 640 px de ancho, en lugar del nombre grande), `favicon.svg` (la copa sola sobre un círculo blanco, como la foto de perfil) y `apple-touch-icon.png` (180 px, para el iPhone). **Van como `<img>`, no escritos en el HTML**: son 13 KB de trazos y, repetidos en casi tres mil páginas, pesarían tanto como cada página. El `alt` es el nombre del negocio, que queda como texto del enlace. Si algún día aparece el archivo original del logo, se reemplazan esos cuatro archivos y nada más cambia.
- `favicon.svg` y `robots.txt` en `public/`. **El sitemap lo escribe entero el build** (`scripts/prerender.js`), con las 2.877 direcciones. El `<lastmod>` va solo en la portada y en `/catalogo`, con la fecha del build, como el año del footer: escrita a mano se quedaba vieja sola (decía 2026-08-29 después de varios despliegues). En las páginas generadas no va: la base no dice cuándo cambió cada producto, y estampar la fecha del build en casi tres mil direcciones en cada publicación es lo que hace que Google deje de creerle a la fecha del sitemap entero.
- Menú hamburguesa en móvil (≤760px): `aria-expanded`, cierra con Escape devolviendo el foco, cierra al tocar un enlace, y con el panel cerrado va en `visibility:hidden` para que los enlaces no queden tabulables.
- **CTA duplicado a propósito**: "Cómo llegar" está en el header y en el `<li class="solo-movil">` (panel móvil), porque el logo, el botón con su texto y la hamburguesa no caben en 375px. Desde el 9 de noviembre de 2026 el del header no se esconde en el teléfono: queda en su icono (ver "Pasada para el teléfono"). La URL de Maps sale de `negocio.js`, así que se cambia en un solo lugar.
- **Un solo momento animado: el piso en perspectiva del hero** (`Piso.jsx`), 200 baldosas en un plano inclinado que bajan a su lugar al cargar, desde el fondo y el centro, más el trazo amarillo bajo "de verdad". Es una animación de CSS: corre sin JavaScript y con `prefers-reduced-motion` las piezas ya están puestas. Ya no hay `Rev`, `Cortina`, `Split` ni parallax: todo el contenido está visible desde el primer cuadro, y los huecos en blanco que se llenaban tarde al hacer scroll en el teléfono no pueden volver.
- Lightbox: se activa **solo** para las fotos que existen. Desde el 16 de noviembre de 2026 es un `<dialog>` nativo abierto con `showModal()` (guía `dialog` de la skill modern-web-guidance): el navegador pone la página inerte, Escape, el gesto de "Atrás" del teléfono (antes sacaba de la página en vez de cerrar la foto) y la vuelta del foco; las flechas son nuestras. Sin `role="dialog"`, foco atrapado a mano ni `overflow:hidden` en el body. El `display:grid` va solo en `[open]` y los fundidos salen de `@starting-style` y `display … allow-discrete`. La foto va topada al 100% de la caja: el `<dialog>` trae `overflow:auto` de fábrica, y con 94vw se pasaba 6 px en el teléfono y se volvía desplazable.
- **Skill modern-web-guidance** (de Google Chrome, instalada en `.agents/skills/` con un enlace en `.claude/skills/`, sin versionar). El 16 de noviembre de 2026 se pasó `legacy-scan` por `src/` y los HTML: el menú del teléfono anima `height` hasta `auto` con `interpolate-size` donde se puede (Chrome; los demás siguen con `max-height`), Enter en el buscador no cierra el teclado mientras se compone una palabra (`isComposing`), y la foto de cada producto lleva `fetchpriority="high"` (es la imagen más grande de las páginas a las que llega Google). **No se cambió** `[...chips].sort()` por `toSorted()`: no cambia nada para el usuario y Safari de iOS 15 (iPhone 6s y 7) no lo tiene, y ahí se rompería el buscador.
- Badge "Abierto ahora / Cerrado": se calcula en horario de Tegucigalpa (`America/Tegucigalpa`), no en el del visitante, y se refresca cada minuto.
- El año del footer se congela al compilar (`__ANIO__` en `vite.config.js`). Si se calculara en el navegador, entre el 1 de enero y el siguiente despliegue no coincidiría con el HTML pre-renderizado y React avisaría del desajuste. Lo mismo `__HOY__` (desde el 1 de diciembre de 2026), la fecha de la compilación en hora de Tegucigalpa: una pregunta con `hasta` en `PREGUNTAS` deja de salir sola en la primera compilación después de ese día (lo prueba `src/data/negocio.test.js`). Fuera de Vite no existe y salen todas.
- **El trazo amarillo del titular (`.destaca`) va como `background-image` del span, no como un `::after` absoluto.** Un absoluto sobre un inline que se parte en dos líneas toma como bloque contenedor el rectángulo que va del borde izquierdo del último trozo al derecho del primero: cuando "de verdad" quedaba a caballo entre dos renglones ese rectángulo era de ancho cero y Chrome pintaba una astilla verde vertical de 6px al lado del texto. Con `background-size` + `box-decoration-break:clone` cada renglón recibe su propia banda. No volver a la versión con `::after`.
- **El hero tiene que entrar en una pantalla de poca altura.** (Desde el 7 de noviembre de 2026 el lead es una sola frase, medicamentos, cosméticos y domicilio, y los trámites, así que sobra aire: las medidas de este párrafo son de antes.) Muchos monitores de 1080p con escala al 125% dejan ~640-700px de alto útil (1536×~700, la pantalla del usuario). Desde el titular y el lead largos (13 de octubre de 2026: el lead es un párrafo, una lista de cuatro y un cierre; la cuarta es el servicio a domicilio, que el usuario pidió más arriba que el mosaico), el `h1` del hero tiene su propio tope, `3.15rem` (`.hero h1`), y queda en 4 renglones; el lead del hero va más chico y a 58ch, y el aire de arriba del hero bajó a `clamp(28px,2.4vw,36px)`. La foto ya no va pegada abajo: arranca a la altura del titular, en 5:4, con la placa justo debajo (`.hero-media{align-self:start}`). Pegada abajo dejaba un hueco vacío al lado del titular, y estirada a la altura de la columna era un retrato que se salía de la pantalla: el usuario dijo que las dos se veían raras. En 1280×720 los botones terminan en 640px, la placa en 657 y el estado en 690; en 1536×700, 680, 661 y 730. Si se agranda el titular o el lead, lo primero que se cae abajo del corte son los dos CTA. El titular dice "farmacia" desde el 15 de octubre de 2026 ("Tu bienestar y el de tu economía, en tu farmacia del Barrio Guanacaste."), porque es la palabra que más pesa después del `<title>`. Con "Tegucigalpa" pasaba a 5 renglones y los botones terminaban en 731 px en 1536×700: la ciudad queda en el `<title>` y en el lead.
- **Ritmo vertical con dos tokens**: `--aire` (entre secciones) y `--aire-corto` (del encabezado a su contenido) son `clamp()`, así que escalan solos con el ancho. Los pisos son 44px y 22px (llegaron a ser 54 y 30): en teléfono siempre manda el mínimo y entre sección y sección quedaban 108px de blanco seguidos. No volver a poner `section{padding:…}` dentro de un `@media`: los overrides le ganan al clamp y en pantallas medianas el espacio crecía en vez de achicarse. Si hay que apretar o soltar el sitio entero, se tocan esas dos líneas del `:root` y listo.
- **Iconos SVG de línea, dibujados en `src/components/Iconos.jsx`** (rejilla 24, grosor 1.75, `currentColor`, `aria-hidden`). Antes eran emoji: los dibuja el sistema operativo, así que la pastilla se veía azul en Windows, verde en Android y con otro peso en iPhone. No se trajo una librería de iconos porque las dependencias siguen siendo solo `react` y `react-dom`; son diez trazos escritos a mano. Al ser SVG en el JSX salen escritos en el HTML pre-renderizado.
- **Placa de datos en el hero**, bajo la foto (en el teléfono, parada sobre el piso): dirección y horario, con la placa entera enlazada a `mapaBusqueda` y "Cómo llegar" a la derecha. **No lleva rótulos encima de cada dato**: el pin ya dice "dónde" y el reloj "cuándo", y esos dos renglones sacaban el hero del pliegue.
- Los textos de la placa se arman con plantillas (`` `${a}, ${b}` ``) y no con expresiones JSX pegadas: React SSR mete un `<!-- -->` entre cada par de nodos de texto adyacentes y la dirección salía picada en seis trozos dentro del HTML.
- **Placeholder de foto**: solo aparece si un archivo declarado falla (ver "Cómo entran las fotos"). Una versión vieja con rayas diagonales y borde punteado se leía como "imagen rota": no volver a eso.
- **Sección "Preguntas" (`#preguntas`) + `FAQPage` en el JSON-LD.** Es el lugar donde la página habla con las palabras que la gente escribe en Google ("a qué hora abre", "hacen entregas a domicilio", "farmacia en Barrio Guanacaste"), que no son las palabras del resto del sitio. Las 7 preguntas viven en `PREGUNTAS` (`negocio.js`) y de ahí salen las dos cosas: el texto visible y el marcado. **No duplicar el texto en el componente**, o un día dirán cosas distintas. Van siempre abiertas, sin acordeón: el texto de las respuestas es justo lo que se quiere que Google lea.
- El JSON-LD pasó a un `@graph` con `Pharmacy` + `FAQPage`. A la farmacia se le agregaron `areaServed` (Tegucigalpa, Francisco Morazán), `knowsLanguage`, `currenciesAccepted` y un `hasOfferCatalog`, que desde el 7 de noviembre de 2026 lista las 15 categorías del catálogo con su página: las mismas que la vitrina enlaza al pie (antes salía de los `RUBROS` del mosaico). Después llegaron `telephone`, `geo`, `hasMap`, `sameAs` y (15 de octubre de 2026) `image` con las fotos del local que existen y `logo` (`apple-touch-icon.png`: Google pide un logo de al menos 112×112, y el `logo.svg` mide 182×48).
- El `<title>` dice qué es y dónde queda: "Farmacia San Karlos | Barrio Guanacaste, Tegucigalpa". El **nombre no se toca** (esa regla es del Perfil de Empresa); lo que se agrega es el lugar, después de la barra. La descripción (5 de octubre de 2026, texto del usuario) dice cómo encontrarla y cómo pedir: "Farmacia frente a Banco de Occidente, Barrio Guanacaste. Servicio a domicilio y pedidos por WhatsApp." Los dos viven escritos en el `<head>` de `index.html`: el sitio es Vite, no Next.js, y un `export const metadata` no haría nada. Los `og:` de al lado (la vista previa al compartir por WhatsApp) no cambiaron y siguen con sus propios textos.
- **El corte de la hamburguesa está en 1040px** (era 900, y antes 760). Cada vez que entró un enlace al menú hubo que subirlo. Con "Catálogo" son seis: el logo pide ~180px, los seis enlaces con sus separaciones ~600, el botón de la derecha ~150 y el respiro del `.wrap` 56 — unos 990px de mínimo. El número está en dos lados —el `@media` del bloque "menú hamburguesa" y `CORTE_MOVIL` en `Header.jsx`, que cierra el panel al agrandar la ventana— y **tienen que coincidir**. Los otros ajustes de móvil (galería, footer) siguen en 760px: son otro problema.
- **En teléfono el sitio se sentía trabado y con demasiado blanco.** Las causas medidas fueron el `backdrop-filter:blur()` del header pegajoso (obliga a desenfocar el fondo **en cada cuadro del scroll**), los revelados escalonados sin tope y un `IntersectionObserver` que disparaba tarde. Con el rediseño del piso no queda ninguna: el header es de cemento liso y sin desenfoque en todos los tamaños, y no hay revelados. **No volver a poner `backdrop-filter` en el header** ni revelados por sección.
- El header se compacta con un centinela y un `IntersectionObserver` (`useHeaderPegado`), no escuchando el scroll. **Al compactarse no mueve lo que sigue** (18 de noviembre de 2026): lo que el `.nav` pierde de alto (72 → 62) lo devuelve el `margin-bottom` del `header`, con la misma transición. Antes lo de abajo subía 10 px, el *scroll anchoring* de Chrome corría el scroll 10 px para dejarlo quieto, el centinela volvía a la pantalla y el header se agrandaba otra vez: con el scroll entre 8 y 18 px (al empezar a bajar o al volver arriba) la página temblaba unas 35 veces por segundo, en todas las páginas. Era la vibración que notó el usuario. Si cambia el alto del `.nav` o el del pegado, el margen tiene que ser la diferencia.
- **Lo que se levanta con el mouse lleva el `:hover` en algo que no se mueve** (el mismo día): la caja de la vitrina, en su `<li>`; la placa del hero, con un `::after` que cubre los 2 px que deja al subir (la caja no puede: tiene `overflow:hidden`). Con el `:hover` en lo que sube, el mouse en su borde de abajo la dejaba afuera, bajaba y volvía a subir con cada movimiento.
- El piso del `clamp()` del `h1` es `2.3rem`: en teléfono siempre manda el mínimo. **El tope de `3.65rem` no se agranda** (ver arriba); el del hero es `3.15rem`.
- **Nada de huecos de fotos vacíos**: las fotos que faltan no se dibujan. Cuando lleguen `rotulo`, `cosmeticos` y `mostrador`, la galería y "Por qué" se acomodan solas al volver a compilar.
- **El mapa embebido usa el código `pb=` oficial de "Compartir > Incorporar un mapa".** Cuidado con esto: `https://www.google.com/maps?q=place_id:XXX&output=embed` **no funciona** — ese endpoint ignora el `place_id` y cae a la vista del mundo entero (pasó, se vio en producción). El formato `pb=` es el único que centra el mapa y muestra la ficha real del negocio sin clave de API. Si algún día hay que regenerarlo: Maps > la ficha > Compartir > Incorporar un mapa > copiar el `src` del iframe.
- **Los enlaces de Maps usan el Place ID, no una búsqueda por texto.** `mapaBusqueda` y `mapaEmbed` (`negocio.js`) pasan de buscar `"Farmacia San Karlos Avenida Gutemberg..."` al Place ID `ChIJtzEnbnCjb48RNfKx-dlHFsM`. Dos motivos: existe una **"Farmacia San Carlos"** (con C) sin ninguna relación que una búsqueda por texto puede mezclar, y el mapa embebido con una búsqueda genérica mostraba un pin suelto con "No hay opiniones" en vez del Perfil de Empresa real (reseñas, fotos, horario). El Place ID es el mismo que usa el enlace para pedir reseñas — está anotado en la memoria del proyecto, no solo acá.
- **"Cómo llegar" usa el formato de enlace que documenta Google** (5 de octubre de 2026): `https://www.google.com/maps/search/?api=1&query=<lat>%2C<lng>&query_place_id=<Place ID>`, armado en `negocio.js` con `placeId` y `geo`. Antes era `/maps/place/?q=place_id:…`, un atajo sin documentar: el formato con `api=1` es el que Google promete que abre igual en el navegador y en la app de Maps del teléfono (19 de 23 impresiones de Search Console fueron en teléfono), y el mismo atajo `q=place_id:` ya había fallado en el mapa embebido. `query` son las coordenadas y no el nombre: Maps solo lo usa si no encuentra el Place ID, y en ese caso es mejor un pin en la farmacia que una búsqueda por texto que puede dar con la "San Carlos". **Para comprobar sin abrir Maps que el enlace y el mapa son la misma ficha**: el Place ID es base64 y, decodificado, trae el par que va en el `!1s` del código de inserción, donde Google la rotula "Farmacia San Karlos". `node -e "const b=Buffer.from('ChIJtzEnbnCjb48RNfKx-dlHFsM','base64url');console.log(b.readBigUInt64LE(3).toString(16), b.readBigUInt64LE(12).toString(16))"` da `8f6fa3706e2731b7 c31647d9f9b1f235`. Si un día se cambia uno de los dos, ese par tiene que seguir coincidiendo.
- **"¿Ya nos visitaste?" en Visitanos** (4 de noviembre de 2026): un bloque con estrella (`estrella` en `Iconos.jsx`) y el enlace "Dejanos tu opinión en Google", que abre directo el cuadro para escribir una opinión (`NEGOCIO.resenas`, armado con el Place ID). Las opiniones son lo que más pesa para salir en Maps. Se pide a todos igual, sin "si te gustó": filtrar a quién se le pide va contra las reglas de Google.
- **Los títulos del pie son `h2`** (eran `h4`, 4 de noviembre de 2026): en las páginas de producto y en la 404 el título anterior es el h1 o un h2, y Lighthouse marcaba el salto. Con eso, portada y producto dan 100 en accesibilidad, buenas prácticas y SEO (Lighthouse en el teléfono, ese día).
- **Bloque "Llamanos" en Visitanos**, con `tel:` para que en el teléfono el número sea un toque, no texto para copiar. El ícono nuevo (`telefono` en `Iconos.jsx`) sigue el mismo lenguaje visual que los demás: rejilla 24, grosor 1.75.
- **Vercel Web Analytics** con el `<script>` de `/_vercel/insights/script.js` en el `<head>` de `index.html` y `catalogo.html`, **no con el paquete `@vercel/analytics`**: el paquete sumaría una dependencia y hace lo mismo. Sin cookies, así que no pide aviso de consentimiento. Tiene que estar activado en Vercel > Analytics; en `npm run dev` y `preview` ese archivo da 404, y es normal.
  **Las visitas propias no cuentan** (13 de octubre de 2026): un navegador que entra una vez con `?no-contar` queda marcado (`localStorage['va-disable']`) y el `beforeSend` descarta sus visitas; `?contar` lo desmarca. El script de Vercel ya descarta solo los navegadores automatizados (`navigator.webdriver`, "Headless"). Hacía falta: en la primera lectura, el 40% de las visitas venía de EE. UU. desde el 2 de octubre, casi todas a `/catalogo/cuidado-del-bebe` y sin referencia de Google, que coincide con las sesiones de Claude en la nube probando producción. **Al probar producción, entrar primero con `?no-contar`.** Los clics en WhatsApp no se miden (los eventos son del plan Pro): la cuenta real son los mensajes que llegan con "les escribo desde la página".
- **Sin transición al tocar un producto** (16 de noviembre de 2026, pedido del usuario: "en móvil parece como que se traba"). Del 11 al 16 de noviembre la foto tocada viajaba de la lista a la ficha y volvía al salir, con una transición nativa entre documentos (`@view-transition` y un `<script>` en el `<head>` de los tres HTML, `src/transicion.js` y `view-transition-name` en `index.css`). En el teléfono, la captura de la página vieja y el `<link rel="expect" blocking="render">` de la vuelta frenaban el cambio de página y se sentía trabado. Se sacó todo: ahora el producto abre directo. El resto de las animaciones sigue igual. **No volver a ponerla** sin probarla en un teléfono de verdad; el código está en el commit 20697e9 y lo que se aprendió (por qué la regla iba en el `<head>`, el `pagereveal`) en "La transición de la foto se cancelaba".
- **Tipografía Archivo autoalojada** (`public/fonts/archivo.woff2`, 33 KB): la latina del eje de peso 400-850 a ancho normal, recortada con fontTools desde la de Google Fonts. El eje de ancho duplicaba el peso y se sacó. Va con `preload` en los dos HTML y `font-display:swap`. Ya no hay pedido a Google Fonts: lo único de afuera son el mapa embebido y el script de Analytics.
- Bug de contraste corregido: `.nav a` (0-1-1) le ganaba a `.btn-p` (0-1-0) y el botón del header salía gris sobre verde (1.6:1, ilegible). Ahora `.nav a:not(.btn)`, contraste 9.36:1. Cualquier botón nuevo dentro del `.nav` tiene que llevar la clase `.btn` o vuelve el problema.

### Pasada para el teléfono (9 de noviembre de 2026)

Pedido: "mejora todo el UI/UX y optimizala para móvil". Con Impeccable (adapt
y polish) y la skill mobile-native. No cambió el mundo visual ni un texto: se
recorrió cada página en 320, 360 y 375 px y se corrigió lo que el teléfono
hacía mal. Lo que queda como regla:

- **Ningún `:hover` suelto.** Todos van dentro de
  `@media(hover:hover) and (pointer:fine)`. En una pantalla táctil el
  navegador deja el `:hover` puesto después del toque: la foto de la galería
  quedaba oscurecida al cerrar el visor y el botón, "pasado por encima" hasta
  tocar otra cosa. Había 16 sueltos. La excepción es `.cat-flecha:hover`: las
  flechas solo se dibujan con mouse.
- **Lo que se toca responde solo.** `-webkit-tap-highlight-color:transparent`
  va en `html` (antes solo en "Agregar") y, a cambio, todo `a`, `button`,
  `summary` y `[role="button"]` se apaga a .7 mientras está apretado. Algo
  tocable que no sea uno de esos necesita su propio `:active`.
- **44px para el dedo**, por tipo de puntero (`@media(pointer:coarse)`, al
  final de `index.css`) y no por ancho: los chips (eran 38), la cruz del
  buscador (36), quitar de la lista (40), las categorías de la vitrina (40) y
  los enlaces del pie y de Visitanos (24). En las migas y en el título de una
  repisa crece solo el área que responde (relleno con margen negativo), sin
  mover nada: en 360×660, con foto, el botón de WhatsApp de la ficha sigue
  terminando en 542 px. "Agregar" se quedó en 42: subirlo movía las cuatro
  medidas de `content-visibility`.
- **El botón del header, en el teléfono, es su icono** (44×44, al lado de la
  hamburguesa): el pin de "Cómo llegar" en la portada y WhatsApp en el
  catálogo, las categorías y los productos. Antes se escondía, y en el
  teléfono no había ninguna acción a mano fuera del menú. El `cta` de
  `Header.jsx` lleva `icono`, y el texto va en un `<span>` que el CSS esconde
  a la vista y deja para el lector de pantalla. En 320 px el logo baja a 40 de
  alto para que entren los tres (pedían 286 px de 280).
- **El título de la categoría no se pega en el teléfono** (560 px o menos, de
  ancho o de alto): con el header y el buscador eran 207 px fijos, un tercio
  de una pantalla de 640. Desde que buscar junta todo en una lista hay una
  sola categoría en pantalla, así que ya no separaba nada.
- **`theme-color` es el color del header** (`#FFFFFF`, en los tres HTML).
  Decía `#EFF1EB`, el gris cemento de la primera versión, y Chrome pintaba su
  barra de un color distinto al del header que tiene pegado.
- **`viewport-fit=cover`** en los tres HTML: sin eso `env(safe-area-inset-*)`
  vale 0, y la barra de la lista ya lo usaba. El lateral del `.wrap`, el panel
  del menú, los botones del visor y el pie usan `max(…, env(…))` para no
  quedar bajo la muesca con el teléfono acostado.
- El campo de búsqueda lleva `autocorrect="off"` y `autocapitalize="none"`: el
  teclado del iPhone cambiaba los nombres de los medicamentos por palabras
  del diccionario.
- De paso: el botón de la receta del encabezado de `/catalogo` iba pegado al
  párrafo, sin un pixel (`.cat-receta` no tenía regla), en todos los tamaños;
  y las 15 categorías al pie de la vitrina, que en el teléfono caían en nueve
  renglones desparejos, van en dos columnas parejas.
- **Sin probar en un teléfono de verdad.** Todo se midió con la emulación del
  navegador (Chromium), que no reproduce el `:hover` pegado, la muesca ni el
  teclado. Lo que más conviene mirar en un iPhone, parado y acostado, es lo de
  `viewport-fit=cover`.
- Cada página pesa unos 0,5 KB más: el icono del botón del header va escrito
  en el HTML.

### El catálogo, al nivel de la portada (1 de octubre de 2026)

Pedido: "mejorá el catálogo para que se vea igual de bonito". Mismo
funcionamiento, mismo HTML de la lista (ni un cambio en `buscar.js` ni en
`lista-consulta.js`); cambió cómo se ve:

- **Encabezado con la foto de los estantes** al lado del titular, sobre una
  banda verde muy clara, y abajo el **canto de madera** del estante (reemplaza
  la cenefa, que a 28px se leía como un cierre de cremallera). La foto es
  perezosa y en ≤760px no se muestra: en el teléfono el buscador tiene que
  quedar a la vista sin bajar, y así ni se descarga.
- **Cada categoría es una placa clara** con su título adentro (pegado arriba,
  con el fondo de la placa), como las preguntas de la portada.
- **Color e icono por tipo de producto** en las miniaturas sin foto y en el
  título: `lista-html.js` escribe `data-tipo` en cada `<section>` deduciéndolo
  del nombre de la categoría con reglas (`TIPOS`), y el CSS
  (`.cat-grupo[data-tipo]`) pone `--tono` e `--ico`. Cuatro tonos de la
  paleta del local (verde, mostaza, madera, agua). Una categoría que no
  coincida con ninguna regla cae en "otros" (una bolsa, en gris verdoso).
- Buscador con borde fino y sombra suave, filtros con la cuenta en una
  pastillita, "Agregar" como pastilla verde clara sin borde.

### Tercera pasada: más profesional (30 de septiembre de 2026)

Pedido del usuario: "que se vea visualmente más profesional, aún más bonita".
La estructura quedó; lo casero estaba en la ejecución, y se corrigió ahí:

- **Los pisos, bajados de tono.** El del hero y la cenefa usan el verde de la
  foto más claro con el taco en verde oscuro (no negro), la sombra de la pared
  más suave y un degradado abajo que lo disuelve en el suelo. A todo contraste
  parecía un render de videojuego al lado de la foto real. El de Visitanos es
  una versión pálida (`--baldosa-clara`) que ya no compite con el panel.
- **El mosaico, sin marco**: esquinas redondeadas, cintas de 10px y tacos verde
  oscuro solo en los cruces de adentro. La foto de los estantes va a todo
  color; el oscuro sube en diagonal solo donde va el texto.
- **Las razones, en tarjetas** claras sobre la pared, cada una con su icono
  (`persona`, `charla`, `capsula`, `corazon` en `Iconos.jsx`, el nombre en
  `RAZONES.ico`) al lado del título. Zócalo de 6px en vez de 12.
- Sombras de botones cortas y pegadas; grano del ladrillo casi imperceptible.

### Segunda pasada: el local por dentro (30 de septiembre de 2026)

El usuario vio la primera versión del piso y dijo que había quedado
"demasiado simple, ya no parece una plantilla, pero quedó vacío y feo". Lo
medido: el suelo gris cemento en toda la página, solo el piso del local (sin
paredes, madera ni la calidez de las fotos), tres cajas grises de fotos
faltantes, un manchado que se leía como camuflaje, la franja de baldosas plana
y todo cuadrado y sin profundidad. Se mantuvo la idea y se llenó con el local
entero:

- **El hero es una escena**: la pared arriba, el piso **en perspectiva** abajo
  (`rotateX` dentro de un contenedor con `perspective`), el zócalo de madera
  donde se juntan, y la foto y su placa paradas sobre el piso.
- **La pared mostaza** (#E6CD6C) con zócalo de madera en "Por qué la gente
  vuelve": las cuatro razones en dos columnas grandes.
- **La pieza de medicamentos lleva la foto de los estantes** (las cartulinas de
  ABBOTT, FERRER, KARNEL), con el ladrillo abajo para el texto.
- **Suelo blanco de cal** (#F6F7F2) en vez de gris; placas claras con una sola
  sombra teñida de verde; 10px en placas y fotos, 8px en controles.
- Grano fino en vez de manchas; las preguntas en una placa con WhatsApp al lado;
  el canto de madera bajo cada categoría del catálogo.
- Las fotos que faltan no se dibujan (ver "Cómo entran las fotos").

La leyenda creció: piso donde se habla del lugar, pared donde habla la gente,
madera en zócalos y estantes, cenefa en umbrales. Todo en `DESIGN.md`.

### Rediseño: el piso del local (30 de septiembre de 2026)

Se reemplazó el mundo visual entero con las skills Impeccable (que manda) y
Taste. Textos, anclas, datos, SEO y funcionamiento no cambiaron. La dirección
salió de un sorteo entre siete sistemas del mundo real de la farmacia y la
eligió el usuario: **el sitio colocado como el piso del local**, el ladrillo
hidráulico verde con cintas blancas y tacos negros que se ve en
`public/img/interior.jpg`. El sistema completo está en `DESIGN.md`; el contrato
de la dirección, en `.impeccable/briefs/sitio.md`.

- **Leyenda estricta**: el piso aparece solo donde se habla del lugar físico
  (el hero, el mosaico de "Qué encontrás", la placa de "Visitanos"). La cenefa, una hilera de baldosas chicas, marca un umbral: el
  borde del footer del catálogo (en la portada el footer va sin cenefa porque
  viene pegado al piso de Visitanos). El encabezado del catálogo termina en el
  canto de madera del estante.
- La baldosa es un SVG en `--baldosa` (`index.css`), dibujado de la foto: el
  cuadro verde con su X apenas marcada, la cinta y un cuarto de taco en cada
  esquina; repetida, los cuartos forman los tacos. El manchado del cemento es un
  `feTurbulence` dentro del mismo SVG.
- En el mosaico de rubros, los tacos de los cruces los dibuja el `::before` de
  cada pieza, que se estira el ancho de la cinta hacia afuera y pinta un
  cuadrado negro en cada esquina. Domicilio va en la pieza negra.
- Suelo de cemento frío (#EFF1EB), nunca crema; la segunda pasada lo cambió
  por blanco de cal porque el gris se veía apagado. Amarillo de cartulina solo
  para marcar: el trazo del titular, la selección y el número de la lista.
- **El hero lleva la foto del interior**, no la fachada: los estantes llenos
  dicen "farmacia" de un vistazo y abajo se ve el piso verde. La fachada pasó a
  la galería y sigue siendo el `og:image`.
- Archivo en un solo archivo autoalojado; esquinas de 4px en todo, sin
  píldoras; iconos del visor (`cerrar`, `anterior`, `siguiente`) dibujados en
  `Iconos.jsx` en lugar de los caracteres de la fuente.
- El catálogo es el estante, no el piso: renglones de tabla con una línea
  abajo en vez de tarjetas, cuentas con números tabulares, la barra de la lista
  en verde noche con el número en un cuadrito de cartulina.

### Rediseño con las skills Impeccable y Taste (septiembre 2026)

La primera pasada refinó la portada sin cambiar de identidad (verde, Figtree,
mismos textos y anclas). El mundo visual de esa pasada lo reemplazó el piso del
local, pero lo que se sacó entonces por delatar una plantilla hecha en serie
sigue afuera, y **no hay que volver a ponerlo**:

- **Sin rótulos chicos en mayúsculas espaciadas** arriba de los títulos ni como
  títulos de bloque (el "Barrio Guanacaste · Tegucigalpa" del hero, los de
  Visitanos, los del footer, el "Catálogo · N productos"). El dato que
  llevaban pasó al texto: el barrio va en el párrafo del hero y la cantidad de
  productos abre el párrafo del catálogo.
- **Sin halos radiales** de fondo en el hero, el catálogo ni el footer. Ahora
  ni siquiera hay lavado: el suelo es cemento liso.
- **Sin seis tarjetas iguales con el icono en una cajita.** (Desde el 7 de
  noviembre de 2026 el mosaico no está: lo reemplazó la vitrina, que muestra
  productos.) "Qué encontrás" era un mosaico (`.rubros`, áreas de grilla): medicamentos grande y con enlace al
  catálogo, domicilio en la pieza negra con WhatsApp, el resto iguales y cada
  uno con enlace a su categoría (ver "Las páginas de cada categoría"). Ninguna
  pieza se mueve al pasar el mouse: en las enlazadas se mueve la flecha. El
  mosaico depende del orden de `RUBROS`; si cambia la cantidad, hay que rehacer
  las `grid-template-areas`.
- **Sin 01/02/03** en "Por qué la gente vuelve": la frase va grande.
- **Sin marquesina.** Repetía las categorías que el mosaico ya dice, y el `✚`
  era un carácter de la fuente, no un icono.
- **Sin zoom en las fotos al pasar el mouse**: solo se oscurece el borde de abajo.
- **Un nombre por acción**: "Cómo llegar" para Maps (header, placa del hero,
  Visitanos) y "Escribinos por WhatsApp" para WhatsApp (hero, mosaico,
  catálogo). No volver a poner "Abrir en Google Maps" al lado de "Cómo llegar".
- **El botón principal del hero es WhatsApp** y el secundario el catálogo:
  resuelven algo sin salir de casa. Instagram pasó a Visitanos y al footer.
- Visitanos es **un solo panel** con divisiones, no cuatro tarjetas. El footer
  suma una columna de contacto.
- Sin guiones largos ni rayas en el texto visible: el horario dice
  "8:00 a.m. a 7:00 p.m.".
- La selección de texto, el cursor, la barra de desplazamiento y el subrayado
  están teñidos con la paleta (`::selection`, `scrollbar-color`, etc.).

Las dos skills piden iconos de una librería; acá siguen siendo los trazos de
`Iconos.jsx` porque la regla del proyecto (solo `react` y `react-dom`) manda
sobre las dos. Se agregó `flecha` en lugar del carácter "→".

### Referencia visual: landonorris.com

Se tomó ese sitio como referencia en la primera pasada. Lo **descartado a propósito**: su página pesa 12.000 px con 133 imágenes, 21 `<canvas>` y jQuery. Acá el JS es ~65 KB comprimido. Nada de scroll-jacking ni WebGL: rompen el móvil y no aportan a que la gente encuentre la dirección y el horario.

**Ojo al verificar animaciones**: el navegador de pruebas puede tener `prefers-reduced-motion: reduce` activo, y ahí el piso del hero aparece ya colocado. Es lo correcto, no un fallo. Y ojo al capturar el teléfono: Chrome sin cabeza no dibuja por debajo de ~500px de ancho aunque se le pida `--window-size=390`; hay que emular el dispositivo por el protocolo de DevTools (`Emulation.setDeviceMetricsOverride`) o las capturas salen cortadas a la derecha.

### Pendiente

1. **Faltan 2 de las fotos del local** (`rotulo`, `cosmeticos`). Ya están `fachada.jpg`, `interior.jpg` y `estantes.jpg`, procesadas a 1200px de ancho y ~160 KB con Pillow; el interior va en el hero, los estantes en la galería y arriba del catálogo, y la fachada en la galería y en el `og:image`. Las que faltan no se ven (no hay huecos); cuando lleguen, se copian y se vuelve a compilar. `mostrador.jpg` iba al lado de "Por qué la gente vuelve", que salió el 7 de noviembre de 2026: ya no tiene lugar y se sacó de `fotos.js`. Ver `public/img/LEEME.txt`.
   **`interior.jpg` está retocada** (13 de octubre de 2026, pedido del usuario): con Nano Banana 2.1 (Higgsfield) se limpió la pared y el piso, el mueble quedó con un barniz parejo y se sacaron el banco y la foto pegada en el refri (con GPT Image 2, pegando solo esa zona), pidiendo no tocar productos, encuadre ni piso. La original está en el historial de git (la versión anterior al commit "Foto del interior retocada"). Si se vuelve a retocar, que siga siendo el mismo mueble y el mismo local: quien llega tiene que reconocerlo.
   **`fachada.jpg` está limpiada** (13 de octubre de 2026, pedido del usuario), **sin IA**: Higgsfield se quedó sin créditos y Weave no está vinculado a la cuenta de Figma. Con OpenCV, en un entorno de Python aparte, se borraron los cables sueltos de la pared (*inpainting* Telea) y la franja de púas oxidadas sobre la cornisa (tapada con la pared que tiene justo arriba; donde un cable cruzaba la cornisa se copió la cornisa de al lado, porque el inpainting le mellaba el filo), y la pared, que tiraba a azul, quedó blanca. **Siguen las tres motos, el guardia y la persona en la puerta**: sacarlos pide un modelo generativo (el mismo pedido que el interior, con créditos). La original está en el historial de git (la versión anterior al commit "Fachada sin cables ni la franja oxidada"). Lo que más sumaría sigue siendo una foto nueva, temprano y sin motos, con el rótulo a la vista: esta no muestra el nombre.
   **`estantes.jpg` está mejorada** (13 de octubre de 2026, también sin IA y con OpenCV): estaba oscura (mediana 118, la pared y los cajones en sombra). Se levantaron medios y sombras, contraste local suave para que se lean las cartulinas, vibrancia y un enfoque leve; las manchas de la pared crema se suavizaron solo sobre la pared (máscara por tono y por superficie lisa, sin tocar cajas, cartulinas ni madera). Productos, cartulinas y encuadre no cambiaron.
2. **Hecho** (confirmado el 15 de octubre de 2026): el Perfil de Empresa de Google tiene el sitio web, el 3282-8249, WhatsApp como chat y los enlaces a Facebook e Instagram.
3. **Revisar el catálogo con el dueño antes de publicarlo.** Entran los 2.860 productos tal como están en el sistema, que fue lo pedido, pero adentro hay 385 fichas con existencia 0, costo 0 y sin ventas que el informe del adaptador ya marcó como fichas muertas que nunca se depuraron, y descripciones con números viejos pegados al nombre (cinco "Algodon Bolsa" traían el precio, "(36.00)": se les sacó el 13 de octubre de 2026 directo en la base). Depurar el catálogo es decisión de él, no de la página; ahora se hace desde el panel, ocultando productos, y "Publicar cambios". **Con las páginas por producto esto pesa más**: cada ficha muerta es ahora una página que Google puede indexar y mostrar. Ocultarla en el panel y publicar la saca del sitio y del sitemap (su dirección pasa a la 404).
   **La lista para el dueño** (15 de noviembre de 2026): `fichas-muertas-para-revisar.xlsx`, los 391 productos sin ventas, sin existencia en a2, sin nota y sin foto. **130 nunca salieron en Google** en 3 meses (esos son los que conviene ocultar); los otros 261 sí salieron (1.945 impresiones entre todos, Calcigenol Doble, Novavit Infantil y Mentis arriba), y alguien los busca: si se pueden volver a traer, mejor dejarlos. Search Console muestra 1.000 filas como máximo: las impresiones se sacaron filtrando las páginas por la primera letra (`page=*/producto/a`, con 90 días), y así salen **1.884 páginas de producto con impresiones**, no las 992 de las lecturas anteriores. La planilla trae una columna "Qué hacer" para que la llene él; ocultar se hace en el panel.
   **Los 130 se ocultaron el mismo 15 de noviembre**, a pedido del usuario (la hoja "Nunca salieron en Google" es la lista exacta: para volver atrás, se muestran desde el panel o con un `update productos set visible = true where nombre = any(...)`). Los 261 quedan para que decida el dueño. **Cuatro de los 130 se volvieron a mostrar el 22 de noviembre**: tenían unidades en a2 con otro nombre, y por eso parecían sin existencia (ver el pendiente 8). `backend/.env` de la PC del usuario no tiene `VERCEL_DEPLOY_HOOK`: un script local que llame a `pedirCompilacion` falla; se publica con `git push` o desde el panel.
4. **Consultar si publicar una lista de medicamentos con receta necesita algún resguardo.** La página no publica precios, no vende en línea y avisa que hay que llevar receta, que es lo más conservador posible, pero la lista incluye antibióticos y medicamentos controlados por su nombre comercial. Vale una consulta antes de que la indexe Google. **Con las páginas por producto cada uno de esos medicamentos tiene ahora su propio resultado en Google** ("Tramacet en Tegucigalpa"), así que la consulta es más urgente que antes. Si hiciera falta sacarlos, lo más simple es ocultarlos en el panel; si hiciera falta dejarlos en la lista pero sin página propia, se filtra en `paginasDeFichas` (`fichas-html.js`) y el sitemap y los controles se acomodan solos. **Desde el 7 de noviembre de 2026 también salen en la portada**, en la vitrina (diabetes, presión y corazón…), con el aviso "traé tu receta": lo decidió el usuario. Los controlados no (`NO_EN_VITRINA` en `negocio.js`); si la consulta dice que tampoco los de receta, se suma su principio activo ahí.
5. **Mandar el sitemap en Search Console** (Sitemaps → `sitemap.xml`) después del primer despliegue con las páginas por producto, y mirar en unas semanas el informe de páginas: es normal que Google indexe primero las categorías y los productos más buscados, y que deje parte de los demás en "Rastreada, sin indexar". Al enviarlo, las URLs descubiertas tienen que dar unas 2.877 (las dos páginas, las 15 categorías y los productos visibles); si dan 2, en producción sigue el sitemap viejo, el de antes de las páginas por producto. La primera lectura de Search Console está en su sección, más abajo.
6. **Escribir las notas de los productos con más impresiones** (ver "El
   panel"). Las 10 primeras de Search Console (los dos Ultimox Plus,
   Dermicosis, Rubadol Forte, Mencetamol, Enantyum, Sulfadiazina, Kemicol,
   Mirticir, Irbesartan) se cargaron el 13 de octubre de 2026 con un texto que
   pasó el usuario. El mismo día el usuario pasó una planilla
   (`productos-farmacia-san-karlos.xlsx`) con la descripción de los 200 más
   vendidos, cada una con su fuente: se cargaron las **155** sin marca de
   revisión (las 10 de antes venían iguales). **Quedan 37 con "Revisar = Sí"**
   (el principio activo se dedujo del nombre o de otra presentación, p. ej.
   "posiblemente lorazepam" en Sedatival): no se publican hasta confirmarlas
   con la caja. **Falta que el dueño las lea en el panel** y confirme cada
   principio activo y cada advertencia: es lo que la farmacia dice de un
   medicamento con su nombre.
   **Puestos 201 a 300** (13 y 14 de octubre de 2026): Claude buscó una nota
   de 3 renglones para cada uno, con su fuente (MedlinePlus, Vademécum,
   fichas de fabricantes y reguladores), en dos planillas
   (`notas-propuestas-lote-1.xlsx` y `-2.xlsx`). De 98: **47 "Lista para
   revisar"**, que el usuario aprobó subir sin esperar al dueño y que entran
   desde `backend/db/notas.js`; **17 dudosas** (fórmula de otro país o
   deducida del nombre: Ibuwin, Metoclon, Ciruelax, Cataflan, Betaderm GC,
   Butam, Rocefort, Cobalin, Lagrimax, Oralectril…), que no se publican hasta
   confirmarlas con la caja, y **33 sin datos públicos** (Ilomida, Phenetabs,
   Insomnium, Tag Balsámico, Decalan, Dmujer…), que quedaron sin nota. Lo que
   se aprendió: las marcas centroamericanas casi nunca tienen la fórmula
   publicada, y la fuente segura es la caja; "Insomnium" es zopiclona en
   Argentina y otro producto en Honduras. Las 47 también las tiene que leer
   el dueño en el panel.
   **Puestos 301 a 350** (14 de octubre de 2026, `notas-propuestas-lote-3.xlsx`):
   **25 listas**, aprobadas igual que las 47 (genéricos con MedlinePlus,
   Pedialyte, Vick, calamina, loción escabicida y el material: jeringa,
   venoclisis, bisturí, guantes, alcohol, algodón); **9 dudosas** (Dorixina
   Relax, Nodik, Multiflora Advance, Urogesic 3D, Vital Fuerte, Oralectril
   Diabetic, Rábano Yodado, Matricaria, Dermacare Azufre) y **16 sin datos**
   (Andicort, Andivagil "C", el antiespasmódico de Corinfar, Novular, Kfenac,
   Panadol Noche en sobre…). Los "Algodon Bolsa" van en `notas.js` con y
   sin el precio viejo del nombre: la copia del catálogo lo traía y en la
   base se sacó el 13 de octubre, así que la nota del de 20 g, subida el 14
   con el nombre viejo, pudo no haber entrado. Entra el que coincida con la
   clave de hoy; el otro se avisa en el registro de Render.
   **Puestos 351 a 400** (14 de octubre de 2026, `notas-propuestas-lote-4.xlsx`):
   **21 listas**, aprobadas igual (cetirizina, tinidazol, metformina,
   colchicina, sulfato ferroso, Voltaren SR, CardioAspirina, Dolo-Neurobion,
   ambroxol, nafazolina, Nestógeno 1, Koleston, Kotex y el material:
   mariposa, gotero, guantes, solución salina); **5 dudosas** (Gencloben,
   Neobol spray, Vick 44, Cofal Fuerte, Oralectril Uva) y **23 sin datos**
   (Citrolax, Complevit, KoldGrip, Litodex, Muksolve DX, Pressar,
   Mesygest…). "Enantyum C" quedó aparte: Enantyum es de los 10 de Search
   Console y no se sabe si esa nota es de esta presentación.
   **Puestos 401 a 450** (14 de octubre de 2026, `notas-propuestas-lote-5.xlsx`):
   **29 listas**, aprobadas igual (Voltaren ampolla, Zentel, Abrilar,
   Neurobion 25.000, Leche de Magnesia Phillips, Insulex N, albendazol,
   betametasona, ketoconazol, agua oxigenada, Calcitab, complejo B, los
   condones Vive Amor y Fresa y el material e higiene); **2 dudosas**
   (Pressar D, Vive Retardante) y **19 sin datos** (Andicox-2, Andiprazol,
   Blancoderma, Sarpiol, Viscof D, Alicol D…). Las Pringles y los M&M
   quedaron sin nota a propósito: no son productos de salud.
   **Puestos 451 a 500** (14 de octubre de 2026, `notas-propuestas-lote-6.xlsx`):
   **22 listas**, aprobadas igual (Buscapina, Canesten óvulo, Tums,
   Núcleo CMP Forte, quetiapina, atorvastatina, tadalafilo, sulfadiazina de
   plata, vitamina K, Mertiolate, Durex Extra Seguro y el material); **9
   dudosas** (Cyclofen y Daniele, anticonceptivos con la fórmula de otro
   país; Pressar D 300/25, Dermizol crema y champú, Beclogen Trio, Aeroom,
   Nostrila, Oralectril Piña) y **19 sin datos** (Andilisyn, Ara C D,
   Rebasin, Sukrol, Trimetose, Fastlax…). La sulfadiazina de plata va
   aunque "Sulfadiazina" sea de los 10 de Search Console: si ese producto ya
   tiene nota, `migrar` no la pisa.
   **Puestos 501 a 550** (14 de octubre de 2026, `notas-propuestas-lote-7.xlsx`):
   **20 listas**, aprobadas igual (Ilacox, levofloxacina, Lioton, loratadina,
   aciclovir, Advil, Aldactone, acetaminofén MK, Panadol gotas, Gerber,
   Povidine espuma y externa, Medicasp, Umbrella, Off, árnica y el material:
   vendas, solución salina, algodón); **9 dudosas** (Fineuron, Fosfocil, que es de México,
   Ibutec, Nostrila spray, Pressar 150, Suerox, Unicil 6.3.3 y los dos Acetan)
   y **21 sin datos** (Hidroxyl-Q, Hilip, Mycozol NF, Neocortand, Relaflex en
   ampolla, Tusilexil, Uromicina Plus, los lubricantes Vive…). Con el de 100 g
   ya tienen nota los cinco "Algodon Bolsa" que traían el precio pegado.
   **Puestos 551 a 600** (15 de octubre de 2026, `notas-propuestas-lote-8.xlsx`):
   **33 listas**, aprobadas igual (Alopur, Andifenicol, Andi-Vagil C 100,
   Ara-C D 40/12,5, Azil, Beta 2 Pan, Candesar, Cetrix, Clavulin 12 h,
   Clopafar, Clovagil, Cofal Fuerte 120 g, los dos Coldex, Colipax, Dolgenal,
   Dolo-Medox, Flamydol, Eutirox 25, Fleet, Gabrosidina, Andigent A-160 y el
   material e higiene); **8 dudosas** (Andicort 500, AndiGen, Bactifin Plus
   400, Bisopress, Borbalan, Clobegen MK, Fadroxil, Gamabenceno) y **9 sin
   datos** (Antialcohólicas, Aseptosan, Broncopulmin D, Callomap, Clindaris,
   Etifenac, Frotal, Gammamineral, Gelosan). La fuente nueva de este lote es
   Farmacias Punto Farma (puntofarma.hn), una cadena hondureña que publica la
   composición de las marcas centroamericanas (Andifar, Pharmaetica, Benessi,
   Henie); a veces la ficha trae texto copiado de otro producto, así que de
   ahí sale la composición y el resto se contrasta con MedlinePlus. Con ella
   se podrían revisar el Andivagil "C" 500 mg x 2 (lote 3), el Ara C D
   20/12.50 (lote 6) y el Cofal Fuerte de 60 g (lote 4). Colipax lleva una
   benzodiacepina: es de los controlados del pendiente 4.
   El orden por ventas sale de la copia del catálogo del 29 de septiembre;
   el siguiente lote empieza en el puesto 601.
   **Lote 9, por impresiones** (16 de octubre de 2026,
   `notas-propuestas-lote-9.xlsx`): en vez de seguir por ventas, los 81
   productos sin nota con más impresiones en Search Console (la tercera
   lectura, hasta el 14 de octubre), porque es la lista que Google ya
   muestra. **51 listas**, aprobadas por el usuario el mismo día (Ulticlox,
   Torvafar FB, Megliben 1000/4, Liposan 40, Daflon 1000, Ongus, Tramadol,
   Pasinerva, Sinufar D, Microdacyn, Azil crema, Zitromicin 1200, Rebasin,
   Pressar Plus 300/5, Glicemet, Nomagest, Diane 35, Cyclo 3 Fort, Clonadex,
   Eticlin, Tri-Clor Plus, Neobol spray, Escitalopram Calox, Metotrexato…);
   **12 dudosas** (Dovec "H" crema, Tusifar, Gencloben, Adolex jarabe,
   Nostrila gotas, Traxil 0.5, Matricaria, Aseptosan, Borbalan D, Megliben
   1000/2, UltraDoceplex x 12 ampollas bebibles, Calcigenol Doble) y **18 sin
   datos** (Depurol, Tartarosal, Durofil, Vitamicin, Sulfobon, Andovical
   ungüento, Sal Hepática, Sulfabismuto, Gamesan, Intrafer TF 500, Rasquisan,
   Exgas Forte, Fenoket "M", Griplus, Menopause Care, Btan, Derminova,
   Roxidine). Con Punto Farma salieron varias que en otros lotes quedaron sin
   datos o dudosas: Ongus y Tri-Clor Plus (lote 2), Rebasin (lote 6), Neobol
   spray (lote 4) y Eticlin. Aseptosan sí tiene ficha (clorhexidina), pero el
   nombre dice 20 %, que es la de un concentrado: falta la caja. La
   Dermicosis G.C. de 25 g lleva la nota de la de 15 g (la del usuario) con
   el tamaño cambiado. Rebasin, Tramadol, Traxil, Metotrexato y Escitalopram
   son del pendiente 4. **La Matricaria x 1 Caja tiene aprobada en el panel
   la foto de un té de manzanilla de Polonia** (Loyd), y Punto Farma vende
   con ese nombre un polvo para las encías del bebé: hay que ver cuál es la
   del estante y, si es el polvo, quitar la foto. La búsqueda de Punto Farma
   se lee sin navegador: `puntofarma.hn/salud-y-medicamentos?s=<término>`
   trae los resultados en el JSON-LD (`ItemList`). Si se repite por
   impresiones, se saca de nuevo la lista de Search Console: la de este lote
   es la de los 28 días hasta el 14 de octubre.
   **Fuera de los lotes** (16 de octubre de 2026, a pedido del usuario): los
   Viagra 100 y 50 y cinco sildenafil (Calox 100 x 8, Finlay 100 y 50 por
   unidad, MK 100 y 50 x 2), que con 0 ventas nunca entraron en un lote, y el
   Vantal Spray 30ml (bencidamina). Los productos con 0 ventas que Google no
   muestra mucho no los va a alcanzar ningún lote: conviene mirar de a
   familias, como esta, cuando aparezca uno.
   **Lote 10, por ventas desde el puesto 601** (16 de octubre de 2026,
   `notas-propuestas-lote-10.xlsx`): el usuario pidió "ponerle nota a 100
   productos ahorita" y Search Console no estaba abierto en el navegador del
   panel, así que se siguió por ventas. De los primeros 200 de salud sin nota
   (puestos 601 a 837 de `productos-farmacia-san-karlos.xlsx`; ahí los
   empates pueden ir en otro orden que en los lotes 1 a 8) se buscaron todos
   en Punto Farma con un script y se escribieron a mano **100 listas**, que
   entraron el mismo día por el pedido del usuario. Hay anticonceptivos (Mia
   20, Brunelle, Dixi 35, Mesigyna, Depo-Provera), antibióticos, jarabes para
   la tos y antiácidos, y dos controlados del pendiente 4 (Rivotril 2 mg,
   Terfamex 30 mg). **20 dudosas** (Andicort 500, Vital Fuerte ampollas,
   AndiGen, Gamabenceno sobre y champú, Aceite Carminativo Rollon, Zepol
   Resfríos, Acfol Complete, Colpoben CB, los dos Perivasc, Sukrol Vigor
   Azul, Vasobral Forte, Vildamex, Klaromin jarabe, Andicaína H15 crema,
   Etimycin B, Fenaxx 40 g, Recto Menaderm, Unesia ungüento) y **80 sin
   datos**: casi todas no están en Punto Farma y no se buscaron en otro lado,
   así que pueden volver a un lote. El siguiente por ventas empieza en el
   puesto 838.
   **Lotes 11 y 12, por ventas desde el puesto 838** (16 de octubre de 2026,
   `notas-propuestas-lote-11.xlsx` y `-12.xlsx`): el usuario pidió "Sube 200
   descripciones de productos" y entraron **200 listas** el mismo día, 100
   por planilla (puestos 838 a 1029 y 1030 a 1207). Además de Punto Farma, los
   genéricos con el principio activo en el nombre (Denk, Calox, MK, ASOL) y
   las marcas conocidas (Eutirox de 50 a 200, Allegra, Augmentin, Diovan,
   Dilantin, Diflucan, Lasix, Ciproxina) se respaldaron con MedlinePlus.
   Controlados o sensibles que entraron: Avamigran (ergotamina, controlado
   en Punto Farma), Litiocar, los anticonceptivos (Emma, Dixi 20, Bellaface,
   Mesi 3) y los inyectables.
   **48 dudosas**, con lo que hay que confirmar en la columna G (14 en el 11 y
   34 en el 12): las que Punto Farma tiene en otra forma o dosis (Antal 25,
   Cardiosorbide M 10, Diglet 400, Efinex 2 y 4, Clopafar en tableta, Dislep
   en comprimido…), las de ficha contradictoria (Azumil 360, Lacteol, Ferrum
   16) y dos que no se escribieron a propósito: **Cytotec** (misoprostol, que
   en Honduras es delicado: lo decide el dueño, pendiente 4) y el
   cloranfenicol en cápsulas. **104 sin datos**, casi todas porque no están en
   Punto Farma y no se buscaron en otro lado. Quedaron escritas y sin
   publicar 18 listas más, de los puestos 1209 a 1274 (Lyrica, Medrol,
   Metformina Denk, Nexium, Norvasc, Nifedipina Denk, Clozapina,
   Risperidona…), en la hoja "Siguientes, sin publicar" de
   `notas-propuestas-lote-12.xlsx`: el siguiente lote por ventas empieza en
   el puesto 1208 y puede arrancar por esas. **16 de esas 18 entraron el 2 de
   diciembre de 2026**, aprobadas por el usuario ("hazlo ahora"), al final de
   `backend/db/notas.js`. Quedaron afuera N Clozapina 100 (ya tenía nota) y
   Nebilet (ya no está en el catálogo). Con ellas, Nexium, Norvasc, Lyrica,
   Neurontin y Medrol entran en "Mismo componente" y el buscador los
   encuentra por su principio activo.
   **Lote 13, por impresiones** (4 de noviembre de 2026,
   `notas-propuestas-lote-13.xlsx`): de los 60 primeros sin nota de la cuarta
   lectura de Search Console, **15 listas**, aprobadas por el usuario el mismo
   día ("Todas van") y cargadas en `backend/db/notas.js`
   (Naftalina, Clivan Plus, Nestógeno 2, Dayamineral, Delor Flex, Qualizol HC,
   Higastion, Venda de yeso 6 x 5, Sargenor Forte, Viscof-D jarabe, Pozaril
   1000, Rupax jarabe, Diplona, Clinfol Duo y Clozapina 100, del pendiente 4),
   **8 dudosas** (Sufrexal óvulos, Novavit Infantil, Aceite Carminativo 5 ml,
   Apetifeno, Recoveron N, Dipirona jarabe, NeuroFortan cápsulas, y Obeclox,
   clobenzorex, que no se escribió a propósito) y **19 sin datos**. Punto
   Farma se buscó por primera vez en sus siete categorías (antes solo en
   "salud y medicamentos"): así apareció Viscof-D, que en el lote 5 quedó sin
   datos. Las direcciones de MedlinePlus salen de MedlinePlus Connect
   (`connect.medlineplus.gov/service?mainSearchCriteria.v.cs=2.16.840.1.113883.6.88&mainSearchCriteria.v.dn=<principio activo en inglés>&informationRecipient.languageCode.c=es&knowledgeResponseType=application/json`),
   que devuelve la ficha en español exacta, sin adivinar el número.
   **Lote 14, lo que se ve en `/catalogo`** (6 de noviembre de 2026,
   `notas-propuestas-lote-14.xlsx`): el usuario pidió descripción para
   "todos los productos que se muestran en la pantalla del catálogo", o sea
   el resumen sin buscar: la vitrina y las doce de cada repisa, 191
   productos, de los que 72 no tenían nota. Entraron **56 listas** el mismo
   día. 19 tienen foto propia y la composición se leyó en la caja (en los
   originales de `img nuevas/` y `Fotos nuevas 2/` cuando la de 400 px no
   alcanzaba): así salieron Muksolve DX, Vick 44, Lagrimax, Gencloben,
   Dermizol, Nostrila y Gytrogen, que en lotes anteriores quedaron dudosas.
   Fuente nueva: **Farmacias San Nicolás** (`farmaciasannicolas.com`, El
   Salvador), que publica la composición de Ancalmo, Paill, Finlay, Vijosa y
   Medikem (Nervotiamin D es doxilamina, Nasakem es nafazolina). Su buscador
   es JavaScript: se llega a cada ficha buscando en la web con el dominio.
   Punto Farma nombra el clotrimazol por su nombre químico
   (bis-fenil-imidazolil metano: Betaderm GC, Fungifar C). Las de consumo
   (Kotex, Nivea, Pond's, Vive, Johnson's) siguen el texto de sus hermanas
   que ya tenían nota. **6 dudosas** (Dovec H Plus, que es ungüento rectal y
   el "Plus" no se sabe qué suma; Tag Balsámico, cuya ficha no cuadra con la
   ampolla de 2 ml; Anestil, que no se sabe si es para el oído o las muelas;
   Dermacare Azufre, Azufre en bolsita y Mentolina Té) y **10 sin datos**
   (Molustec, Oxobron, Andicort crema, Cobalin vial, Neocortand gotas,
   Tapón, Zepol inhalador, Andivagil N, Klovul y Pulmogrip Té): para esas
   hace falta la foto de la caja, del frente y del costado donde va la
   fórmula. Con un cambio de ventas o de productos, el resumen muestra otros:
   la lista se saca con el mismo cálculo de `htmlDeLista` (12 de la vitrina
   y 12 por categoría que no están en ella).
   **Lote 15, las presentaciones de "para qué sirve"** (5 de diciembre de
   2026, `notas-propuestas-lote-15.xlsx`; las 15 listas, aprobadas por el
   usuario el mismo día, al final de `backend/db/notas.js`): las presentaciones sin nota de los productos
   que Google mostraba para "… para qué sirve". **15 listas** (Nodik en
   tableta y en suspensión de 30 y 60 ml, Histafed jarabe, Menaxol Forte
   efervescente, Clopafar vial y tableta, Dediacol jarabe, Dipronova 1 ml,
   Fosfocil 1 g I.M. y suspensión, Hidroclor ungüento, Antal 25, Vantal
   bucofaríngeo 200 ml y Kaler jarabe), con Punto Farma, la caja (foto
   propia) y MedlinePlus; **3 dudosas** (Kalman 600, que en la caja es en
   cápsulas; Exepan, cuya caja dice "160 mg/5 ml, antipirético" sin el
   componente; Fosfocil 0,5 g) y **2 sin datos** (Irilina jarabe y
   Bioplexin 25.000: Punto Farma solo tiene Dexa-Bioplexin, otro producto).
   La búsqueda de Punto Farma se lee con `fetch`: la página trae, en el
   estado de Angular, `"name":"…","provider":N,"description":"<composición>"`.
   **Lote 16, por impresiones** (5 de diciembre de 2026,
   `notas-propuestas-lote-16.xlsx`; las 26 listas, aprobadas por el usuario
   el mismo día, al final de `backend/db/notas.js`): de las 333 páginas de producto con 12 impresiones o más en 28
   días (hasta el 3 de diciembre), 166 no tenían nota. **26 listas**, con
   Punto Farma, la caja (foto propia) y MedlinePlus, entre ellas Procomil,
   Tresbiot, Neumotol, Somazina 1000, Venofer, Valpakine, Mopen Plus
   suspensión, Sertralina Calox, Quetiapina 300, Fortrans, Fenceta, Rigresan,
   Tovat C, Tertalon, Uroberry, Isoprinosine, Exgas Forte y Gamesan.
   **Tartarosal, el producto con más impresiones (119), es de uso
   veterinario** ("ruminatorio, tónico y reconstituyente para animales", de
   Laboratorio Sandoval): la nota lo dice. **8 dudosas** (Sulfabismuto,
   Eliproxen, Recoveron N, Pulmicort, los dos Neurofortan, Tusifar,
   Bronchovaxom Infantil). Quedaron afuera los controlados y los
   anticonceptivos. Para cruzar Search Console con el catálogo sin bajar
   archivos: la celda de la dirección trae pegado el texto de los botones
   ("Copiar URL…"), hay que cortarla en el primer espacio; y una conexión
   del navegador a un servidor local se cuelga (Chrome la bloquea), así que
   se pasó una huella corta de cada dirección en tandas de 950 caracteres.
   **Lote 17, por impresiones** (5 de diciembre de 2026,
   `notas-propuestas-lote-17.xlsx`; las 54 listas, aprobadas por el usuario
   el mismo día, al final de `backend/db/notas.js`): de las 453 páginas de
   producto con 12 impresiones o más en los 28 días leídos ese día, 215
   seguían sin nota después del lote 16. Afuera, los controlados (Traxil,
   Sedatival, Obeclox, Etizepan, Btan, Migretil), los anticonceptivos y
   hormonales (Qlaira, Mesygest, Daniele, Primabela, Provera, Progestin), las
   dudosas del lote 16 y lo que no es de salud. **54 listas**, con Punto Farma
   y MedlinePlus: Trayenta, Glicemet 5/500, Pressar-D 300/12.5, Vastarel LP,
   Rupax, Xielas, Ryaltris, Montelukast SolFarma, Derma 3, Kemicol crema,
   Fungifar Ultra, Reversal Flex y Cort, Musculare, Martesia 75, Sophipren,
   Sophixin DX, Zefalox, Tetraciclina MK, Tinidazol Arsal, Laxol, Lactulax,
   Canesten V 500, Tamsulon Duo, Olexa… Lo que conviene confirmar va en la
   última columna (Cikalma Jbe es el "Cikalma Fiebre" de Punto Farma; Zamen
   30 mg, que Punto Farma no tiene; Betaduo, de 1 o 2 ml). **10 dudosas**
   (Dicongest jarabe, Ferrum 16, FortZink jarabe, Magnesia Elcott, Argesyl
   Forte, Astymin Forte, Medox ABC, Sudagrip ampolla, Pylori Pack Plus 1,
   Nutrison Adulto) y unas 130 sin datos, casi todas porque no están en Punto
   Farma. Con ellas entraron 25 productos en las páginas por necesidad, 11 en
   "Mismo componente" y 8 páginas de componente (rupatadina, meloxicam,
   irbesartán, glibenclamida, hidroclorotiazida, lactulosa, mometasona,
   beclometasona). Para ver eso antes de publicar: las notas puestas en una
   copia del catálogo, comparando `necesidadesPorProducto`,
   `gruposDeEquivalentes` y `productosPorComponente` antes y después, y `npm
   test` con esa copia. Lo que se aprendió: la regla `PRECIO` lee "LP 80" como
   "Lps 80" (la nota dice "Vastarel LP, trimetazidina 80 mg"); el buscador de
   Punto Farma a veces devuelve otro producto (buscar "mentis" trajo
   Isoprinosine), así que se filtra por nombre; y cada producto se busca
   aparte aunque la primera palabra se repita (con una búsqueda por palabra,
   "Pressar 300" quedó sin ficha: va al próximo lote).
   **Lote 18, por impresiones** (6 de diciembre de 2026,
   `notas-propuestas-lote-18.xlsx`; las 114 listas, aprobadas por el usuario
   el mismo día, al final de `backend/db/notas.js`): los siguientes sin nota
   que Google más mostraba y, en una segunda vuelta, las gotas sin nota (para
   los ojos, los oídos, la nariz y las orales). **114 listas**, con la caja
   (foto propia), Punto Farma, MedlinePlus y PLM, y las hermanas que ya tenían
   nota (las fórmulas Nestógeno, NAN y Nutrilon): entre ellas Matricaria (el
   polvo de Mapeca), Creolina, Recoverón N, KidCal, Durofil, Andimibe, Klovul,
   seis Pressar, tres Predial Plus, Isoptin SR, Beclogen Trio, Bisolvon y 47
   gotas (Tobradex, Todex, Trazidex, Tobrex, Vigadexa, Vigamox, Patanol,
   Krytantek, Agglad, Brimopress, Predsol Forte, Naphacel, Neopolicort,
   Otomixin, Otolit, Espaven, Nistatina…). **46 dudosas**, casi todas gotas
   cuya fórmula no se encontró para esa presentación (Otosedan, Congestrin,
   Acrotussin D, Broncopulmin, Moxar, Sertal, Somazina gotas, Cikalma gotas,
   Borbalán gotas, Nasolin; Broncopulmin y el Borbalán de Punto Farma llevan
   efedrina) y otras que ya habían quedado dudosas en lotes anteriores
   (Sulfabismuto, Eliproxen, Calcigenol Doble, UltraDoceplex, Dovec "H"), y
   **86 sin datos**. Con ellas
   entran seis páginas de componente (tobramicina, budesonida, prednisolona,
   oximetazolina, olopatadina y brimonidina) y siete grupos de "Mismo
   componente" (Pressar 300 con su suelto, Acetaminofén MK gotas con Acetan,
   Andimibe con Liposan Plus 20/10, Agglad con Brimopress, AlferNol con
   Patanol, Predsol Forte con Sophipren y Tobradex con Todex y Trazidex); para
   que se juntaran bien hizo falta sumar componentes a `ACTIVOS` (ver "Más
   caminos hasta los productos", el 6 de diciembre). Se probaron como el lote
   17: puestas en una copia del catálogo, con `npm test`.
   **Lote 19, no se hizo** (9 de diciembre de 2026): de las 404 páginas de
   producto con 15 impresiones o más en 28 días, 80 seguían sin nota (sin
   controlados ni hormonales). Punto Farma no tenía 45, y casi todo lo demás
   era otra presentación (Dislep en ampolla, Aliviol Flex y no Flash, Dovec en
   ungüento rectal): son las dudosas y sin datos de los lotes anteriores, y
   para esas hace falta la foto de la caja con la fórmula. De paso apareció
   **Melex, mexazolam, una benzodiacepina** que no estaba en `NO_EN_VITRINA`
   y mandaba su precio a Google: se sumó ese día.
   **El título de los productos no se toca hasta principios de diciembre de
   2026**: cambió el 4 de noviembre (ver la cuarta lectura de Search Console).
   La descripción y el marcado sí cambiaron el 11 de noviembre, por decisión
   del usuario (ver "El precio en el resultado de Google"): lo que se mida en
   diciembre es el efecto de todo junto, y se compara contra los 28 días
   hasta el 9 de noviembre (la sexta lectura).
   **Medido el 9 de diciembre de 2026** (productos, 10 de noviembre al 7 de
   diciembre contra 13 de octubre al 9 de noviembre): 286 clics contra 225,
   21 mil impresiones contra 16,1 mil, CTR 1,4 % igual, posición 10,3 contra
   9,8. Las búsquedas con "precio": 1.740 impresiones contra 784, 9 clics
   contra 2, CTR 0,5 % contra 0,3 %, posición 7,3 contra 8,4. Las impresiones
   incluyen las citas de la IA de Google. **Ese día el precio pasó al título**
   ("Tartarosal x 1 Sobre: precio L 5.00 en Tegucigalpa, Honduras — …",
   `FICHAS.tituloProducto`), en 2.641 productos; los controlados y los sin
   precio siguen con el de antes. Se mide desde el 10 de diciembre contra
   esos mismos 28 días hasta el 7 (filtro de consulta `query=*precio`).
7. **Revisar con la farmacia los productos de los estados de WhatsApp** (13
   de octubre de 2026). Se dieron de alta once desde `backend/db/altas.js`,
   con nombres escritos a partir de la caja: CeraVe Hydrating Cleanser 236ml,
   Crema Keri Original 20 Oz., Bifonaderm Solucion Topica 30ml, Vitamina "E"
   Kurantis 1000 UI y 400 UI x 60 Cap, Gummi Kids Multivitaminico x 60
   Gomitas, Magnesio, Melatonina (gomitas) y Myo D-Chiro Inositol Fitamin,
   Colageno C/Acido Hialuronico Pharmatek x 100 Cap y Omega 3-6-9 Vesa x 100
   Cap (el "100" de esta no se lee entero en la foto: sale de que pesa 120 g
   en cápsulas de 1200 mg). Entran a la base cuando el cambio llega a `main`.
   Lo que falta: que el dueño mire los nombres en el panel y los deje como
   los tiene en su sistema (renombrar ahí no rompe nada: la foto se pierde
   hasta renombrar también sus dos archivos); confirmar si "Melatonina Bote x
   60 Tab", que ya estaba y no dice la marca, es la misma Fitamin en gomitas
   (si lo es, ocultar uno de los dos), y confirmar que "Nivea Crema Bote 400
   ml" es la Regeneración Intensiva de la foto.
   **Del 28 de octubre de 2026** (el segundo lote de fotos): Brisa Marina
   Manzanilla 20ml, Metamucil Blanco 210G. (el "Sabor Natural": el sistema
   llama "Blanco" al de 504), FibraFlat 400G. Manzana (el peso no se lee en la
   foto: el frasco es del tamaño del Natural de 400 g), Psyllium Natural 200G.
   y Gencloben Forte Crema 20G. (gentamicina, betametasona, tolnaftato y
   clioquinol, otra fórmula que la de 30 g). Falta lo mismo: que el dueño los
   deje con el nombre de su sistema.
   **Del 1 de noviembre de 2026**: Jeringa Insulina x 1 Hospro, con el nombre
   armado como el de la Nipro. Falta lo mismo, y confirmar que se vende por
   unidad: la foto es de la caja de 100 (1cc 29G).
8. **El proceso de la PC de la farmacia y el bot** (ver "El proceso de la PC de
   la farmacia" y "El bot de WhatsApp"). El proceso corre allá desde el 8 de
   noviembre de 2026 (primera pasada: 2,871 leídos, 2,810 productos del sitio
   con dato); falta confirmar que se corrió `a2 instalar`. **Los nombres que no
   coincidían** (22 de noviembre de 2026, leído en la base): 59 productos
   visibles sin dato de a2 y 74 renglones de a2 sin producto. Ese día se
   cruzaron 22 pares seguros en `backend/db/alias-a2.js` (ver "El proceso de
   la PC de la farmacia") y se dieron de alta 33 productos que a2 tiene con
   unidades y el sitio no (`backend/db/altas.js`). **Falta que la farmacia
   diga** qué son los dudosos: Alcohol Clinico Solf contra el de Midence,
   Atorvastatina Calox contra Atorvasterol MC, Carbotussin D contra Carbotussin,
   Centrum contra Centrum Men, Tonimer de 125 contra 120 ml, y si son el mismo
   producto que uno del sitio "ASEPTOSAN BOTE 120 ML", "GENTA BETA CLOTRI ASOL
   CREMA 30 G", "MENTOLINA LATA 12 G G" y "GYNOTREN HOSPI X 1 VIAL". Mentolina
   Sueño dice "x 1 Cap" a L 132 en a2: no se dio de alta. Y cuatro de los 130
   ocultados el 15 de noviembre "sin existencia en a2" sí tenían unidades con
   otro nombre: Acetaminofen MK Gotas (a2: "…GOTAS 30 ML"), Colgate Pasta Orig.
   Max. Pro. 75ml ("…ORIG MAX PRO Y TRI 75 ML"), Nafazol "A" Colirio 10ml
   ("NAFAZOL COLIRIO 10 ML") y Lidocaina 2% Vial 50ml ("PISACAINA 2 VIAL 50
   ML"). **Se volvieron a mostrar el mismo 22**, a pedido del usuario ("Sí,
   mostralos"), directo en la base. Los tres primeros van con su par en
   `alias-a2.js` y se les copió el renglón de a2 en `precios` para que salieran
   con precio en esa publicación. **Nafazol "A" quedó sin par**: la "A" que a2
   ya no dice puede ser otra fórmula, como la "D" de Carbotussin; si la
   farmacia confirma que es el mismo, se suma el par.
   **El 1 de diciembre de 2026**, con la base otra vez: 51 renglones de a2
   con unidades y sin producto, casi todos los del 22 (pares de
   `alias-a2.js`, cuyo renglón viejo queda en `precios` sin uso, y los
   dudosos). Se dieron de alta cuatro nuevos (Antigripal Flufin ASOL, con 98
   unidades, Mordedor Minitree, Nodor Crema 60 g y Alcohol Clínico 980 ml,
   que en a2 es otro renglón que el de 1 litro), y Voltaren y Enantyum en
   ampolla van con su par: a2 les puso la dosis el 25 de noviembre y el sitio
   los seguía mostrando con el dato del 8, congelado. Así se nota un
   renombre: el renglón del sitio deja de cambiar y aparece uno nuevo con las
   mismas unidades. **Falta que la farmacia diga** si estos son un segundo
   renglón de uno que ya está: Oddent Gingival "Naran" en pasta y en enjuague
   (los del sitio quedaron en 0 el 28 de noviembre y estos entraron el 1 de
   diciembre con una unidad), Alergil "Hosp" (22 unidades, al lado del de
   21), Albendazol ASOL Susp 10 ml (al lado del que no dice los ml), Andimibe
   20/10 y "Nrisperaron" 3 mg (al lado de "NRisperidona", en 0), y Goifeme
   Espuma Afeitar 14 oz, que puede ser la "Shave Cream Afeitar 14 Onzas"
   oculta el 15 de noviembre. Hilo SAV 50 m no se sabe qué es. Las cuatro
   altas salieron publicadas el mismo día, con su precio (`npm run indexnow`:
   200, 2.827 direcciones). Los dos pares entran con la siguiente lectura que
   mande la PC. El bot está
   prendido en Render desde el 14 de noviembre de 2026, **con el número de
   prueba de Meta** (ver "La prueba piloto", en "El bot"): falta el número
   propio del bot, el paso 8 de `backend/LEEME-bot.md`.
9. **Lo que quedó para el usuario el 4 de noviembre de 2026**: todo
   preparado, nada publicado (ver "Difusión"):
   - Imprimir el cartel y las tarjetas (`redes/local/`), y poner las tarjetas
     en cada bolsa de domicilio.
   - Subir los estados de WhatsApp (`redes/whatsapp/estados/`) y guardar el
     mensaje para pedir opinión como respuesta rápida.
   - Pegar la descripción corregida en el Perfil de Empresa
     (`redes/google/descripcion-perfil.txt`).
   - Contestar las opiniones de Google que faltan (29 el 4 de noviembre; el
     dueño ya contestó algunas, como las de Restrepo y Cristian). Tres
     respuestas listas y la guía en `redes/google/respuestas-opiniones.md`.
   - Las cuatro novedades de `redes/google/publicaciones.md` ya están
     cargadas (ver "Difusión"): después del 25 de noviembre, seguir con una
     por semana.
   - Reclamar la farmacia en Apple Business Connect.
   - Si las respuestas automáticas de Messenger se cargaron con "si no lo
     tenemos, lo conseguimos", editarlas.
   - Los horarios del 24, 25 y 31 de diciembre y del 1 de enero: el 1 de
     diciembre de 2026 el usuario dijo "ponle que sí abre y luego
     corregimos", y el sitio dice el horario de siempre (ver "Fin de año",
     arriba). Falta que lo confirme el dueño. Si un día cierra o abre
     distinto, se cambia esa pregunta y hay que enseñárselo a
     `estadoTienda` (`useEstadoTienda.js`), que no sabe de feriados. En el
     Perfil de Google se cargó el mismo día como horario especial, con el
     permiso del usuario (ver "Contexto: el Perfil de Empresa de Google"):
     una corrección va en los dos lados.
   - Corregir el nombre y agregar el sitio en ArchivoBiz, Cybo e Infobel.

## El catálogo (`/catalogo`)

Una segunda página con los **2.860 productos** que la farmacia tiene cargados en
su sistema. El "Agregar" de cada producto lo
suma a una **lista de consulta**, que se manda entera por WhatsApp en un solo
mensaje, y la farmacia confirma. Tocar el
nombre o la foto abre la página del producto, como en cualquier tienda. Hasta
el 8 de noviembre de 2026 no había precios ni existencias, por decisión del
dueño: un precio publicado se queda viejo solo, y el inventario era el corte
de un mes puntual. Desde ese día cada producto dice su precio y "Disponible"
o "No disponible", porque llegan de a2 cada hora (ver "El precio y si hay, en
la página").

### De dónde salen los productos

De la base en Neon (ver "Frontend y backend"). La carga inicial fueron los 2.860
productos del inventario que la farmacia exportó de a2, que antes se convertían
desde un CSV (`scripts/generar-catalogo.js`, ya borrado; está en el commit
e553aea). Ese CSV ya no se usa: los productos se editan en el panel.

`scripts/traer-catalogo.js` escribe dos archivos en cada compilación:

| Archivo | Peso | Quién lo usa |
|---|---|---|
| `src/data/catalogo-categorias.js` | 2 KB | El navegador: los quince chips del filtro y los créditos de fotos |
| `src/data/catalogo-productos.js` | ~99 KB | Solo el pre-renderizado y el modo dev |

La base guarda nombre, categoría, unidades vendidas (ordenan la cola de fotos
y las listas del sitio; las cantidades no se publican), visible, la foto
aprobada y la nota. Cada producto viaja como `[nombre, categoría, miniatura,
nota, si hay, precio]`, en orden de ventas. **No guarda costo ni margen**: lo
que no está en la base no se puede publicar por descuido. El precio de venta y
las unidades (desde el 8 de noviembre de 2026) están aparte, en `precios`, que
escribe la PC de la farmacia (ver "El proceso de la PC de la farmacia").
`/api/catalogo` lee de ahí si hay y el precio, nunca cuántas unidades; el panel
no toca esa tabla.

### Los más vendidos primero, y el resumen (29 de octubre de 2026)

Pedido del usuario: que lo que más se vende salga primero y no en orden
alfabético, con "una distribución más amigable" para encontrar productos y
que no sea fácil irse de la página.

- **El orden lo da la API** (`catalogo()` en `backend/src/servidor.js`): por
  `vendidas`, de mayor a menor, y los empates por nombre (el mismo
  `Intl.Collator('es')` de antes). Manda el orden, **nunca la cantidad**:
  `/api/catalogo` es público. El sitio respeta el orden que llega.
- `vendidas` son las unidades del período del inventario de la carga inicial
  (a2), así que van primero los que se venden sueltos: Gasa Estéril x 1,
  Irbesartan x 1 Tab., Fenitoína x 1 Cap. De 2.876 visibles, 1.915 tienen 0 y
  quedan en orden alfabético después de los vendidos; las altas del panel y
  de `altas.js` también arrancan en 0. El número no se actualiza solo: ver
  "Para actualizar las ventas", al final de esta lista.
- **`/catalogo` arranca en un resumen** (`.cat-resumen`, en el `.wrap` de la
  lista), que desde la tarde del mismo día es el estante (ver "El estante",
  abajo): la repisa de lo más vendido y una por categoría con sus más
  vendidos. Los demás siguen en el HTML, escondidos por CSS: Google los lee,
  el buscador los encuentra y la cuenta de `prerender.js` no cambió.
  `buscar.js` saca la clase apenas se escribe algo o se elige una categoría,
  y la devuelve con "Todo el catálogo". La página pasó de ~75.000 px de alto
  a ~7.300 en 1440 px, y de ~215.000 a ~7.500 en el teléfono: antes había
  que pasar las 807 tabletas para llegar a la segunda categoría.
- Las páginas de categoría van en el mismo orden. Los resultados del
  buscador, desde el 4 de noviembre de 2026, van primero por parecido a lo
  escrito y después por ventas (ver "Una sola lista al buscar", en "El
  buscador").
- **Los vecinos de cada producto siguen en orden alfabético**
  (`paginasDeFichas` ordena una copia): son las otras presentaciones del
  mismo producto, y esas casi tres mil páginas no cambiaron.
- El contador dice "2,876 productos, los más vendidos primero"
  (`CATALOGO.conteo`), para que nadie busque la "A" arriba. Lo escriben igual
  el pre-renderizado y el buscador.
- **Si un cambio toca a la vez la API y el sitio, primero el backend**: Vercel
  compila con la API que esté en línea, y Render tarda unos minutos más en
  desplegar. Con este cambio se subió primero el backend, se esperó a que
  `/api/catalogo` llegara en el orden nuevo y recién ahí el sitio.
- **Para actualizar las ventas**: `npm run ventas -- "C:/ruta/ventas.csv"`
  en `backend/` (necesita `backend/.env`; no corre en Render ni en una sesión
  en la nube, que no llegan a la base). Tiene que ser un reporte de
  **ventas** de a2, las unidades de cada producto en un período, guardado
  como CSV desde Excel ("Guardar como"; el .xls no lo lee). El inventario
  común no sirve: el de agosto trae Descripción, Costo, Existencia y Valor
  Inventario, sin ventas. Sin `--guardar` no toca nada y muestra cuántos
  coinciden, cómo quedarían los primeros, los del archivo que no están en la
  base (casi siempre renombrados en el panel: la clave sale del nombre) y
  los que vendían y quedarían en 0. **El archivo manda**: lo que no aparece
  queda en 0, porque un reporte de ventas solo trae lo vendido; si esa lista
  es enorme, el reporte está incompleto. Con `--guardar`, antes de tocar la
  base escribe al lado del archivo `ventas-antes-de-<fecha>.csv` con las de
  antes: volver atrás es cargar ese respaldo con `--guardar`. Las ventas de
  la carga inicial quedaron además en git: el tercer valor de cada renglón de
  `src/data/catalogo-productos.js` antes del commit 4f6f4c5 (`git show
  4f6f4c5^:src/data/catalogo-productos.js`). Después, "Publicar cambios" en
  el panel (el panel ya lo marca como
  cambio sin publicar). Reconoce solos los títulos Producto o Descripción, y
  Unidades vendidas, Vendidas, Cantidad vendida, Unidades o Cantidad; otros
  van con `--nombre="…"` y `--ventas="…"`. Lee CSV en UTF-8 o en
  Windows-1252, con coma o punto y coma, y suma un producto que venga dos
  veces. `npm test` en `backend/` prueba la lectura con un reporte inventado.
  Los `.csv` están en `.gitignore`: traen ventas y a veces costos.

### El estante (29 de octubre de 2026)

Al usuario no le gustó el resumen de renglones ("parece una tabla", "falta
imagen", "cuesta encontrar") y pidió rediseñarlo con las skills Impeccable y
Emil Kowalski. Con Impeccable se sortearon tres estructuras (pestañas,
mostrador con la receta, estante) dentro del mismo mundo de la portada, que
el usuario pidió mantener, y eligió **"Cada categoría es un estante"**. El
contrato de la dirección está en `.impeccable/surfaces/catalogo-html.md`.

- **La caja reemplaza al renglón**, en `/catalogo`, en cada categoría y entre
  los vecinos de un producto: el frente (la foto, o el icono del tipo en su
  tono) y el nombre entero son el enlace, y "Agregar" va abajo, a lo ancho.
  Esquinas de 10px arriba y 4px abajo: está parada sobre la madera. El HTML
  de cada producto es el de antes (`<li class="cat-item"><a>…</a><button>`):
  la caja la arma el CSS, y el buscador, la lista de consulta y los controles
  de `prerender.js` no se enteraron.
- **La repisa** (`.cat-fila`, en `htmlDeGrupo`): las cajas en una fila que se
  desliza de costado con scroll-snap y, abajo, el canto de madera (#9A3E22,
  con su luz #B4583A arriba y su sombra). En el teléfono la fila llega de
  borde a borde y la caja cortada en el borde dice que sigue; desde 1200 px
  van seis justas. Con mouse, dos flechas (`catalogo/estantes.js`, solo con
  `hover:hover` y `pointer:fine`) la corren de a una tanda y se apagan en la
  punta.
- **"Lo más vendido"** (`.cat-vitrina`) es la primera repisa, pegada al
  buscador: los 12 más vendidos de todo el catálogo, con su puesto en un
  cuadrito blanco. Son copias (`.cat-destacado`, con el nombre en el
  `data-nombre` del botón): cada producto sigue en su categoría como
  `.cat-item`, que es lo que cuenta `prerender.js` y recorre el buscador. Va
  fuera de las `.cat-grupo` porque `buscar.js` empareja cada `.cat-grupo` con
  su chip por posición, y solo se ve en el resumen.
- **Cada repisa del resumen** muestra los 12 que marcó `lista-html.js` con
  `data-r` (`POR_REPISA`): los más vendidos de la categoría que no están ya en
  la vitrina (la de tabletas no repite las nueve de arriba). Al final, una
  caja verde clara "Ver los N productos de …" lleva a la página de la
  categoría. El `<li>` del producto puede llevar ese atributo: el control
  `RENGLON_CON_ENLACE` de `prerender.js` lo admite y sigue exigiendo que el
  enlace sea lo primero adentro.
- **El frente de la caja sin foto lleva su marca escrita**, como la cara de
  la caja: "Fenitoina", "Gasa Esteril", "Prueba Embarazo" (`marcaDe` en
  `lista-html.js`: la primera palabra del nombre, y la segunda si la primera
  tiene menos de 7 letras y la otra es una palabra). Va grande, abajo, en la
  tinta de su tono, con el icono del tipo chico arriba a la derecha, y la
  pinta el CSS (`data-marca` en el `<a>`, `content: attr(data-marca)`): el
  `textContent` sigue siendo el nombre solo. Lo pidió la revisión final de
  Impeccable: solo 16 de las 179 cajas del resumen tienen foto, y con el
  mismo icono seis veces la repisa seguía diciendo "falta imagen". En
  `/catalogo` va escrita solo en las de las repisas (171; en los 2.876 serían
  ~60 KB más) y al buscar vuelven al icono; en las páginas de categoría y en
  los vecinos, en todas (`.cat-con-marca`, `.ficha-vecinos`). Lo que de
  verdad resuelve "falta imagen" son fotos propias de los más vendidos.
- **"Lo más vendido" termina en WhatsApp**: la última caja es "¿Buscás otro?
  Escribinos por WhatsApp" (`.cat-ver-wa`), un enlace de verdad. No hay una
  categoría a la que llevarla.
- **Dos flechas, dos cosas**: la del título (un cuadrito verde claro) es recta
  y lleva a la categoría; la de la repisa es un chevron y la corre. Antes eran
  el mismo signo.
- **Los chips van después de la vitrina**, como índice de las repisas: con
  los cuatro renglones de chips arriba, a 1536×730 la vitrina no entraba en
  la primera pantalla. Al buscar, la vitrina se esconde y los chips quedan
  otra vez abajo del buscador.
- **Al elegir una categoría y en la página de cada categoría**, las mismas
  cajas van en grilla (2 columnas, 3 desde 640px, 4 desde 900 y 5 desde
  1200), con el título pegado arriba (no en el teléfono) y el canto al final. **Al buscar**, en
  la misma grilla pero todas juntas, sin un título por categoría (ver "Una
  sola lista al buscar", en "El buscador").
- **Los vecinos de un producto** son una repisa que arranca donde estaría ese
  producto en el estante (`mostrarVecinosCercanos`, en `main-ficha.jsx`): en
  la de Pedialyte Coco se ven primero Cereza, Fresa y Manzana, y no pañales.
- **La foto** de la caja se ve de unos 150px: el `srcset` le da la de 400 a
  las pantallas que la necesitan (`htmlDeMiniatura`; `fotoGrande` es la
  cuenta de .200. a .400., la misma de la página del producto).
- De Emil Kowalski: "Agregar" se achica a .97 al apretarlo, con la curva de
  la casa (`--curva`); los cambios al pasar el mouse van solo con mouse, y la
  caja elegida queda marcada entera en verde. Sin animaciones de entrada: la
  del piso de la portada sigue siendo la única.
- `content-visibility`: en grilla, `--fila` de 300px (287 desde 900px) y
  `--resto` de 80; en el resumen, 385px por repisa (medido: título 62, caja
  246, canto 12 y 6 de aire, más 27 de la etiqueta de si hay y 28 del precio
  desde el 8 de noviembre de 2026). Un producto sin dato de a2 no lleva ni
  etiqueta ni precio y su caja mide 55px menos: la barra de desplazamiento se
  acomoda sola al pasar. Una captura de página entera no dibuja las
  repisas fuera de pantalla: para capturar, `.cat-grupo{content-visibility:
  visible!important}` desde la consola.
- **`content-visibility` recorta lo que se sale de la sección**, y en las
  repisas (el resumen y los vecinos de un producto) se salen dos cosas a
  propósito: la fila, que llega de borde a borde, y las flechas, que van 22px
  afuera, sobre la orilla. Por eso esas secciones se estiran hasta el borde
  del `.wrap` (`--orilla`, con margen negativo y el mismo relleno), sin mover
  nada de adentro. Hasta el 4 de noviembre de 2026 las flechas salían
  cortadas por la mitad (el usuario lo vio en su pantalla de 1536 px) y, en
  el teléfono, la fila y el canto se cortaban a 20px de cada borde.
- Peso: `/catalogo`, 587 KB (63 comprimidos, 1,7 de ellos el `data-orden`
  del buscador; con los renglones eran 549 sin comprimir); la página de
  Tabletas, 178 KB (21); la de un producto, 14 (4).

### Las categorías se deducen del nombre

El reporte de inventario de a2 agrupa en 133 grupos, pero **no guarda el nombre
del grupo**: solo repite la fila `Descripcion` en cada corte. Así que la
categoría sale del nombre del producto, con una lista de reglas por palabra
clave (`backend/src/categorias.js`). Hoy cada producto tiene su categoría
guardada en la base y se cambia en el panel; las reglas solo sugieren la de un
producto nuevo. Gana la primera que coincide y **el orden importa**: las
reglas de "para quién es" (bebé, mujer, higiene) van antes que las de forma
farmacéutica, o "Crema Facial Nivea" cae en cremas en vez de en cosméticos.

Quedan **538 de 2.860 en "Otros productos"** (19%). No es un defecto a corregir
del todo: son nombres escritos a mano en el sistema de la farmacia durante años,
y ahí adentro hay desde `Butam Sol 20ml` hasta `Naipes x 1 Caja`. Por eso **el
buscador es lo primero que se ve y la categoría es un filtro secundario**.

Un detalle que costó encontrar: los nombres traen el número pegado a la palabra
(`x 1Tab. Uni.`, `Jbe 120ml`). Sin separarlos, `1TAB` no coincide con `TAB` y
cientos de medicamentos se quedaban fuera de su categoría. La normalización mete
un espacio entre dígito y letra, y **es una sola** (`backend/src/normalizar.js`,
desde el 31 de octubre de 2026; antes había dos copias que tenían que coincidir):
arma la clave de cada producto, la consulta del buscador y del bot, y la dirección
de cada página. Vive en `backend/` porque Render solo ve esa carpeta; el sitio la
importa de ahí y Vite la empaqueta al compilar.

### Por qué la lista no pasa por React

La página está partida en tres contenedores:

```
#root (clase .cat-cabecera)   React: el header, el JSON-LD, el enlace de saltar
<main id="catalogo">          HTML escrito: titular, buscador, chips, 2.860 productos
#pie                          React: el footer
```

Dos razones, las dos medidas:

1. **Peso.** Si la lista estuviera en el árbol de React, los 2.860 nombres
   tendrían que viajar dos veces: dentro del HTML (que es la razón de ser del
   proyecto) y dentro del bundle, para que React pudiera redibujarlos al
   filtrar. Son 26 KB comprimidos contra 52.

2. **`position: sticky`.** Un elemento pegajoso no puede salirse de su
   contenedor. Con el header y el titular juntos en `#root`, ese contenedor
   medía ~500px de una página de 215.000, así que **el header y el buscador se
   despegaban a los dos scrolls**. Ahora `#root` tiene el header solo y se pega
   contra el `<body>`; el buscador vive dentro de `#catalogo` y se pega contra
   la lista entera. Verificado: los dos se quedan en `[0,63]` y `[62,150]` a
   cualquier altura de scroll (`[62,144.8]` en el teléfono), y el título de la
   categoría abajo, en 149: 1px montado sobre la barra, porque con el borde
   justo se asomaba una rayita de renglones. En el teléfono el título ya no
   se pega (9 de noviembre de 2026, ver "Pasada para el teléfono").

**Cada renglón es un enlace a la página del producto más un botón "Agregar"**
(desde el 29 de octubre de 2026 el CSS lo dibuja como una caja: ver "El
estante") (`htmlDeProducto`, `lista-html.js`), igual en `/catalogo`, en cada categoría y
entre los vecinos de cada producto. Hasta octubre de 2026 el renglón entero de
`/catalogo` era un botón que sumaba a la lista y no había forma de llegar a la
página de un producto desde ahí. El usuario lo pidió "como lo hacen las
páginas de ventas famosas": la foto y el nombre abren el producto, el botón lo
suma. Costó peso, medido: el catálogo pasó de 245 KB (32 comprimidos) a 522 KB
(53 comprimidos). A cambio, Google encuentra las 2.860 páginas desde la página
más fuerte del sitio.

Lo que sigue descartado es escribir el `href` de `wa.me` en cada producto: la
URL lleva el mensaje entero codificado y el HTML pasaba de **178 KB a 674 KB**.
El enlace se arma recién al enviar la lista. Por lo mismo, la palabra
"Agregar" la pone el CSS con `::after` y el botón va vacío: repetirla 2.860
veces son 20 KB. El `textContent` de cada renglón es así exactamente el nombre
del producto (el del enlace), que es lo que el buscador indexa y lo que se
manda por WhatsApp. El
`::after` lleva `box-sizing:border-box` escrito a mano: el `*{box-sizing}`
global no alcanza a los pseudoelementos, y sin eso el ancho mínimo se sumaba
al relleno.

**Sin JavaScript no se puede armar la lista**, pero lo demás funciona: la lista
se lee completa (está escrita en el HTML, que es lo que le importa a Google) y
cada producto lleva a su página, donde "Preguntar por WhatsApp" es un enlace de
verdad. Un `<noscript>` esconde el buscador, la barra de la lista y los
"Agregar", y muestra el teléfono.

**Las columnas de `.cat-lista` son `minmax(0,1fr)`, no `1fr`.** Una columna
`1fr` no se achica por debajo de su contenido más ancho, y entre 2.860 nombres
siempre hay uno que no se puede partir: en un teléfono de 375px cada producto
medía 385px dentro de una lista de 335px, y como el `body` tiene
`overflow-x:hidden`, el sobrante no se veía como desborde sino como la palabra
de la derecha cortada en los 2.860. Con eso y `overflow-wrap:anywhere` en el
botón no se sale ninguno.

### Posiblemente agotado (17 de octubre de 2026)

**Desde el 8 de noviembre de 2026 es el plan B**: cuando hay dato de a2 (ver
"El precio y si hay, en la página"), manda él ("Disponible" o "No
disponible"), y esta etiqueta queda solo para los productos que a2 no tiene
con ese nombre.

Pedido del usuario: "a los productos que tengo y tienen cantidad 0, ponles
una etiqueta de 'posiblemente agotado' pero que siempre pregunten". Salen de
`Inventario san Karlos Agosto.xls` (el corte de agosto de 2026 exportado de
a2), cruzado con el catálogo por la clave del nombre: **411 de 2.871**. De
los 2.871, 2.855 estaban en ese inventario; los 16 que no son las altas del
13 de octubre y los cinco "Algodon Bolsa" renombrados, todos con existencia.

- La lista vive en `src/data/agotados.txt`, un nombre por renglón, **no en
  la base**: la base sigue sin guardar existencias, y el panel no la ve.
  `traer-catalogo.js` la cruza al compilar y le pone `true` como quinto
  elemento al producto. Un nombre que ya no coincide (renombrado u oculto) se
  avisa en el registro del build y no lo tumba, como las fotos propias.
- En las listas, el `<a>` del renglón lleva `data-agotado` y la etiqueta la
  escribe el CSS (`::after`, en la caja debajo del nombre): el `textContent`
  sigue siendo el nombre solo, que es lo que indexa el buscador y lo que va a
  WhatsApp. En las repisas del resumen casi no aparece (2 de 180): los más
  vendidos casi nunca estaban en 0. En la página del producto va
  escrita (`.etiqueta-agotado` dentro de `.ficha-agotado`, con
  `FICHAS.productoAgotado` y `productoAgotadoTexto`) entre el titular y los
  botones. **Los botones no cambian**: WhatsApp y "Agregar" siguen igual,
  que es el "que siempre pregunten".
- La etiqueta es la misma en las dos (pedido del usuario, "que se vea más
  profesional"): fondo madera claro (#F4E1D6, el de la paleta de tipos),
  texto madera y el taco cuadrado del estado "Cerrado" adelante, radio de
  6px como las pastillitas de las cuentas. En la lista va en
  `position:absolute` dentro de su fila de la grilla, que tiene alto fijo:
  fuera del flujo, el subrayado del enlace al pasar el mouse no la cruza.
- **No dice "si no lo tenemos, lo conseguimos"**: el usuario aclaró que no
  es así. Dice "Puede que ya haya llegado: preguntanos igual." El mismo día
  se sacó de todo el sitio (la respuesta de genéricos en Preguntas y su
  `FAQPage`, el texto de "Qué encontrás", el vacío del buscador y la 404),
  cambiado por "te decimos al momento si lo tenemos". **No volver a
  prometerlo** en ningún texto nuevo.
- No toca el título, la descripción (ver el pendiente 6) ni el JSON-LD.
- **El corte es de agosto**: lo que llegó después sigue marcado. Con un
  inventario nuevo se rearma la lista entera: el .xls se lee con Python y
  `xlrd`, columna "Existencia", sumando los renglones que dan la misma clave
  (había 9). Si la farmacia avisa que llegó uno, se borra su renglón y se
  publica.

### La lista de consulta

`src/catalogo/lista-consulta.js`. Antes, tocar un producto abría WhatsApp con
ese producto solo: quien venía con una receta de tres medicamentos mandaba tres
mensajes. Ahora el "Agregar" de cada producto (`.cat-agregar`) es un
interruptor (`aria-pressed`) que lo suma o lo quita; la barra de abajo (`#cat-bandeja`, escrita en el HTML por
`lista-html.js`, fuera de React) cuenta cuántos hay, despliega el detalle con
un botón para quitar cada uno, y "Enviar por WhatsApp" arma un solo mensaje
con un producto por renglón (`mensajeLista` en `negocio.js`).

- Se guarda en `localStorage` (`farmacia-san-karlos:lista`) para que recargar o
  ir a la portada y volver no la borre. Es una comodidad: todo va en
  `try/catch` y sin almacenamiento la lista funciona igual mientras la página
  esté abierta. Los nombres que ya no están en el catálogo se descartan al leer
  (solo en `/catalogo`, que los tiene todos: `descartar` en
  `iniciarListaConsulta`).
- **Es la misma lista en las páginas de cada categoría y de cada producto**, y
  como ahora varias páginas la cambian, se vuelve a leer de lo guardado al
  volver con "Atrás" (`pageshow` con `persisted`: el navegador restaura la
  página de su caché con la lista vieja en memoria, y el siguiente toque pisaba
  lo agregado en la otra página) y cuando cambia en otra pestaña (`storage`).
- Con la barra a la vista, `html.con-lista` agranda el relleno del footer para
  que la barra no tape lo último de la página.
- En la caja, "Agregar" va a lo ancho, abajo, también en el teléfono.
- **Cantidades y total** (22 de noviembre de 2026): cada producto de la lista lleva cuántos (− 2 +, hasta 99, como el bot) y su precio, y el detalle suma el total ("Total de lo que tiene precio" si a alguno le falta). La barra dice "3 productos en tu lista │ L 345.50" (en el teléfono, "3 │ L 345.50"). El precio sale del `data-p` que la página ya trae (el del `<li>`, o el del botón grande de la ficha): la lista no consulta nada. Se guarda `{ nombre, cantidad, precio }` y una lista vieja (solo nombres) vale uno de cada uno; al leerla, el precio se pone al día donde la página tiene el producto. Cuántas unidades hay en la farmacia sigue sin saberse. Ver "Para pedir más fácil".

### El buscador

`src/catalogo/buscar.js`, sin dependencias. Lo que entiende (equivalencias,
sinónimos, plurales, errores de tipeo) está en `backend/src/busqueda.js`, porque
también lo usa el bot; acá queda lo que toca la página. Arma su índice leyendo
el `textContent` de los renglones que ya están en la página, así que los nombres
no viajan una segunda vez. Filtrar es esconder nodos, no redibujarlos.

- Sin tildes y sin importar el orden de las palabras: `esteril gasa` encuentra
  `Gasa Esteril 4"x 4"`, `acido borico` encuentra `Ácido Bórico`.
- Con y sin espacio en las medidas: `120ml` y `120 ml` dan lo mismo.
- Solo escribe un `hidden` cuando de verdad cambia. Con 2.860 nodos, tocarlos
  todos en cada tecla es la diferencia entre instantáneo y pegajoso.
- Escape borra la búsqueda. Enter cierra el teclado del teléfono (no hay nada
  que enviar, y el teclado tapa la mitad de los resultados). El contador es
  `aria-live`.
- **Entiende cómo escribe la gente**, no solo cómo está cargado en el sistema
  (`EQUIVALENCIAS`). Contado sobre el catálogo real: 180 jarabes dicen "Jbe" y
  27 "Jarabe"; 533 productos dicen "Tab." y 5 "Tableta"; "Susp" aparece 92 veces
  y "suspensión" ninguna. Buscar "jarabe" daba 27 y ahora da 207; "tabletas",
  5 → 562; "suspensión", 0 → 92; "paracetamol" también trae los acetaminofén.
  Las abreviaturas se buscan como palabra entera: "UNG" suelto encontraría
  "Fungicida" al buscar "ungüento".
- **Ignora las palabras de relleno** (`PALABRAS_VACIAS`: para, de, la, con…).
  Como cada palabra tiene que aparecer en el nombre, "jarabe para la tos" daba
  cero; ahora da 11.
- **Entiende el plural** (`singular`): en el sistema casi todo está en
  singular, y "pañales", "cremas", "vitaminas", "gasas" y "jabones" daban
  cero contra 7, 172, 8, 5 y 39. Se busca también la raíz ("PANAL"), con
  cuatro letras como mínimo para que "bebes" no termine en "beb" (Bebible).
  "Pastillas" lleva a "Tab." y "Comp." (642), e "inyección" a "Amp." y
  "Vial" (166).
- **Corrige errores de tipeo** (`crearCorrector`), solo cuando la búsqueda
  da cero: "omeprasol", "acitromicina", "setirizina", "jarave", "pedialite",
  "amoxicilna", "salbutamon" daban cero teniendo el producto. Cada palabra
  que no aparece en ningún nombre se cambia por la más parecida del
  vocabulario de la página (los sonidos que el español escribe de dos
  maneras plegados, y una letra de distancia, dos desde las 8 letras), y el
  contador lo dice: "No encontramos «omeprasol». Te mostramos 3 resultados
  de «omeprazol»." Si la corregida tampoco encuentra nada, queda el vacío de
  siempre con WhatsApp. El vocabulario se arma la primera vez que algo da
  cero (~36 ms en escritorio), no al cargar.
  **No corrige palabras de verdad** (`SIN_CORREGIR`, 30 de octubre de 2026):
  "quemadura" llevaba a la levadura de cerveza, "infección" a 166 inyectables,
  "antibiótico" a un jabón, "laxante" a un medicamento para el colesterol y
  "dolor" a los colorantes. En salud, un producto equivocado es peor que el
  vacío con WhatsApp. Si aparece otra, va en esa lista.
- **Entiende lo que se pide por lo que es** (`SINONIMOS` y `FRASES`, 30 de
  octubre de 2026): ningún nombre dice "condón", "pasta dental" ni "toalla
  sanitaria", y esas búsquedas daban cero con Durex, Colgate Pasta y Kotex en
  el catálogo. Se notó al preparar el reel, que promete "Encontrá lo que
  buscás". Va en una sola dirección: "toalla" trae Kotex y "kotex" sigue
  trayendo solo Kotex. **Solo productos de consumo: ni síntomas ni clases de
  medicamentos** ("dolor de cabeza", "antibiótico", "laxante" dan cero a
  propósito): decidir qué medicamento sirve para qué no le toca a un buscador.
  Cuidado con el prefijo de `dice`, desde la quinta letra: "pañalitis" hacía
  que "pañal" trajera Desitin (lo atrapó `npm test`).
- **`npm test`** prueba todo esto contra el catálogo real
  (`src/catalogo/buscar.test.js`, con `node --test`, sin dependencias).
- **Si la búsqueda se hace desde la mitad de la lista**, la vista vuelve al
  principio de los resultados. Antes la página se acortaba y lo que quedaba a
  la vista era el pie, con los resultados arriba, fuera de pantalla.
- **Cuando el filtro de categoría es lo que deja la pantalla vacía**, aparece un
  botón "Ver los N resultados en todo el catálogo". Sin eso, filtrar por
  "Tabletas" y buscar "crema" decía "no lo tenemos" habiendo 172.
- **Una sola lista al buscar** (4 de noviembre de 2026). El usuario lo notó:
  "uno no se da cuenta que está un producto, porque está separado en
  categorías". Medido ese día: 17 de 41 búsquedas comunes repartían los
  resultados en dos o más secciones, siempre en el orden de las categorías.
  «alcohol» mostraba primero las tabletas Antialcohólicas y los 14 alcoholes
  en otra sección; en «panadol», el más vendido (Ultra en sobre) salía quinto,
  en la cuarta. Se le mostraron dos ideas con maquetas (una lista que se
  despliega mientras se escribe, como las cadenas grandes, y esta) y eligió
  esta. Ahora, al buscar, los resultados se mudan a una sola sección sin
  título (`.cat-unidos`, que `buscar.js` arma la primera vez) y vuelven a su
  categoría al borrar. Se mudan y no se copian: el "Agregar" es el mismo
  botón y el orden de la página es el que se ve, también con el teclado y el
  lector de pantalla. Fuera de su sección, cada caja lleva su `data-tipo`
  para no perder el color.
  - **El orden**: primero lo más parecido (`parecido`, en
    `backend/src/busqueda.js`: palabra entera, principio de palabra o en el
    medio, y si el nombre arranca con lo buscado) y, entre parecidos, lo que
    más se vende en todo el catálogo. La página tiene los productos por
    ventas solo adentro de cada categoría, así que `lista-html.js` escribe en
    `data-orden` una letra por producto, del más vendido al menos, que dice
    en qué categoría está (`ordenDeVentas`), y `puestosDeVenta` (`buscar.js`)
    la lee. Viaja el orden, nunca la cantidad. Si no cuadra con la página,
    desempata por el orden de la página. `npm test` prueba las dos cosas.
  - **Los chips**, mientras se busca, dicen cuántos resultados hay en cada
    categoría (sin contar el filtro elegido), van de la que más tiene a la que
    menos y esconden las que no tienen ninguno, salvo la elegida. Sin
    búsqueda vuelven las cuentas y el orden de siempre. En la página de una
    categoría son enlaces y no cambian.
  - **El peso**: una letra sola trae unas 2.600 cajas en una sola sección.
    Dibujadas todas, el primer tecleo tardaba el triple que con las
    categorías (207 ms contra 65 en la computadora). Cada caja de
    `.cat-unidos` lleva su propio `content-visibility`, y en la compilación
    de producción quedó en 68-86 ms. Ese recorte tapaba el anillo de foco
    del enlace, que en esas cajas va hacia adentro.
  - La maqueta llevaba el tipo escrito en cada caja ("Sobre", "Tableta"). No
    se hizo: lo dicen el color y el icono, y casi siempre el nombre ("x 1
    Sobre").
- **Con las búsquedas de Google** (6 de diciembre de 2026). Las 1.000 consultas
  de Search Console de 3 meses, sin "precio", "honduras", "para qué sirve"…
  (754 distintas), pasadas por el buscador como lo hace la página: 643
  encontraban algo, 87 daban cero y 17 se corregían. Después del cambio dan
  cero 40, casi todas productos que el catálogo no tiene o búsquedas que no
  son de productos ("san karlos", "abierta 24 horas"). Lo que se hizo:
  - **Sin lo que se le suma al nombre** (`relajar`, en
    `backend/src/busqueda.js`): si lo escrito da cero, se prueba sin la dosis,
    la forma, para quién, lo que la marca agrega ("forte", "plus",
    "compuesto") o el laboratorio, y la página muestra las otras
    presentaciones de lo mismo con el aviso de siempre ("No encontramos «traxil
    1 mg». Te mostramos 1 resultado de «traxil»"). "andovical crema" trae el
    ungüento, "matricaria bebés" la Matricaria, "ulticlox jarabe" la
    suspensión. Va antes que la corrección y también cuando lo escrito nombra
    una necesidad (queda una palabra que está tal cual en el catálogo). Si no
    queda un nombre de cuatro letras o más, no se hace: "crema 30 g" no se
    vuelve todas las cremas. Los resultados se ordenan también por lo escrito:
    entre los Tosan de «tosan infantil niños», primero el Infantil. **No se
    corrige y relaja a la vez**: así "lexobron 750", que no está, mostraba
    Oxobron, y "betan 3 mg" una crema Betaderm.
  - **Palabras comunes que se corregían a un producto** (`SIN_CORREGIR`):
    "silla" iba a Cialis, "oxímetro" a un antibiótico, "proteína" a
    Proternal, "medicina" a Mesigyna, "precio" a una pinza de cejas,
    "horarios" a un Chapstick. Para buscar más: pasar por el corrector una
    lista de palabras que no son nombres (síntomas, partes del cuerpo, lo que
    se pregunta en el mostrador) y mirar a qué producto caen.
  - "precio", "costo", "barato", "medicina", "medicamento" y "remedio" son
    palabras vacías: "pregabalina precio" encuentra la pregabalina. El bot ya
    sacaba "precio" con `sinRelleno`.
  - "25000" encuentra "Bioplexin 25,000" (normalizado, el nombre lleva "25
    000"); "andizol óvulos", los que dicen "Ovul."; "formol", la formalina
    (se corregía a "fórmula", la leche de bebé); "agua salina" y "suero
    fisiológico", la Solución Salina.
  - "cosmética" sugiere Cosméticos, y "domicilio", "envío" y "delivery", la
    página del servicio a domicilio (`DOMICILIO.claves`).
  - El bot usa `armarConsulta` y el corrector, así que gana las palabras vacías
    y `SIN_CORREGIR`, pero no `relajar`.

**Nada de esto puede volver a un componente de React.** Cuando el contador
estaba en el árbol, el buscador le escribía el texto antes de que `hydrateRoot`
terminara —hidrata en diferido, no al instante—, React veía un DOM distinto del
que había pre-renderizado, tiraba el error #418 y rehacía el subárbol entero. El
buscador se quedaba con nodos que ya no estaban en la página y **el filtro no
hacía nada, sin un solo error visible en la interfaz**. Ahora ni un nodo del
buscador pertenece a React y el problema no puede volver.

### `content-visibility`, y por qué cada sección declara `--items`

Cada categoría lleva `content-visibility:auto`, que le permite al navegador
saltearse el layout y el pintado de lo que está fuera de pantalla. Medido en
esta misma página: un relayout completo pasa de **332 ms a 9 ms**. Sin eso,
2.860 botones son casi un segundo de hilo principal bloqueado en un teléfono de
gama media.

La contra es que el navegador necesita que le digan cuánto mide lo que se
saltea. Con un valor fijo para las quince secciones la cuenta era un disparate
—"Tabletas y cápsulas" mide 49.094px y "Cuidado femenino" 1.259—: la página se
declaraba de 18.000px y terminaba en 215.000, con la barra de desplazamiento
cambiando de tamaño a cada scroll. Ahora cada `<section>` trae su cantidad de
productos en `--items` y el CSS estima `--items / --columnas * --fila + --resto`,
con `--fila`, lo que mide una fila de cajas, y `--resto`, el título y el
canto (los valores, en "El estante"; con la lista de renglones eran 69px y
76, y la estimación quedaba a menos del 1%).

Por eso **las columnas de `.cat-lista` son un número fijo por corte y no
`auto-fill`**: con auto-fill no hay forma de saber en el CSS cuántas van a ser y
la estimación volvería a errar por un factor de cuatro. Si se tocan las columnas
hay que tocar `--columnas` en el mismo `@media`. En el resumen de `/catalogo`
cada categoría es una repisa de una sola fila y lleva un alto fijo.

## La vitrina de la portada (7 de noviembre de 2026)

Pedido del usuario: que la portada "ya no sea tan informativa, sino se enfoque
en los productos que vendemos", sin perder lo que la hace salir en las
búsquedas. Salieron "Qué encontrás" y "Por qué la gente vuelve", el lead del
hero quedó en una frase y entró `#vitrina`: seis bloques por necesidad
(Diabetes, Presión y corazón, Niños y bebés, Gripe y alergia, Dolor y fiebre,
Estómago), cada uno con su franja de color y sus productos, más "Mandanos la
foto de tu receta" y "Ver todo el catálogo". Se quedaron el titular, la placa
con dirección y horario, la galería, las preguntas (con su `FAQPage`),
Visitanos y el JSON-LD.

- **Cómo se eligió**: con Impeccable, dos rondas de tres estructuras en su
  página de decisión. La primera (pastillero, recorrido del mostrador,
  pizarra) el usuario la descartó entera; en la segunda eligió "Seis bloques
  a la vista" sobre "Las vitrinas" (vitrinas oscuras apiladas) y "Pestañas
  por necesidad". El contrato está en `.impeccable/surfaces/index-html.md` y
  los bocetos en `.impeccable/mocks/decision/`.
- **Qué entra en cada bloque** (`NECESIDADES` en `negocio.js`,
  `productosPorNecesidad` en `src/catalogo/vitrina-html.js`): un producto
  entra si su nombre, o el primer renglón de su nota (la composición
  aprobada), nombra un principio activo o un aparato de la regla del bloque
  (metformina, losartán, loratadina, glucómetro…). Es la clase de cada
  principio activo, la de cualquier vademécum, no una búsqueda por síntoma.
  `excepto` saca los falsos parecidos por el nombre ("Pañal Adulto" no es de
  niños, "Cardiodelor" no es para el dolor, el Zepol muscular no es para la
  gripe, el chicle con Alka no es del estómago) y Niños y bebés suma la
  categoría "Cuidado del bebé". **Los controlados nunca van**
  (`NO_EN_VITRINA`: tramadol, benzodiacepinas, ergotamina, misoprostol…),
  aunque coincidan. Los de receta sí, con el aviso "traé tu receta": lo
  decidió el usuario (ver el pendiente 4). **"Aspirina Niño" no va** ni en
  Niños ni en Dolor y fiebre: es la de 100 mg de Bayer (ver el tercer lote de
  fotos) y la aspirina no se le da a un niño; abría el bloque de Niños hasta
  que lo marcó la revisión final.
- **Cuáles y en qué orden**: de todos los que coinciden, por ventas y sin los
  posiblemente agotados (es una vitrina; siguen en el catálogo), cada bloque
  muestra 24. La franja dice cuántos coinciden en total, "Ver N más" (un
  `<details>` sin JavaScript) abre hasta los 24 y al final dice "Hay N más en
  el catálogo" con su enlace. Sin tope, "Ver 112 más" desplegaba unos
  13.000px en el teléfono y empujaba los otros bloques lejísimos. Arriba se
  ven 6 (tres por fila y dos filas; en el teléfono, dos por fila), elegidos
  por `elegirArriba()`: primero los que tienen foto propia, **nunca uno que ya
  esté arriba de un bloque anterior** (el mismo Pedialyte salía en Niños y en
  Estómago) **ni dos con la misma primera palabra** (tres diclofenacos dicen
  menos que tres productos distintos); si no alcanza, esas reglas se sueltan
  de a una. Con el catálogo del 7 de noviembre: 438 coincidencias, 140 en la
  página. El boceto elegido ponía seis cajas en una sola fila por bloque, de
  ~85px y con los nombres partidos: se armó en dos filas para que se lean.
- **Por qué no es React**: armarla pide `catalogo-productos.js` entero
  (~99 KB), que no puede viajar en el JavaScript de la portada.
  `entry-server.jsx` la arma al compilar y `App.jsx` la mete en
  `<section id="vitrina">` con `dangerouslySetInnerHTML`. En el navegador,
  `main.jsx`, **antes de hidratar**, lee el HTML que ya está en la página y se
  lo pasa a React como esa misma prop: hidrata sin diferencias y, si algo hace
  que React vuelva a dibujar, la pone igual. Con una cadena vacía y
  `suppressHydrationWarning` también hidrata, pero un desajuste en cualquier
  otro lado que llevara a React a redibujar la vaciaría para el visitante sin
  que Google se enterara. En `npm run dev` la arma `main.jsx` con imports
  dinámicos detrás de `import.meta.env.DEV`, que la compilación descarta.
- **Al pie**, "¿Buscás otra cosa?" con las 15 categorías: son los enlaces de
  la portada a cada una (antes los daba el mosaico) y lo mismo que lista el
  `hasOfferCatalog` del JSON-LD. En el teléfono van en dos columnas parejas.
- **El estilo**, distinto del catálogo como pidió el usuario: sin madera ni
  repisas. Cada bloque es una placa clara con la franja de su tono lleno
  arriba (agua, madera, mostaza, verde, verde noche y gris verde) y el nombre
  en blanco, con "N productos" a la derecha; cada producto, una caja blanca
  de 10px con la foto propia contenida en un cuadrado o, sin foto, la cara de
  una caja de verdad: el tono claro del bloque con el icono de su tipo grande
  arriba (la máscara del `--ico` de `[data-tipo]`, en la tinta del bloque) y
  la marca en blanco sobre una franja del color del bloque abajo (`content:
  attr(data-marca) / ""`: la marca no entra en el nombre accesible). Con la
  marca suelta y un icono chico en la esquina, el cuadrado se veía como una
  foto que no cargó: lo marcó dos veces la revisión final. La foto va `position:absolute` dentro del
  cuadrado: una vertical, como el Pedialyte, estiraba la fila entera. Al
  apretar una caja baja a .97 con `--curva`; solo con mouse se levanta 2px,
  con el `:hover` en su `<li>` (ver "Lo que se levanta con el mouse", en "Hecho").
  "Ver más" es el pie del bloque, separado por una línea y sin caja propia
  (una caja ahí adentro era una tarjeta dentro de otra).
- **Controles**: `prerender.js` exige la vitrina y un enlace a un producto, y
  que todo enlace de la portada lleve a una página que existe. `npm test` corre
  `src/catalogo/vitrina-html.test.js` contra el catálogo real: que los seis
  bloques se llenen, que cada principio activo caiga en su bloque, que no
  entren los falsos parecidos, la aspirina en lo de niños ni los
  controlados, que nada se repita arriba de dos bloques, que arriba no haya
  dos con la misma primera palabra y que ningún bloque pase de 24.
- **Peso**: la portada pasó de ~31 a 74 KB de HTML (13 comprimidos), con los
  140 productos escritos; los de "Ver más" no se dibujan hasta abrirlo y sus
  fotos son perezosas. El JavaScript solo suma las 15
  categorías del JSON-LD (`catalogo-categorias.js`, 2 KB). En el teléfono la
  página mide ~11.400 px, la vitrina ~5.400 con los "Ver más" cerrados.
- **El botón de la receta** (`BOTON_RECETA` y `mensajeReceta` en
  `negocio.js`): en la vitrina, en el encabezado de `/catalogo` y como
  pregunta nueva en "Preguntas". Va a `NEGOCIO.whatsapp`, como todos los
  botones: si el bot está prendido, pasa las fotos a una persona.
- **Para sumar una necesidad**: una entrada en `NECESIDADES` con su tono (si es
  un tono nuevo, su regla `.vit-bloque[data-tono]` en `index.css`), un caso en
  la prueba, y revisar a mano la lista que sale. `texto` tiene que nombrar solo
  lo que hay adentro, como `INTRO_CATEGORIAS`.
- **Falta**: que el dueño mire la lista de cada bloque. Sale de reglas, no de
  una persona.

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

## Las páginas de cada categoría y de cada producto (2 de octubre de 2026)

Pedido: "que el catálogo se pueda indexar por producto". Con los 2.860 en una
sola página, para Google había un resultado: "Catálogo de Farmacia San Karlos".
Quien buscaba "Pedialyte en Tegucigalpa" no tenía adónde llegar. Ahora:

```
/catalogo/vitaminas-y-suplementos   15 páginas, una por categoría
/producto/pedialyte-coco-500-ml     2.860 páginas, una por producto
/404                                lo que sirve Vercel para lo que no existe
```

Las arma `src/catalogo/fichas-html.js` al compilar, como texto (igual que la
lista: nadie las hidrata), y `scripts/prerender.js` las mete en la plantilla
`ficha.html`. Header y footer son los de React de siempre, renderizados una
vez e hidratados por `main-ficha.jsx`; el JSON-LD de cada una va en su
`<head>` y no en el árbol de React, para que el header sea idéntico en todas y
se hidrate sin saber en qué página está.

**Cada página de producto** lleva:

- Título "Pedialyte Coco 500ml: precio en Tegucigalpa, Honduras — Farmacia San Karlos" (con "precio" y "Honduras" desde el 4 de noviembre de 2026; antes "… en Tegucigalpa — …". Se mide contra la cuarta lectura de Search Console) y una
  descripción que, desde el 11 de noviembre de 2026, abre con "Precio de …: L
  …" y si está disponible, y después el barrio, la ciudad y WhatsApp; sin
  precio de a2 sigue la de antes, "preguntá el precio por WhatsApp" (todo en
  `FICHAS`, `negocio.js`). El
  precio va primero desde la segunda lectura de Search Console: es lo que más
  se busca junto al nombre, y el teléfono corta a ~120 caracteres. La portada
  lleva un `WebSite` en el JSON-LD para que Google escriba "Farmacia San
  Karlos" arriba de cada resultado y no la dirección de vercel.app.
- Las migas visibles (Inicio › Catálogo › Cuidado del bebé) y en `BreadcrumbList`.
- El nombre exacto como titular. **No se "limpia"** ("x 1 Tab. Uni." queda):
  es lo que la farmacia reconoce cuando le llega por WhatsApp.
- La nota de la farmacia, si la escribió en el panel, debajo de los botones
  (`.ficha-nota`). Es lo único de la página que no se repite en las otras
  2.859: sin ella, para Google todas dicen lo mismo salvo el nombre, y la
  segunda lectura de Search Console las dejó en la posición 9.
- "Está en el catálogo", nunca "lo tenemos": la base no decía si hoy queda en
  el estante. Ahora la ficha dice el precio y si hay según a2, que pueden
  tener hasta una hora, y el texto invita a confirmarlo por WhatsApp.
- **"Preguntar por WhatsApp" es un enlace de verdad**, con el producto ya
  escrito, que funciona sin JavaScript. En `/catalogo` no se hace porque eran
  2.860 enlaces largos; acá es uno.
  **Va pegado al nombre** (27 de octubre de 2026), con "Agregar a tu lista"
  al lado y la nota y el texto de siempre debajo. Con la nota arriba, en el
  teléfono quedaba fuera de la primera pantalla. Medido en un build local
  (la copia del catálogo del 29 de septiembre y las notas de
  `backend/db/notas.js`): en 360×660 no se veía en 487 de las 518 páginas
  con nota y sin foto, en 390×664 en 464, y con foto y nota (Omega 3,
  Vitamina E, Depilex) en ninguno de los tres tamaños, 412×780 incluido.
  Ahora termina en 382 px en 360×660 (mediana) y en 563 en el peor caso, con
  foto, nota y etiqueta. El 87% de las impresiones de Search Console es en
  el teléfono: si algo se agrega entre el nombre y los botones, hay que
  volver a medir. Desde el 28 de noviembre de 2026 los dos botones van en la
  caja de pedido, con los accesos debajo (ver su sección).
- "Agregar a tu lista", la misma lista de `/catalogo`.
- La foto si alguien la aprobó: siempre la de 400 (es la misma dirección
  con `.400.` en vez de `.200.`; Open Food Facts genera siempre los dos
  tamaños). **Con foto, el recuadro es grande** (13 de octubre de 2026): de
  240 a 360px en la computadora y todo el ancho en el teléfono, con la altura
  topada en `clamp(220px,36vh,300px)`. Antes era de 150-220px y de 88 en el
  teléfono, y con el margen un frasco alto quedaba de 25px de ancho: el
  usuario las vio "muy chiquitas". Con los botones pegados al nombre (ver
  arriba), el de WhatsApp entra en la primera pantalla también con foto.
  Sin foto, el recuadro del tipo de producto sigue chico (`:empty`): un icono
  no dice nada que el nombre no diga. **En el teléfono, desde el 28 de
  noviembre de 2026, la foto va al lado del nombre** y no a todo el ancho
  (ver "La caja de pedido en la página del producto").
  **Se abre en grande al tocarla** (29 de noviembre de 2026, pedido del
  usuario): el recuadro con foto es un enlace a la misma foto, con una lupa
  en la esquina (`a.ficha-foto::after`), y `ampliarFoto` (`main-ficha.jsx`)
  la abre en un `<dialog>` con los estilos del visor de la galería
  (`.lightbox` y `.lb-producto`): lo más grande que entra debajo de la cruz,
  hasta 720 px. Se cierra con un toque, la cruz, Escape o "Atrás"; con Ctrl
  abre la foto en otra pestaña y, sin JavaScript, la foto sola. En 360×660
  pasa de 122 a 336 px de ancho. Las fotos son de 400 px: en la computadora
  se ven algo suaves. Para verlas nítidas más grandes habría que recortarlas
  otra vez de los originales, que traen los precios a mano.
- Sus doce vecinos en la categoría ("Más en Cuidado del bebé"), en orden
  alfabético aunque la lista de la categoría vaya por ventas: así casi
  siempre son el mismo producto en otra presentación. De paso, cada producto
  queda enlazado desde los de al lado: Google puede recorrer una categoría
  entera de página en página.
- Al final, antes de los avisos, **"¿Buscás otro producto?"** (1 de diciembre
  de 2026): el formulario de la 404 (`htmlDeFormularioBuscar`), que manda a
  `/catalogo?q=…` sin JavaScript, con el micrófono que le pone `dictado.js`.
  Casi todos llegan a una página de producto desde Google: si no era, o
  necesitan algo más, buscan sin volver atrás. No filtra las repisas de la
  página, porque `buscar.js` solo engancha `#cat-buscador`.

**Desde la portada**: desde el 7 de noviembre de 2026 los enlaces a las
categorías los da la vitrina ("¿Buscás otra cosa?", las 15); lo que sigue es
cómo era con el mosaico. (3 de octubre de 2026): cuatro piezas del mosaico de
"Qué encontrás" llevan a su categoría (cosméticos, vitaminas, higiene,
primeros auxilios; `categoria` en `RUBROS`). La portada es la única página que
Google mostraba en la primera lectura de Search Console, y un enlace desde ahí
es el camino más corto hasta las categorías. El título es el enlace, con el
nombre del rubro como texto, y su `::after` cubre la pieza entera: en el
teléfono se toca en cualquier lado. El mismo enlace va como `url` en el
`hasOfferCatalog` del JSON-LD. Si una de esas categorías se queda sin
productos visibles, su página deja de existir y **la compilación se cae**
(`la portada enlaza a …, que no existe`): hay que sacarle la `categoria` al
rubro. `normalizar()` se mudó de `buscar.js` a `normalizar.js` por esto: la
portada la necesita para armar la dirección, y desde `buscar.js` se llevaba
el buscador entero: el JavaScript de la portada crecía 1,7 KB comprimidos.
Así crece 0,3.

**Cada página de categoría** es `/catalogo` recortado: el mismo buscador, la
misma lista y la misma barra, con una introducción escrita a mano
(`INTRO_CATEGORIAS`, `negocio.js`: solo nombra lo que estaba en el inventario
al escribirla; si un día se ocultan todos los de un tipo, hay que sacarlo de
la frase). Las cajas son las mismas que en `/catalogo`, en grilla (el nombre
abre el producto, el "Agregar" lo suma). Una diferencia, a propósito:

- **Los chips son enlaces** a las otras categorías, no filtros. Si la búsqueda
  no encuentra nada en la categoría, el vacío ofrece "Buscar «…» en todo el
  catálogo", que lleva a `/catalogo?q=…` (el buscador lee `?q=` al cargar).

**La dirección sale del nombre** (`rutas.js`): la misma cuenta que arma la
`clave` única de cada producto en la base, así que dos productos no pueden dar
la misma dirección. Corregir una tilde o "500ml" → "500 ml" no la cambia;
renombrar de verdad, sí. Por eso el producto va en `/producto/…` y no dentro
de su categoría: cambiarlo de categoría no le mueve la dirección.

**La dirección vieja de un producto renombrado lleva a la nueva** (22 de
noviembre de 2026). Hasta ese día pasaba a la 404 (que trae el buscador con el
nombre ya escrito) y se perdía lo que Google conocía de la página, y el dueño
tiene pendiente renombrar las altas como están en su sistema. Ahora:

- `editarProducto` (`backend/src/servidor.js`) anota la clave vieja en la tabla
  `renombres` cuando el nombre cambia de clave; si el nombre nuevo es uno que
  el producto tuvo antes, borra esa redirección, que sería la de su propia
  página.
- `/api/catalogo` manda `renombres` (`[clave vieja, nombre de hoy]`, solo de
  los visibles), `traer-catalogo.js` lo escribe como `RENOMBRES` en
  `catalogo-productos.js`, y `prerender.js` escribe en cada dirección vieja una
  página con `<meta http-equiv="refresh" content="0; url=…">` y la canónica de
  la nueva (`src/catalogo/renombres.js`): Google y Bing toman un refresh
  inmediato como redirección permanente. Vercel no deja escribir redirecciones
  de verdad desde la compilación sin cambiar cómo se publica el sitio.
- No se escribe si la dirección vieja es hoy la de otro producto, si la nueva
  no tiene página (el producto está oculto) o si son la misma. No van al
  sitemap. Un renglón mal formado de la API se descarta sin tumbar la
  compilación.
- `esquema.sql` siembra los cinco "Algodon Bolsa" del 13 de octubre (el de 50 g
  tuvo 10 impresiones con la dirección del precio viejo).
- Se probó contra la base, en una transacción que se deshizo: la siembra dos
  veces, un renombre y la vuelta al nombre de antes; y la compilación contra
  una copia local de la API con renombres de mentira.

**Lo que no llevan**: cuántas unidades hay. El marcado `Product`, solo las que tienen precio de a2 (ver las reglas).

**La miniatura al compartir** (`og:image`, la escribe `cabeza()` en
`fichas-html.js`): desde el 7 de noviembre de 2026, la foto propia del
producto (la de 400) cuando la tiene, así un enlace mandado por WhatsApp o
puesto en Facebook muestra la caja; los demás, la fachada. Una foto de Open
Food Facts no va: pide crédito y la vista previa no lo muestra. Google puede
usarla de miniatura en el resultado: al medir en diciembre el título nuevo,
esas páginas (unas 159) se miran aparte.

En `npm run dev` se ven con `/ficha.html?p=pedialyte-coco-500-ml` o
`/ficha.html?c=cuidado-del-bebe` (sin parámetro, la 404).

## El bot de WhatsApp y el proceso de la farmacia (31 de octubre de 2026)

Pedido: un bot sin costo que atienda las consultas, pida el nombre y dónde
entregar, saque el total y le pase el pedido al colaborador, con los precios de
a2. **Son dos piezas que no se conocen**, y el usuario lo pidió así: "el bot no
tiene que manejar ambas cosas, solo lo que le toca". Lo único que comparten es la
tabla `precios`:

```
PC de la farmacia:  a2 → proceso cada hora → precios (Neon)
Render:             cliente ↔ WhatsApp ↔ bot ← precios
                    al terminar: botón con el pedido escrito → el 3282-8249
```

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

### El precio y si hay, en la página (8 de noviembre de 2026)

Pedidos del usuario, el mismo día: primero "que muestre literalmente las unidades que
hay" (salió así, "8 unidades", y estuvo publicado unas horas), después "mostrar los
precios también" y "en vez de mostrar cuantas unidades hay, solo pon disponible o no
disponible". Cambia la regla de no publicar precios ni existencias, que era del dueño:
se le avisó al usuario que conviene que su papá esté de acuerdo.

- **El camino**: `/api/catalogo` manda como quinto dato si hay (`precios.hay`: true,
  false o null) y como sexto el precio (con ISV, el que paga el cliente), con un `left
  join`. **Nunca cuántas unidades**: ese pedido es público, y si el sitio no las muestra
  tampoco tienen que salir ahí. `traer-catalogo.js` deja en el producto `[…, agotado, hay,
  precio]`: "agotado" es que no haya, y sin dato de a2 (no tiene ese nombre), lo de antes,
  `agotados.txt`. Un precio en 0 (fichas de a2 sin lote) va como null: "L 0.00" se leería
  como gratis. La vitrina de la portada saca los agotados, y no muestra ni precio ni
  etiqueta.
- **Dónde se ve**: en la ficha, entre el nombre y los botones, en un solo renglón
  (`.ficha-existencia`): el precio grande ("L 160.00", `precioEscrito`, con la coma de los
  miles) y la etiqueta "Disponible" (verde, el taco de "Abierto") o "No disponible"
  (madera, con "Puede que ya haya llegado: preguntanos igual."). En las cajas de todas
  las listas, la etiqueta debajo del nombre (`data-hay` o `data-nohay` en el `<a>`) y el
  precio entre la etiqueta y "Agregar" (`data-p` en el `<li>`, pintado por el
  `li::after` con `order`). **Los dos los escribe el CSS**: como texto entrarían en el
  `textContent` del renglón, que indexa el buscador, y buscar "160" traería productos
  por el precio.
- **Medido con datos inventados** (una API local que le suma "hay" y precio a cada
  producto de la de producción, y `CATALOGO_API=http://localhost:4600 npm run build`):
  en 360×660 el botón de WhatsApp de la ficha termina en 628px en el peor caso (foto,
  nombre de cuatro renglones, precio y "No disponible" con su frase), dentro de la
  primera pantalla. La etiqueta le suma 27px a cada caja y el precio 28: las cuentas de
  `content-visibility` se corrigieron (ver "El estante"). `/catalogo` pasa de 587 a 655
  KB sin comprimir.
- **Los textos que decían "el precio no lo publicamos"** (`CATALOGO.entrada`, que va
  también al JSON-LD del catálogo, `CATALOGO.comoPedir` y `FICHAS.productoLead`) dicen
  ahora que el precio y si hay salen del sistema, se actualizan cada hora y se confirman
  por WhatsApp. La descripción de las fichas en Google ("preguntá el precio por
  WhatsApp") no se tocó ese día; desde el 11 de noviembre dice el precio (ver "El precio en el resultado de Google").
  Los mensajes de WhatsApp siguen preguntando el precio: el bot los lee por su forma.
- **El sitio se vuelve a publicar solo**: el sitio es estático, así que cuando la PC manda
  algo que cambia lo que se ve (`en_el_sitio` en `guardarDeA2`: que un producto visible
  pase a haber o a no haber, o su precio), `/api/a2` llama al deploy hook de Vercel, como
  "Publicar cambios". Vender una de cinco no publica nada. Cada compilación publica
  también lo que haya quedado sin publicar en el panel. Si Vercel no acepta el pedido,
  queda anotado en `publicaciones` y en el registro de la PC (que todavía dice "las
  unidades nuevas": cambiarlo pide pasar el script otra vez), y se vuelve a pedir con el
  próximo cambio.
- **`Product` y `Offer` en el JSON-LD desde el 11 de noviembre de 2026** (ver las reglas y "El precio en el resultado de Google").

## Contexto: el Perfil de Empresa de Google

Este proyecto nació de un problema mayor: la farmacia no aparecía en Google Maps.

Diagnóstico ya hecho:
- El perfil **sí está verificado y publicado**. Aparece en Búsqueda de Google con su panel y su pin.
- **No aparece en resultados de búsqueda de Maps.** Dos causas sumadas: (a) el índice de Maps tarda en levantar un perfil recién verificado, (b) el perfil estaba prácticamente vacío, sin fotos, teléfono ni reseñas, y compite con farmacias establecidas en la misma avenida (Santa Fé, Guanacaste, Regis, Simán, Biopharma).

Ya aplicado al perfil:
- Descripción (texto abajo).
- Categorías: Farmacia (principal) + Tienda de cosméticos + Tienda de salud y belleza.
- Opciones de servicio: entrega a domicilio, compras en la tienda.

Revisado desde el panel del dueño el 15 de octubre de 2026 (solo mirando):
5,0 con 20 opiniones y **ninguna respondida**; 644 vistas del perfil el mes
anterior y 106 interacciones. Varias opiniones son de cuentas con una sola
reseña y del apellido de la familia. Bien cargados: nombre, las tres
categorías, la descripción, el 3282-8249, WhatsApp, el sitio, Facebook,
Instagram, la entrega a domicilio y las compras en la tienda.

- El perfil decía domingo de 8:00 a.m. a 2:00 p.m. y el sitio, domingo
  cerrado. El usuario confirmó que el domingo abren de 8 a 2 y se corrigió
  el sitio el mismo día. La página de Facebook se armó con "domingo cerrado"
  y se corrigió el 28 de octubre de 2026, a pedido del usuario: el horario
  de la página y la publicación fijada.
- Cargado el mismo 15 de octubre desde el panel, con el permiso del usuario
  (todo queda "pendiente" hasta que Google lo revisa, de minutos a un día):
  servicios (Entrega, Rapibac, Corresponsal de Banco de Occidente, Recargas
  Tigo y Claro), área de servicio Tegucigalpa, horario especial del 21 de
  octubre de 8:00 a.m. a 7:00 p.m. (abren normal), pagos (débito, crédito,
  "no solo efectivo"), el logotipo (la copa a 720×720,
  `redes/google/logo-720.png`), el interior, los estantes y la fachada
  retocados de `public/img/`, el interior como portada y la primera
  publicación ("Los domingos abrimos", con la tarjeta 03 y el botón "Llamar
  ahora"). Las publicaciones no llevan el teléfono en el texto: Google suele
  rechazarlas; el botón lo pone.
- La fecha de apertura, enero de 2000, se cargó después, cuando el usuario
  dio el mes (Google exige año y mes).
- Quedó sin cargar: las marcas de tarjeta, el pago móvil NFC
  (Tigo Money no es NFC) y los horarios de diciembre (24, 25 y 31) y del 1
  de enero. Las fotos repetidas de los estantes y la fachada con las motos
  siguen ahí: borrarlas lo decide y lo hace el usuario.
- La dirección no dice "Barrio Guanacaste" (cambiar la dirección de un perfil
  verificado puede pedir verificarlo otra vez).
- **Revisado el 16 de noviembre de 2026** (desde el Chrome del usuario): 5,0
  con 35 opiniones, 1.266 personas vieron el perfil en octubre y de junio a
  noviembre hubo 241 interacciones (113 "Cómo llegar", 65 llamadas, 38 chats,
  25 clics al sitio). Sale para la búsqueda "farmacia" (540 veces). Ese día,
  a pedido del usuario, se aceptó **Messenger** como segundo chat (WhatsApp
  sigue de principal): Google lo había agregado solo. Los servicios
  (Entrega, Rapibac, Corresponsal, Recargas) están en "Editar servicios";
  la sección "Servicios" de "Más" es otra cosa y está vacía. Cinco de las
  opiniones son de la familia Moncada: no se contestan ni se piden más
  (Google borra las que detecta del mismo entorno).
- **Horario de entrega** (20 de noviembre de 2026, a pedido del usuario, que lo dio igual al de la tienda): cargado en Horario › Agregar otro horario › Entrega, lunes a sábado 8:00 a.m. a 7:00 p.m. y domingo 8:00 a.m. a 2:00 p.m. Quedó pendiente de revisión de Google. El editor se abre desde `business.google.com/u/0/locations` (el lápiz); `business.google.com/edit/l/…` lleva a un selector de cuentas que no termina.
- **Horario especial de fin de año** (1 de diciembre de 2026, a pedido del usuario: "Sí, cargalos"): el 24, 25 y 31 de diciembre y el 1 de enero, de 8:00 a.m. a 7:00 p.m., el horario de siempre y provisional, como en el sitio. Quedó pendiente de revisión de Google ("suele demorar hasta 10 minutos"). Cómo se llega sin el marco del lápiz (que no se puede leer desde la página): `google.com/local/business/13112832910335736286/editprofile` › Horario de atención, que abre el horario principal en modo de edición (se cierra con Cancelar, sin tocarlo), › Horario especial. El cuadro "Describe tu horario de atención" con "El 24, 25 y 31 de diciembre de 2026 y el 1 de enero de 2027 abrimos de 8 a.m. a 7 p.m." y "Generar horario" llenó las cuatro filas (Navidad y Año Nuevo ya las proponía Google "para revisar"); se leyeron los campos antes de Guardar. Para corregir un día, lo mismo, y en el sitio la pregunta de fin de año. En esa pestaña las capturas de pantalla no respondían: se trabajó leyendo el texto y los campos de la página.
- **La Entrega con precio** (28 de noviembre de 2026, a pedido del usuario, el mismo día que el sitio): en Editar servicios › Entrega, precio Fijo L 90 y la descripción "En cualquier colonia de Tegucigalpa. Confirmalo siempre al hacer tu pedido por WhatsApp. El de San Pedro Sula te lo decimos al momento." El editor de servicios abre directo en `google.com/local/business/13112832910335736286/editprofile/services`, y cada servicio se guarda solo: no hay un Guardar general. Los precios en los servicios están permitidos; en la descripción del perfil, no.
- **Productos en el Perfil: no se pueden cargar** (24 de noviembre de 2026, se intentó a pedido del usuario). El editor existe (`google.com/local/business/13112832910335736286/editprofile/products`) pero sale vacío y sin botón de agregar, y en el panel del perfil no está "Editar productos": Google no lo ofrece para este perfil (farmacia en Honduras, como Merchant Center). La lista que se iba a cargar eran 26 de cosmética, higiene y primeros auxilios con foto propia, precio y existencia, sin medicamentos ni suplementos (Google los restringe en las fichas gratis) ni fórmulas, biberones o papillas (código de sucedáneos de la leche materna). Si un día aparece el botón, se rearma con ese criterio.
- La visión general de IA también daba un segundo teléfono, 9464-6077, que no
  está en el perfil ni en el sitio.

## Search Console

Propiedad de prefijo de URL (`https://farmacia-san-karlos.vercel.app`),
verificada el 29 de septiembre de 2026 con el archivo
`public/googlea38405ca9f30a0d7.html`. **No borrarlo ni renombrarlo**: Google
vuelve a buscarlo cada tanto y, si no está, se pierde el acceso a la propiedad
hasta volver a verificar. `robots.txt` anuncia el sitemap, así que Google lo
encuentra solo; enviarlo en Sitemaps lo apura y muestra cuántas direcciones leyó.

**Línea de base** (exportada el 3 de octubre de 2026): los únicos días con
datos son el 28 y el 29 de septiembre, antes de las páginas por producto. 23
impresiones, 2 clics, posición media 3,8; todo en la portada, todo desde
Honduras, 19 de 23 en el teléfono. Con tan pocas búsquedas no hay tendencia que
leer, y pueden pesar las de la familia probando el sitio (el 29 fue el día de
la verificación).

- La consulta con más impresiones fue **"farmacia san carlos"**, con C, y el
  sitio salió primero: Google ya junta las dos grafías solo. **No escribir
  "San Carlos" en el sitio ni ponerlo de `alternateName` en el JSON-LD**: hay
  otra farmacia con ese nombre y Google empezaría a mezclarlas.
- Las genéricas son la pelea de verdad: "farmacia tegucigalpa" salió en 4 y
  "farmacias en tegucigalpa" en 17. "farmacias abiertas 24 horas tegucigalpa"
  (en 10) no hay que perseguirla: la farmacia no abre de noche.
- 12 de las 23 impresiones y los 2 clics vinieron de consultas que Google
  oculta por privacidad. En un sitio chico es lo normal.
- "Aparición en búsquedas" vacía es lo esperado: desde agosto de 2023 Google
  muestra las preguntas desplegables (`FAQPage`) solo en sitios de gobierno y
  de salud muy reconocidos. El marcado no estorba; lo que sirve es el texto
  visible de las preguntas.
- Search Console mide el sitio, no el perfil. Las llamadas, los pedidos de
  indicaciones y las búsquedas que mostraron la ficha de Maps están en el
  Perfil de Empresa (Rendimiento), que es donde se mide el objetivo del
  proyecto.

**Segunda lectura** (exportada el 12 de octubre de 2026, con datos hasta el
10): 1.284 impresiones y 8 clics. Las impresiones por día pasaron de ~11 a 511
entre el 4 y el 10 de octubre, y casi todo el salto lo explican las páginas por
producto.

- **Indexación de páginas va atrasada respecto de Rendimiento.** Ese 12 de
  octubre Search Console daba por indexadas solo la portada, `/catalogo` y
  `/catalogo/higiene-y-cuidado-personal`, pero Rendimiento ya tenía **461
  direcciones con impresiones** (455 productos, 4 categorías, la portada y
  `/catalogo`). Una dirección que tuvo impresiones está indexada. Para saber
  cuántas hay, se mira Rendimiento › Páginas y no el contador de Indexación.
  No hace falta pedir la indexación de a una: la inspección permite unas 10
  por día y son 2.877.
- Los productos se llevaron el 86% de las impresiones (1.103), con posición
  media 9,3 (el fondo de la primera página) y 362 de los 455 dentro de la
  primera página. Hubo 3 clics (CTR 0,27%). 29 de las 154 consultas visibles
  piden "precio" ("nexium 40 mg precio honduras"); la descripción ya responde
  "Consultá el precio… por WhatsApp" y el precio no se publica (ver las reglas).
- La portada tuvo 182 impresiones, 5 clics y posición 5,2. "farmacia san
  carlos" sigue en 1. Las genéricas no se movieron: "farmacias en tegucigalpa"
  está en 12 y "farmacias tegucigalpa" en 17,7.
- El 90% fue en el teléfono (1.151). En computadora la posición media es 16,8,
  contra 7,7 en el teléfono. Honduras puso 1.062 impresiones, Estados Unidos
  94 y España 45.
- Los medicamentos con receta ya tienen su propio resultado (escitalopram,
  metotrexato, antibióticos como dicloxacilina y ampicilina). El pendiente 4
  dejó de ser hipotético.

**Tercera lectura** (leída el 16 de octubre de 2026 en la consola, 28 días con
datos hasta el 14): 4.640 impresiones, 46 clics, CTR 1%, posición 8,4. Casi
todo es de la última semana: del 8 al 14 de octubre, 4.437 impresiones y 41
clics. Los clics pasaron de 0-2 por día a 10-12 entre el 12 y el 14 (CTR de
0,2% a 1,4%), los mismos días en que salieron "el precio primero" (12) y las
primeras notas (13). Con tres días no se puede saber cuál de las dos lo movió.

- **Indexación: 2.090 páginas indexadas** (el 12 de octubre el contador decía
  3). Sin indexar, 778 "Descubierta: actualmente sin indexar" (Google las
  conoce pero no las rastreó todavía) y 13 "Rastreada: actualmente sin
  indexar". El sitemap se leyó bien el 10 de octubre con sus 2.877
  direcciones. En Sitemaps hay dos entradas basura enviadas el 2 de octubre:
  `/catalogo/cuidado-del-bebe` (con error, no es un sitemap) y `/sirena.xml`
  (no existe). No estorban, pero se pueden quitar.
- Los productos son el 93% de las impresiones (4.307 en 992 páginas, 38
  clics). **3.600 de esas impresiones están entre la posición 5 y la 11**: el
  fondo de la primera página, donde casi no se hace clic.
- **De los 100 productos con más impresiones, solo 17 tienen nota.** Las notas
  se fueron escribiendo por orden de ventas, y lo que Google muestra es otra
  lista: Ultimox Plus (las dos, 174), Ulticlox susp, Rubadol Forte, Dovec H,
  Dermicosis, Enantyum, Torvafar FB, Kemicol, Megliben 1000/4, Liposan 40,
  Depurol, Daflon 1000… Sin nota de esos: Ulticlox, Dovec H, Torvafar FB,
  Megliben, Liposan, Depurol, Daflon, Tusifar, Ongus, Tramadol, Pasinerva,
  Sinufar D, Microdacyn, Azil, Zitromicin.
- La portada: 312 impresiones, 8 clics, posición 4,5. Las genéricas mejoraron
  un poco: "farmacias en tegucigalpa" de 12 a 9,8, "farmacias tegucigalpa" de
  17,7 a 14,7, "farmacia tegucigalpa" en 4 y "farmacia en tegucigalpa" en 7,4.
  "farmacia san carlos" sigue en 1.
- Unas 80 de las 329 consultas visibles piden el precio. Las categorías casi
  no aparecen (32 impresiones entre seis) y `/catalogo` tuvo 47.
- El 88% fue en el teléfono (4.088, posición 7,6); en computadora, 533 en la
  posición 14,4. Honduras puso 3.914; Estados Unidos 300, España 147 y El
  Salvador 64, que no son clientes.

**Cuarta lectura** (exportada el 4 de noviembre de 2026, 3 meses con datos
hasta el 1 de noviembre): 16.456 impresiones, 226 clics, CTR 1,4 %, posición
8,8. El 87 % en el teléfono (posición 7,1; en computadora, 20,4).

- Por semana: del 12 al 18 de octubre, 787 impresiones y 8,7 clics por día
  (CTR 1,1 %); del 19 al 25, 655 y 10 (1,5 %); del 26 al 1 de noviembre, 637 y
  11,7 (1,8 %). Las impresiones bajaron después del salto de las páginas por
  producto y se quedaron ahí; los clics siguen subiendo. La posición estuvo
  entre 8 y 9 todo el tiempo.
- Productos: 992 páginas, 14.398 impresiones, 203 clics (1,41 %). Por
  posición, el CTR es 10 % del 1 al 3, 4,8 % del 3 al 5, 1,3 % del 5 al 8 y
  0,4 % del 8 al 11, y 11.000 de las 14.400 impresiones están entre el 5 y el
  11: lo que más clics daría es subir de posición, más que el texto del
  resultado.
- **Las notas no muestran efecto todavía.** Con nota, 327 páginas, CTR 1,16 % y
  posición 8,8; sin nota, 664, CTR 1,59 % y posición 8,9 (contando solo las de
  20 impresiones o más, 0,92 % y 8,6 contra 1,36 % y 8,1). No prueba que no
  sirvan: se escribieron para los más vendidos y los más mostrados, que
  compiten con más farmacias, y el export suma tres meses, la mitad de antes
  de las notas. Para saberlo hay que exportar con dos períodos (Search
  Console › Fecha › Comparar) y ver cada página antes y después de su nota.
  Hasta entonces, un lote nuevo de notas no está respaldado por los números.
- Las consultas visibles son solo 3.394 impresiones y 11 de los 226 clics:
  Google oculta el resto. Entre las visibles, "honduras" está en 112 (710
  impresiones) y "tegucigalpa" en 20 (80): por eso el título de los productos
  lleva las dos desde el 4 de noviembre. El precio sale en 196 (776). Las de
  "para qué sirve" son 42 y en la posición 45: ahí casi no aparecemos.
- "farmacias en tegucigalpa" en 15,9 y "farmacias tegucigalpa" en 19,4 (la
  tercera lectura era de 28 días: no se comparan del todo). "farmacia san
  carlos" sigue en 1.
- Una sola dirección muerta con impresiones: `/producto/algodon-bolsa-50-g-36-00`
  (10, el nombre que traía el precio viejo). Desde el 22 de noviembre de 2026
  lleva a la nueva (tabla `renombres`, ver "Las páginas de cada categoría y de
  cada producto"); escrita a mano en `vercel.json` habría dejado de coincidir
  con la base al próximo cambio de nombre.
- Fuera de Honduras, Estados Unidos (1.019 impresiones, 11 clics) y España
  (561, 14). El usuario confirmó que la farmacia toma pedidos desde afuera
  para entregar en Tegucigalpa, solo en lempiras, y el mismo 4 de
  noviembre entró la pregunta "¿Puedo hacer un pedido desde Estados Unidos o
  España para mi familia en Tegucigalpa?" en "Preguntas" y en el `FAQPage`.
- Categorías y `/catalogo`: 269 impresiones, ningún clic.
- Los posiblemente agotados tienen 2,6 % de CTR contra 1,25 %. La etiqueta no
  sale en el resultado de Google: lo más probable es que sean productos
  difíciles de conseguir, que se buscan más.

**Quinta lectura** (leída el 7 de noviembre de 2026 en la consola, con datos
hasta el 5, y Vercel Analytics del mismo día). La portada nueva (la vitrina)
salió el 7: no está en estos datos.

- 3 meses: 248 clics, 18,2 mil impresiones, CTR 1,4 %, posición 8,9. Portada:
  25 clics, 1.317 impresiones, posición 4,1. Productos: 992 páginas, 223
  clics, 15.762 impresiones, posición 9,0. `/catalogo` y las categorías: 322
  impresiones y ningún clic.
- **La última semana bajó.** Del 30 de octubre al 5 de noviembre contra la
  semana anterior: los productos pasaron de 4.520 a 2.984 impresiones (−34 %)
  y de 79 a 45 clics, con la posición de 8,4 a 9,8 (en las 705 páginas que
  salieron las dos semanas, de 8,0 a 8,5). La portada subió: de 284 a 410
  impresiones y de la posición 4,4 a 3,1. Por día: ~950 impresiones el 12 y
  13 de octubre, ~650 del 19 al 1 de noviembre y ~430 del 2 al 5. Los que
  más perdieron: Kemicol shampoo (69→14), Rubadol Forte (46→22), Tusifar
  (33→11), Exgas Forte (32→11), Derminova-2 (22→3, de la posición 7 a la 36),
  Fucifarm (20→2), Daflon 1000 (22→5).
- **No es la indexación**: 2.140 indexadas (2.090 el 16 de octubre), 744
  "descubierta, sin indexar" y 1 "rastreada, sin indexar".
- Dos explicaciones posibles, sin forma de separarlas todavía: el fin del
  empujón que Google les da a las páginas nuevas (el pico fue a mediados de
  octubre y desde ahí baja), y el estante del 29 de octubre, que dejó a la
  vista en `/catalogo` solo las repisas y esconde con CSS el resto de los
  enlaces a productos (Google puede darles menos peso; las páginas de
  categoría los siguen mostrando todos). Si la baja sigue, es lo primero
  que hay que mirar. El título nuevo de los productos (4 de noviembre) es
  demasiado reciente para leerlo.
- Genéricas: "farmacias en tegucigalpa" en 15,2, "farmacias tegucigalpa" en
  19,4, "farmacia en tegucigalpa" en 9,7; "farmacia san carlos" en 1. Las que
  piden precio: 842 impresiones y 3 clics.
- **Vercel, 30 días**: 538 visitantes, 3.166 páginas vistas, 73 % de rebote.
  Llegan de Google 264, de Facebook 39 y de Instagram 3. Más vistas: la
  portada (117) y `/catalogo` (68). El 81 % en el teléfono. Estados Unidos
  suma el 28 % de los visitantes, pero solo el 5 % de los clics de Google, y
  hay Países Bajos e Irlanda: casi todo eso son centros de datos, no
  clientes. Últimos 7 días: 118 visitantes (−39 %), igual que la baja de
  Search Console.

**Sexta lectura** (leída el 11 de noviembre de 2026 en la consola, 28 días
hasta el 9): 249 clics, 16,9 mil impresiones, CTR 1,5 %, posición 9,1.

- **La baja es de posición, no de indexación.** Indexadas, 2.360 (2.140 el 7);
  494 "descubierta, sin indexar" y 44 "rastreada, sin indexar" (era 1). Por
  día, las impresiones pasaron de ~780 (26 al 28 de octubre) a ~420 desde el 1
  de noviembre. Comparando 11 días contra los 11 anteriores (30 oct-9 nov
  contra 18-28 oct): los productos, de 6.903 a 4.264 impresiones y de la
  posición 8,9 a la 10,2, con casi las mismas páginas (898 salen en los dos
  períodos); lo que se perdió estaba entre la 5 y la 11. La portada subió: de
  440 a 686 impresiones y de la posición 4,1 a la 3,1.
- De las consultas visibles (3.236 impresiones), piden el precio 797 y dicen
  "honduras" 718. Las más mostradas son marcas de acá en la posición 7 a 10 y
  sin clics: tartarosal, rubadol forte, mirticir, dermicosis, tusifar,
  ulticlox, kemicol.
- Vercel, 30 días: 578 visitantes, 3.202 páginas vistas, 73 % de rebote;
  Google 281, Facebook 45, Bing 3.
- **Lo que se hizo ese día**: la frase de cada producto abre con su nombre y
  su precio ("Tartarosal x 1 Sobre cuesta L 5.00 en Farmacia San Karlos, …,
  Honduras", `FICHAS.productoLead`), y "Lo más buscado" al pie de la vitrina
  de la portada: 24 enlaces a los productos que Google más muestra
  (`MAS_BUSCADOS` en `negocio.js`, elegidos a mano y sin controlados; el que
  se oculta o se agota deja de salir solo).
- Lo que más movería lo frenaban dos reglas de este archivo: el marcado
  `Product` con `Offer` y el precio en la descripción. El usuario lo decidió
  el mismo día ("Sí, sumalo"): ver "El precio en el resultado de Google".

**Séptima lectura** (13 de noviembre de 2026, Search Console con datos hasta
el 10 y Vercel). Los cambios del 11 (precio en la descripción, `Product`) no
están todavía en los datos.

- 28 días: 245 clics, 16,4 mil impresiones, CTR 1,5 %, posición 9,2. Por
  semana (martes a lunes): 14-20 oct, 4.977 impresiones, 57 clics, posición
  9,3; 21-27 oct, 4.798, 85, 8,8; 28 oct-3 nov, 3.795, 61, 8,8; 4-10 nov,
  2.821, 42, 10,2. La baja de los productos sigue y es de posición.
- **La portada, en su mejor momento**: 1.380 impresiones, 27 clics y posición
  3,7 en 28 días (en la quinta lectura eran 1.317 en tres meses).
- Indexadas 2,47 mil (2.360 el 11), sin indexar 428.
- Vercel, 30 días: 548 visitantes y 3.099 páginas vistas, pero **unas 2.300
  son un pico del 15 y 16 de octubre** que no es de clientes (las páginas más
  vistas del mes no lo reflejan): las reales rondan 25 por día. Google trajo
  272, Facebook 43, Bing 3 e Instagram 3; 82 % en el teléfono. Últimos 7
  días: 108 visitantes (−16 %), 53 desde Google.

**Octava lectura** (15 de noviembre de 2026, Search Console con datos hasta
el 13 y Vercel, leídos en Chrome).

- Por día, después de dos semanas entre 350 y 470 impresiones, el 12 y el 13
  dieron 461 y 555, con 8 y 11 clics. Del 7 al 13 de noviembre, 3.108
  impresiones y 51 clics; los 7 días anteriores, 3.034 y 44. La baja se
  frenó; con dos días no se sabe si fue el precio en la descripción (11 de
  noviembre).
- Los 7 días, por páginas: portada 522 impresiones, 10 clics, posición 3,0;
  productos 2.838 impresiones, 42 clics, posición 11,1 (sigue bajando: era
  10,2 la semana anterior); `/catalogo` y categorías, 73 y 1 clic.
- **El marcado `Product` ya se lee**: "Fragmentos de productos", 129 válidos y
  ninguno no válido (Google va procesando de a poco las 2.643). "Fichas de
  comerciantes", 14 válidas y 115 no válidas por faltar `image`, más los
  avisos de envío, devoluciones, GTIN y, en 99, `description` (los sin nota):
  todo lo esperado. "Aparición en búsquedas" todavía no muestra fragmentos.
- Indexadas 2,47 mil, sin indexar 428 (421 descubiertas, 5 rastreadas, 2 404).
- Consultas nuevas de la semana: cardiodelor, eliproxen, liposan plus, y dos
  con precio cerca del primer lugar: "nucleo cmp forte precio honduras"
  (4,4) e "higastion precio honduras" (4,9).
- **Vercel, 7 días: 178 visitantes (+51 %)**, 324 páginas vistas, 61 % de
  rebote. Hasta el 12 eran 10 a 12 por día; el 13 y el 14, unos 40. Facebook
  trajo 68 esta semana (101 en 30 días): es el Marketplace del 14 y lo
  programado. Más vistas: `/catalogo` 30, la portada 16, Durofil Fresa 11 y
  tres de diabetes con 5 cada una (Adiaplex, Glisulin XR, Metformina Denk).
  Estados Unidos es el 41 % de la semana, sin saber de dónde: no lo
  explican los clics de Google.
- Vercel, 30 días: 598 visitantes, 3.246 páginas vistas (sigue adentro el
  pico del 15 y 16 de octubre), 70 % de rebote; Google 271, Facebook 101,
  Bing 3, Instagram 3.

**Novena lectura** (17 de noviembre de 2026: Search Console con datos hasta el 15 y Vercel de 7 días, leídos en Chrome).

- 28 días: 246 clics, 15,2 mil impresiones, CTR 1,6 %, posición 9,2. Estadísticas (Insights) da +232 % de clics y +105 % de impresiones contra los 28 días anteriores. La portada sigue arriba (29 clics, +190 %); entre los productos, Cyclo 3 Forte (6), Mentis (5), Fenoket "M" (4) y Tibonella (4, antes 0). Honduras pone el 89 % de los clics, Estados Unidos el 5 y España el 4. Ya hay clics de la Búsqueda de imágenes y de "Multimodal".
- Consultas con clic: "farmacia san carlos" (en 1), exgas forte, traxil honduras, metrozan, pasinerva precio en honduras, piedra de alumbre en farmacias honduras, microdacyn, dermosupril precio.
- Vercel, 7 días: 184 visitantes (+44 %), 329 páginas vistas (+68 %), 61 % de rebote. **Facebook ya trae más que Google**: 72 (facebook.com 43, m.facebook.com 27 y dos más) contra 60. Más vistas: `/catalogo` 22, la portada 16, Durofil Fresa 11, Bolaria 10, la categoría de cremas 6, Adiaplex y Glisulin XR 5. Estados Unidos es el 42 % de los visitantes y solo el 5 % de los clics de Google: no llegan por la búsqueda.

**Décima lectura** (19 de noviembre de 2026: Search Console con datos hasta el 17 y Vercel de 7 días, leídos en Chrome).

- 28 días: 241 clics, 15 mil impresiones, CTR 1,6 %, posición 9,1. Del 11 al 17 de noviembre, 53 clics y 3.620 impresiones (los 7 días hasta el 13 eran 51 y 3.108). Por día: 473, 461, 555, 543, 393, 617 y 573 impresiones, con 4, 8, 11, 13, 5, 4 y 8 clics. Antes del 11 eran 350 a 435: **la baja de los productos se terminó** y desde el precio en la descripción (11 de noviembre) las impresiones subieron un 20 a 30 %. La posición sigue en 9,1.
- 7 días por página: portada 543 impresiones y 8 clics; después, con 2 clics cada uno, Naftalina, Fenoket "M", Budena 64 spray, Marcia crema, la leche dermatológica Vett y Topimax. Consultas con clic: "farmacia san carlos" (3), exgas forte, traxil honduras, pasinerva precio en honduras, enantyum bebible precio en honduras, metrozan, microdacyn.
- Las páginas `/para/…` (17 de noviembre) no tienen impresiones todavía: es lo esperado a dos días, con la indexación sin pedir por la cuota.
- Indexación: 2,5 mil indexadas, 394 "descubierta, sin indexar" (eran 421), 7 rastreadas sin indexar y 3 404.
- Vercel, 7 días (12 al 18): 201 visitantes (+78 %), 349 páginas vistas (+88 %), 65 % de rebote. Google 68, Facebook 72 (43 + 27 + 2). Más vistas: `/catalogo` 22, la portada 17, Durofil Fresa 11, Bolaria 10, cremas, higiene y Adiaplex 5. Honduras 46 %, Estados Unidos 40 %, Irlanda y Suecia 4 % (centros de datos). 77 % en el teléfono.

**Undécima lectura** (23 de noviembre de 2026: Search Console con datos hasta el 21 y Vercel de 7 días, leídos en Chrome). Lo del 22 (la lista con total, la voz, las seis `/para/` nuevas) no está en estos datos.

- 28 días: 227 clics, 14,9 mil impresiones, CTR 1,5 %, posición 9,1. Del 15 al 21 contra la semana anterior: 4.158 impresiones contra 3.247 (+28 %, la mejor semana desde fines de octubre), 51 clics contra 54, CTR 1,2 % contra 1,7 %, posición 8,7 contra 9,6. Por semana desde el 25 de octubre: 4.608 impresiones y 77 clics; 2.912 y 45; 3.247 y 54; 4.158 y 51.
- **Por qué suben las impresiones y no los clics: la IA de Google.** Search Console tiene un informe nuevo, Rendimiento › Funciones de IA generativa (Beta; solo impresiones, por página, país, dispositivo y día, sin consultas): las veces que el sitio sale citado en las respuestas de IA (AI Overviews, modo IA). Empezó el 23 de octubre (antes, de 0 a 4 por día) y va en ~200 por día: 936, 589, 816 y 1.284 por semana, un tercio de todas las de la última. Esas impresiones entran en el total con la posición del bloque de IA, casi siempre arriba: por eso la posición "mejoró" y el CTR bajó. Sin ellas, los resultados comunes dieron 3.672, 2.323, 2.431 y 2.874 por semana, con un CTR parejo de 1,8 a 2,2 %: se recuperan, pero siguen 22 % abajo de fines de octubre. Las más citadas: la portada (249 de sus 546), Higastion, Tresbiot, Dayamineral, Somazina, Enterogermina Plus y Kalman D.
- Productos, 7 días: 3.764 impresiones (+27 %), 44 clics (46), 1.045 páginas con impresiones. Portada: 546 impresiones, 7 clics (10), posición 3,2. `/catalogo` y categorías: 80 impresiones, ningún clic. Las `/para/…`: 1 impresión, aunque están indexadas (inspeccionada `/para/presion-y-corazon`). En el teléfono la posición no cambió (5,9 contra 6,0); en la computadora, de 30 a 24,7.
- Consultas visibles: 887 de las 4.158 impresiones y 6 de los 51 clics. Nueva: "farmacia san karlos", con K (7 impresiones, 2 clics, posición 2,4). Las que piden precio: 270 impresiones y 1 clic.
- "Fragmentos de productos": 254 válidos (129 el 15) y ninguno no válido, pero en "Aparición en búsquedas" casi no salen (1 impresión la semana anterior, 0 esta). "Fichas de comerciantes": 35 válidas, 219 no válidas por `image`. Indexación sin cambios desde el 15.
- Vercel, 7 días (16 al 23): 165 visitantes (−12 %), 223 páginas vistas (−32 %), 80 % de rebote. **Google 87 (68 en la lectura anterior) y Facebook 12 (72)**: la baja de Facebook coincide con el fin de las publicaciones programadas (la última fue el 16) y con que el Marketplace del 14 ya pasó. Más vistas: la portada 13, `/catalogo` 12, Bolaria 11, Naftalina 5, y `/para/gripe-y-alergia`, Nivea Sun 50 y Pedialyte Uva con 4. Honduras 64 %, Estados Unidos 25 %. 89 % en el teléfono.
- Para leer: comparar dos semanas por URL es `&start_date=20261115&end_date=20261121&compare_start_date=20261108&compare_end_date=20261114` (con `breakdown=page`, `query`, `country`, `device` o `sap`, que es "Aparición en búsquedas"). Vercel Analytics está en `vercel.com/c-moncadas-projects/farmacia-san-karlos/analytics` (con `/c-moncada/` da 404).

**Duodécima lectura** (26 de noviembre de 2026: Search Console con datos hasta el 24 y Vercel de 7 días, leídos en Chrome).

- Del 18 al 24 contra el 11 al 17: **80 clics contra 53 (+51 %)**, 4.790 impresiones contra 3.620, CTR 1,7 % contra 1,5 %, posición 8,8 contra 9,1. La mejor semana desde que hay datos; el 23 de noviembre, 19 clics, el récord de un día. Por día: 616, 610, 694, 655, 558, 828 y 832 impresiones, con 15, 5, 7, 7, 17, 19 y 10 clics. 28 días: 236 clics, 15 mil impresiones, posición 9,1.
- Los clics los subieron los productos: la portada bajó (4 clics contra 8, con 551 impresiones y posición 3,4). Con 2 o 3 clics cada uno: Camay jabón, Higastion, Jardianz 25, Cyclo 3 Forte, Naftalina, NAN Soya, Mentis, Microdyn y Jabón Creolina. 1.352 páginas con impresiones. Consultas con clic: "farmacia san carlos" (3, posición 2), "farmacia san karlos" (2), enantyum bebible, traxil 1 mg, metrozan, piedra de alumbre.
- Vercel, 7 días (19 al 26): 150 visitantes (−26 %), 198 páginas vistas (−43 %), 82 % de rebote. Google 83 (87 la semana anterior), Facebook 3 (12) e Instagram 2. **Lo que bajó es lo de Facebook**: Google se mantiene. Más vistas: la portada 12, `/catalogo` 9, Naftalina 6, `/para/gripe-y-alergia` 5, Cyclo 3 Forte 4. Honduras 71 %, Estados Unidos 24 %; 85 % en el teléfono.

**Decimotercera lectura** (29 de noviembre de 2026: Search Console con datos hasta el 27 y Vercel de 7 días, leídos en Chrome).

- Del 21 al 27 contra el 14 al 20: **85 clics contra 57 (+49 %)**, 5.540 impresiones contra 4.050 (+37 %), CTR 1,5 % contra 1,4 %, posición 8,4 contra 8,7. 28 días: 237 clics, 15,7 mil impresiones, posición 9.
- **Un tercio de las impresiones son citas de la IA de Google**: 1.960 contra 1.210 (+62 %), en 913 páginas; la portada, 263 de sus 533. Sin ellas, 3.580 contra 2.840 (+26 %). Los productos: 82 clics contra 48, con 3.361 impresiones comunes (2.609) y un CTR de 2,4 % contra 1,8 %.
- La portada: 3 clics contra 10, con 533 impresiones y posición 3,1. Lo que se ve son la marca ("farmacia san karlos", 17 impresiones y 1 clic; "farmacia san carlos", 7 y 1) y búsquedas de "dónde comprar…" (creolina, agua destilada, perlas de éter, alcohol isopropílico, bórax, amoníaco).
- **Las que más se ven casi no se tocan**: Liposan Plus 20/10 (39 impresiones comunes y 21 de la IA, posición 4,8), Rubadol Forte (29, posición 5), Tartarosal (26, 6,1), Sulfabismuto (26, 9,8), Qlaira (24, 7,3) y Liposan 40 (23, 8,5), sin un clic. Casi todas tienen nota, foto propia, precio y "Disponible": se buscan por el nombre, para informarse. Los clics salen de la cola larga, de a uno o dos por página.
- **No es el precio**: en Punto Farma (`puntofarma.hn/salud-y-medicamentos?s=…`; la búsqueda se lee en la página, porque su JSON-LD ya no trae nombres ni precios) Liposan Plus cuesta L 951,75 (L 885,13 con descuento) y acá L 756; Liposan 40, L 841,05 (740,13) contra L 620; Gabex Plus, L 1.197,30 (1.077,57) contra L 876; Jardianz 25 mg, L 2.307,16 (1.730,37 con un 25 % de descuento) contra L 2.038.
- Las búsquedas que piden el precio, en 28 días: 965 impresiones, posición 5,9 y 4 clics. El precio ya está en la descripción, y quien lo busca lo ve sin entrar. Probar el precio en el título, donde se ve más, queda para después del 9 de diciembre, cuando se mida lo del 4 y el 11 de noviembre (pendiente 6).
- **La foto propia no muestra más clics**: entre las páginas con 15 impresiones comunes o más en las dos semanas, 1,41 % de CTR con foto (25 páginas) contra 1,98 % sin foto (42); de 5 a 14, 1,80 % las dos. Las fotos se sacaron para las más mostradas, que son las de búsquedas de información, así que no se puede separar. Sirven para Google Imágenes y para quien entra.
- Indexación, al 22 de noviembre: 2,53 mil indexadas y 375 sin indexar (342 descubiertas, 26 rastreadas, 7 404).
- Vercel, 7 días (22 al 29): 163 visitantes (+1 %), 266 páginas vistas (+19 %), 69 % de rebote. Google 87, Instagram 2, Facebook 2, Bing 1. **Con reels el 24, el 26 y el 28 en Facebook, Facebook trajo 2 visitas**: los reels no traen gente al sitio. Más vistas: la portada 17, `/catalogo` 12, Naftalina 5, higiene 4; sprays, tabletas y `/para/planificacion-familiar`, 3. Honduras 72 %, Estados Unidos 21 %; 86 % en el teléfono.
- **Lo que se hizo ese día**: "Lo más buscado" suma los 18 que más subieron (Liposan Plus y 40, Sulfabismuto, Qlaira, Neumotol, Reumapirin Forte, Nostrila spray, Diglet gotas, Hemofer, Mupiral, Flacyrs, Sargenor Forte, Reumazolon, Ivermectina Calox, Viusid, Recoveron N, Jardianz 25 y Gabex Plus). Son 54 en la portada: los primeros 24 a la vista y los demás en un "Ver 30 más" (`BUSCADOS_A_LA_VISTA` en `vitrina-html.js`, escritos igual en el HTML), porque en el teléfono la lista medía 1.676 px antes de las preguntas; cerrada, 824. Y YouTube y TikTok van en el pie y en el `sameAs`.
- Para leer las citas de la IA por página: `search-analytics/ai?resource_id=…&breakdown=page`, con las mismas fechas. Para cruzarlas con la tabla común se guardan en el `localStorage` de Search Console: lo que se lee en la página se pierde al navegar.

**Decimocuarta lectura** (2 de diciembre de 2026, en la consola. A la mañana Claude in Chrome
andaba muy lento y la comparación por semana no cargó: se leyó después, el mismo día).

- 3 meses: 482 clics, 34.011 impresiones, posición 9.
- Noviembre, por página: la portada 31 clics, Mentis 7, NAN Soya 5.
- Indexación: 2.556 indexadas y 361 sin indexar (354 "descubierta, sin indexar" y 7 404).
- Entre las consultas, varias del nombre genérico con el precio ("metformina 850 precio en
  honduras", "atorvastatina 40 mg precio honduras", "pregabalina precio en honduras"): de ahí las
  páginas por componente (ver "Una página por principio activo").
- Del 25 de noviembre al 1 de diciembre contra el 18 al 24: 77 clics contra 80, 6.680 impresiones
  contra 4.790 (+39 %), CTR 1,2 % contra 1,7 %, posición 11,2 contra 8,8. El 1 de diciembre solo,
  1.260 impresiones en la posición 19,5.
- **La posición bajó porque Google muestra más productos más abajo**, no porque cayeran los de
  arriba. En los productos, las impresiones de la posición 10 a la 20 pasaron de 458 a 1.090 y las
  de más de 20, de 393 a 995; arriba también crecieron (de la 1 a la 5, de 1.380 a 1.814; de la 5
  a la 10, de 2.127 a 2.307). 230 páginas de producto salieron por primera vez (846 impresiones).
  Los clics de las posiciones 1 a 5 bajaron de 42 a 34.
- Las funciones de IA generativa: 2.340 impresiones contra 1.560, y el informe ya da clics: 40
  contra 37.
- Clics de la semana: la portada 6 y, con 2 cada uno, `/catalogo`, Enantyum bebible, Terfamex 30
  mg, el esparadrapo de tela de 1 pulgada, Hirudoid Forte gel, Calcigenol Doble, el alcohol de
  quemar y el champú Dermacare. Las que más subieron en impresiones: Enterogermina Plus (22 → 60),
  la solución salina de 500 ml (2 → 30), Nostrila spray (15 → 41, de la posición 9,8 a la 4,9),
  Reumazolon, Liposan Plus, Viusid y el alcohol isopropílico (0 → 22).

**Decimoquinta lectura** (5 de diciembre de 2026: Search Console con datos hasta el 3 y Vercel de 7 días, leídos en Chrome).

- Del 27 de noviembre al 3 de diciembre contra el 20 al 26: 83 clics contra 81, 7.050 impresiones contra 5.370 (+31 %), CTR 1,2 % contra 1,5 %, posición 11 contra 8,6. Sigue lo de la decimocuarta: Google muestra más productos, más abajo. Clics: la portada 5; con 2, Enterogermina Plus (65 impresiones, eran 33), `/catalogo`, Enantyum bebible, Fenoket "M", Dicynone, el esparadrapo de tela, Hirudoid Forte, Calcigenol Doble y el champú Dermacare.
- Las `/para/` casi no salen: 5 impresiones en la semana entre todas, en la posición 43.
- En 28 días, las más mostradas sin un clic siguen siendo marcas en la posición 6 a 10: tartarosal y rubadol forte (82 cada una), liposan plus (65), sulfabismuto (61), mirticir (59), eliproxen (55), cardiodelor (53). El título no se toca hasta medir el 9 (pendiente 6).
- **"… para qué sirve"**: 71 consultas, 242 impresiones y ningún clic. Las de productos con nota salen arriba (liposan plus 20 10, en 9,4; tresbiot, en 4,5; kaler y rebasin, en 1); otras salen en la 40 a la 78 aunque tienen nota (Irilina gotas, Menaxol Forte, Kalman D, Gabex Plus, Fosfocil GU, Dipronova, Mencetamol), y las que de verdad no tenían eran otras presentaciones (Nodik, Bioplexin 25000, Kaler jarabe…). Para esas se armó el lote 15 (abajo, en el pendiente 6).
- Vercel, 7 días (28 de noviembre al 5 de diciembre): 251 visitantes (+53 %), 400 páginas vistas (+59 %), 78 % de rebote. Google 98, Bing 2, Instagram 2, Facebook 3, Gemini 1. Honduras 49 %, Estados Unidos 45 %; 88 % en el teléfono.
- **Lo que se hizo ese día**: en cada producto con una nota de dos renglones o más, un `h2` "¿Qué es y para qué sirve Liposan Plus 20/10?" encima de la nota (`FICHAS.productoNotaTitulo`; el nombre es el que la nota escribe antes de la primera coma, `nombreDeNota` en `fichas-html.js`, o si no `marcaDe`). Las notas van siempre en ese orden (qué es, para qué sirve, cuidados), así que el título dice lo que la página ya contesta. 797 páginas. El título y la descripción del resultado no cambiaron. `npm run indexnow`: 200, 2.914.

**El precio en el resultado de Google** (11 de noviembre de 2026). Cada
producto con precio de a2 lleva en su JSON-LD un `Product` con su `Offer`
(`paginaDeProducto`, `fichas-html.js`), y su descripción dice "Precio de
Tartarosal x 1 Sobre: L 5.00. Disponible en Farmacia San Karlos, Barrio
Guanacaste, Tegucigalpa, Honduras. Escribinos por WhatsApp…"
(`FICHAS.descripcionProducto`). Con eso Google puede escribir el precio y "En
stock" debajo del resultado; cuándo lo hace lo decide Google.

- De 2.885 páginas, 2.643 lo llevan (2.370 `InStock`, 273 `OutOfStock`) y 239
  con imagen. Las 242 que no, o no tienen precio de a2 o son controlados
  (`NO_EN_VITRINA`): esas siguen con "preguntá el precio por WhatsApp".
- El precio del marcado es el que se ve en la página (comprobado en las 2.643)
  y cambia con cada compilación, como el de la página.
- **En Search Console van a aparecer dos informes nuevos**, "Fragmentos de
  productos" y "Fichas de comerciante". En el segundo, los productos sin foto
  propia van a salir como no válidos por faltarles `image`, y todos con avisos
  de envío y devoluciones. Es lo esperado: una imagen que no es del producto o
  una política de devolución inventada serían peores. Lo que importa es que
  "Fragmentos de productos" los dé por válidos.
- Comprobado en producción con la Prueba de resultados enriquecidos de Google
  (`search.google.com/test/rich-results?url=…`, sin iniciar sesión) el mismo
  día: la Gasa Estéril (con foto) salió válida en los dos; Tartarosal (sin
  foto), válida en "Fragmentos de productos" y no válida en "Fichas de
  comerciantes".
- `npm test` lo prueba con productos inventados
  (`src/catalogo/fichas-html.test.js`): con precio, sin precio y controlado.
- Si un día hace falta sacarlo: borrar el `grafo.push` de `paginaDeProducto`.

**La transición de la foto se cancelaba** (11 de noviembre de 2026; la transición se sacó el 16, ver "Sin transición al tocar un producto"): 6 de cada
8 veces, con "InvalidStateError: Transition was aborted" en la consola. Chrome
mira si la página nueva acepta la transición al llegar a `<body>`, antes de
que cargue la hoja de estilos. `@view-transition{navigation:auto}` va ahora en
un `<style>` del `<head>` de `index.html`, `catalogo.html` y `ficha.html`, no
en `index.css`: con eso, 26 de 26 en la compilación local (8 desde una
categoría, 6 desde `/catalogo`, 6 desde la portada y 6 de un producto a otro)
y sin el error en la consola. Para medirla se pausa en `pagereveal`
(`e.viewTransition.ready` y `document.getAnimations()`). El mismo día se
corrió `npm run indexnow` (200, 2.903 direcciones).

## Difusión: material para traer clientes (4 de noviembre de 2026)

Pedido: "hacé el último esfuerzo de atraer más clientes". Imprimir el cartel
y las tarjetas y subir los estados de WhatsApp lo hace el usuario. La tercera
tanda de Facebook y las cuatro novedades del Perfil de Google las cargó Claude
el mismo 4 de noviembre, con Claude in Chrome, cuando el usuario lo pidió
("Sí, publicá todo"):

- **Facebook**: 9 programadas en Business Suite, una por día del 8 al 16 de
  noviembre a las 12:00. El botón "Agregar foto/video" abre el selector de
  archivos de Windows, que la extensión no puede manejar: antes de tocarlo se
  reemplaza `HTMLInputElement.prototype.click` para que el `input[type=file]`
  que crea Facebook quede en la página en vez de abrir el selector, y se le
  sube la foto con la herramienta de archivos. Después de programar, Business
  Suite ofrece promocionar la publicación (pago): siempre "Tal vez más tarde".
- **Google**: el editor de novedades se abre solo, sin la búsqueda alrededor,
  en `google.com/local/business/13112832910335736286/promote/updates`. Tiene
  "Programa esta publicación" (fecha dd/mm/aaaa y hora de una lista). Quedaron
  la del catálogo publicada ese día, pedidos desde afuera el 11, trámites
  (botón "Llamar ahora") el 18 e higiene el 25 de noviembre, a las 12:00.
  Google revisa cada una antes de mostrarla ("Pendiente").

```
redes/local/                      cartel A5 para el mostrador y 10 tarjetas por hoja A4, con dos QR
redes/whatsapp/estados/           4 estados de 1080 × 1920 y sus textos, y el mensaje para pedir opinión
redes/facebook/tercera-tanda/     9 publicaciones del 8 al 16 de noviembre, cada una lleva a una página del sitio
redes/google/descripcion-perfil.txt  la descripción del Perfil de Empresa sin "si no lo tenemos, lo conseguimos"
redes/google/respuestas-opiniones.md respuestas para las opiniones sin contestar, y cómo escribir las demás
redes/google/publicaciones.md     cuatro "Novedades" para el Perfil, con botón al sitio
```

- **Los QR** (cartel y tarjetas) llevan al cuadro de opiniones de Google y a
  `/catalogo`. Se comprobaron leyéndolos con un lector (zxing) en las vistas
  previas: los 22 abren lo que dicen.
- Las imágenes se armaron como HTML con la tipografía, el logo, los iconos y
  la cenefa del sitio, y se pasaron a JPG/PDF con Chrome sin cabeza; el
  generador quedó fuera del repositorio. Las de producto usan las fotos
  propias (`public/img/productos/*.400.jpg`), ya sin etiquetas de precio.
- `redes/facebook/LEEME.md`: se sacó "si no lo tenemos, lo conseguimos" de la
  respuesta de genéricos de Messenger y de la presentación, y se sumó la
  pregunta de pedidos desde afuera.
- **Apple Maps ya tiene la farmacia** ("Farmacia San Karlos", Av. Juan
  Gutemberg, el sitio, el +504 3282-8249 y las coordenadas del sitio), con
  "Reclamar este lugar": nadie la administra. Reclamarla es gratis en Apple
  Business Connect (businessconnect.apple.com, con un Apple ID) y deja
  corregir el horario del domingo y subir fotos. Lo hace el usuario.

**Lo que se hizo el 24 de noviembre de 2026**, después de la undécima lectura
(pedido del usuario: "hacé todo lo posible para atraer más clientes", "haz todo
esto tú solo, no me preguntes nada"):

- **En Facebook solo llegan los reels.** La página tiene 5 seguidores: las
  publicaciones con foto llegaron a entre 1 y 7 personas cada una, y los reels,
  que Facebook muestra a quien no sigue la página, a entre 112 y 375 (el que más,
  "Mi mamá de la nada", 375). Las visitas desde Facebook siguieron a los reels:
  hubo uno casi por día del 11 al 20 de noviembre y después ninguno, y Facebook
  bajó de 72 visitas por semana a 12. **Lo que sostiene esas visitas es un reel
  nuevo cada dos o tres días**, no otra tanda de fotos.
- La cuarta tanda ya se había publicado entera el 13 de noviembre (su
  `TEXTOS.md` decía "sin programar"). Se programó el único reel terminado que
  faltaba subir, el del intercambio, para el 24 a las 22:00 y como historia
  (ver `redes/reels/LEEME.md`). "Momentos de más actividad" de Business Suite
  sugería las 10:00 p.m.
- Marketplace: los 7 anuncios del 14 de noviembre tienen el precio de a2 y entre
  1 y 8 clics cada uno (los tenis del mismo perfil, cientos). "Renovar" se
  habilita el 29 de noviembre.
- Perfil de Google: cuatro novedades programadas para el 2, 9, 16 y 23 de
  diciembre (`redes/google/publicaciones.md`).
- La portada suma a "Lo más buscado" los 11 que más subieron en Google
  (`MAS_BUSCADOS`). `npm run indexnow`: 200, 2.823 direcciones. El sitemap se
  volvió a enviar en Search Console (2.823 descubiertas); pedir la indexación
  de las seis `/para/` del 22 dio "Cuota superada" otra vez.

## Bing (y lo que usan ChatGPT y Copilot para buscar)

El 4 de noviembre de 2026 **Bing no tenía ninguna página del sitio**:
`site:farmacia-san-karlos.vercel.app` no daba nada, y "farmacia san karlos
tegucigalpa" mostraba directorios (ArchivoBiz, Cybo, Infobel) con la farmacia
como "Farmacia San Carlos", con C, en la Av. Gutemberg (Plus Code 4R42+F73, a
unos 14 m de las coordenadas del sitio) y sin el sitio web. Bing pesa más que
su parte de las búsquedas: es el índice con el que buscan ChatGPT, Copilot y
DuckDuckGo.

- `npm run indexnow` (`scripts/indexnow.js`) le manda a IndexNow todas las
  direcciones del sitemap **en línea**, así que se corre después de publicar.
  La clave está publicada en `public/46a3e2e7fa6989241d67ed4f35b04b96.txt`
  (no es secreta: IndexNow la pide a la vista); si ese archivo se borra,
  IndexNow contesta 403. Conviene correrlo cuando entran productos nuevos o
  cambian nombres; Bing también vuelve solo al sitemap. La primera vez (4 de
  noviembre de 2026) contestó 403 `SiteVerificationNotCompleted` durante unos
  cinco minutos, mientras Bing verificaba la clave, y después 200 con las
  2.894 direcciones: un 403 con ese código se reintenta, no es un error.
- **Bing Webmaster Tools, hecho el 4 de noviembre de 2026**: el usuario
  importó el sitio desde Search Console (queda verificado y con el sitemap).
  Ahí se ven las páginas que Bing leyó, las búsquedas (Search Performance, a
  los pocos días) y los avisos de IndexNow. La importación copia también las
  dos entradas basura de Sitemaps de Search Console (ver "Tercera lectura"):
  si salen con error, se borran y no pasa nada.
- Falta, cuando haya tiempo: en esos directorios, corregir el nombre y
  agregar el sitio.
- **En Bing Maps la farmacia no estaba**: "farmacia san karlos tegucigalpa" daba
  Farmacia PuntoFarma. **Hecho el 4 de noviembre de 2026**: el usuario la
  importó en Bing Places (`bing.com/forbusiness`) desde el Perfil de Empresa de
  Google. Quedó verificada, "Publicación pendiente" de 7 a 12 días y
  **sincronizada con Google**: los datos se cambian en el perfil de Google, no
  en Bing. Las categorías las tradujo Bing (Farmacia, Suministros de cosmética
  y belleza, Belleza y spas).
- En Google Maps, "farmacia san carlos avenida gutemberg" lleva directo al
  perfil verificado (5,0 con 29 opiniones el 4 de noviembre de 2026): ahí no
  hay duplicado, y el "San Carlos" es cosa de los directorios.

## Revisión de seguridad (11 de diciembre de 2026)

Sin nada grave (consultas con parámetros, claves en tiempo constante, todo escapado, `npm audit` en 0). Se corrigió:

- `/api/catalogo` guarda lo armado 2 minutos (`catalogo()` en `servidor.js`): es público y cada pedido consultaba la base, así que un bucle podía gastar las horas gratis de Neon. Todo lo que escribe desde la API (panel, `/api/a2`, "Publicar cambios") lo tira antes de pedir la compilación; `whatsapp` se pregunta siempre. Un cambio hecho directo en la base (un script, una sesión con `psql`) tarda hasta 2 minutos en llegar a una compilación.
- `POST /api/avisos`: 20 por IP y por hora, y 20.000 en toda la tabla (`MAX_AVISOS`).
- El registro de intentos fallidos del panel se limpia cada 5 minutos.
- El token de verificación del webhook se compara en tiempo constante; `?pagina=` de la cola de fotos, topado.
- El JSON-LD de la portada y del catálogo escapa `<`, como el de las fichas.
- `vercel.json` manda `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `frame-ancestors 'none'` y `Permissions-Policy` (el micrófono queda para el dictado).
- **Falta confirmar** que en Render la última dirección de `X-Forwarded-For` sea la del cliente (`ipDe`): si fuera la de un proxy, todos compartirían el bloqueo del panel y el tope de avisos.

## Reglas que NO se pueden romper

- **El HTML tiene que salir pre-renderizado.** Si el build deja de escribir las páginas dentro de sus contenedores, el sitio pierde su razón de existir.
- **La lista del catálogo no vuelve a React**, ni el buscador tampoco. Los motivos —peso y `position:sticky`— están medidos y anotados en "El catálogo". Lo mismo vale para el contenido de las páginas de categoría y de producto.
- **La dirección de un producto sale de su nombre** (`rutas.js`), con la misma cuenta que la clave única de la base. No inventar direcciones a mano ni guardarlas aparte: dejarían de coincidir con la base.
- **`Product` y `Offer` en el JSON-LD, solo con precio de a2 y nunca en un controlado** (11 de noviembre de 2026, decisión del usuario: "Sí, sumalo"; hasta ese día la regla era no ponerlos). Google los exige con precio o reseñas, y sin eso son un error por página en Search Console: por eso el producto sin precio no lleva el marcado. El de un controlado (`NO_EN_VITRINA`) tampoco, ni su precio en la descripción: la página lo dice, pero no se anuncia en el resultado. **Solo lo que se sabe**: nombre, categoría, la nota como descripción, el precio (el mismo que se ve), `HNL`, `InStock` u `OutOfStock` y la farmacia como vendedor. Sin marca, envío, devoluciones ni `priceValidUntil` inventados (Search Console los va a pedir como "recomendados": son avisos, no errores), y la imagen, solo la foto propia del producto. Ver "El precio en el resultado de Google".
- **El sitio no llama a la API desde el navegador.** Solo al compilar. Si un día hace falta algo en vivo, que no sea lo que Google tiene que leer. La única excepción es "Avisame cuando llegue" (`src/catalogo/avisos.js`), y solo cuando alguien toca el botón.
- **Ninguna foto de producto se publica sin que alguien la apruebe en el panel**, y solo de fuentes con licencia libre (hoy Open Beauty Facts y Open Food Facts, con su crédito al pie). La excepción son las fotos propias de `public/img/productos/`: las sacó la farmacia, y entran porque el usuario las pasó para ese producto, sin precios a la vista.
- **Secretos fuera del repositorio**: `DATABASE_URL`, `ADMIN_CLAVE`, `A2_CLAVE`, `VAPID_PRIVADA`, `VERCEL_DEPLOY_HOOK` y las cuatro `WHATSAPP_*` viven en Render (y en `backend/.env` en local, que git ignora). `A2_CLAVE` está además en el `config.json` de la PC de la farmacia, que git también ignora.
- **El precio y si hay, sí; cuántas unidades hay, no.** Hasta el 8 de noviembre de 2026 no se publicaban precios ni existencias (decisión del dueño). Ese día el usuario pidió mostrar el precio y "Disponible" o "No disponible", que llegan de a2 cada hora, sin sacar el WhatsApp (ver "El precio y si hay, en la página"). El número de unidades queda en la base: ni el sitio ni `/api/catalogo`, que es público, lo muestran. Sin dato de a2 queda "Posiblemente agotado" (ver su sección). El bot dice precios por WhatsApp, como antes.
- **No crear otro Perfil de Empresa.** Ya existe uno verificado. Los duplicados son la causa número uno de suspensión.
- **No cambiar el nombre del negocio** ni agregarle palabras clave ("Farmacia San Karlos - los mejores precios..."). Causa suspensión directa.
- **Google prohíbe en la descripción:** comparaciones con la competencia ("mejores precios que las cadenas"), contenido promocional, precios, ofertas, descuentos y enlaces. Por eso el mensaje de "más barato que las cadenas" se expresa de forma descriptiva: "acá no sos un número de fila", "si volvés, te reconocemos".
- **No usar las imágenes del Instagram de la farmacia.** Las 14 publicaciones son plantillas de marketing de **SolFarma** (marca de un tercero, su logo está en todas). No son fotos del local, no son propias, y Google rechaza gráficas promocionales con texto y logos. Se necesitan fotos reales tomadas con celular.
- El límite de la descripción de Google son 750 caracteres, y solo se ven los primeros ~250.

## Descripción publicada en Google (682 caracteres)

**La versión corregida, lista para pegar en el panel del Perfil** (Editar
perfil → Descripción), está en `redes/google/descripcion-perfil.txt` (688
caracteres): la misma, sin esa frase. Pegarla lo hace el usuario.

**Ojo**: la frase "Si no lo tenemos, lo conseguimos" ya no vale (el usuario
aclaró el 17 de octubre de 2026 que no es así) y se sacó del sitio y, el 28
de octubre, de la publicación fijada de Facebook. Sigue en esta descripción
del Perfil de Empresa (cambiarla la hace el usuario desde el panel) y en las
respuestas de Messenger de `redes/facebook/LEEME.md`: sacarla antes de
usarlas. La publicación 05 de Facebook ya se programó sin ella.

> En Farmacia San Karlos vas a encontrar lo que necesitás y, sobre todo, a alguien que de verdad te escuche. Medicamentos de marca y genéricos, cosméticos, cuidado de la piel, vitaminas, cuidado personal y primeros auxilios: todo en un solo lugar.
>
> Lo que nos distingue es cómo te atendemos. Acá no sos un número de fila. Te ayudamos a encontrar la presentación exacta, te explicamos cómo tomarla las veces que haga falta y siempre te mostramos la opción genérica equivalente para que cuidar tu salud te resulte accesible. En cosméticos te asesoramos según tu tipo de piel, con honestidad y sin empujarte productos.
>
> Si no lo tenemos, lo conseguimos. Si volvés, te reconocemos.
>
> Vení a conocernos. Te vas a ir bien atendido.

## Voz y tono

Español de Honduras con voseo (necesitás, pasá, volvés, salís). Cálido, directo, concreto.
Evitar superlativos genéricos ("la mejor atención") — toda farmacia los dice. Preferir la imagen concreta.
