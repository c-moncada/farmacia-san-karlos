/* Las 7 fotos del sitio. `orden` es el orden en que las recorre el lightbox
   con las flechas: es el orden en que aparecen en la página, y se declara
   explícito porque en React los componentes no saben en qué orden del
   documento quedaron.

   Los archivos van en public/img/ con estos nombres. Mientras no existan,
   cada hueco muestra el placeholder con el icono de cámara. Ver
   public/img/LEEME.txt. */
export const FOTOS = {
  /* La fachada sale dos veces a propósito: acá en grande y otra vez cerrando
     el mosaico de la galería (`galeriaFachada`). Es la misma foto y el mismo
     archivo; el lightbox las recorre como dos paradas distintas. */
  heroLocal: {
    orden: 1,
    src: '/img/fachada.jpg',
    alt: 'Fachada de Farmacia San Karlos sobre la Avenida Gutemberg, Barrio Guanacaste, Tegucigalpa',
    w: 1200,
    h: 675,
    lazy: false, // está arriba de todo: si carga tarde se ve el salto
    pie: 'FOTO: fachada de la farmacia',
    ayuda: 'horizontal, luz de día, que se vea el rótulo',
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
  interior: {
    orden: 3,
    src: '/img/interior.jpg',
    alt: 'Interior de Farmacia San Karlos visto desde la puerta, con los estantes a lo largo del local',
    w: 1200,
    h: 675,
    lazy: true,
    pie: 'FOTO: interior desde la puerta',
    ayuda: 'la principal, va grande',
  },
  rotulo: {
    orden: 4,
    src: '/img/rotulo.jpg',
    alt: 'Rótulo de Farmacia San Karlos',
    w: 600,
    h: 450,
    lazy: true,
    pie: 'FOTO: rótulo',
    ayuda: 'de frente y legible',
  },
  estantes: {
    orden: 5,
    src: '/img/estantes.jpg',
    alt: 'Estantes con medicamentos ordenados por laboratorio en Farmacia San Karlos',
    w: 1200,
    h: 675,
    lazy: true,
    pie: 'FOTO: estantes',
    ayuda: 'que se vea surtido',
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
  // Repite fachada.jpg a propósito: cierra el mosaico de la galería.
  galeriaFachada: {
    orden: 7,
    src: '/img/fachada.jpg',
    alt: 'Fachada completa de Farmacia San Karlos con el banco al lado',
    w: 600,
    h: 450,
    lazy: true,
    pie: 'FOTO: fachada completa',
    ayuda: 'con el banco al lado',
  },
};
