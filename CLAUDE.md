# Farmacia San Karlos — landing page

Landing page de una sola pantalla para Farmacia San Karlos (Tegucigalpa, Honduras).
React + Vite, con **pre-renderizado a HTML estático** en el paso de compilación. Se despliega en Vercel.

## Datos del negocio (confirmados)

- **Nombre exacto:** Farmacia San Karlos (con K — no corregir a "Carlos")
- **Dirección:** Avenida Gutemberg, calle principal, frente a banco de Occidente, Barrio Guanacaste, Tegucigalpa, Honduras
- **Horario:** Lunes a sábado 8:00 a.m. – 7:00 p.m. Domingo 8:00 a.m. – 2:00 p.m. (confirmado por el usuario el 15 de octubre de 2026; hasta entonces el sitio decía "domingo cerrado" y el Perfil de Empresa, el horario de domingo)
- **Fin de año:** el 24, 25 y 31 de diciembre de 2026 y el 1 de enero de 2027, el horario de siempre (son jueves y viernes), **provisional**: el usuario dijo el 1 de diciembre de 2026 "ponle que sí abre y luego corregimos" (ver el pendiente 7). Lo dice la pregunta "¿Abren en Navidad y en Año Nuevo?" de la portada (y su `FAQPage`), que deja de salir sola en la primera compilación después del 1 de enero: lleva `hasta`, y `PREGUNTAS` se filtra con `__HOY__`, la fecha de la compilación que sella `vite.config.js`. En el Perfil de Google está cargado igual, como horario especial (el mismo día, con el permiso del usuario).
- **Pagos:** en la farmacia, efectivo y tarjeta de débito o de crédito; **a domicilio, solo efectivo o transferencia, y la transferencia antes del envío** (los dos, dichos por el usuario el 1 de diciembre de 2026; las tarjetas estaban en el Perfil de Google desde el 15 de octubre). Viven en `NEGOCIO.pagos` (el `paymentAccepted` del JSON-LD) y los dicen la pregunta "¿Puedo pagar con tarjeta?" de la portada (y su `FAQPage`) y "¿Cómo pago el pedido?" de `/domicilio`. Cómo paga alguien desde afuera no se pasó: `/desde-afuera` solo dice que en lempiras.
- **Rubro:** medicamentos de marca y genéricos, cosméticos, cuidado de la piel, vitaminas, cuidado personal, primeros auxilios
- **Servicio a domicilio:** sí, a toda Tegucigalpa, y **envíos a San Pedro Sula** (los dos, dichos por el usuario el 13 de noviembre de 2026, al pedir el reel de `redes/reels/envios/`). **El envío dentro de Tegucigalpa cuesta L 90** (dicho por el usuario el 28 de noviembre de 2026: "es lo que hemos estado cobrando", con un pedido: "que siempre consulten"). Vive en `NEGOCIO.envio` y todo texto que lo nombra pide confirmarlo al pedir: la pregunta de domicilio de la portada (y su `FAQPage`), `/domicilio` (la descripción, la entrada, los pasos y "¿Cuánto cuesta el envío?"), `/desde-afuera`, el renglón "Llevamos pedidos a domicilio" de cada producto y el aviso del total de la lista. La descripción de los productos no lo lleva: no se toca hasta medirla en diciembre (pendiente 4). El tiempo y el costo y cómo viaja a San Pedro Sula no se pasaron (las formas de pago sí, el 1 de diciembre: ver "Pagos"): ahí el sitio sigue diciendo que se confirma por WhatsApp. Desde el 13 de noviembre lo dicen la pregunta de domicilio de la portada (y su `FAQPage`), `/domicilio` (`DOMICILIO` en `negocio.js`) y el `areaServed` del JSON-LD, que lista Tegucigalpa y San Pedro Sula (Cortés). El bot (`backend/src/bot.js`) sigue diciendo que la cobertura la confirma la farmacia.
- **Pedidos desde afuera:** sí (confirmado por el usuario el 4 de noviembre de 2026). Quien vive en Estados Unidos, España u otro país escribe por WhatsApp y se coordina el lugar de entrega en Tegucigalpa. **Solo aceptan lempiras**, ni dólares ni euros (lo pidió el usuario el mismo día): la respuesta lo dice, y coincide con el `currenciesAccepted: 'HNL'` del JSON-LD. Es la quinta pregunta de "Preguntas" (la cuarta es la de la receta, desde el 7 de noviembre de 2026), con el número en `+504`, porque desde afuera sin el código no funciona.
- **Redes:** Instagram @farmaciasankarlos, facebook.com/farmaciasankarlos, youtube.com/@farmaciasankarlos y tiktok.com/@farmaciasankarlos (`NEGOCIO.facebook`, `.youtube`, `.tiktok`; van en el pie y en el `sameAs`). Lo programado, cómo se sube un reel en cada una y sus trampas: `docs/redes.md`. Lo que se sabe de los números: en Facebook solo llegan los reels, y casi no traen visitas al sitio.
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
  son las que buscó Claude con fuente y el usuario aprobó (pendiente 4): la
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

