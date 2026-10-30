// Convierte reel.html en el video, una versión por voz de guion.mjs.
//
//   node video.mjs                 todo: la imagen y el sonido
//   node video.mjs --solo-sonido   vuelve a mezclar el sonido sobre la imagen ya hecha
//   node video.mjs 0,90,300 6 300  no genera video: deja una hoja de contactos en
//                                  cuadros/hoja.jpg (esos cuadros, 6 por fila, de
//                                  300 px), con lo que tapa la app marcado en rojo
import puppeteer from 'puppeteer-core';
import ffmpeg from 'ffmpeg-static';
import { spawn, spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { GUION, VOCES } from './guion.mjs';

const ruta = (r) => fileURLToPath(new URL(r, import.meta.url));
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const salida = (voz) => ruta(`./pagina-web-${voz}.mp4`);
const FPS = 30;

const manifiesto = JSON.parse(await readFile(ruta('./captura/manifiesto.json'), 'utf8'));
const navegador = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--allow-file-access-from-files'], // la tipografía y las fotos se leen del disco
});
const pagina = await navegador.newPage();
await pagina.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
pagina.on('pageerror', (e) => { console.error('reel.html:', e.message); process.exitCode = 1; });
await pagina.goto(new URL('./reel.html', import.meta.url).href, { waitUntil: 'load' });
const total = await pagina.evaluate((m) => window.iniciar(m), manifiesto);
console.log(`${total} cuadros, ${(total / FPS).toFixed(1)} s`);

const pruebas = /^\d/.test(process.argv[2] ?? '') ? process.argv[2].split(',').map(Number) : null;
if (pruebas) {
  await mkdir(ruta('./cuadros/'), { recursive: true });
  const figuras = [];
  for (const n of pruebas) {
    await pagina.evaluate((n) => window.cuadro(n), n);
    const b64 = await pagina.screenshot({ type: 'jpeg', quality: 80, encoding: 'base64' });
    figuras.push(`<figure><img src="data:image/jpeg;base64,${b64}"><i class=a></i><i class=b></i><i class=c></i><figcaption>${n} · ${(n / FPS).toFixed(1)} s</figcaption></figure>`);
  }
  const hoja = await navegador.newPage();
  const columnas = Math.min(pruebas.length, Number(process.argv[3]) || 6);
  const ancho = Number(process.argv[4]) || 300;
  await hoja.setViewport({ width: columnas * ancho, height: 900 });
  await hoja.setContent(`<body style="margin:0;display:grid;grid-template-columns:repeat(${columnas},${ancho}px);font:15px Arial;background:#222;color:#fff">${figuras.join('')}<style>
    figure{margin:3px;position:relative}img{display:block;width:100%}
    i{position:absolute;left:0;right:0;background:rgba(255,0,0,.13)}
    .a{top:0;height:8.85%}.b{top:78.1%;height:21.9%}.c{left:87.96%;top:41.6%;height:36.5%}
    </style></body>`);
  await new Promise((r) => setTimeout(r, 400));
  await hoja.screenshot({ path: ruta('./cuadros/hoja.jpg'), type: 'jpeg', quality: 86, fullPage: true });
  await navegador.close();
  process.exit();
}

// ------------------------------------------------------------------ sonido
const HZ = 48000;
const EFECTOS = 0.55; // bajo la voz, y la música se elige en la app al publicar
const VOLUMEN_VOZ = 0.17; // promedio (RMS): cada voz o grabación queda igual de fuerte
const DESCANSO = 3; // cuadros mínimos entre dos frases

// Limitador suave: los picos se doblan por encima de .8 en vez de saturar.
const limitar = (v) => (Math.abs(v) <= 0.8 ? v : Math.sign(v) * (0.8 + 0.15 * Math.tanh((Math.abs(v) - 0.8) / 0.15)));

// Una frase del mp3, sin el silencio que trae adelante y atrás.
function leerFrase(voz, id) {
  const r = spawnSync(ffmpeg, ['-v', 'error', '-i', ruta(`./voz/${voz}/${id}.mp3`), '-f', 'f32le', '-ac', '1', '-ar', String(HZ), 'pipe:1'], { maxBuffer: 1e9 });
  if (r.status !== 0) throw new Error(`falta voz/${voz}/${id}.mp3 (npm run voz)`);
  const a = new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length));
  let i = 0;
  let j = a.length - 1;
  while (i < j && Math.abs(a[i]) < 0.01) i++;
  while (j > i && Math.abs(a[j]) < 0.01) j--;
  const margen = Math.round(HZ * 0.03);
  return a.slice(Math.max(0, i - margen), Math.min(a.length, j + margen));
}

