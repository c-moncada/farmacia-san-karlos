# Reels de Farmacia San Karlos

## La tanda del 2 de diciembre de 2026: tres reels (`botiquin/`, `caro/`, `zoom/`)

Pedido del usuario: "generá la mayor cantidad de videos posible", "conforme vayas
terminando velo subiendo a todas las redes" y "de 30 a 45 segundos cada video". Salen de
la base de `comun/`, como la tanda del 24 de noviembre, y `comun/reels.test.mjs` los prueba
igual (precio, existencia, sin controlados) y además que duren 30 segundos o más
(`NUEVOS`). Sin medicamentos de receta y sin decir para qué sirve nada. Solo la voz de
Karla. Los precios son los de a2 del 2 de diciembre.

| Reel | De qué es | Dura |
|---|---|---|
| `botiquin/` | "¿Cuántas de estas tenés en tu botiquín?": ocho cosas (alcohol, algodón, gasa, curitas, esparadrapo, Povidine, hisopos, suero), cada una con su chiste, que entran a la repisa mientras el que mira cuenta. Remate: "si tenés las ocho, tu mamá te crió bien". | 36 s |
| `caro/` | "¿Más caro o más barato?": cuatro rondas de concurso (Camay contra Lactibón, Colgate chiquita contra Corega, las dos Agua Florida, el pepe Avent contra la mamadera Bambi), con el reloj y los dos botones. | 45 s |
| `zoom/` | "Adiviná el producto por el zoom": seis fotos propias que arrancan muy de cerca dentro de una lupa y se alejan (Agua Florida, Pedialyte, Nivea, pepe Avent, Koleston, Colgate). El punto de partida de cada una es `foco` en el guion. | 44 s |

Para rehacer uno: `cd botiquin && node ../comun/voz.mjs && node ../comun/video.mjs`.

### Textos para publicar

En TikTok, la última línea entre paréntesis dice "Los precios son del día en que se
grabó; los de hoy, en la página." En YouTube, el título es la primera frase con
"#shorts" y el enlace va completo (`https://farmacia-san-karlos.vercel.app/catalogo`).

