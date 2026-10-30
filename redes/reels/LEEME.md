# Reels de Farmacia San Karlos

## "Ahora tenemos página web"

Vertical, 1080 × 1920, 30 cuadros por segundo, 18,5 segundos. Lo de la pantalla
del teléfono es el sitio real, grabado cuadro por cuadro; el mensaje de WhatsApp
es el que arma el sitio con esos tres productos.

| Archivo | Voz |
|---|---|
| `pagina-web-carlos.mp4` | **La elegida** (30 de octubre de 2026): Carlos (Honduras) |
| `pagina-web-karla.mp4` | La otra: Karla (Honduras) |
| `pagina-web.mp4` | Sin voz, solo efectos: la primera versión, más corta |

### Lo que dice la voz

Casi las mismas palabras de los rótulos (`guion.mjs`):

1. ¡Hola, ahora en Farmacia San Karlos tenemos página web!
2. Son más de dos mil ochocientos productos.
3. Encontrá lo que buscás.
4. Agregalo a tu lista.
5. Y sumá todo lo que necesitás.
6. Mandala por WhatsApp.
7. Ahí te decimos el precio y si lo tenemos.
8. Entrá cuando querás, ¡te esperamos!

### Texto para publicar

```
Ahora tenemos página web. Buscá lo que necesitás entre más de 2,800 productos, agregalo a tu lista y mandala por WhatsApp: te decimos el precio y si lo tenemos.

👉 farmacia-san-karlos.vercel.app
📍 Frente a Banco de Occidente, Barrio Guanacaste

#Tegucigalpa #Honduras #Farmacia
```

### Al publicar

- **La voz es de prueba.** Sale del servicio de lectura en voz alta de Edge,
  gratis y sin cuenta, que no es una API oficial ni está pensado para uso
  comercial. Antes de usarla en una campaña o en anuncios pagados:
  - **Azure AI Speech** da las mismas voces de forma oficial, con una cuenta de
    la farmacia y una capa gratuita más que suficiente para esto.
  - **Una persona de verdad** es lo más amigable y no tiene ese problema: se
    graba cada frase con el teléfono, se guarda con el nombre de `guion.mjs` en
    una carpeta de `voz/` (`voz/karla/a-hola.mp3`…) y se corre
    `node video.mjs --solo-sonido`, que no rehace la imagen. Si una frase dura
    más, la siguiente espera sola.
- **El enlace va en el perfil.** En el texto de un reel, Instagram y TikTok no
  dejan tocar la dirección: hay que tenerla como sitio web del perfil.
- **La música se elige en la app.** El video trae la voz y efectos suaves (teclas,
  toques, una campanita), sintetizados acá. Una cuenta de empresa suele tener un
  catálogo de música más limitado. Con música, que quede bien por debajo de la voz.
- **Como portada** sirve un cuadro del principio, con el titular y el teléfono
  ya parados sobre el piso (a partir del segundo 1).

### Lo que respeta

- Sin precios y sin medicamentos con receta (`redes/facebook/LEEME.md`). Se
  buscan CeraVe, gomitas y omega. En la captura se esconden "Lo más vendido" y
  las repisas de medicamentos, que en el sitio de verdad están. Un filtro por
  letra dejaría ver medicamentos, así que los resultados cambian al terminar
  la palabra.
- "Te decimos el precio y si lo tenemos": el catálogo no dice si hoy queda en
  el estante. No prometer "si no lo tenemos, lo conseguimos".

### Dónde salió

**Facebook:** programado el 30 de octubre de 2026 para ese día a las 17:00, con
el video de Carlos y el texto de arriba, sin música. Instagram y TikTok, no.

Para subir otro desde Claude: en Chrome, con la sesión de la página abierta,
`business.facebook.com/latest/reels_composer/?asset_id=1310380845499760`. El
navegador integrado no tiene la sesión ni deja subir archivos.

- El creador no tiene un `<input type=file>` hasta tocar "Agregar video", y
  tocarlo abre la ventana de Windows. Lo que funcionó: reemplazar antes
  `HTMLInputElement.prototype.click` para guardar el campo en vez de abrirla,
  agregarlo a la página con estilo visible y subirle el archivo con la herramienta
  de carga (hasta 10 MB). Después, volver a dejar `click` como estaba.
- En el último paso, **"Compartir" publica en ese momento**: primero se elige
  "Programar" en "Opciones de programación" y el botón pasa a decir "Programar".
- El planificador es `latest/content_calendar`: `latest/planner` manda al inicio.

## Cómo se rehace

```bash
npm install
npm run voz
npm run capturar
npm run video
```

- `guion.mjs` tiene las frases, las voces y en qué momento entra cada frase.
- `voz.mjs` genera un mp3 por frase y por voz en `voz/`.
- `capturar.mjs` graba el sitio en `captura/`. Las búsquedas están en
  `BUSQUEDAS`, y los tiempos siguen a la voz. Hay que correrlo **en horario de
  atención**: la portada dice "Abierto ahora" o "Cerrado" según la hora real.
- `reel.html` es la escena: los rótulos, la pared, el piso, el teléfono y el
  cierre. Se abre en el navegador solo como referencia: el tiempo lo maneja
  `video.mjs`.
- `video.mjs` mezcla el sonido y genera una versión por voz. La imagen queda en
  `imagen.mp4`: `node video.mjs --solo-sonido` cambia el sonido sin rehacerla.
  Para revisar la imagen sin esperar el video entero, `node video.mjs 0,90,300 6
  300` deja en `cuadros/hoja.jpg` esos cuadros, 6 por fila y de 300 px, con lo
  que tapa la app marcado en rojo.

Nada de esto es dependencia del sitio: `redes/reels/` tiene su propio
`package.json` (`puppeteer-core`, que usa el Chrome instalado, `ffmpeg-static` y
`msedge-tts`).
