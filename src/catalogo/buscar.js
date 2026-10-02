/* El buscador del catálogo.
 *
 * Trabaja sobre el DOM y no sobre el estado de React, a propósito. La lista de
 * 2.860 productos ya está escrita en el HTML (ver catalogo/lista-html.js) y
 * React nunca la posee: filtrar es esconder nodos, no volver a dibujarlos.
 * Eso evita mandar los 2.860 nombres una segunda vez dentro del bundle y evita
 * reconciliar un árbol de 2.860 hijos en cada tecla.
 *
 * El "Agregar" de cada producto no es cosa de este archivo: eso lo maneja
 * catalogo/lista-consulta.js.
 */
import { enlaceWhatsApp, mensajeBusquedaSinResultados } from '../data/negocio.js';

/* TIENE que ser idéntica a la de backend/src/categorias.js: aquella arma la
   clave de cada producto y las reglas de categoría, y esta la consulta. Se
   separa el número de la letra ("x 1Tab." → "X 1 TAB") porque los nombres del
   sistema de la farmacia vienen pegados, y "1TAB" no coincidiría con "TAB". */
export function normalizar(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, ' ')
    .replace(/(\d)([A-Z])/g, '$1 $2')
    .trim();
}

/* Cómo escribe la gente contra cómo está cargado en el sistema de la
   farmacia. Contado sobre el catálogo real: 180 jarabes dicen "Jbe" y solo 27
   "Jarabe"; 533 productos dicen "Tab." y 5 "Tableta"; "Susp" aparece 92 veces
   y "suspensión" ninguna. Sin esto, quien buscaba "jarabe" veía 27 resultados
   y se iba creyendo que no había.

   Las `palabras` se reconocen desde la cuarta letra ("jara" ya busca "Jbe") y
   en plural ("tabletas"). La `abreviatura` se busca como palabra entera y no
   como pedazo: "UNG" suelto encontraría "FUNGICIDA" al buscar "ungüento". */
const EQUIVALENCIAS = [
  { palabras: ['JARABE'], abreviatura: 'JBE' },
  { palabras: ['TABLETA'], abreviatura: 'TAB' },
  { palabras: ['CAPSULA'], abreviatura: 'CAP' },
  { palabras: ['SUSPENSION'], abreviatura: 'SUSP' },
  { palabras: ['AMPOLLA'], abreviatura: 'AMP' },
  { palabras: ['UNGUENTO'], abreviatura: 'UNG' },
  { palabras: ['ACETAMINOFEN', 'PARACETAMOL'] },
];

/* La gente escribe frases: "jarabe para la tos", "crema para quemaduras".
   Como cada palabra tiene que aparecer en el nombre, un "para" dejaba la
   búsqueda en cero. Se ignoran, salvo que sean lo único que se escribió. */
const PALABRAS_VACIAS = new Set([
  'A', 'AL', 'CON', 'DE', 'DEL', 'EL', 'EN', 'LA', 'LAS', 'LOS', 'PARA', 'POR', 'UN', 'UNA', 'Y',
]);

/* Las formas en que puede aparecer un término dentro de un nombre. */
function variantes(termino) {
  const salida = [{ texto: termino, entera: false }];
  for (const { palabras, abreviatura } of EQUIVALENCIAS) {
    const reconocida =
      termino === abreviatura ||
      palabras.some(
        (palabra) =>
          (termino.length >= 4 && palabra.startsWith(termino)) || termino.startsWith(palabra),
      );
    if (!reconocida) continue;
    for (const palabra of palabras) salida.push({ texto: palabra, entera: false });
    if (abreviatura) salida.push({ texto: abreviatura, entera: true });
  }
  return salida;
}

/* De lo que se escribió, la lista de términos con sus variantes. Vacía si no
   hay nada escrito. */
function armarConsulta(texto) {
  const terminos = normalizar(texto).split(' ').filter(Boolean);
  const utiles = terminos.filter((termino) => !PALABRAS_VACIAS.has(termino));
  return (utiles.length ? utiles : terminos).map(variantes);
}

/* Todos los términos tienen que aparecer, en cualquier orden y en cualquier
   parte del nombre: "jbe niño" encuentra "Ambroxol Jbe Niño 120ml", y "amox"
   encuentra "Amoxicilina" sin que haya que escribirla entera. */
function coincide(item, consulta) {
  return consulta.every((opciones) =>
    opciones.some((opcion) =>
      opcion.entera ? item.palabras.includes(` ${opcion.texto} `) : item.clave.includes(opcion.texto),
    ),
  );
}

const TODAS = 'todas';

/* Separador de miles escrito a mano en vez de toLocaleString, para que la
   cadena sea la misma en Node (al pre-renderizar) y en el navegador.
   Honduras usa la coma para los miles: 2,860. */