// Efectos sintetizados acá, sin archivos de terceros: teclas, toques, el
// movimiento de la cámara y la campanita del mensaje.
function armarPista(voz) {
  const pista = new Float32Array(Math.ceil((total / FPS + 0.5) * HZ));
  let semilla = 7;
  const azar = () => { semilla = (semilla * 16807) % 2147483647; return semilla / 2147483647; };

  const sumar = (cuadro, dur, onda) => {
    const desde = Math.round((cuadro / FPS) * HZ);
    const n = Math.round(dur * HZ);
    for (let i = 0; i < n && desde + i < pista.length; i++) pista[desde + i] += onda(i / HZ, i / n) * EFECTOS;
  };
  const tecla = (f) => {
    const fuerza = 0.1 + azar() * 0.05;
    let previo = 0;
    sumar(f, 0.018, (t, p) => { const r = azar() * 2 - 1; const pasa = r - previo; previo = r; return pasa * fuerza * (1 - p) ** 3; });
  };
  const toque = (f) => sumar(f, 0.09, (t, p) => Math.sin(2 * Math.PI * (300 - 140 * p) * t) * 0.34 * (1 - p) ** 3);
  const agregado = (f) => sumar(f + 3, 0.12, (t, p) => Math.sin(2 * Math.PI * (660 + 330 * p) * t) * 0.2 * (1 - p) ** 2);
  const campana = (f) => [[0, 880], [0.1, 1175]].forEach(([d, hz]) => sumar(f + d * FPS, 0.5, (t, p) => Math.sin(2 * Math.PI * hz * t) * 0.15 * (1 - p) ** 4));
  const soplo = (f, dur, fuerza) => {
    let suave = 0;
    sumar(f, dur, (t, p) => { suave += 0.07 * ((azar() * 2 - 1) - suave); return suave * fuerza * Math.sin(Math.PI * p) ** 2; });
  };
  const acorde = (f) => [523.25, 659.25, 783.99].forEach((hz, i) => sumar(f + i * 2, 1.6, (t, p) => Math.sin(2 * Math.PI * hz * t) * 0.1 * (1 - p) ** 3));

  const m = manifiesto.marcas;
  soplo(0, 0.7, 0.9);
  soplo(m.catalogo - 6, 0.7, 0.9);
  manifiesto.teclas.forEach(tecla);
  for (const t of manifiesto.toques) {
    toque(t.f);
    if (t.tipo === 'agregar') agregado(t.f);
  }
  campana(m.enviar + 6);
  soplo(m.finChat, 0.6, 0.8);
  acorde(m.finChat + 10);

  const frases = GUION.map(({ id, cuadro }) => ({ id, cuadro: cuadro(m, manifiesto.toques), audio: leerFrase(voz, id) }));
  let energia = 0;
  let muestras = 0;
  for (const { audio } of frases) for (const v of audio) { energia += v * v; muestras++; }
  const ganancia = VOLUMEN_VOZ / Math.sqrt(energia / muestras);
  let finAnterior = 0;
  for (const { id, cuadro, audio } of frases) {
    // Si la frase anterior todavía no terminó, esta espera: cada voz dura distinto.
    const inicio = Math.max(cuadro, finAnterior + DESCANSO);
    const desde = Math.round((inicio / FPS) * HZ);
    audio.forEach((v, i) => { pista[desde + i] += v * ganancia; });
    finAnterior = inicio + Math.ceil((audio.length / HZ) * FPS);
    console.log(`  ${voz}/${id}: cuadros ${inicio} a ${finAnterior}${inicio > cuadro ? ` (corrida ${inicio - cuadro})` : ''}`);
  }
  if (finAnterior > total - 6) throw new Error(`${voz}: la voz termina en ${finAnterior} y el video en ${total}`);

  let limitadas = 0;
  pista.forEach((v, i) => { if (Math.abs(v) > 0.8) limitadas++; pista[i] = limitar(v); });
  console.log(`  ${voz}: ganancia ${ganancia.toFixed(2)}, ${((limitadas / pista.length) * 100).toFixed(2)} % de la pista pasa por el limitador`);

  const pcm = Buffer.alloc(44 + pista.length * 2);
  pcm.write('RIFF', 0); pcm.writeUInt32LE(36 + pista.length * 2, 4); pcm.write('WAVEfmt ', 8);
  pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20); pcm.writeUInt16LE(1, 22); pcm.writeUInt32LE(HZ, 24);
  pcm.writeUInt32LE(HZ * 2, 28); pcm.writeUInt16LE(2, 32); pcm.writeUInt16LE(16, 34);
  pcm.write('data', 36); pcm.writeUInt32LE(pista.length * 2, 40);
  pista.forEach((v, i) => pcm.writeInt16LE(Math.round(v * 32767), 44 + i * 2));
  return pcm;
}

// El sonido primero: si dos frases se pisan, se sabe antes de esperar la imagen.
const pistas = {};
for (const voz of Object.keys(VOCES)) {
  pistas[voz] = ruta(`./pista-${voz}.wav`);
  await writeFile(pistas[voz], armarPista(voz));
}

// -------------------------------------------------------------------- video
// La imagen es la misma en todas las versiones: cambiar la voz no la rehace.
const imagen = ruta('./imagen.mp4');
if (process.argv[2] !== '--solo-sonido') {
  const proceso = spawn(ffmpeg, [
    '-y', '-hide_banner', '-loglevel', 'warning',
    '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', 'pipe:0',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-r', String(FPS),
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    imagen,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const termino = new Promise((ok, mal) => proceso.on('close', (c) => (c === 0 ? ok() : mal(new Error(`ffmpeg salió con ${c}`)))));
  for (let n = 0; n < total; n++) {
    await pagina.evaluate((n) => window.cuadro(n), n);
    const png = await pagina.screenshot({ type: 'png' });
    if (!proceso.stdin.write(png)) await new Promise((r) => proceso.stdin.once('drain', r));
    if (n % 60 === 0) console.log(`cuadro ${n}/${total}`);
  }
  proceso.stdin.end();
  await termino;
}
for (const [voz, sonido] of Object.entries(pistas)) {
  const r = spawnSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'warning', '-i', imagen, '-i', sonido, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-ar', String(HZ), '-shortest', '-movflags', '+faststart', salida(voz)], { stdio: 'inherit' });
  if (r.status !== 0) throw new Error(`ffmpeg no pudo mezclar ${voz}`);
}
await navegador.close();
console.log(`listo: ${Object.keys(pistas).map(salida).join(', ')}`);
