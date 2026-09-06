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
   separaciones ~600, el botón de la derecha ~150 y el respiro del .wrap 56.
   Son ~990px de mínimo, así que a 900 los enlaces se partían en dos renglones
   —el mismo problema que ya había hecho subir el corte de 760 a 900—. */
export const CORTE_MOVIL = 1040;

/* Los tres parámetros existen porque el header se usa en dos páginas.
   En la portada el logo lleva al tope de la misma página y el botón es "Cómo
   llegar"; en /catalogo el logo tiene que volver a la portada y lo que la
   gente necesita a mano es WhatsApp, no el mapa. */
export function Header({ nav = NAV, inicio = '#', cta }) {
  const accion = cta ?? { href: NEGOCIO.mapaBusqueda, texto: 'Cómo llegar', externo: true };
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
        <a className="logo" href={inicio}>
          <span className="mark"><Icono nombre="copa" /></span> <b>{NEGOCIO.nombre}</b>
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
            {/* El CTA se repite porque en 375px no entran logo + botón +
                hamburguesa en la misma barra: en escritorio se ve el de
                afuera, en móvil este. Los dos leen el mismo `accion`, así que
                no hay dos copias que mantener sincronizadas. */}
            <li className="solo-movil">
              <Boton href={accion.href} externo={accion.externo} onClick={() => setAbierto(false)}>
                {accion.texto}
              </Boton>
            </li>
          </ul>
        </nav>

        <Boton href={accion.href} externo={accion.externo}>
          {accion.texto}
        </Boton>
      </div>
    </header>
  );
}
