/* Siempre pone la clase .btn. No es decorativo: dentro del header,
   `.nav a:not(.btn)` tiene más especificidad que `.btn-p` y un enlace sin
   .btn sale gris sobre verde, con 1.6:1 de contraste. Ilegible. */
export function Boton({ href, variante = 'p', externo = false, className, children, ...resto }) {
  const fuera = externo ? { target: '_blank', rel: 'noopener' } : null;
  return (
    <a className={['btn', `btn-${variante}`, className].filter(Boolean).join(' ')} href={href} {...fuera} {...resto}>
      {children}
    </a>
  );
}
