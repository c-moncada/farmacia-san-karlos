import { useEffect, useRef, useState } from 'react';
import { Icono } from './Iconos.jsx';
import { useFotos } from './contextoFotos.js';

/* Una foto del local.

   Las secciones solo dibujan fotos cuyo archivo existe (fotos.js, `existe`,
   sellado al compilar), así que lo normal es que cargue. Mientras carga
   ('pendiente') se ve una placa lisa del color del suelo, sin texto; si un
   archivo declarado falla ('falta'), recién ahí aparece la cámara con lo que
   hay que subir. Ese texto no sale en el HTML pre-renderizado: antes salía, y
   Google leía "FOTO: estantes, que se vea surtido" como parte de la página.

   El CSS oculta la imagen que no cargó con opacity:0, NO con display:none:
   una imagen lazy en display:none nunca entra en viewport, nunca carga, y
   el mecanismo se traba para siempre. */
export function Foto({ foto, className }) {
  const [estado, setEstado] = useState('pendiente'); // pendiente | ok | falta
  const refImg = useRef(null);
  const refFigura = useRef(null); // para devolverle el foco al cerrar el visor
  const fotos = useFotos();
  const existe = estado === 'ok';

  /* Si la imagen ya estaba en caché terminó de cargar antes de que React
     enganchara onLoad, y ese evento no vuelve a dispararse. Hay que
     preguntarle al nodo. */
  useEffect(() => {
    const img = refImg.current;
    if (!img || !img.complete) return;
    setEstado(img.naturalWidth > 0 ? 'ok' : 'falta');
  }, []);

  useEffect(() => {
    if (!existe || !fotos) return;
    fotos.registrar({ orden: foto.orden, src: foto.src, alt: foto.alt });
  }, [existe, fotos, foto.orden, foto.src, foto.alt]);

  const abrir = () => {
    if (existe && fotos) fotos.abrir(foto.orden, refFigura.current);
  };

  const alTeclear = (evento) => {
    if (evento.key !== 'Enter' && evento.key !== ' ') return;
    evento.preventDefault();
    abrir();
  };

  const clases = ['foto', existe ? 'con-foto' : 'sin-foto', className].filter(Boolean).join(' ');

  return (
    <figure
      ref={refFigura}
      className={clases}
      onClick={existe ? abrir : undefined}
      onKeyDown={existe ? alTeclear : undefined}
      tabIndex={existe ? 0 : undefined}
      role={existe ? 'button' : undefined}
      aria-label={existe ? `Ampliar foto: ${foto.alt}` : undefined}
    >
      <img
        ref={refImg}
        src={foto.src}
        alt={foto.alt}
        width={foto.w}
        height={foto.h}
        loading={foto.lazy ? 'lazy' : undefined}
        fetchPriority={foto.lazy ? undefined : 'high'}
        decoding="async"
        onLoad={() => setEstado('ok')}
        onError={() => setEstado('falta')}
      />
      {estado === 'falta' && (
        <figcaption>
          <div className="marco">
            <Icono nombre="camara" />
          </div>
          {foto.pie}
          <span>{foto.ayuda}</span>
        </figcaption>
      )}
    </figure>
  );
}