Los siete lotes de fotos (de dónde salió cada una, cuáles quedaron afuera, las dudosas para que el dueño confirme) y por qué no se guardan en un bucket de Neon: `docs/fotos-lotes.md`. La lista de los que faltan, en `redes/fotos-por-sacar.md`. **Antes de recortar una foto nueva, mirar si en la pared de atrás se ven los papelitos de la familia.**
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

### Las pasadas de diseño

Cómo se llegó al piso del local, la segunda y la tercera pasada y el catálogo al nivel de la portada: `docs/diseno-historia.md`. El sistema que rige hoy está en `DESIGN.md`. Lo que no hay que volver a poner, abajo.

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

1. **Faltan 2 de las fotos del local** (`rotulo`, `cosmeticos`): se copian a `public/img/` y se vuelve a compilar (ver `public/img/LEEME.txt`). `interior.jpg` está retocada con IA y `fachada.jpg` y `estantes.jpg` con OpenCV: el detalle y dónde están las originales, en `docs/pendientes.md`. Si se vuelve a retocar, que siga siendo el mismo local.
2. **Depurar el catálogo** (lo decide el dueño, en el panel): `fichas-muertas-para-revisar.xlsx`, con 261 productos sin ventas ni existencia que sí salen en Google. Los 130 que nunca salieron se ocultaron el 15 de noviembre de 2026 (4 se volvieron a mostrar el 22). Detalle en `docs/pendientes.md`.
3. **Consultar si publicar una lista de medicamentos con receta necesita algún resguardo.** La página no publica precios, no vende en línea y avisa que hay que llevar receta, que es lo más conservador posible, pero la lista incluye antibióticos y medicamentos controlados por su nombre comercial. Vale una consulta antes de que la indexe Google. **Con las páginas por producto cada uno de esos medicamentos tiene ahora su propio resultado en Google** ("Tramacet en Tegucigalpa"), así que la consulta es más urgente que antes. Si hiciera falta sacarlos, lo más simple es ocultarlos en el panel; si hiciera falta dejarlos en la lista pero sin página propia, se filtra en `paginasDeFichas` (`fichas-html.js`) y el sitemap y los controles se acomodan solos. **Desde el 7 de noviembre de 2026 también salen en la portada**, en la vitrina (diabetes, presión y corazón…), con el aviso "traé tu receta": lo decidió el usuario. Los controlados no (`NO_EN_VITRINA` en `negocio.js`); si la consulta dice que tampoco los de receta, se suma su principio activo ahí.
4. **Las notas de producto** (ver "El panel"). Van 19 lotes, de las 10 primeras del 13 de octubre al lote 18 del 6 de diciembre de 2026; cada uno con su planilla `notas-propuestas-lote-N.xlsx`, lo aprobado en `backend/db/notas.js` y las dudosas y sin datos sin publicar. Qué entró en cada uno, las fuentes (MedlinePlus, Punto Farma, San Nicolás, la caja) y cómo se leen: `docs/notas-lotes.md`. **Falta que el dueño las lea en el panel.** Las dudosas y sin datos piden la foto de la caja con la fórmula. El precio pasó al título de los productos el 9 de diciembre de 2026 (`FICHAS.tituloProducto`): se mide desde el 10 contra los 28 días hasta el 7 (filtro `query=*precio`).
5. **Que el dueño deje con el nombre de su sistema las altas** de los estados de WhatsApp (13 de octubre), del segundo lote de fotos (28 de octubre) y la jeringa Hospro (1 de noviembre); y confirme si "Melatonina Bote x 60 Tab" es la Fitamin. Lista en `docs/pendientes.md`.
6. **El proceso de la PC y el bot**: falta confirmar que se corrió `a2 instalar`, que la farmacia diga qué son los nombres dudosos entre a2 y el sitio (lista en `docs/pendientes.md`) y el número propio del bot (paso 8 de `backend/LEEME-bot.md`); el bot corre con el número de prueba de Meta.
7. **Lo que quedó para el usuario el 4 de noviembre de 2026**: todo
   preparado, nada publicado (ver "Difusión", en `docs/redes.md`):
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
     cargadas (ver "Difusión", en `docs/redes.md`): después del 25 de noviembre, seguir con una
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
     permiso del usuario (ver `docs/google-y-bing.md`):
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
escribe la PC de la farmacia (ver `docs/bot-y-pc.md`).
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
- No toca el título, la descripción (ver el pendiente 4) ni el JSON-LD.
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
- **Cantidades y total** (22 de noviembre de 2026): cada producto de la lista lleva cuántos (− 2 +, hasta 99, como el bot) y su precio, y el detalle suma el total ("Total de lo que tiene precio" si a alguno le falta). La barra dice "3 productos en tu lista │ L 345.50" (en el teléfono, "3 │ L 345.50"). El precio sale del `data-p` que la página ya trae (el del `<li>`, o el del botón grande de la ficha): la lista no consulta nada. Se guarda `{ nombre, cantidad, precio }` y una lista vieja (solo nombres) vale uno de cada uno; al leerla, el precio se pone al día donde la página tiene el producto. Cuántas unidades hay en la farmacia sigue sin saberse. Ver "Para pedir más fácil", en `docs/funciones.md`.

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
  decidió el usuario (ver el pendiente 3). **"Aspirina Niño" no va** ni en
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
  lo que hay adentro, como `INTRO_CATEGORIAS`. Con su `frase` la página
  `/para/…` sale sola; con `claves`, el buscador la sugiere; con `soloPagina:
  true` tiene página y no bloque en la portada.