**botiquin/**
```
¿Cuántas de estas tenés en tu botiquín? 🩹 Comentá el número 👇

Lo que te falte está en Farmacia San Karlos, con su precio en nuestra página.
📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo

(Precios del 2 de diciembre; los de hoy, en la página.)
#Tegucigalpa #Honduras #Botiquín
```

**caro/**
```
¿Más caro o más barato? 🤔 Contá cuántas atinás y comentá el número 👇

Todos los precios están en nuestra página, actualizados cada hora.
📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo

(Precios del 2 de diciembre; los de hoy, en la página.)
#Tegucigalpa #Honduras #MasCaroOMasBarato
```

**zoom/**
```
Adiviná el producto por el zoom 🔍 ¿Cuántas sacaste? Comentá el número 👇

Las seis están en Farmacia San Karlos, con su precio en nuestra página.
📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo

(Precios del 2 de diciembre; los de hoy, en la página.)
#Tegucigalpa #Honduras #Adivina
```

### Dónde salió

Lo programó Claude el 2 de diciembre de 2026 con Claude in Chrome, en los días libres que
quedaban después de los ya programados.

| Reel | Facebook (22:00, también como historia) | YouTube (19:00) | TikTok (19:00, "Tu marca") |
|---|---|---|---|
| `botiquin/` | sábado 5 de diciembre | 13 de diciembre | 6 de diciembre |
| `caro/` | domingo 6 de diciembre | 14 de diciembre | 8 de diciembre (pendiente) |
| `zoom/` | lunes 7 de diciembre | 15 de diciembre | 10 de diciembre (pendiente) |

- TikTok mostró ese día un aviso escondido de "Has alcanzado el límite de comprobaciones
  de hoy": si la revisión del contenido no termina, el video no se puede programar
  (solo ofrece "Publicar ahora") y hay que subirlo otra vez al día siguiente.
- Instagram: el 6 de diciembre de 2026, junto con los demás reels (ver "Instagram" en el CLAUDE.md de la raíz).
- `olores/` ya no pasa la prueba de precios: el Mertiolate subió de L 26 a L 29. El video
  ya está programado con el precio del 24 de noviembre, y su texto lo aclara.

## La tanda del 24 de noviembre de 2026: cinco reels (`bano/`, `quinientos/`, `maleta/`, `olores/`, `emojis/`)

Pedido del usuario: "Quiero que me generes 5 videos y los subas a todas las plataformas"
("no me preguntes nada, solo hazlo"). Cinco temas nuevos, ninguno repetido de los
anteriores, todos con lo que pidió para los videos: sin personas, comedia de la vida diaria
con la farmacia adentro del chiste, rápidos, algo para que el que mira participe (contar,
adivinar, decir un número) y solo la voz de Karla. Vertical, 1080 × 1920, 30 cuadros por
segundo.

| Carpeta | Tema | Dura | Lo que hace el que mira |
|---|---|---|---|
| `bano/` | "¿Cuántas de estas hay en tu baño?": el champú con agua, la pasta cortada con tijera, el pedacito de jabón pegado al nuevo, el rollo vacío, el cepillo que parece escoba y la gillette de papá. Giro: "si tenés las seis, ya es hora de cambiarlas", todo nuevo por menos de L 100 | 29,8 s | Cuenta las suyas |
| `quinientos/` | "¿Cuántas cosas te llevás con 500 lempiras?": catorce cosas caen en la canasta mientras la caja suma; sobran L 31 | 29,3 s | Dice un número al principio |
| `maleta/` | "Lo que siempre se te olvida en el viaje de diciembre": desodorante, bloqueador ("volviste como camarón"), repelente, curitas y suero "para el primero de enero". Giro: lo que nunca se olvida, cinco mudadas que no usaste | 33,3 s | Contesta con el número |
| `olores/` | "Olores que te regresan a tu infancia", cuenta regresiva: el talco, la vaselina para la foto, el jabón Camay de la abuela, la latita de Mentolina y el Mertiolate en la raspada | 22,8 s | Contesta con el número |
| `emojis/` | "Adiviná el producto con tres emojis": hilo dental, manteca de cacao, vitamina C, jabón para perro y, la difícil, el Tinte Caballito. Giro: "si adivinaste la cinco, sos hondureño de verdad" | 32,8 s | Cuenta cuántas le atinó |

Cada carpeta tiene su `guion.mjs` (las frases, los productos con su nombre exacto del
catálogo y su precio), su `escena.html` (el dibujo y la animación) y su `musica.mjs` (los
efectos encima de la base). Lo que comparten está en `comun/`:

- `comun/tiempos.mjs`: el cálculo de `intercambio/tiempos.mjs` sin atarlo a un guion. Cada
  escena se revela en su palabra (`abre`), el precio cae un cuarto de segundo después
  (`paga`) y queda a la vista al menos `RITMO.ver`. Los tiempos van en `escena.t`, no
  mezclados con los datos (el error del `dice` de `intercambio/`).
- `comun/voz.mjs`, `comun/video.mjs`: la voz y el video de cualquier reel de la tanda, desde
  su carpeta. `video.mjs` saca también el `-ligero.mp4` (menos de 9,5 MB, para subir desde
  Chrome).
- `comun/musica.mjs`: la base (la mesa de `cinco-cosas/`, 120 pulsos, el 3-3-2) con el
  instrumento de cada reel (marimba, campanita, tambor de acero, cajita de música) y los
  efectos nuevos (la bisagra del botiquín, la caja registradora, el sello, la cremallera,
  alguien que huele, el tic-tac del reloj).
- `comun/base.js` y `comun/base.css`: la cámara, los subtítulos, el aviso de los precios y
  el cierre (la lista con los precios, cómo pedir y la pregunta). `comun/dibujos.js`: los
  productos sin foto propia, dibujados sin marcas.
- `comun/reels.test.mjs`: que cada producto exista con ese nombre, que haya, que el precio
  sea el del catálogo, que ninguno sea controlado, que la cuenta de `quinientos/` cierre
  (469 + 31 = 500, catorce cosas) y que cada precio se alcance a leer.

**Los precios son los de a2 del 24 de noviembre de 2026** (el catálogo traído ese día). Ninguno
es medicamento con receta: higiene, cuidado personal, primeros auxilios, la vitamina C suelta
y el suero oral. No se dice para qué sirve nada: son recuerdos, chistes y una compra.

### Cómo se rehace

```bash
cd bano
node ../comun/voz.mjs                     # la voz (una frase sola: node ../comun/voz.mjs b-champu)
node --test ../comun/reels.test.mjs       # desde redes/reels: node --test comun/reels.test.mjs
node ../comun/video.mjs                   # el video y el liviano
node ../comun/video.mjs karla 0,100,300 5 216   # una hoja de contactos en cuadros/hoja.jpg
```

Antes de rehacer con otros precios: `npm run catalogo` en la raíz y `node --test
comun/reels.test.mjs`, que avisa qué precio cambió.

### Textos para publicar

Los mismos en Facebook y TikTok. En YouTube, el título es la primera línea.

**bano/**
```
¿Cuántas de estas hay en tu baño? 🚿😅 Comentá el número 👇

Si tenés las seis, ya es hora de cambiarlas: todo nuevo por menos de L 100 cada uno.
📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo/higiene-y-cuidado-personal

(Precios del 24 de noviembre; los de hoy, en la página.)
#Tegucigalpa #Honduras #Farmacia
```

**emojis/**
```
Adiviná el producto con 3 emojis 🤔 La cinco solo la sabe un hondureño de verdad. ¿Cuántas adivinaste? Comentá el número 👇

Todos están en Farmacia San Karlos, con su precio en la página.
📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo

(Precios del 24 de noviembre; los de hoy, en la página.)
#Tegucigalpa #Honduras #Adivinanza
```

**quinientos/**
```
¿Cuántas cosas te llevás con L 500? 🛒 Decí tu número antes de que termine y comentalo 👇

Pasta, jabón, champú, crema, algodón… todo con su precio en nuestra página.
📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo

(Precios del 24 de noviembre; los de hoy, en la página.)
#Tegucigalpa #Honduras #Farmacia
```

**olores/**
```
Olores que te regresan a tu infancia 🥹 ¿Cuál te regresó a vos? Comentá el número 👇

Todavía los encontrás en Farmacia San Karlos.
📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo

(Precios del 24 de noviembre; los de hoy, en la página.)
#Tegucigalpa #Honduras #Nostalgia
```

**maleta/**
```
Lo que SIEMPRE se te olvida en el viaje de diciembre 🧳☀️ ¿Cuál se te olvida a vos? Comentá el número 👇

Pasá antes de salir o te lo llevamos: desodorante, bloqueador, repelente, curitas y suero, con su precio en nuestra página.
📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo

(Precios del 24 de noviembre; los de hoy, en la página.)
#Tegucigalpa #Honduras #Vacaciones
```

### Al publicar

- **La voz es de prueba**, como en los otros (el servicio de lectura en voz alta de Edge).
  **No se oyó**: se armó midiendo y se revisó en hojas de cuadros. No sumarle música en la
  app: cada uno trae la suya.
- **Portada:** el primer cuadro, que ya es el titular.
- **Instagram no**: la cuenta de la farmacia no está en ese Chrome (lo dijo el usuario el 24
  de noviembre) y no está vinculada a la página en Business Suite ("Publicar en" ofrece
  "Conectar Instagram"). Se suben desde el teléfono con los `-ligero.mp4` y los textos de
  arriba, o se conecta Instagram en Business Suite y se programan desde ahí.

### Dónde salió

Lo programó Claude la noche del 24 al 25 de noviembre de 2026, con Claude in Chrome.

| Reel | Facebook (22:00, también como historia) | TikTok (19:00, "Tu marca") | YouTube (19:00, programado el 25 de noviembre) |
|---|---|---|---|
| `bano/` | jueves 26 de noviembre | 26 de noviembre | 8 de diciembre |
| `emojis/` | sábado 28 de noviembre | 28 de noviembre | 9 de diciembre |
| `quinientos/` | lunes 30 de noviembre | 30 de noviembre | 10 de diciembre |
| `olores/` | miércoles 2 de diciembre | 2 de diciembre | 11 de diciembre |
| `maleta/` | viernes 4 de diciembre | 4 de diciembre | 12 de diciembre |

- **Facebook**: Business Suite › Crear reel, como en los anteriores (el `click` del campo de
  archivo reemplazado antes de "Agregar video"). La descripción entra con un evento `paste`.
  Al prender "Compartir como historia" sale un diálogo con "Compartir historias siempre" ya
  marcado, que cambia la configuración de la página: se elige "Compartir esta historia".
  Comprobado en Contenido › Programadas.
- **TikTok**: en los días libres entre los catorce que ya estaban (que van en los impares). Si
  al programar todavía revisa el contenido, ofrece solo "Publicar ahora": se cancela y se
  espera unos minutos.
- **YouTube**: no se pudo. El canal no está verificado y a las 0:00 del 25 seguía el tope
  diario ("Alcanzaste el límite diario de cargas"); no quedó ningún borrador. Se propone
  domicilio el 6 de diciembre, intercambio el 7 y estos cinco del 8 al 12, a las 7:00 p.m.,
  con el título de la primera línea de cada texto y "#shorts". Así quedó: los siete se
  programaron el 25 de noviembre (domicilio e intercambio por la tarde, estos cinco a la noche).
- El de `emojis/` se rehízo antes de subirlo: el aviso de los precios salía oscuro sobre el
  fondo oscuro (ahora va en blanco).

## "Regalos con indirecta para el intercambio" (`intercambio/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 32,8 s, solo la voz de Karla. Pedido del
usuario el 22 de noviembre de 2026 ("generá un video para subirlo a reels"), con tema nuevo:
se acerca diciembre y el intercambio de la oficina. Cada regalo es una indirecta y sale de
la farmacia con su precio real; a la suegra no: Agua Florida, "y quedás bien". **Sin
personas**: cajas de regalo dibujadas que tiemblan, se abren en la palabra y sueltan el
producto (dibujado sin marca, o la foto propia del sitio). La promoción va adentro del chiste.

| Archivo | Para qué |
|---|---|
| `intercambio/intercambio-karla.mp4` | El de calidad completa (23,6 MB) |
| `intercambio/intercambio-karla-ligero.mp4` | 9,4 MB, para el creador de Facebook desde Chrome |

### Lo que dice la voz

1. Regalos para el intercambio… con indirecta.
2. Al que llega sudado del bus: desodorante.
3. Al que te habla de cerquita: enjuague bucal.
4. Al que se corta las uñas en la oficina: un cortaúñas, para que lo haga en su casa.
5. A la que siempre te pide crema prestada: su propia Nivea.
6. A la tía que jura que no tiene canas: Koleston.
7. Y a tu suegra… Agua Florida, y quedás bien.
8. Cada uno, por menos de doscientos lempiras, en Farmacia San Karlos.
9. ¿Y a quién le toca el desodorante? Etiquetalo.

### Para que se queden

- **El cuadro 0 ya es el gancho**: "Regalos con INDIRECTA para el intercambio" sobre la
  primera caja, que tiembla, y arriba el medidor "Nivel de indirecta" en 0 %.
- **El medidor sube 20 % con cada precio** (y una nota más arriba), llega a 100 % con la
  tía de las canas y **se desinfla con la suegra**: "Quedaste bien: 0 %". Es el giro.
- **Cada regalo, su respuesta** (solo en pantalla, sin voz): "¿Es indirecta?", "¿Qué
  insinuás?", "¡Pero si las barro!", "¡Pero la tuya huele rico!", "¡Son reflejos!" y "¡Ay,
  qué detalle!".
- Después de cada remate, una pausa corta: cada precio queda a la vista 1,1 s o más
  (`VER_PRECIO` en `tiempos.mjs`, y `musica.test.mjs` lo exige).
- **Termina pidiendo etiquetar** ("¿A quién le toca el desodorante?"), como `adulto/`.

### Los regalos

Del catálogo del 22 de noviembre de 2026, todos con existencia según a2 y de menos de L 200
(lo dice la voz; `musica.test.mjs` lo exige junto con el precio y la existencia): Gillette
Desod. Gel 107G. (L 170), Colgate Enjuague Ice Plax 250ML (L 180), Corta Uñas Grande x 1 (L
24), Nivea Lata 150ml (L 110), Koleston Solf # 20 Negro (L 140, foto propia) y Agua Florida
118ml "M" (L 172.01, foto propia). Ninguno es medicamento.

- **El talco para los pies quedó afuera**: el catálogo tiene Odorit y Nodor, pero no se pudo
  confirmar que sean para los pies, y el chiste dependía de eso. Lo reemplazó el cortaúñas.
- La caja de Koleston trae la cara de una modelo: es el empaque, como en el estante.

### Texto para publicar

```
Regalos para el intercambio… con indirecta 🎁😅 ¿A quién le toca el desodorante? Etiquetalo 👇

Todo por menos de L 200 cada uno, con su precio en nuestra página.
📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo/higiene-y-cuidado-personal

#Tegucigalpa #Honduras #Intercambio #Navidad
```

### Al publicar

- **La voz es de prueba**, igual que en los otros. **No se oyó**: se armó midiendo
  (-13,5 LUFS) y se revisó en cuadros. **No sumarle música en la app**: trae la suya, con
  cascabeles y campanita sintetizados acá.
- **Portada:** el primer cuadro, que ya es el titular.
- Conviene subirlo antes de las fiestas de la oficina (fines de noviembre o principios de
  diciembre). Los precios son del 22 de noviembre: el aviso de abajo lo dice.
- **Programado** el 24 de noviembre de 2026 para ese día a las 22:00, desde Business
  Suite (Crear reel, con la versión `-ligero.mp4`), con el texto de arriba y también como
  historia. Lo programó Claude, a pedido del usuario. Las 22:00 salen de "Momentos de más
  actividad", que ese día sugería las 10:00 p.m. Era el único reel terminado sin subir:
  los otros ya estaban en la página.

### Cómo se rehace

```bash
cd intercambio
node voz.mjs
node --test musica.test.mjs
node video.mjs
```

`node video.mjs karla 0,128,330,595,725,975 6 270` deja en `cuadros/hoja.jpg` esos
cuadros. En `video.mjs`, los tiempos de cada escena se mezclan con sus datos del guion
(`{ ...ESCENAS[k], ...e }`): un tiempo con el mismo nombre que un dato lo pisa. Por eso el
de la respuesta se llama `responde` y el texto, `dice` (con los dos `dice`, el globo
mostraba "4.5"). La versión liviana se saca como la de `buscados/`.

## "¿Cuántos caen en tu casa?", el frío (`frio/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 29,3 s, solo la voz de Karla. Pedido del
usuario el 19 de noviembre de 2026 ("Hace el primero", de las ideas de ese día): llegó el
frío y la gripe tumba a la familia de a uno. **Sin personas grabadas**: cada uno es un
dibujo que estornuda ("¡Achís!"), se cae al piso en la palabra y queda tapado con una
manta; arriba, "En cama" suma uno, y cae la etiqueta con el precio de lo que se le compra.
El perro no se cae ("está bien"): es el chiste. La promoción va adentro de la historia y el
que mira cuenta los de su casa.

| Archivo | Para qué |
|---|---|
| `frio/frio-karla.mp4` | El de calidad completa (16,6 MB) |
| `frio/frio-karla-ligero.mp4` | 6,9 MB, para el creador de Facebook desde Chrome |

### Lo que dice la voz

1. Si en tu casa ya estornudó uno, contá cuántos caen.
2. Primero cayó papá: Panadol Multisíntomas, trece cincuenta.
3. Después, mamá: Vick en latita, veinticuatro.
4. Tu hermano: Kleenex de bolsillo, catorce.
5. La abuela: té de manzanilla, veinte bolsitas, sesenta.
6. Y al final… vos: suero Ancalmo, seis.
7. El perro… el perro está bien.
8. Todo eso, sin salir con este frío: escribinos y te lo llevamos.
9. ¿Cuántos cayeron en tu casa? Comentá el número.

- **El cuadro 0 ya es el gancho**: "¿Cuántos caen en tu casa?" sobre papá, que tiembla.
- **Los productos**, del catálogo del 19 de noviembre de 2026, todos con existencia según
  a2: Panadol Multisint. x 1 Sobre (L 13.50), Vick x 1 Lata (24), Kleenex Bolsillo x 1 (14),
  Te Manzanilla Bolsa x 20 (60) y Suero Ancal. Coco x 1 Sobre (6). Todo junto, L 117.50:
  sale escrito en la tarjeta final, la voz no lo dice. Ninguno de receta ni controlado
  (`musica.test.mjs` lo exige, con `NO_EN_VITRINA`), y **no dice qué cura qué**: solo qué
  se compró para cada uno. El suero va sin su foto propia: con la foto, la etiqueta tapaba
  la placa.
- Al final, la lista con los precios, el 3282-8249 y "te lo llevamos a domicilio" (no
  promete costo ni tiempo), y la pregunta con los números del 1 al 5.
- **La voz es de prueba**, igual que en los otros. **No se oyó**: se armó midiendo
  (-13,1 LUFS) y se revisó en cuadros. **No sumarle música en la app.**

### Texto para publicar

```
¿Cuántos cayeron en tu casa con este frío? 🤧 Contá y comentá el número 👇 (el perro no cuenta 🐶)

📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/para/gripe-y-alergia

#Tegucigalpa #Honduras #Gripe #Farmacia
```

### Cómo se rehace

```bash
cd frio
node voz.mjs
node --test musica.test.mjs
node video.mjs
```

Si cambia un precio, `npm run catalogo` en la raíz, se corrigen `precio` y la frase de ese
producto en `guion.mjs` (el precio va escrito en palabras) y se vuelve a correr todo.
`node video.mjs karla 0,185,600 6 270` deja en `cuadros/hoja.jpg` esos cuadros. La versión
liviana se saca como la de `buscados/`.

## "¿Cuánto cuesta?", el catálogo con precios (`catalogo/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 30,5 s, solo la voz de Karla. Pedido del
usuario el 17 de noviembre de 2026: "un video demostrando el catálogo, diciendo que ahora la
farmacia tiene su propio catálogo, que ahí puede cotizar precios y que se pueden hacer envíos
a domicilio". Es promoción directa porque así lo pidió. Lo del teléfono es el catálogo real,
grabado cuadro por cuadro como en "Ahora tenemos página web", pero ahora con el precio y
"Disponible" que el sitio muestra desde el 8 de noviembre.

| Archivo | Para qué |
|---|---|
| `catalogo/catalogo-karla.mp4` | El de calidad completa (7,5 MB) |
| `catalogo/catalogo-karla-ligero.mp4` | 2,8 MB, para el creador de Facebook desde Chrome |

### Lo que dice la voz

1. ¿Cuánto cuesta lo que necesitás? Ahora lo sabés sin salir de casa.
2. Farmacia San Karlos ya tiene su propio catálogo.
3. Cada producto, con su precio y si está disponible.
4. Buscá lo que necesitás, agregalo a tu lista y cotizá todo lo que querás.
5. Mandá tu lista por WhatsApp, ¡y te lo llevamos a domicilio!
6. A toda Tegucigalpa, y hasta San Pedro Sula. El enlace está en nuestro perfil.

### Lo que se ve

- **El cuadro 0 ya es el titular** ("¿Cuánto cuesta? Miralo en nuestro catálogo"), con el
  teléfono subiendo.
- El catálogo arriba, dos repisas con precio (Cosméticos y Vitaminas), la búsqueda
  "bloqueador" (con un "No disponible" a la vista) y el Nivea Sun 50+ agregado, la búsqueda
  "pedialyte" y la página del Pedialyte Uva con L 84.00, agregado desde ahí.
- El chat con el mensaje que arma el sitio y la respuesta de la farmacia, "¡Con gusto! ¿A qué
  dirección te lo llevamos?", dibujada en `escena.html` (no promete costo ni tiempo).
- El cierre: logo, el interior, la dirección del sitio, el WhatsApp y "A toda Tegucigalpa y a
  San Pedro Sula".

### Texto para publicar

```
¿Cuánto cuesta lo que necesitás? 💊 Ahora lo ves en nuestro catálogo: cada producto con su precio y si está disponible. Armá tu lista, mandala por WhatsApp y te lo llevamos a domicilio 🛵

📲 WhatsApp: 3282-8249 (preguntá el costo del envío)
🚚 A toda Tegucigalpa y a San Pedro Sula
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo

#Tegucigalpa #Honduras #Farmacia
```

### Al publicar

- **La voz es de prueba**, igual que en los otros (ver "Ahora tenemos página web").
- **Portada:** el primer cuadro, que ya es el titular.
- **No sumarle música en la app**: la que trae está sintetizada acá (-13,6 LUFS). **No se
  oyó**: se armó midiendo y se revisó en cuadros.
- Los precios son los del sitio el 17 de noviembre de 2026 (Nivea Sun L 300, Pedialyte L 84).
  Si cambian, se vuelve a capturar. Sin medicamentos de receta a la vista: la captura
  esconde "Lo más vendido" y las repisas de medicamentos.

### Cómo se rehace

```bash
cd catalogo
node voz.mjs
node capturar.mjs
node video.mjs
```

`capturar.mjs` graba el sitio en línea (con `?no-contar`) y `video.mjs` arma la imagen y la
pista con `musica.mjs`, que usa la mesa de `cinco-cosas/musica.mjs`. `node video.mjs
0,100,300 6 300` deja en `cuadros/hoja.jpg` esos cuadros. La versión liviana se saca como la
de `buscados/`.

## "La receta de mi abuela", storytime (`historia/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 47 s. Pedido del usuario el 16 de
noviembre de 2026: "una animación de una persona que cuenta una historia completa y que
tenga que ver con la farmacia". **La persona es un dibujo**, no alguien grabado: una
muchacha que cuenta a cámara, con la boca al ritmo de su voz (el volumen de cada cuadro,
medido en `tiempos.mjs`), parpadeos, cejas y cara según lo que cuenta, y un brazo que
muestra el ticket, el teléfono y el pulgar. Arriba, en una placa, se ve lo que cuenta.

| Archivo | Voces |
|---|---|
| `historia/historia.mp4` | La que cuenta: Karla. La abuela: Marta, más grave y más lenta. 15,4 MB |
| `historia/historia-ligero.mp4` | 7,6 MB: entra en el límite de 10 MB del creador de Facebook desde Chrome |

### La historia

1. La abuela la manda a comprar la receta ("¡Ya mismo, mija!")… "y casi no vuelvo".
2. En una "farmacia grande" (sin nombre) agarra el número 87; iban en el 12. Una hora
   después le toca, y no tienen lo de la receta.
3. Llama a la abuela: "¿Y por qué no fuiste donde San Karlos?"
4. "Lo busqué en su página: sí lo tenían… ¡y más barato que en la otra farmacia!" La
   placa muestra el buscador del sitio, el resultado con "Disponible" y dos etiquetas de
   precio, "La otra" (flecha arriba) y "San Karlos" (flecha abajo), **sin números**.
   Agregado el 16 de noviembre de 2026 a pedido del usuario, junto con sacar la genérica.
5. Frente a Banco de Occidente, en el Barrio Guanacaste. El señor la reconoce ("¿vos sos
   la nieta de doña Rosa?"), se lo da al momento y le explica cómo se toma, dos veces.
   Sale sin número y sin fila. La abuela: "¿Ves? Allá te conocen."
6. Ahora la abuela escribe por WhatsApp y se lo llevan a la casa. Tarjeta con el logo,
   la dirección y el 3282-8249, y la pregunta: "¿Y a vos, quién te manda a la farmacia?"

Lo que dice de la farmacia está en CLAUDE.md (el catálogo con disponibilidad, atendida por
su dueño, "si volvés, te reconocemos", explicar cómo se toma, WhatsApp y domicilio), salvo
**"más barato que en la otra farmacia"**, que lo pidió el usuario. Es la experiencia de la
protagonista contra la farmacia donde hizo la fila, que no se nombra, y no da cifras. Lo
respaldan las comparaciones de `diabetes/` y de Marketplace, pero no vale para cualquier
producto: no convertirlo en "más barato que todas" en el texto de la publicación. Sin
precios, sin nombrar medicamentos ni a otra farmacia. "Doña Rosa" y la fila son de la
historia.

### Al publicar

- **La voz es de prueba**, igual que en los otros. **No se oyó**: se armó midiendo
  (-13,2 LUFS) y se revisó en cuadros. **No sumarle música en la app.**
- **Portada:** el primer cuadro, que ya dice de qué se trata.

```
Mi abuela me mandó a comprar su receta… y casi no vuelvo 😅 ¿A vos quién te manda a la farmacia? Contanos 👇

📲 Pedí por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste

#Tegucigalpa #Honduras #Storytime #Farmacia
```

### Cómo se rehace

```bash
cd historia
node voz.mjs
node --test musica.test.mjs
node video.mjs
```

`node video.mjs 0,150,345 6 260` deja en `cuadros/hoja.jpg` esos cuadros. La versión liviana
se saca como la de `buscados/`.

## "¿Cuánto cuesta llenar la pañalera?", bebé (`bebe/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 29,8 s, solo la voz de Karla. Pedido del
usuario el 15 de noviembre de 2026: "un video de los precios de los productos para bebés, y
todo lo relacionado". Es `mas-de-200/` (la etiqueta cae con el precio real) con dos cosas
nuevas: arriba, **la cuenta de la pañalera** va sumando cada precio que cae, y el recibo final
termina en el total, que la voz dice ("novecientos noventa y seis") y que es la pregunta del
gancho. Los productos con foto propia la llevan dentro de su placa.

| Archivo | Para qué |
|---|---|
| `bebe/bebe-karla.mp4` | El de calidad completa (17 MB) |
| `bebe/bebe-karla-ligero.mp4` | 7 MB: entra en el límite de 10 MB del creador de Facebook desde Chrome |

- **Los siete**, del catálogo del 15 de noviembre de 2026, todos con existencia según a2:
  Nestógeno 1 de 400 g (324, con foto), Pañal Niño "P" x 14 (50), Toallitas Huggies x 80
  (94), Pedialyte Manzana 500 ml (84, con foto), Gerber Paso 2 Manzana (22, con foto),
  Desitin Crema 57 g (328, con foto) y Johnson's Aceite 100 ml (94). Total: L 996. El de 900 g
  de Nestógeno ya salió en `mas-de-200/`: acá va el de 400.
- **No compara** con ninguna cadena (no hay comparación con respaldo, como en `diabetes/`).
- **Los precios cambian**: el video dice la fecha. Para rehacerlo, `npm run catalogo` en la
  raíz, se corrigen `PRODUCTOS` y la frase `i-total` de `guion.mjs` (el total va escrito en
  palabras), y `node --test musica.test.mjs` exige precio, existencia, foto y que el total
  dicho sea la suma.
- `tiempos.mjs` ya no supone seis productos (cuenta con `PRODUCTOS.length`), y devuelve
  `totalDicho`, el momento de "novecientos", donde salta la fila del total.
- **La voz es de prueba**, igual que en los otros. **No se oyó**: se armó midiendo y se revisó
  en cuadros.

### Texto para publicar

```
¿Cuánto creés que cuesta llenar la pañalera? 🍼 Leche, pañales, toallitas, suero, papilla, crema y aceite, con su precio de hoy. ¿Le atinaste? Contanos 👇

📲 Preguntá si hay por WhatsApp: 3282-8249
🛵 Te lo llevamos a domicilio en Tegucigalpa
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app/catalogo/cuidado-del-bebe

#Tegucigalpa #Honduras #Bebé #Farmacia
```

### Cómo se rehace

```bash
cd bebe
node voz.mjs
node --test musica.test.mjs
node video.mjs
```

## "¿Cuánto creés que cuesta el Forxiga?", diabetes (`diabetes/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 38,3 s, solo la voz de Karla. Pedido del
usuario el 14 de noviembre de 2026: "los medicamentos caros que ofrecemos para la diabetes,
más baratos que la competencia; si uno no es tan caro pero es famoso, mencionalo". Es
`mas-de-200/` con una diferencia: **acá sí se compara**, porque esta vez hay respaldo.

| Archivo | Para qué |
|---|---|
| `diabetes/diabetes-karla.mp4` | El de calidad completa (21 MB) |
| `diabetes/diabetes-karla-ligero.mp4` | 8,7 MB: entra en el límite de 10 MB del creador de Facebook desde Chrome |
| `diabetes/comparacion.json` | El respaldo: cada precio de la otra farmacia, con su dirección y la fecha |

- **La comparación**: el precio que Punto Farma publicaba el 14 de noviembre de 2026 en
  la ficha de cada producto (el `Offer.price` del JSON-LD), **misma presentación**, contra
  el nuestro de a2 del mismo día. El video no nombra a la cadena: dice "otra farmacia", y
  el aviso de abajo dice que es un precio publicado y la fecha.
- **No todo es más barato acá.** Jardianz 25 (2,038 contra 1,961.09), Diamicron MR 60 x 60
  (1,530 contra 1,418.09) e Insulex N (326 contra 302.89) son más caros en la farmacia y
  **quedaron afuera**. Entraron Forxiga 10 (ahorrás L 362), Adiaplex 10 (182), Glisulin XR
  750 (129), Metformina Denk 1000 (54) y 850 (112), y Glicemet 5/1000 (39). La metformina
  va por famosa, como pidió el usuario.
- **Vence rápido**: los precios de la otra cadena cambian (su ficha dice válido hasta el
  15 de noviembre). Publicarlo en esos días; para rehacerlo, se vuelven a leer sus precios,
  se actualiza `comparacion.json` y `PRODUCTOS`, y `node --test musica.test.mjs` exige que
  cada uno siga más barato, con existencia y con el precio del catálogo.
- Son medicamentos de receta: el aviso lo dice. **Como anuncio pagado, Meta restringe los
  medicamentos de receta**: este va como publicación, no para promocionar.
- **La voz es de prueba**, igual que en los otros. **No se oyó**: se armó midiendo y se
  revisó en cuadros.

### Texto para publicar

```
¿Cuánto creés que cuesta el Forxiga? 🤔 Mismo medicamento, misma caja, menos lempiras. Comparado con el precio publicado por otra farmacia el 14 de noviembre. ¿Cuál te sorprendió? 👇

📲 Preguntá si hay por WhatsApp: 3282-8249 (con tu receta)
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app

#Tegucigalpa #Honduras #Diabetes #Farmacia
```

### Cómo se rehace

```bash
cd diabetes
node voz.mjs
node --test musica.test.mjs
node video.mjs
```

## "¿Hasta dónde llega tu pedido?" (`envios/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 22,5 s, solo la voz de Karla. Pedido del
usuario el 13 de noviembre de 2026: "un reel diciendo algo como que nosotros realizamos
envíos en toda Tegucigalpa y también hacia SPS". **Que se envía a San Pedro Sula es un dato
nuevo de ese día**; el costo, el tiempo y cómo viaja no se pasaron, así que el video no
los dice y la tarjeta final pide preguntarlos.

| Archivo | Para qué |
|---|---|
| `envios/envios-karla.mp4` | El de calidad completa (10 MB) |
| `envios/envios-karla-ligero.mp4` | 4 MB: entra en el límite de 10 MB del creador de Facebook desde Chrome |

### Lo que dice la voz

1. ¿Hasta dónde llega tu pedido?
2. ¿A la Kennedy? ¿A Comayagüela? ¿A Las Colinas? ¿Al Hatillo?
3. Sí, a toda Tegucigalpa.
4. ¿Y más lejos?
5. ¡Hasta San Pedro Sula!
6. Pedilo por WhatsApp: tres dos ocho dos, ocho dos cuatro nueve.
7. ¿Desde dónde nos pedís? Contanos.

### Para que se queden

- **El cuadro 0 ya es el titular** ("¿Hasta DÓNDE llega tu pedido?") sobre la ciudad
  dibujada, con la farmacia en el medio y cuatro "?" que laten donde van a caer las
  colonias: se queda para ver cuáles son.
- **Cada colonia**: sale la ruta amarilla desde la farmacia, la bolsa viaja y cae el pin
  con su nombre y su nota. En "toda" la ciudad se llena de puntos y cae el sello "Toda
  Tegucigalpa".
- **"¿Y más lejos?"**: la música se calla y la ciudad se achica hasta ser un punto en el
  mapa de Honduras. En "Hasta" vuelve la base, la bolsa sale por la carretera, pasa los
  letreros de Comayagua y Siguatepeque con un redoble que se acelera y llega a San Pedro
  Sula con coro y confeti.
- **El número sale dígito por dígito** con la melodía de `domicilio/` (`NOTA_DIGITO`) y
  vuelve a sonar solo en la tarjeta final.
- **Termina en una pregunta que se contesta con una colonia o una ciudad.**

El mapa es un dibujo simplificado del contorno (unos 36 puntos), con la carretera por
Comayagua, Siguatepeque y el lago de Yojoa, no un mapa exacto. Las colonias también van
en posiciones aproximadas.

### Texto para publicar

```
¿Hasta dónde llega tu pedido? 🛍️ A toda Tegucigalpa… ¡y hasta San Pedro Sula! ¿Desde dónde nos pedís? Contanos 👇

📲 Pedilo por WhatsApp: 3282-8249 (preguntá el costo del envío)
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app

#Tegucigalpa #SanPedroSula #Honduras #Farmacia
```

### Al publicar

- **La voz es de prueba**, igual que en los otros (ver "Ahora tenemos página web").
- **Portada:** el primer cuadro, que ya es el titular.
- **No sumarle música en la app**: la que trae está sintetizada acá (-13,2 LUFS). **No se
  oyó**: se armó midiendo y se revisó en cuadros.
- Sin precios ni medicamentos. No promete tiempo de entrega ni costo.

### Cómo se rehace

```bash
cd envios
node voz.mjs
node --test musica.test.mjs
node video.mjs karla
```

`video.mjs karla 0,100,300 6 270` deja en `cuadros/hoja.jpg` esos cuadros. La versión
liviana se saca como la de `buscados/`. `musica.test.mjs` comprueba que el número sea el
de `negocio.js` y que los tiempos cierren.

## "Lo que más buscan en Google" (`buscados/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 28,3 s, solo la voz de Karla. Pedido del
usuario el 13 de noviembre de 2026: "un tiktok que ayude a levantar los clics de la
farmacia y las posiciones"; se sube a Facebook. Es una cuenta regresiva de cinco productos
que la gente de verdad busca en Google y le llegan a la página (Search Console, 28 días
hasta el 10 de noviembre; el orden entre los cinco es el de sus impresiones): Sal inglesa,
Creolina, Naftalina, Tartarosal y, de número uno, Kemicol Shampoo, con su foto propia.

**Para qué sirve contra Google**: un video no sube la posición de una página. Lo que sí
puede hacer es que la gente busque "San Karlos" junto con un producto: esa búsqueda encuentra
la página de la farmacia arriba (el título de cada producto lleva el nombre) y cada clic
cuenta. Por eso el remate es el truco "Buscalo con San Karlos y te sale el precio", con el
resultado de verdad de la página de Kemicol (`RESULTADO` en `guion.mjs` lo arma con
`FICHAS.tituloProducto` y `descripcionProducto`, las mismas del sitio). Cuánto se le parece a
lo que muestra Google lo decide Google; no se buscó para comprobarlo (la regla de no buscar
la farmacia en Google).

| Archivo | Para qué |
|---|---|
| `buscados/buscados-karla.mp4` | El de calidad completa (15 MB) |
| `buscados/buscados-karla-ligero.mp4` | 6,5 MB: entra en el límite de 10 MB del creador de Facebook desde Chrome |

### Lo que dice la voz

1. Esto es lo que más buscan en Google de nuestra farmacia.
2. Número cinco: sal inglesa, la de la abuela.
3. Cuatro: creolina, porque el sábado se limpia.
4. Tres: naftalina, para el ropero de tu mamá.
5. Dos: Tartarosal, a cinco lempiras.
6. ¿Y el número uno? ¿Adivinás?
7. ¡Kemicol Shampoo! El más buscado.
8. ¿Buscás algo? Ponelo en Google con San Karlos y te sale el precio.
9. ¿Qué buscaste vos? Contanos.

### Para que se queden

- **El cuadro 0 ya es el titular** ("Lo que MÁS buscan en Google", "de nuestra farmacia"),
  la barra de búsqueda con el cursor y la escalera de cinco casilleros, con el #1 en "?".
- **La barra escribe cada producto** letra por letra, con su tecla, antes de que salga: se
  puede adivinar. El número uno se escribe durante el redoble, con la música callada.
- **Cada puesto tiene su chiste** en su palabra: el sello "Aprobado por la abuela", el
  "Sábado de limpieza" con burbujas, las polillas que se van, la lluvia de monedas y la
  corona con confeti.
- **Termina en una pregunta** ("¿Qué buscaste vos?") y en la tarjeta "Buscá en Google: San
  Karlos + lo que necesitás", con el WhatsApp.

### La música

Los instrumentos y la mezcla de `cinco-cosas/musica.mjs`; el coro y el pop de `cartera/`.
Base de 120 pulsos (la menor, fa, do, sol); cada puesto sube un escalón (`NOTA_PUESTO`);
antes del número uno la base se calla y queda una tarola que se acelera. -13,1 LUFS. **No
se oyó**: se armó midiendo.

### Texto para publicar

```
Lo que más buscan en Google de nuestra farmacia 🔎 ¿Adivinaste el #1? 👇

💡 Truco: buscá en Google "San Karlos" + lo que necesitás y te sale el precio.
📲 WhatsApp: 3282-8249
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app

#Tegucigalpa #Honduras #Farmacia
```

### Al publicar

- **La voz es de prueba**, igual que en los otros (ver "Ahora tenemos página web").
- **Portada:** el primer cuadro, que ya es el titular.
- **No sumarle música en la app**: la que trae está sintetizada acá.
- Sin medicamentos de receta y sin decir para qué sirve ninguno. Los precios son los de a2
  al 13 de noviembre (`node --test musica.test.mjs` los compara con el catálogo) y el video
  lo dice. Con un precio nuevo, se corrige `PRODUCTOS` y se rehace.
- Los empaques de Sal inglesa, Creolina, Naftalina y Tartarosal son dibujos sin marca; el de
  Kemicol es la foto propia del sitio.

### Cómo se rehace

```bash
cd buscados
node voz.mjs
node --test musica.test.mjs
node video.mjs karla
```

`video.mjs karla 0,100,300 5 216` deja en `cuadros/hoja.jpg` esos cuadros. La versión
liviana: `ffmpeg -i buscados-karla.mp4 -c:v libx264 -preset slow -crf 27 -c:a aac -b:a 128k
-movflags +faststart buscados-karla-ligero.mp4` (el ffmpeg de `ffmpeg-static`).

## "¿Cuánto creés?" con productos de más de L 200 (`mas-de-200/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 28,8 s, solo la voz de Karla. Pedido del
usuario el 11 de noviembre de 2026: "productos de más de 200 lps, famosos y más baratos que
la competencia". Es `precios/` (misma escena: "¿cuánto creés?" y la etiqueta cae con el
precio real) con otros seis productos: Nestógeno 1 de 900 g (692), Corega 40 g (210), Nivea
Crema 400 ml (274), Enterogermina x 10 (480), Abrilar jarabe 100 ml (398) y Umbrella Crema
FPS 50 (790). Salen del catálogo del 11 de noviembre: con existencia según a2, sin
medicamentos de receta ni controlados, y marcas que todo el mundo reconoce.

- **Lo de "más baratos que la competencia" no se dice**, igual que en `precios/`: no hay un
  solo dato propio que lo respalde (nadie comparó precios) y Google lo prohíbe en el perfil.
  Los precios solos hacen el efecto. Si algún día se compara con respaldo (precios de otra
  cadena sacados el mismo día, producto por producto), se puede decir "mirá la diferencia"
  con esa captura a mano; hasta entonces, no.
- **Los precios cambian**: el video dice "Precios del 11 de noviembre de 2026. Preguntá si
  hay por WhatsApp" y la tarjeta final repite la fecha. Con un precio nuevo o un producto
  agotado, se edita `PRODUCTOS` en `guion.mjs`, se corre `node --test musica.test.mjs` (que
  compara cada precio y la existencia con `src/data/catalogo-productos.js`) y se rehace.
- **Al copiar `precios/` se corrigió un error de capas**: los fondos llevaban `z-index`
  creciente y del cuarto producto en adelante tapaban la placa y la etiqueta, y el último
  tapaba el recibo final. Ahora todos van en 1 y manda el orden del DOM. `precios/escena.html`
  conserva el error: si se vuelve a usar, corregirlo igual.
- Los subtítulos se parten en renglones de 20 letras o menos: más largos se salen de la
  pantalla (86 px, sin cortar).
- **La voz es de prueba**, igual que en los otros (ver "Ahora tenemos página web"). **No se
  oyó**: se armó midiendo y se revisó en cuadros.

### Texto para publicar

```
¿Cuánto creés que cuesta? 🤔 Seis productos que todos conocen, con su precio de hoy. ¿Cuál te sorprendió? Contanos 👇

📲 Preguntá si hay por WhatsApp: 3282-8249
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app

#Tegucigalpa #Honduras #Farmacia
```

### Cómo se rehace

```bash
cd mas-de-200
node voz.mjs
node --test musica.test.mjs
node video.mjs
```

`video.mjs karla 0,100,200 6 270` deja en `cuadros/hoja.jpg` esos cuadros.

## "Mi mamá de la nada:" (`cantaleta/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 20,2 s. Una comedia con la promoción
adentro del chiste: el usuario contó el 6 de noviembre de 2026 que los videos con más
visualizaciones son los que no promocionan la farmacia directo, y pasó como inspiración
un TikTok de ese formato ("Mi mamá de la nada:": una mamá que, lavando una olla, le
canta su cantaleta a la casa, "en esta casa nadie ayuda… pa' comer sí son buenos,
flojos"). **No usa nada del original**, ni imagen ni sonido: el formato y las frases de
cantaleta, que son de cualquier mamá. Es el primero con historia y diálogo; los
anteriores son listas.

| Archivo | Voces |
|---|---|
| `cantaleta/cantaleta.mp4` | La mamá: Karla (Honduras). La hija: Marta (Guatemala) con el tono más arriba. Las dos de mujer. 9,8 MB: entra en el límite de 10 MB de la carga de archivos de Chrome |

### La historia

1. **La cantaleta, en cumbia.** La mamá (sus guantes de lavar trastes: sin personas)
   agarra el cucharón de micrófono y canta "En esta casa nadie ayuda" dos veces, "Si yo
   no lo hago, nadie lo hace" y "Pa' comer sí son buenos… ¡flojos!", en karaoke, con la
   pelotita saltando de palabra en palabra. Se apaga la cocina y gira la luz; los platos
   sucios caen en la pila; la lista de la semana se llena de ✓ de la mamá y ✗ de los
   demás; los platos servidos se vacían de un solo; en "¡flojos!", el sello.
2. **El disco frena.** Silencio, gotea la llave y la hija, desde la puerta: "Ma… me duele
   la cabeza." (Por qué le duele no se dice.)
3. **"¡Pues andá a la farmacia!"** Y vuela la chancla.
4. **"¿Y si mejor les escribo… y me lo traen?"** El teléfono: el chat con Farmacia San
   Karlos, "¿me traen algo?", "¡Claro! Ya va en camino", y suena el timbre.
5. **"Por fin, alguien que ayuda."** La bolsa sube con aureola y coro, vuelve la cumbia,
   y la tarjeta final: "Te lo llevamos a domicilio", el 3282-8249 y "¿La tuya también
   canta?".

La promoción es el remate: lo único que ayuda en esa casa es pedir por WhatsApp y que lo
lleven. La farmacia se nombra recién en el chat.

### Para que se queden

- **El cuadro 0 ya es el formato que todos reconocen**: "Mi mamá de la nada:" arriba,
  la mamá lavando y "En esta casa" abajo. La voz arranca en el cuadro 0; a los 0,2 s el
  cucharón ya es micrófono y a los 0,4 s se prende el escenario.
- **Pasa algo cada medio segundo**: un plato por palabra, las notas que salen del
  cucharón en cada pulso, la pelotita, el ✓ por semicorchea.
- **Cambia de tono a los 9 s**, que es cuando una cantaleta ya se entendió: el frenazo,
  el silencio y el diálogo.
- **Termina en una pregunta que se contesta etiquetando a la mamá.**

### La música

Una cumbia en la menor a 120 pulsos (`musica.mjs`): guacharaca (ruido que rasca a 70
golpecitos por segundo), bajo en el 1 y el 3, tumbadora en el "y" del 2 y del 4 y un
acordeón (dos lengüetas apenas desafinadas) que marca a contratiempo y le contesta a la
mamá entre vuelta y vuelta. Cada vuelta de la cantaleta cae con su sílaba fuerte en el
primer tiempo, el "ayuda" rebota en un eco, "nadie lo hace" tiene trombón triste, y el
acordeón sube cromático a "¡flojos!". Frena con el disco (`frena` de `cartera/`) y
vuelve en do mayor, con coro, en "alguien que ayuda". La mezcla es `mesa()` de
`cinco-cosas/` y queda en -13,3 LUFS. **No se oyó**: se armó midiendo.

### Las voces

- **El tono va en porcentaje.** Medido el 6 de noviembre de 2026: el servicio no toma
  "+2st" como dos semitonos (subió 5,5) y a ese tono whisper ya no entendía "nadie". Con
  porcentajes, la mamá sube un poco en cada vuelta (como cuando se va enojando) y grita
  en "¡Pues andá a la farmacia!".
- Las nueve frases se pasaron por whisper (el modelo "small", en un entorno de Python
  aparte, no es dependencia del proyecto) y las entendió todas.
- **Son voces de prueba**, igual que en los otros (ver "Ahora tenemos página web").

### Texto para publicar

```
Mi mamá de la nada 😂🎶 ¿La tuya también canta? Etiquetala 👇

🛵 Te lo llevamos a domicilio: pedí por WhatsApp al 3282-8249
📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
👉 farmacia-san-karlos.vercel.app

#Tegucigalpa #Honduras #Farmacia
```

### Al publicar

- **Portada:** el primer cuadro, que ya es el formato del meme.
- **No sumarle música en la app**: la que trae está sintetizada acá.
- Sin precios y sin nombrar medicamentos: la hija pide "algo" para el dolor de cabeza.
  "Ya va en camino" es el chiste; la tarjeta dice "Preguntá por la cobertura en tu zona",
  como el sitio.
- El fondo del final es `public/img/interior.jpg`, la foto del local; el logo del chat es
  `public/favicon.svg`.

### Cómo se rehace

Usa las dependencias de `redes/reels/`, la mezcla de `cinco-cosas/musica.mjs` y los
efectos de `cartera/musica.mjs`:

```bash
cd cantaleta
node voz.mjs
node --test musica.test.mjs
node video.mjs
```

`video.mjs 0,90,300 6 270` deja en `cuadros/hoja.jpg` esos cuadros, con lo que tapa la app
marcado en rojo, y `video.mjs --solo-sonido` rehace el sonido sobre la imagen ya hecha.

## "Señales de que ya sos adulto" (`adulto/`)

Vertical, 1080 × 1920, 30 cuadros por segundo, 21,4 s, solo la voz de Karla. El usuario
pidió el 5 de noviembre de 2026 uno **gracioso** (la cartera funcionó por eso) que sin
dejar de ser divertido traiga clientes. Es un meme que todos reconocen, y cada señal es
algo que vende la farmacia (`PRODUCTOS` en `guion.mjs`, que `musica.test.mjs` busca en el
catálogo). La última señal remata en algo verdadero del negocio: **abren el domingo**.

| Archivo | Voz |
|---|---|
| `adulto/adulto-karla.mp4` | Karla (Honduras), un 20 % más rápida. 9,98 MB: entra justo en el límite de 10 MB del creador de Facebook |

### Lo que dice la voz

1. Señales de que ya sos adulto.
2. Tenés pastillero… y lo usás.
3. Te emocionás con vitaminas nuevas.
4. Una crema para la cara, otra para las manos y otra para los pies.
5. Después de los nacatamales, Alka Seltzer de postre.
6. Y tu paseo del domingo… es la farmacia.
7. Por eso en San Karlos abrimos el domingo, de ocho a dos.
8. Etiquetá al más adulto que conocés.

### Para que se queden

- **El cuadro 0 ya es el titular**, el medidor de "Nivel adulto" en 0 % y "¿Cuántas te
  pasan a vos?". En "adulto" el medidor amaga, sale "¿seguro?" y vuelve a cero.
- **El medidor sube 20 % en el remate de cada señal** (usás, nuevas, pies, postre,
  farmacia), con un arpegio cada vez más arriba: se espera el remate para verlo subir.
- **Cada señal tiene su gag**: las siete tapas del pastillero se abren en escala y salta
  una pastilla de cada una; el frasco salta con corazones; caen tres tarros (cara, manos,
  pies); seis nacatamales y la pastilla que cae al vaso y burbujea; el plan del domingo
  tacha "Playa" y "Cine" con un redoble y en "farmacia" se marca, se llena el medidor y cae
  el sello "Adulto certificado".
- **Termina pidiendo etiquetar** a alguien, no un número: cada etiqueta le muestra el
  reel a otra persona. El horario del domingo queda en pantalla hasta el final.

### Texto para publicar

```
Señales de que ya sos adulto 😅 ¿Cuántas te pasan? Etiquetá al más adulto que conocés 👇

📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
🕗 Domingo abrimos de 8:00 a.m. a 2:00 p.m.
📲 WhatsApp: 3282-8249
👉 farmacia-san-karlos.vercel.app

#Tegucigalpa #Honduras #Farmacia
```

### Al publicar

- **La voz es de prueba**, igual que en los otros (ver "Ahora tenemos página web").
- **Portada:** el primer cuadro, que ya es el titular.
- **No sumarle música en la app**: la que trae está sintetizada acá.
- Los dibujos no llevan marcas. El Alka-Seltzer se nombra (`AlkaSeltzer x 1 Tab. Uni.`,
  de venta libre) sin decir para qué sirve. Sin precios ni medicamentos con receta.
- El fondo del final es `public/img/interior.jpg`, la foto del local.

### Cómo se rehace

Usa las dependencias de `redes/reels/`, los instrumentos de `cinco-cosas/musica.mjs` y los
efectos de `cartera/musica.mjs` (se exportaron para esto: si se tocan, este también cambia).

```bash
cd adulto
node voz.mjs
node --test musica.test.mjs
node video.mjs
```

`musica.test.mjs` comprueba además que el horario del domingo sea el de `negocio.js`.

## "La cartera de tu mamá" (`cartera/`)

Vertical, 1080 × 1920, 30 cuadros por segundo. Todo animado, sin personas. Es el primero
con la **promoción implícita** (pedido del usuario el 4 de noviembre de 2026: "que te
pongas a hablar de cosas y que de ahí vayan saliendo cosas que ofrece la farmacia"). No
habla de la farmacia sino de la cartera de mamá. Lo que sale de la cartera es lo que
vende la farmacia: cada cosa está en el catálogo (`PRODUCTOS` en `guion.mjs`, y
`musica.test.mjs` comprueba que exista y que no figure como agotada). La farmacia
aparece recién al final, como "la de verdad".

| Archivo | Voz |
|---|---|
| `cartera/cartera-karla.mp4` | Karla (Honduras), 23,3 s, un 22 % más rápida. Solo voz de mujer: lo pidió el usuario |

### Lo que dice la voz

1. La cartera de tu mamá es una farmacia.
2. Alcohol, por si tocaste algo.
3. Curitas, por si te raspás.
4. Toallitas, para limpiarte la cara aunque tengás treinta años.
5. Crema, porque ¡mirá esas manos!
6. Bloqueador, porque el sol de Tegus no perdona.
7. Y lo que nunca falta… ¡el Vaporú!
8. Y si algo se le acaba, viene a la de verdad.
9. ¿Cuántas carga la de tu mamá?

### Para que se queden después del segundo 3

Lo que contó el usuario el 4 de noviembre de 2026: "tengo muchas vistas, pero pocas
personas que se quedan después de los 3 primeros segundos". Por eso:

- **El cuadro 0 ya es el titular entero** y la cartera llena, sin saludo ni marca. La
  palabra que remata ("farmacia.") va sola en el renglón más grande.
- **Antes del segundo 2 pasan tres cosas**: la cartera salta en "cartera" (0,13 s), la
  tapa verde del Vaporú se asoma en "mamá" (0,75 s) y en "farmacia" el broche se da
  vuelta y es una cruz (1,4 s). En el 2,0 sale volando lo primero y entra la música entera.
- **Seis casilleros arriba** que se van llenando, con "Contá cuántas carga la tuya": se
  ve cuánto falta y se cuenta junto con el video. El sexto es dorado y queda vacío hasta
  el final.
- **La tapa verde que se asoma desde el principio es el Vaporú**: quien la reconoce se
  queda a ver si sale. Sale última, con redoble, noche y coro.
- **Algo pasa cada medio segundo como mucho**: cada cosa trae su color de fondo (entra
  en círculo desde la cartera), su ruido y su gesto (el spray, "¡ay!", la toallita, "30",
  la tapa de la crema, el sol).
- **Termina en una pregunta que se contesta con un número** ("Comentá el número"): es el
  comentario más fácil de dejar.

Al mirar cómo le fue, comparar la curva en el segundo 3 con el ~12 % del primero.

### La música

Los mismos instrumentos y la misma mezcla (`mesa()` de `cinco-cosas/musica.mjs`), con
otra vuelta de acordes (do, la menor, fa, sol) y otro motivo. Cada cosa sale con un "pop"
y una nota más arriba. Cada casillero tiene su nota (`NOTA_CASILLERO`), y la cuenta del
final las repite, una por casillero. Antes del Vaporú se cierra todo en un redoble, y en
la caída canta un coro (sierras por los formantes de una "a"). En "se le acaba" el disco
frena y la base vuelve en "viene". El mp4 queda en -13,4 LUFS. **No se oyó**: se armó
midiendo.

### Texto para publicar

```
¿Cuántas de estas carga la cartera de tu mamá? Comentá el número 👇 y etiquetala.

📍 Farmacia San Karlos, frente a Banco de Occidente, Barrio Guanacaste
📲 WhatsApp: 3282-8249
👉 farmacia-san-karlos.vercel.app

#Tegucigalpa #Honduras #Farmacia
```

### Al publicar

- **La voz es de prueba**, igual que en los otros (ver "Ahora tenemos página web").
- **Portada:** el primer cuadro, que ya es el titular.
- **No sumarle música en la app**: la que trae está sintetizada acá, sin derechos que
  reclamar.
- Lo que sale de la cartera son dibujos sin marca. El Vaporú se nombra (es de venta
  libre: `Vick Tarrito 50G.` en el catálogo) sin decir para qué sirve. Sin precios, sin
  medicamentos con receta y sin prometer que hay: "viene a la de verdad", no "lo tenemos".
- El fondo del final es `public/img/interior.jpg`, la foto del local.

### Cómo se rehace

Usa las dependencias de `redes/reels/`:

```bash
cd cartera
node voz.mjs
node --test musica.test.mjs
node video.mjs
```

- `guion.mjs`: las frases, la voz (`VOCES`, `VELOCIDAD`) y lo que sale de la cartera
  (`PRODUCTOS`).
- `tiempos.mjs`: cuándo pasa cada cosa, a partir de la voz y del compás (120 pulsos).
- `escena.html`: la animación. `musica.mjs`: lo que se toca.
- `video.mjs karla 0,60,480 6 270` deja en `cuadros/hoja.jpg` esos cuadros, con lo que
  tapa la app marcado en rojo.
- `musica.test.mjs` lee `src/data/catalogo-productos.js`, que escribe la compilación del
  sitio (`npm run catalogo` en la raíz).

## "¿No podés salir?" (`domicilio/`)

Vertical, 1080 × 1920, 30 cuadros por segundo. Todo animado, sin personas y sin nada
grabado, y solo del servicio a domicilio. La voz lee, sin cambiar una palabra, el texto
que pasó el usuario el 1 de noviembre de 2026. No reutiliza escenas de los otros dos.

| Archivo | Voz |
|---|---|
| `domicilio/domicilio-carlos.mp4` | Carlos (Honduras), 17 s |
| `domicilio/domicilio-karla.mp4` | Karla (Honduras), 19,5 s |

### La historia

Es una sola, sin cortes de tema, y empieza y termina en la misma puerta:

1. **La puerta trancada.** El gancho está entero en el cuadro 0, como en "5 cosas". En
   "no", "podés" y "salir" caen dos tablas y un candado, con un golpe cada uno.
2. **La cerradura se abre** y, por el ojo, se ve la farmacia de verdad (`interior.jpg`).
3. **La bolsa viaja.** Crece hasta tapar la pantalla y, cuando se achica, ya está en la
   ciudad, que es **el piso del local visto desde arriba**: cada baldosa es una manzana y
   las cintas blancas son las calles. En "Tegucigalpa" la cámara sube y las rutas salen de
   la farmacia a todos lados.
4. **El número, baldosa por baldosa.** Se ven los ocho huecos vacíos y cada dígito sale de
   su tecla cuando la voz lo dice. Después queda arriba, chico, hasta el final.
5. **Se empaca** sobre los estantes de verdad, un producto por palabra. Las cajas son
   inventadas, sin nombres.
6. **Toc, toc.** La misma puerta, y la música se corta. Saltan el candado y las tablas, la
   puerta se abre y afuera está la bolsa sobre el piso del local.
7. **La tarjeta final**, con el número otra vez. Es lo único que queda quieto para leer.

### La música

Usa los instrumentos y la mezcla de `cinco-cosas/musica.mjs` (`mesa()`), con otra vuelta de
acordes y otro motivo. El gancho está en la menor y, al abrirse la cerradura, pasa a do
mayor: el cambio de ánimo se oye. **Cada dígito tiene su nota** (`NOTA_DIGITO`), así el
3282-8249 es una melodía: suena con la voz y vuelve sola en la tarjeta final, con cada
baldosa saltando en su nota. La idea es que el número se quede en la cabeza; si funciona,
se puede usar la misma en todos los videos. El mp4 de Carlos queda en -13,3 LUFS.

`node --test musica.test.mjs` comprueba que la voz diga el número correcto, que sea el
de `negocio.js` y que los tiempos cierren. **Lo que no comprueba es si gusta**: se armó
midiendo, sin oírla.

### Texto para publicar

```
¿Necesitás tus medicamentos pero no podés salir? 🏠💊 En Farmacia San Karlos te lo llevamos a domicilio en Tegucigalpa. Escribinos al WhatsApp 3282-8249 y nosotros nos encargamos del resto. ¡Cuidamos de vos, estés donde estés!

👉 farmacia-san-karlos.vercel.app
📍 Frente a Banco de Occidente, Barrio Guanacaste

#Tegucigalpa #Honduras #Farmacia
```

### Al publicar

- **La voz es de prueba**, igual que en los otros dos (ver abajo): antes de pagar anuncios,
  a Azure AI Speech o a una persona de verdad.
- **Portada:** el primer cuadro, que ya es el titular.
- **"Estés donde estés"** promete más que el sitio, que dice "consultanos por la cobertura
  en tu zona". Por eso la tarjeta final lleva "Preguntá por la cobertura en tu zona". Si la
  farmacia cubre toda la ciudad, se saca esa línea.
- Sin precios y sin medicamentos con receta nombrados. En los estantes de fondo se leen
  nombres de laboratorios y algunas cajas, como en las fotos del sitio. La foto de la
  fachada no va: salen personas.

### Cómo se rehace

Usa las dependencias de `redes/reels/`:

```bash
cd domicilio
node voz.mjs
node video.mjs
```

- `guion.mjs`: las frases y el número (`NUMERO`).
- `tiempos.mjs`: cuándo pasa cada cosa, a partir de la voz y del compás (120 pulsos). Las
  palabras se corren 80 ms (`SESGO`): el servicio de voz las marca antes de que suenen.
- `escena.html`: la animación. `musica.mjs`: lo que se toca.
- `video.mjs carlos` hace una sola voz, `video.mjs carlos --solo-sonido` rehace el sonido
  sobre la imagen ya hecha y `video.mjs carlos 0,90,300 6 270` deja en `cuadros/hoja.jpg`
  esos cuadros, con lo que tapa la app marcado en rojo.

## "5 cosas que no sabías" (`cinco-cosas/`)

Vertical, 1080 × 1920, 30 cuadros por segundo. Todo animado, sin personas y sin
nada grabado, y de otro tema que el primero: abre los domingos, domicilio,
genéricos, preguntar cómo tomar algo y los trámites (Rapibac, corresponsal de Banco
de Occidente, recargas). No usa las capturas del sitio.

| Archivo | Voz |
|---|---|
| `cinco-cosas/cinco-cosas-carlos.mp4` | Carlos (Honduras), 26 s |
| `cinco-cosas/cinco-cosas-karla.mp4` | Karla (Honduras), 29 s |

### Por qué arranca así

Lo que dio Facebook del primer reel al 31 de octubre de 2026: 17 reproducciones de
3 segundos, 5:30 de tiempo total, 9 % de promedio (unos 1,7 s de 18,5) y 0,5 % de
visualización total. La curva queda en la mitad en el segundo 1, en ~17 % en el 2,
en ~12 % en el 3 y en ~1 % al final. Son pocas reproducciones, pero la forma es
clara: **se pierde en los primeros dos segundos**, no en el medio ni por el largo.
Abría con "¡Hola, ahora en Farmacia San Karlos…" y un teléfono subiendo. Por eso acá:

- **El gancho está entero en el cuadro 0**, grande y legible sin sonido ("5 cosas que
  NO sabías de esta farmacia"), y la voz arranca en el primer cuadro. Sin saludo y
  sin marca: "Farmacia San Karlos" recién se dice al final.
- **El fondo cambia con las palabras**, sobre los estantes de verdad, mientras el
  titular se lee quieto.
- **Cinco casilleros arriba**, que se van marcando: se ve cuánto falta. El quinto es
  un "?" desde el principio ("la última no te la imaginás"), y se abre en la caída.
- **Algo pasa cada medio segundo como mucho**: cada palabra se marca en los
  subtítulos, y la escena cambia entera con una ola de baldosas.
- **Termina en una pregunta** ("¿Cuál no sabías?"), para que comenten.

Al mirar cómo le fue, comparar la curva en el segundo 3 con ese ~12 %.

### La música

La sintetiza `musica.mjs`, sin archivos de terceros: no hay licencia que pedir ni
puede venir un reclamo de derechos. **No sumarle otra en la app.** Sigue a la imagen:
arranca entera en el cuadro 0, se vacía en "la última", cada cosa suma capas, redobla
antes de la quinta, cae justo en "¡hacer tus trámites!" y se corta en "¿Cuál no
sabías?". Las hojas del calendario, los globos y los renglones del recibo tocan notas
de la escala, y baja sola cuando habla la voz. El mp4 de Carlos queda en -13,5 LUFS.

`node --test musica.test.mjs` comprueba la afinación y que los tiempos cierren. **Lo
que no comprueba es si gusta**: se armó midiendo, sin oírla. Para cambiarla, los
niveles y el motivo están al principio de `armarSonido`.

### Texto para publicar

```
5 cosas que no sabías de Farmacia San Karlos. ¿Cuál no sabías? Contanos 👇

👉 farmacia-san-karlos.vercel.app
📍 Frente a Banco de Occidente, Barrio Guanacaste
📲 WhatsApp: 3282-8249

#Tegucigalpa #Honduras #Farmacia
```

### Al publicar

- **La voz es de prueba**, igual que en el primero (ver abajo): antes de pagar
  anuncios, a Azure AI Speech o a una persona de verdad.
- **Portada:** el primer cuadro, que ya es el titular.
- Sin precios y sin medicamentos con receta nombrados. Las cajas de "Genérico" y
  "Marca" son inventadas, y los estantes del fondo son los de las fotos del sitio.
  La foto de la fachada no va: salen personas.

### Cómo se rehace

Usa las dependencias de `redes/reels/`:

```bash
cd cinco-cosas
node voz.mjs
node video.mjs
```

- `guion.mjs`: las frases; las barras parten los subtítulos.
- `tiempos.mjs`: cuándo pasa cada cosa, a partir de la voz y del compás (120 pulsos):
  cambiar una frase mueve todo solo, imagen y música.
- `escena.html`: la animación. Se abre con los tiempos que le pasa `video.mjs`.
- `video.mjs carlos` hace una sola voz, `video.mjs carlos --solo-sonido` rehace el
  sonido sobre la imagen ya hecha y `video.mjs carlos 0,90,300 6 270` deja en
  `cuadros/hoja.jpg` esos cuadros, con lo que tapa la app marcado en rojo.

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
el video de Carlos y el texto de arriba, sin música. También lo subieron a Instagram
y a WhatsApp (contado el 31 de octubre). TikTok, no consta.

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
