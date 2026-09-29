/* El buscador del catálogo.
 *
 * Trabaja sobre el DOM y no sobre el estado de React, a propósito. La lista de
 * 2.860 productos ya está escrita en el HTML (ver catalogo/lista-html.js) y
 * React nunca la posee: filtrar es esconder nodos, no volver a dibujarlos.
 * Eso evita mandar los 2.860 nombres una segunda vez dentro del bundle y evita
 * reconciliar un árbol de 2.860 hijos en cada tecla.
 *
 * Lo único que React dibuja de esta pantalla es el buscador, los chips y el
 * contador; ninguno de esos tres tiene estado, así que React no vuelve a
 * renderizarlos y lo que este archivo les escribe se queda puesto.
 */
import {
  CATALOGO,
  enlaceWhatsApp,
  mensajeBusquedaSinResultados,
  mensajeProducto,
} from '../data/negocio.js';

/* TIENE que ser idéntica a la de backend/src/categorias.js: aquella arma la
   clave de cada producto y las reglas de categoría, y esta la consulta. Se
   separa el número de la letra ("x 1Tab." → "X 1 TAB") porque los nombres del
   sistema de la farmacia vienen pegados, y "1TAB" no coincidiría con "TAB". */
export function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, ' ')
    .replace(/(\d)([A-Z])/g, '$1 $2')
    .trim();
}

const TODAS = 'todas';

/* Separador de miles escrito a mano en vez de toLocaleString.
   El contador lo dibuja React al pre-renderizar (en Node) y otra vez al
   hidratar (en el navegador). Si las dos implementaciones de Intl no coinciden
   —pasa según cómo esté compilado Node— React avisa de un desajuste y
   redibuja. Con esto la cadena es la misma en los dos lados, siempre.
   Honduras usa la coma para los miles: 2,860. */
