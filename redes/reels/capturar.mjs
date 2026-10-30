// Graba el sitio real cuadro por cuadro, en un teléfono emulado, y deja en
// captura/ las imágenes y el manifiesto que usa reel.html. No es una grabación
// de pantalla en tiempo real: cada cuadro es una foto, así el desplazamiento
// sale parejo y la definición es la del teléfono (390 × 664, densidad 3).
import puppeteer from 'puppeteer-core';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const SITIO = 'https://farmacia-san-karlos.vercel.app';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SALIDA = fileURLToPath(new URL('./captura/', import.meta.url));

// Productos sin receta, con foto propia en la primera fila de resultados.
const BUSQUEDAS = [
  { texto: 'cerave', agregar: 'CeraVe Hydrating Cleanser 236ml', verResultados: 50 },
  { texto: 'gomitas', agregar: 'Gummi Kids Multivitaminico x 60 Gomitas', verResultados: 22 },
  { texto: 'omega', agregar: 'Omega 3 Bote x 100 Cap', verResultados: 18 },
];

// Regla de redes/facebook/LEEME.md: nada de medicamentos con receta a la vista.
// "Lo más vendido" y las repisas de medicamentos se esconden solo en esta
// captura; también las de antes de Cosméticos, para que esa sea la primera.
const SIN_MEDICAMENTOS = `.cat-vitrina,.cat-grupo:is(${['tableta', 'jarabe', 'crema', 'higiene', 'inyectable', 'gota', 'auxilio', 'bebe', 'sobre', 'spray', 'ovulo']
  .map((t) => `[data-tipo=${t}]`).join(',')}){display:none!important}`;

const POR_LETRA = 3;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

await rm(SALIDA, { recursive: true, force: true });
await mkdir(SALIDA, { recursive: true });

const navegador = await puppeteer.launch({ executablePath: CHROME, headless: true });
const pagina = await navegador.newPage();
await pagina.setViewport({ width: 390, height: 664, deviceScaleFactor: 3, isMobile: true, hasTouch: true });

const pantalla = [];
const teclas = [];
const toques = [];
const marcas = {};
let fotos = 0;

async function foto() {
  const nombre = `${String(++fotos).padStart(4, '0')}.jpg`;
  await pagina.screenshot({ path: SALIDA + nombre, type: 'jpeg', quality: 92 });
  return nombre;
}

async function sostener(cuadros) {
  const nombre = await foto();
  for (let i = 0; i < cuadros; i++) pantalla.push(nombre);
}

const irA = (y) => pagina.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y);

async function desplazar(desde, hasta, cuadros) {
  for (let i = 1; i <= cuadros; i++) {
    const t = i / cuadros;
    const curva = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
    await irA(Math.round(desde + (hasta - desde) * curva));
    await sostener(1);
  }
}

// Las fotos del sitio son perezosas: se espera a que estén antes de fotografiar.
const fotosListas = () => pagina.evaluate(async () => {
  const visibles = [...document.images].filter((i) => {
    const r = i.getBoundingClientRect();
    return r.width > 0 && r.bottom > 0 && r.top < innerHeight;
  });
  visibles.forEach((i) => { i.loading = 'eager'; });
  await Promise.all(visibles.map((i) => i.decode().catch(() => {})));
});

function marcarToque(rect, tipo) {
  toques.push({ f: pantalla.length, x: rect.x + rect.width / 2, y: rect.y + rect.height / 2, tipo });
}

// PORTADA: el sitio existe y es la farmacia de verdad.
await pagina.goto(`${SITIO}/?no-contar`, { waitUntil: 'networkidle2' });
await pagina.evaluate(() => { [...document.images].forEach((i) => { i.loading = 'eager'; }); });
await esperar(1000);

const botonCatalogo = () => {
  const a = [...document.querySelectorAll('a[href="/catalogo"]')].find((e) => {
    const r = e.getBoundingClientRect();
    return r.width > 0 && getComputedStyle(e).visibility !== 'hidden';
  });
  const r = a.getBoundingClientRect();
  return { x: r.x, y: r.y, width: r.width, height: r.height, texto: a.textContent.trim() };
};
const antes = await pagina.evaluate(botonCatalogo);
console.log('botón del catálogo:', antes);
const hasta = Math.max(0, Math.round(antes.y - 200));

