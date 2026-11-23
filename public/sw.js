/* El service worker de "Avisame cuando llegue" (src/catalogo/avisos.js): solo
   muestra la notificación que manda el servidor (backend/src/avisos.js) y, al
   tocarla, abre la página del producto. No guarda páginas: con un caché, la
   página podría mostrar un precio viejo. */
self.addEventListener('push', (evento) => {
  let aviso = {};
  try {
    aviso = evento.data?.json() ?? {};
  } catch {
    /* Sin contenido legible, el aviso genérico. */
  }
  evento.waitUntil(
    self.registration.showNotification(aviso.titulo ?? 'Farmacia San Karlos', {
      body: aviso.cuerpo ?? 'Llegó lo que esperabas.',
      icon: '/icono-192.png',
      lang: 'es-HN',
      data: { url: aviso.url ?? '/' },
    }),
  );
});

self.addEventListener('notificationclick', (evento) => {
  evento.notification.close();
  evento.waitUntil(self.clients.openWindow(evento.notification.data?.url ?? '/'));
});
