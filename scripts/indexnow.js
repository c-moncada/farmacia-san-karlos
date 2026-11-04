/* Le avisa a Bing de todas las direcciones del sitio, por IndexNow (lo leen
 * también Yandex, Seznam y Naver). Bing es además lo que usan ChatGPT,
 * Copilot y DuckDuckGo para buscar, y hasta el 4 de noviembre de 2026 no
 * tenía ni una página del sitio: "site:" no daba nada.
 *
 * Se corre a mano DESPUÉS de publicar (`npm run indexnow`), con el sitemap de
 * producción y no con el de dist/: así no avisa de páginas que todavía no
 * están en línea. La clave no es secreta: IndexNow la pide publicada en
 * public/<clave>.txt, que es como Bing sabe que el aviso es del dueño. */
import { NEGOCIO } from '../src/data/negocio.js';

const CLAVE = '46a3e2e7fa6989241d67ed4f35b04b96';
const sitio = new URL(NEGOCIO.url);

const sitemap = await (await fetch(new URL('sitemap.xml', sitio))).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
// Un sitemap a medias avisaría de menos sin que nadie se entere.
if (urlList.length < 1000) throw new Error(`el sitemap en línea trae ${urlList.length} direcciones`);

const respuesta = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: sitio.host, key: CLAVE, keyLocation: new URL(`${CLAVE}.txt`, sitio).href, urlList }),
});
console.log(`IndexNow: ${urlList.length} direcciones, respuesta ${respuesta.status} ${await respuesta.text()}`);
// 200 y 202 son "recibido"; 403 es que no encontró la clave publicada.
if (!respuesta.ok) process.exit(1);