export function formatearNumero(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/* Devuelve la función que desengancha todo. En desarrollo, cada recarga en
   caliente de Vite la llama; sin eso quedarían dos juegos de escuchadores. */
export function iniciarBuscador(contenedor) {
  const entrada = document.getElementById('cat-buscador');
  const limpiar = document.getElementById('cat-limpiar');
  const chips = document.getElementById('cat-chips');
  const conteo = document.getElementById('cat-conteo');
  if (!contenedor || !entrada || !chips || !conteo) return () => {};

  const barra = contenedor.querySelector('.cat-barra');
  const grupos = [...contenedor.querySelectorAll('.cat-grupo')];
  const vacio = contenedor.querySelector('.cat-vacio');
  const vacioEco = vacio?.querySelector('.cat-vacio-eco');
  const vacioBoton = vacio?.querySelector('a.btn');
  const vacioTodo = vacio?.querySelector('.cat-vacio-todo');

  /* El índice se arma leyendo el HTML que ya está en la página. El
     textContent de cada renglón es exactamente el nombre del producto: es el
     texto del enlace, y el botón de al lado va vacío (la palabra "Agregar" la
     pinta el CSS con ::after y no cuenta como texto).
     `palabras` es la misma clave entre espacios, para buscar abreviaturas
     como palabra entera. */
  const items = [];
  grupos.forEach((grupo, indiceGrupo) => {
    for (const li of grupo.querySelectorAll('.cat-item')) {
      const clave = normalizar(li.textContent.trim());
      items.push({ li, grupo: indiceGrupo, clave, palabras: ` ${clave} ` });
    }
  });

  /* El número que se ve en el título de cada categoría cuando no hay
     búsqueda. Se guarda para poder devolverlo tal cual. */
  const totales = grupos.map((grupo) => grupo.querySelectorAll('.cat-item').length);
  const cuentasGrupo = grupos.map((grupo) => grupo.querySelector('.cat-cuenta'));
  const botonesChip = [...chips.querySelectorAll('button')];

  let categoriaActiva = TODAS;
  let pendiente = false;
  let llevarAlPrincipio = false;

  /* Quien busca desde la mitad de la lista (el buscador queda pegado arriba
     justamente para eso) veía la página acortarse y los resultados quedar
     arriba, fuera de la vista: la pantalla mostraba el pie. Si el principio de
     los resultados quedó por encima del buscador, se lo trae justo abajo. */
  function acomodarVista() {
    const tope = barra ? barra.getBoundingClientRect().bottom : 0;
    const principio = conteo.getBoundingClientRect().top;
    if (principio < tope) {
      window.scrollTo({ top: window.scrollY + principio - tope - 8, behavior: 'instant' });
    }
  }

  function aplicar() {
    pendiente = false;
    const consulta = armarConsulta(entrada.value);
    const visiblesPorGrupo = new Array(grupos.length).fill(0);

    for (const item of items) {
      const porCategoria = categoriaActiva === TODAS || item.grupo === categoriaActiva;
      const visible = porCategoria && (!consulta.length || coincide(item, consulta));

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
        const texto = formatearNumero(consulta.length ? cuantos : totales[i]);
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
         nada y solo ocurre cuando la pantalla ya quedó vacía.

         En la página de una categoría las otras no están cargadas: ahí la
         salida es un enlace que repite la búsqueda en /catalogo. */
      if (vacioTodo?.tagName === 'A') {
        vacioTodo.hidden = !buscado;
        vacioTodo.href = `/catalogo?q=${encodeURIComponent(buscado)}`;
        vacioTodo.textContent = `Buscar «${buscado}» en todo el catálogo`;
      } else if (vacioTodo) {
        let enOtras = 0;
        if (categoriaActiva !== TODAS && consulta.length) {
          for (const item of items) if (coincide(item, consulta)) enOtras++;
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
    conteo.textContent = consulta.length
      ? `${formatearNumero(total)} ${total === 1 ? 'resultado' : 'resultados'}`
      : `${formatearNumero(total)} productos`;

    if (llevarAlPrincipio) {
      llevarAlPrincipio = false;
      acomodarVista();
    }
  }

  /* Las teclas llegan más rápido de lo que el navegador pinta. Juntar el
     trabajo en el siguiente cuadro evita filtrar tres veces para mostrar solo
     el resultado de la última. */
  function pedirFiltrado() {
    llevarAlPrincipio = true;
    if (pendiente) return;
    pendiente = true;
    requestAnimationFrame(aplicar);
  }

  function alTeclear(evento) {
    if (evento.key === 'Escape' && entrada.value !== '') {
      entrada.value = '';
      pedirFiltrado();
    }
    /* En el teléfono, "Buscar" en el teclado no tiene nada que enviar: lo
       único útil que puede hacer es cerrar el teclado, que tapa la mitad de
       los resultados. */
    if (evento.key === 'Enter') entrada.blur();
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

  /* Quita el filtro de categoría sin borrar lo que se escribió. */
  function alVerTodo() {
    const chipTodas = botonesChip.find((b) => b.dataset.cat === TODAS);
    if (chipTodas) chipTodas.click();
  }

  /* /catalogo?q=jarabe llega con la búsqueda hecha. Lo usan la 404 (que
     busca el producto que traía la dirección) y el estado vacío de cada
     categoría, que sigue la búsqueda en el catálogo entero. */
  const pedida = new URLSearchParams(window.location.search).get('q');
  if (pedida && !entrada.value) entrada.value = pedida;

  entrada.addEventListener('input', pedirFiltrado);
  entrada.addEventListener('keydown', alTeclear);
  limpiar?.addEventListener('click', alLimpiar);
  chips.addEventListener('click', alElegirCategoria);
  vacioTodo?.addEventListener('click', alVerTodo);

  aplicar();

  return function detener() {
    entrada.removeEventListener('input', pedirFiltrado);
    entrada.removeEventListener('keydown', alTeclear);
    limpiar?.removeEventListener('click', alLimpiar);
    chips.removeEventListener('click', alElegirCategoria);
    vacioTodo?.removeEventListener('click', alVerTodo);
  };
}
