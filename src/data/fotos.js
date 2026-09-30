/* Las fotos del sitio. `orden` es el orden en que las recorre el visor con
   las flechas: es el orden en que aparecen en la página, y se declara
   explícito porque en React los componentes no saben en qué orden del
   documento quedaron.

   Los archivos van en public/img/ con estos nombres. Mientras no existan,
   cada hueco muestra la placa con el icono de cámara. Ver
   public/img/LEEME.txt. */
export const FOTOS = {
  /* El interior va en el hero: los estantes llenos dicen "farmacia" de un
     vistazo, y abajo a la derecha se ve el piso de ladrillo verde que el resto
     de la página repite. La fachada sigue siendo la miniatura al compartir
     (og:image en los dos HTML). */
  heroLocal: {
    orden: 1,
    src: '/img/interior.jpg',
    alt: 'Interior de Farmacia San Karlos visto desde la puerta, con los estantes a lo largo del local y el piso de ladrillo verde',
    w: 1200,
    h: 675,
    lazy: false, // está arriba de todo: si carga tarde se ve el salto
    pie: 'FOTO: interior desde la puerta',
    ayuda: 'horizontal, que se vean los estantes',
  },
  mostrador: {
    orden: 2,
    src: '/img/mostrador.jpg',
    alt: 'Atención al cliente en el mostrador de Farmacia San Karlos',
    w: 800,
    h: 1000,
    lazy: true,
    pie: 'FOTO: mostrador o atención al cliente',
    ayuda: 'vertical u horizontal, se vale una foto de tu papá atendiendo',
  },
  estantes: {
    orden: 3,
    src: '/img/estantes.jpg',
    alt: 'Estantes con medicamentos ordenados por laboratorio en Farmacia San Karlos',
    w: 1200,
    h: 675,
    lazy: true,
    pie: 'FOTO: estantes',
    ayuda: 'que se vea surtido',
  },
  fachada: {
    orden: 4,
    src: '/img/fachada.jpg',
    alt: 'Fachada de Farmacia San Karlos sobre la Avenida Gutemberg, Barrio Guanacaste, Tegucigalpa',
    w: 1200,
    h: 675,
    lazy: true,
    pie: 'FOTO: fachada',
    ayuda: 'horizontal, desde la calle',
  },
  rotulo: {
    orden: 5,
    src: '/img/rotulo.jpg',
    alt: 'Rótulo de Farmacia San Karlos',
    w: 600,
    h: 450,
    lazy: true,
    pie: 'FOTO: rótulo',
    ayuda: 'de frente y legible',
  },
  cosmeticos: {
    orden: 6,
    src: '/img/cosmeticos.jpg',
    alt: 'Sección de cosméticos y cuidado de la piel',
    w: 600,
    h: 450,
    lazy: true,
    pie: 'FOTO: cosméticos',
    ayuda: 'la sección de belleza',
  },
};

/* Si el archivo de la foto está en public/img. Lo sella vite.config.js al
   compilar (__FOTOS_DISPONIBLES__): las secciones solo dibujan las fotos que
   existen, y se acomodan a cuántas son. */
export function existe(foto) {
  return __FOTOS_DISPONIBLES__.includes(foto.src.split('/').pop());
}