// Los tiempos siguen a la voz (guion.mjs): la primera frase dura unos 3,3 s.
await sostener(36);
await desplazar(0, hasta, 42);
await fotosListas();
await sostener(12);
marcarToque(await pagina.evaluate(botonCatalogo), 'boton');
await sostener(10);

// CATÁLOGO: el buscador.
await pagina.goto(`${SITIO}/catalogo`, { waitUntil: 'networkidle2' });
await pagina.addStyleTag({ content: SIN_MEDICAMENTOS });
await esperar(500);
marcas.catalogo = pantalla.length;
await sostener(28); // la voz dice "más de dos mil ochocientos" y el titular, "Son 2,876"
const ALTURA_BUSCADOR = 340;
await desplazar(0, ALTURA_BUSCADOR, 16);
await fotosListas();
marcas.buscador = pantalla.length;
// De acá en adelante el rótulo va encima de los chips: si es corto, asomaban.
await pagina.addStyleTag({ content: '.cat-chips{visibility:hidden}' });
await sostener(8);

const entrada = await pagina.$('#cat-buscador');
const rectEntrada = () => {
  const r = document.querySelector('#cat-buscador').getBoundingClientRect();
  return { x: r.x, y: r.y, width: r.width, height: r.height };
};

for (const [i, { texto, agregar, verResultados }] of BUSQUEDAS.entries()) {
  marcarToque(await pagina.evaluate(rectEntrada), 'campo');
  await entrada.evaluate((e) => { e.focus(); e.value = ''; });
  await sostener(4);
  marcas[`escribe${i}`] = pantalla.length;
  // El filtro corre al terminar la palabra: con cada letra suelta aparecerían
  // medicamentos que no van en el video.
  for (let n = 1; n <= texto.length; n++) {
    await entrada.evaluate((e, v) => { e.value = v; }, texto.slice(0, n));
    teclas.push(pantalla.length);
    await sostener(POR_LETRA);
  }
  await entrada.evaluate((e) => e.dispatchEvent(new Event('input', { bubbles: true })));
  await esperar(700);
  await irA(ALTURA_BUSCADOR);
  await fotosListas();
  await esperar(200);
  marcas[`resultados${i}`] = pantalla.length;
  await sostener(verResultados);

  const rectAgregar = (nombre) => {
    const li = [...document.querySelectorAll('.cat-item')].find((e) => !e.hidden && e.querySelector('a').textContent.trim() === nombre);
    const r = li.querySelector('.cat-agregar').getBoundingClientRect();
    return { x: r.x, y: r.y, width: r.width, height: r.height };
  };
  marcarToque(await pagina.evaluate(rectAgregar, agregar), 'agregar');
  await sostener(3);
  await pagina.evaluate((nombre) => {
    [...document.querySelectorAll('.cat-item')].find((e) => !e.hidden && e.querySelector('a').textContent.trim() === nombre).querySelector('.cat-agregar').click();
  }, agregar);
  await esperar(450);
  marcas[`agregado${i}`] = pantalla.length;
  await sostener(i === BUSQUEDAS.length - 1 ? 14 : 12);
}

// WHATSAPP: el mensaje que se manda es el que arma el sitio, tal cual. No se
// toca el enlace: la conversación del final la dibuja reel.html.
const enviar = await pagina.evaluate(() => {
  const a = document.querySelector('.cat-bandeja-enviar');
  const r = a.getBoundingClientRect();
  return { x: r.x, y: r.y, width: r.width, height: r.height, href: a.href };
});
marcarToque(enviar, 'enviar');
marcas.enviar = pantalla.length;
marcas.finChat = marcas.enviar + 92;
await sostener(10);

const mensaje = new URL(enviar.href).searchParams.get('text');
await writeFile(SALIDA + 'manifiesto.json', JSON.stringify({ fps: 30, pantalla, teclas, toques, marcas, mensaje }, null, 1));
console.log({ cuadros: pantalla.length, fotos, marcas, toques, mensaje });
await navegador.close();