export function formatearNumero(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/* Devuelve la función que desengancha todo. La necesita el efecto de React
   que lo arranca: en desarrollo, StrictMode monta, desmonta y vuelve a montar
   para destapar justamente este tipo de fugas, y sin limpieza quedarían dos
   juegos de escuchadores y cada clic abriría WhatsApp dos veces. */
export function iniciarBuscador(contenedor) {
  const entrada = document.getElementById('cat-buscador');
  const limpiar = document.getElementById('cat-limpiar');
  const chips = document.getElementById('cat-chips');
  const conteo = document.getElementById('cat-conteo');
  if (!contenedor || !entrada || !chips || !conteo) return () => {};

  const grupos = [...contenedor.querySelectorAll('.cat-grupo')];
  const vacio = contenedor.querySelector('.cat-vacio');
  const vacioEco = vacio?.querySelector('.cat-vacio-eco');
  const vacioBoton = vacio?.querySelector('a');
  const vacioTodo = vacio?.querySelector('.cat-vacio-todo');

  /* El índice se arma leyendo el HTML que ya está en la página. El
     textContent de cada botón es exactamente el nombre del producto: la
     palabra "Consultar" la pinta el CSS con ::after y no cuenta como texto. */
  const items = [];
  grupos.forEach((grupo, indiceGrupo) => {
    for (const li of grupo.querySelectorAll('.cat-item')) {
      const nombre = li.textContent.trim();
      items.push({ li, grupo: indiceGrupo, nombre, clave: normalizar(nombre) });
    }
  });

  /* El número que se ve en el chip y en el título de cada categoría cuando no
     hay filtro puesto. Se guarda para poder devolverlo tal cual. */
  const totales = grupos.map(
    (grupo) => grupo.querySelectorAll('.cat-item').length,
  );
  const cuentasGrupo = grupos.map((grupo) => grupo.querySelector('.cat-cuenta'));
  const botonesChip = [...chips.querySelectorAll('button')];

  let categoriaActiva = TODAS;
  let pendiente = false;

  function aplicar() {
    pendiente = false;
    const consulta = normalizar(entrada.value);
    const terminos = consulta ? consulta.split(' ') : [];
    const visiblesPorGrupo = new Array(grupos.length).fill(0);

    for (const item of items) {
      const porCategoria =
        categoriaActiva === TODAS || item.grupo === categoriaActiva;
      /* Todos los términos tienen que aparecer, en cualquier orden y en
         cualquier parte del nombre: "jbe niño" encuentra "Ambroxol Jbe Niño
         120ml", y "amox" encuentra "Amoxicilina" sin que haya que escribirla
         entera. */
      const porTexto =
        !terminos.length || terminos.every((t) => item.clave.includes(t));
      const visible = porCategoria && porTexto;

      /* Solo se escribe cuando cambia. Con 2.860 nodos, tocar el atributo de
         todos en cada tecla es la diferencia entre un filtro instantáneo y uno
         que se siente pegajoso en un teléfono. */
      if (item.li.hidden === visible) item.li.hidden = !visible;
      if (visible) visiblesPorGrupo[item.grupo]++;
    }

    let total = 0;
    for (let i = 0; i < grupos.length; i++) {
      const cuantos = visiblesPorGrupo[i];
      total += cuantos;
      const oculto = cuantos === 0;
      if (grupos[i].hidden !== oculto) grupos[i].hidden = oculto;
      if (cuentasGrupo[i]) {
        const texto = formatearNumero(terminos.length ? cuantos : totales[i]);
        if (cuentasGrupo[i].textContent !== texto) cuentasGrupo[i].textContent = texto;
      }
    }

    if (vacio) vacio.hidden = total > 0;
    if (total === 0 && vacioEco && vacioBoton) {
      const buscado = entrada.value.trim();
      vacioEco.textContent = buscado ? `Buscaste «${buscado}»` : '';
      vacioBoton.href = enlaceWhatsApp(mensajeBusquedaSinResultados(buscado));

      /* Antes de decir "no lo tenemos", hay que descartar que lo único que
         pasa es que está en otra categoría. Recorrer los 2.860 otra vez cuesta
         nada y solo ocurre cuando la pantalla ya quedó vacía. */
      let enOtras = 0;
      if (vacioTodo) {
        if (categoriaActiva !== TODAS && terminos.length) {
          for (const item of items) {
            if (terminos.every((t) => item.clave.includes(t))) enOtras++;
          }
        }
        vacioTodo.hidden = enOtras === 0;
        vacioTodo.textContent =
          enOtras === 1
            ? 'Ver el resultado en todo el catálogo'
            : `Ver los ${formatearNumero(enOtras)} resultados en todo el catálogo`;
      }
    }

    if (limpiar) limpiar.hidden = entrada.value === '';

    /* El contador es lo que le dice a alguien que usa lector de pantalla que
       la lista cambió: el <p> lleva aria-live="polite". */
    conteo.textContent = terminos.length
      ? `${formatearNumero(total)} ${total === 1 ? 'resultado' : 'resultados'}`
      : `${formatearNumero(total)} productos`;
  }

  /* Las teclas llegan más rápido de lo que el navegador pinta. Juntar el
     trabajo en el siguiente cuadro evita filtrar tres veces para mostrar solo
     el resultado de la última. */
  function pedirFiltrado() {
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(aplicar);
  }

  function alTeclear(evento) {
    if (evento.key === 'Escape' && entrada.value !== '') {
      entrada.value = '';
      pedirFiltrado();
    }
  }

  function alLimpiar() {
    entrada.value = '';
    entrada.focus();
    pedirFiltrado();
  }

  function alElegirCategoria(evento) {
    const chip = evento.target.closest('button');
    if (!chip) return;
    const valor = chip.dataset.cat;
    categoriaActiva = valor === TODAS ? TODAS : Number(valor);
    for (const otro of botonesChip) {
      otro.setAttribute('aria-pressed', String(otro === chip));
    }
    pedirFiltrado();
  }

  /* Un solo escuchador para los 2.860 botones. Poner uno en cada uno sería
     2.860 cierres vivos en memoria para atender un clic cada tanto. */
  /* Quita el filtro de categoría sin borrar lo que se escribió. */
  function alVerTodo() {
    const chipTodas = botonesChip.find((b) => b.dataset.cat === TODAS);
    if (chipTodas) chipTodas.click();
  }

  function alConsultar(evento) {
    const boton = evento.target.closest('.cat-item button');
    if (!boton) return;
    const url = enlaceWhatsApp(mensajeProducto(boton.textContent.trim()));
    window.open(url, '_blank', 'noopener');
  }

  entrada.addEventListener('input', pedirFiltrado);
  entrada.addEventListener('keydown', alTeclear);
  limpiar?.addEventListener('click', alLimpiar);
  chips.addEventListener('click', alElegirCategoria);
  vacioTodo?.addEventListener('click', alVerTodo);
  contenedor.addEventListener('click', alConsultar);

  /* Sin JavaScript el botón de cada producto no hace nada, así que hasta acá
     no anuncia que sea un botón de WhatsApp. Ahora sí. */
  for (const item of items) {
    const boton = item.li.firstElementChild;
    boton.title = `${CATALOGO.consultar}: ${item.nombre}`;
    boton.setAttribute('aria-label', `${CATALOGO.consultar} por ${item.nombre} en WhatsApp`);
  }

  aplicar();

  return function detener() {
    entrada.removeEventListener('input', pedirFiltrado);
    entrada.removeEventListener('keydown', alTeclear);
    limpiar?.removeEventListener('click', alLimpiar);
    chips.removeEventListener('click', alElegirCategoria);
    vacioTodo?.removeEventListener('click', alVerTodo);
    contenedor.removeEventListener('click', alConsultar);
  };
}
