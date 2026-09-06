import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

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
  },
  build: {
    /* Dos páginas, dos HTML de entrada, y sigue sin haber router.
       El catálogo es una página aparte y no una sección de la portada a
       propósito: quien entra a ver el horario no tiene por qué descargar
       2.860 productos, y quien busca un producto no tiene por qué esperar la
       galería de fotos. Cada entrada carga lo suyo.
       En Vercel, `cleanUrls: true` (vercel.json) hace que catalogo.html se
       sirva en /catalogo. */
    rollupOptions: {
      input: {
        portada: resolve(import.meta.dirname, 'index.html'),
        catalogo: resolve(import.meta.dirname, 'catalogo.html'),
      },
    },
    // Cada página es una sola pantalla: partir más el bundle solo agrega
    // round-trips en datos móviles.
    modulePreload: { polyfill: false },
  },
});
