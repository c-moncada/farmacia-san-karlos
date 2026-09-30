import { useEffect, useRef, useState } from 'react';
import { Icono } from './Iconos.jsx';
import { useFotos } from './contextoFotos.js';

/* Un hueco de foto.

   El hueco con la cámara es el estado POR DEFECTO ('pendiente'), no el de
   error. Si se invirtiera —hueco solo cuando la imagen falla— las imágenes con
   loading="lazy" que todavía no entraron en pantalla se quedarían sin foto y
   sin hueco: una caja vacía.

   Y el CSS oculta la imagen que falta con opacity:0, NO con display:none:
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
      <figcaption>
        <div className="marco">
          <Icono nombre="camara" />
        </div>
        {foto.pie}
        <span>{foto.ayuda}</span>
      </figcaption>
    </figure>
  );
}