- **Falta**: que el dueño mire la lista de cada bloque. Sale de reglas, no de
  una persona.

## Lo que se agregó para traer clientes (noviembre y diciembre de 2026)

Cada tanda, con lo que se hizo, por qué y cómo se probó, está en `docs/funciones.md`: el buscador de la portada y `/domicilio` (10 de noviembre), las páginas `/para/…`, `/desde-afuera` y "Llamar" (17), la lista con total y cantidades, la voz, el recordatorio, compartir, la app instalable, "Avisame cuando llegue" con Web Push y "Mismo componente" (22), la caja de pedido (28), más necesidades, `/genericos`, `/llms.txt` y el buscador que lleva a las necesidades (1 de diciembre), `/componente/…` (2) y `/para/heridas-y-quemaduras` (11). **Leerlo antes de tocar cualquiera de esas piezas.** Lo que queda como regla:

- **Para sumar un principio activo**: un renglón en `ACTIVOS` (`activos.js`); antes de publicar, comparar los grupos de "Mismo componente" antes y después. Los hormonales y psiquiátricos quedan afuera a propósito.
- **El precio por unidad no se pone** sin que la farmacia confirme, caja por caja, que el precio de a2 es el de la caja.
- **El service worker (`public/sw.js`) no guarda páginas**: mostraría precios viejos.
- **Google Merchant Center y los productos del Perfil no están habilitados en Honduras** (22 y 24 de noviembre de 2026).
- **Para compilar desde una sesión en la nube**: el entorno "farmacia-san-karlos" (permite `farmacia-san-karlos-api.onrender.com`) y `NODE_USE_ENV_PROXY=1`, porque el `fetch` de Node no usa el proxy solo.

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
  (ver "La caja de pedido", en `docs/funciones.md`).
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

El detalle del bot (la prueba piloto con el número de Meta, el cupo de 1.000 mensajes y qué pasa al acabarse, por qué sin IA, cómo se prueba sin tocar la base) y del proceso de la PC (el formato DBISAM de a2, en qué tabla está cada dato, cómo lee sin molestar a a2, los alias entre a2 y el sitio): `docs/bot-y-pc.md`. Cómo se prende el bot: `backend/LEEME-bot.md`. Cómo se instala el proceso: `pc-farmacia/LEEME.md`. Las reglas que no cambian: el bot no usa IA ni guarda pedidos, las preguntas de salud van a una persona, y de la PC no sale el costo.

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
  WhatsApp") no se tocó ese día; desde el 11 de noviembre dice el precio (ver "El precio en el resultado de Google", en `docs/search-console.md`).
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

## Search Console

Propiedad de prefijo de URL, verificada con `public/googlea38405ca9f30a0d7.html`: **no borrarlo ni renombrarlo**, o se pierde el acceso. Las quince lecturas (de septiembre al 5 de diciembre de 2026), lo que se aprendió de cada una y cómo se leen los informes (incluido el de funciones de IA generativa): `docs/search-console.md`. Lo que sigue valiendo:

