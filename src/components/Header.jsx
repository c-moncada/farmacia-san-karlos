import { useEffect, useRef, useState } from 'react';
import { NAV, NEGOCIO } from '../data/negocio.js';
import { useHeaderPegado } from '../hooks/useScroll.js';
import { Boton } from './Boton.jsx';
import { Icono } from './Iconos.jsx';

/* El ancho a partir del cual el menú pasa a hamburguesa. Tiene que ser el
   mismo que el @media del bloque "menú hamburguesa" en index.css: acá cierra
   el panel cuando la ventana crece, y si los dos números no coinciden queda
   un rango donde el panel sigue abierto pero ya no se ve el botón.

   Subió de 900 a 1040 cuando entró "Catálogo" al menú. Con seis enlaces la
   cuenta no cierra a 900px: el logo pide ~180px, los seis enlaces con sus
   separaciones ~560, el botón de la derecha ~150 y el respiro del .wrap 56.
   Por debajo de eso los enlaces se parten en dos renglones. */
export const CORTE_MOVIL = 1040;

/* Los tres parámetros existen porque el header se usa en dos páginas.
   En la portada el logo lleva al tope de la misma página y el botón es "Cómo
   llegar"; en /catalogo el logo tiene que volver a la portada y lo que la
   gente necesita a mano es WhatsApp, no el mapa. */
export function Header({ nav = NAV, inicio = '#', cta }) {
  const accion = cta ?? { href: NEGOCIO.mapaBusqueda, texto: 'Cómo llegar', icono: 'pin', externo: true };
  const pegado = useHeaderPegado();
  const [abierto, setAbierto] = useState(false);
  const refBurger = useRef(null);

  // Si la ventana se agranda pasando el breakpoint, el panel móvil sobra.
  useEffect(() => {
    const alRedimensionar = () => {
      if (window.innerWidth > CORTE_MOVIL) setAbierto(false);
    };
    window.addEventListener('resize', alRedimensionar);
    return () => window.removeEventListener('resize', alRedimensionar);
  }, []);

  // Escape cierra el menú y devuelve el foco al botón que lo abrió.
  useEffect(() => {
    if (!abierto) return undefined;
    const alTeclear = (evento) => {
      if (evento.key !== 'Escape') return;
      setAbierto(false);
      refBurger.current?.focus();
    };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, [abierto]);

  return (
    <header className={pegado ? 'pegado' : undefined}>
      <div className="wrap nav">
        {/* El logo de la farmacia (public/logo.svg) va como <img> y no
            escrito en el HTML: son 13 KB de trazos que, repetidos en casi
            tres mil páginas, pesarían tanto como cada página. Así se baja una
            vez y queda en caché. El alt es el nombre: es el texto del enlace
            para un lector de pantalla y para Google. */}
        <a className="logo" href={inicio}>
          <img src="/logo.svg" alt={NEGOCIO.nombre} width={588} height={155} />
        </a>

        <button
          ref={refBurger}
          className="burger"
          type="button"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          aria-controls="menu"
          onClick={() => setAbierto((antes) => !antes)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="menu" className={abierto ? 'abierto' : undefined}>
          <ul>
            {nav.map((enlace) => (
              <li key={enlace.href}>
                <a href={enlace.href} onClick={() => setAbierto(false)}>
                  {enlace.texto}
                </a>
              </li>
            ))}
            {/* El CTA se repite porque en 375px no entran logo + botón con
                su texto + hamburguesa en la misma barra: en escritorio se ve
                el de afuera; en móvil, el de afuera en su icono y este con
                el texto. Los dos leen el mismo `accion`, así que no hay dos
                copias que mantener sincronizadas. */}
            <li className="solo-movil">
              <Boton href={accion.href} externo={accion.externo} onClick={() => setAbierto(false)}>
                {accion.texto}
              </Boton>
            </li>
          </ul>
        </nav>

        {/* En el teléfono este botón queda en su icono (44px, ver .nav>.btn en
            index.css): el texto va en un <span> para poder esconderlo ahí sin
            sacárselo al lector de pantalla. */}
        <Boton href={accion.href} externo={accion.externo}>
          <Icono nombre={accion.icono} />
          <span>{accion.texto}</span>
        </Boton>
      </div>
    </header>
  );
}
