import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const WHATSAPP_SITIO = resolve(import.meta.dirname, 'src/data/whatsapp-sitio.txt');

// Sin router, sin CSS-in-JS, sin nada más.
// Lo único no obvio es que `npm run build` no termina en `vite build`.
// Ver scripts/prerender.js y el README: el HTML se pre-renderiza.
export default defineConfig({
  plugins: [react()],
  define: {
    /* El año del footer se congela al compilar. Si se calculara en el
       navegador, entre el 1 de enero y el siguiente despliegue no coincidiría
       con el del HTML pre-renderizado y React avisaría del desajuste. */
    __ANIO__: new Date().getFullYear(),
    /* La fecha de la compilación en hora de Tegucigalpa ("2026-12-01"), por la
       misma razón: una pregunta con fecha (`hasta`, en PREGUNTAS) deja de salir
       sola en la primera compilación después de su último día. */
    __HOY__: JSON.stringify(new Date().toLocaleDateString('en-CA', { timeZone: 'America/Tegucigalpa' })),
    /* Qué fotos del local existen de verdad en public/img, leído al
       compilar. Las que faltan no se dibujan: antes cada una dejaba en la
       página una caja gris con "FOTO: rótulo", que el visitante leía como un
       sitio a medio hacer. Como lo leen igual el build del navegador y el del
       pre-renderizado, el HTML y la hidratación coinciden. Al copiar una foto
       nueva hay que volver a compilar (en `npm run dev`, reiniciarlo). */
    __FOTOS_DISPONIBLES__: JSON.stringify(
      readdirSync(resolve(import.meta.dirname, 'public/img')).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)),
    ),
    /* A qué número van los botones de WhatsApp en esta compilación. Lo pregunta
       a la API scripts/traer-catalogo.js, que corre antes. Sellado acá, el HTML y
       el navegador dicen lo mismo aunque cambie mientras se compila. */
    __WHATSAPP_SITIO__: JSON.stringify(existsSync(WHATSAPP_SITIO) ? readFileSync(WHATSAPP_SITIO, 'utf8').trim() : ''),
  },
  build: {
    /* Dos páginas, dos HTML de entrada, y sigue sin haber router.
       El catálogo es una página aparte y no una sección de la portada a
       propósito: quien entra a ver el horario no tiene por qué descargar
       2.860 productos, y quien busca un producto no tiene por qué esperar la
       galería de fotos. Cada entrada carga lo suyo.
       En Vercel, `cleanUrls: true` (vercel.json) hace que catalogo.html se
       sirva en /catalogo.

       La tercera, ficha.html, no es una página: es la plantilla de las de
       cada categoría y cada producto, y de la 404. scripts/prerender.js la
       copia una vez por página y la borra de dist/. Pasa por acá para que
       Vite le ponga sus <script> y <link> con los nombres con hash. */
    rollupOptions: {
      input: {
        portada: resolve(import.meta.dirname, 'index.html'),
        catalogo: resolve(import.meta.dirname, 'catalogo.html'),
        ficha: resolve(import.meta.dirname, 'ficha.html'),
      },
    },
    // Cada página es una sola pantalla: partir más el bundle solo agrega
    // round-trips en datos móviles.
    modulePreload: { polyfill: false },
  },
});