- **No escribir "San Carlos" en el sitio ni ponerlo de `alternateName`**: hay otra farmacia con ese nombre. Google ya junta las dos grafías.
- Para saber cuántas páginas están indexadas se mira Rendimiento › Páginas, no el contador de Indexación.
- Un tercio de las impresiones son citas de la IA de Google: suben las impresiones, baja el CTR y la posición "mejora". Se separan en Rendimiento › Funciones de IA generativa.
- Los clics salen de la cola larga de productos; casi todo está entre la posición 5 y la 11. Los reels de Facebook no traen visitas al sitio.
- "Solicitar indexación" tiene una cuota de unas 10 por día y casi siempre contesta "Cuota superada": se vuelve a enviar el sitemap.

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
- **`Product` y `Offer` en el JSON-LD, solo con precio de a2 y nunca en un controlado** (11 de noviembre de 2026, decisión del usuario: "Sí, sumalo"; hasta ese día la regla era no ponerlos). Google los exige con precio o reseñas, y sin eso son un error por página en Search Console: por eso el producto sin precio no lleva el marcado. El de un controlado (`NO_EN_VITRINA`) tampoco, ni su precio en la descripción: la página lo dice, pero no se anuncia en el resultado. **Solo lo que se sabe**: nombre, categoría, la nota como descripción, el precio (el mismo que se ve), `HNL`, `InStock` u `OutOfStock` y la farmacia como vendedor. Sin marca, envío, devoluciones ni `priceValidUntil` inventados (Search Console los va a pedir como "recomendados": son avisos, no errores), y la imagen, solo la foto propia del producto. Ver "El precio en el resultado de Google", en `docs/search-console.md`.
- **El sitio no llama a la API desde el navegador.** Solo al compilar. Si un día hace falta algo en vivo, que no sea lo que Google tiene que leer. La única excepción es "Avisame cuando llegue" (`src/catalogo/avisos.js`), y solo cuando alguien toca el botón.
- **Ninguna foto de producto se publica sin que alguien la apruebe en el panel**, y solo de fuentes con licencia libre (hoy Open Beauty Facts y Open Food Facts, con su crédito al pie). La excepción son las fotos propias de `public/img/productos/`: las sacó la farmacia, y entran porque el usuario las pasó para ese producto, sin precios a la vista.
- **Secretos fuera del repositorio**: `DATABASE_URL`, `ADMIN_CLAVE`, `A2_CLAVE`, `VAPID_PRIVADA`, `VERCEL_DEPLOY_HOOK` y las cuatro `WHATSAPP_*` viven en Render (y en `backend/.env` en local, que git ignora). `A2_CLAVE` está además en el `config.json` de la PC de la farmacia, que git también ignora.
- **El precio y si hay, sí; cuántas unidades hay, no.** Hasta el 8 de noviembre de 2026 no se publicaban precios ni existencias (decisión del dueño). Ese día el usuario pidió mostrar el precio y "Disponible" o "No disponible", que llegan de a2 cada hora, sin sacar el WhatsApp (ver "El precio y si hay, en la página"). El número de unidades queda en la base: ni el sitio ni `/api/catalogo`, que es público, lo muestran. Sin dato de a2 queda "Posiblemente agotado" (ver su sección). El bot dice precios por WhatsApp, como antes.
- **No crear otro Perfil de Empresa.** Ya existe uno verificado. Los duplicados son la causa número uno de suspensión.
- **No cambiar el nombre del negocio** ni agregarle palabras clave ("Farmacia San Karlos - los mejores precios..."). Causa suspensión directa.
- **Google prohíbe en la descripción:** comparaciones con la competencia ("mejores precios que las cadenas"), contenido promocional, precios, ofertas, descuentos y enlaces. Por eso el mensaje de "más barato que las cadenas" se expresa de forma descriptiva: "acá no sos un número de fila", "si volvés, te reconocemos".
- **No usar las imágenes del Instagram de la farmacia.** Las 14 publicaciones son plantillas de marketing de **SolFarma** (marca de un tercero, su logo está en todas). No son fotos del local, no son propias, y Google rechaza gráficas promocionales con texto y logos. Se necesitan fotos reales tomadas con celular.
- El límite de la descripción de Google son 750 caracteres, y solo se ven los primeros ~250.

## El Perfil de Google, Bing y las redes

Lo que tiene cargado el Perfil de Empresa de Google y cómo se edita cada cosa, Bing (IndexNow, Webmaster Tools, Places) y la descripción del perfil: `docs/google-y-bing.md`. El material de difusión (cartel, tarjetas, estados, publicaciones): `docs/redes.md`. **La descripción del perfil todavía dice "Si no lo tenemos, lo conseguimos"**, que ya no vale: la corregida está en `redes/google/descripcion-perfil.txt` y la pega el usuario. `npm run indexnow` después de publicar (clave en `public/46a3e2e7fa6989241d67ed4f35b04b96.txt`: no borrarla).

## Voz y tono

Español de Honduras con voseo (necesitás, pasá, volvés, salís). Cálido, directo, concreto.
Evitar superlativos genéricos ("la mejor atención") — toda farmacia los dice. Preferir la imagen concreta.
