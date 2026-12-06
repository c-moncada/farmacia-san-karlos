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
import { armarConsulta, coincide, crearCorrector, parecido, relajar } from '../../backend/src/busqueda.js';
import { CATALOGO, enlaceWhatsApp, mensajeBusquedaSinResultados } from '../data/negocio.js';
import { normalizar } from './normalizar.js';

const TODAS = 'todas';

/* Separador de miles escrito a mano en vez de toLocaleString, para que la
   cadena sea la misma en Node (al pre-renderizar) y en el navegador.
   Honduras usa la coma para los miles: 2,860. */
export function formatearNumero(numero) {
  return String(numero).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

/* Lee data-orden (ver ordenDeVentas en lista-html.js): un carácter por
   producto, en el orden de ventas de todo el catálogo, que dice en qué
   categoría de la página está. Como adentro de cada categoría la página ya
   los tiene por ventas, con eso alcanza para saber el puesto de cada uno.
   `grupos` es la categoría de cada producto, en el orden de la página. Si la
   cadena no cuadra con la página, null: se desempata por el orden de la
   página. */
export function puestosDeVenta(orden, grupos) {
  if (!orden || orden.length !== grupos.length) return null;
  const porGrupo = [];
  grupos.forEach((grupo, i) => (porGrupo[grupo] ??= []).push(i));
  const usados = new Array(porGrupo.length).fill(0);
  const puestos = new Array(grupos.length);
  for (let puesto = 0; puesto < orden.length; puesto++) {
    const grupo = parseInt(orden[puesto], 36);
    const i = porGrupo[grupo]?.[usados[grupo]++];
    if (i === undefined) return null;
    puestos[i] = puesto;
  }
  return puestos;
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
  /* Solo en /catalogo: el resumen con los más vendidos de cada categoría
     (ver htmlDeLista). Se guarda el nodo porque la clase va y viene. */
  const resumen = contenedor.querySelector('.cat-resumen');

  /* El índice se arma leyendo el HTML que ya está en la página. El
     textContent de cada renglón es exactamente el nombre del producto: es el
     texto del enlace, y el botón de al lado va vacío (la palabra "Agregar" la
     pinta el CSS con ::after y no cuenta como texto).
     `palabras` es la misma clave entre espacios, para buscar abreviaturas
     como palabra entera. */
  const items = [];
  grupos.forEach((grupo, indiceGrupo) => {
    for (const li of grupo.querySelectorAll('.cat-item')) {
      /* Con los principios activos que dice su nota (data-a, lista-html.js):
         "fluconazol" encuentra también Diflucan. */
      const clave = normalizar(`${li.textContent.trim()} ${li.dataset.a ?? ''}`);
      /* "No disponible" o "Posiblemente agotado" (existencia, en lista-html.js). */
      const enlace = li.querySelector('a');
      const falta = enlace?.hasAttribute('data-nohay') || enlace?.hasAttribute('data-agotado') ? 1 : 0;
      items.push({ li, grupo: indiceGrupo, clave, palabras: ` ${clave} `, falta });
    }
  });

  /* El puesto de cada uno en las ventas de todo el catálogo, para desempatar
     al buscar. Sin data-orden, como en la página de una categoría (que tiene
     una sola), el de la página, que ya va por ventas. */
  const puestos = puestosDeVenta(
    contenedor.querySelector('[data-orden]')?.dataset.orden,
    items.map((item) => item.grupo),
  );
  items.forEach((item, i) => (item.puesto = puestos ? puestos[i] : i));
  /* De cada categoría: su tipo (el color y el icono de sus cajas) y su lista,
     adonde vuelven sus productos cuando se deja de buscar. */
  const tipos = grupos.map((grupo) => grupo.dataset.tipo);
  const casas = grupos.map((grupo) => grupo.querySelector('.cat-lista'));

  /* El número que se ve en el título de cada categoría cuando no hay
     búsqueda. Se guarda para poder devolverlo tal cual. */
  const totales = grupos.map((grupo) => grupo.querySelectorAll('.cat-item').length);
  const cuentasGrupo = grupos.map((grupo) => grupo.querySelector('.cat-cuenta'));
  const botonesChip = [...chips.querySelectorAll('button')];
  /* Los que filtran por una categoría, con su cuenta y la de siempre. En la
     página de una categoría los chips son enlaces y no hay ninguno. */
  const chipTodas = botonesChip.find((boton) => boton.dataset.cat === TODAS);
  const chipsCategoria = botonesChip.filter((boton) => boton !== chipTodas);
  const cuentasChip = chipsCategoria.map((boton) => boton.querySelector('span'));
  const totalesChip = cuentasChip.map((cuenta) => cuenta?.textContent ?? '');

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

  /* Lo escrito que nombra una necesidad con página ("diabetes",
     "lombrices") o los genéricos muestra su enlace arriba de los resultados
     (htmlDeSugerencias). Esas palabras no están en ningún nombre: daban cero,
     o algo engañoso ("presión" traía una pinza de cejas). */
  const sugerencias = contenedor.querySelector('.cat-sugerencias');
  const sugeridos = [...(sugerencias?.querySelectorAll('a[data-claves]') ?? [])].map((a) => ({
    a,
    claves: new Set(a.dataset.claves.split(' ')),
  }));
  function sugerir(texto) {
    const palabras = normalizar(texto).split(' ');
    let alguna = false;
    for (const { a, claves } of sugeridos) {
      const sirve = palabras.some((palabra) => claves.has(palabra));
      if (a.hidden === sirve) a.hidden = !sirve;
      alguna ||= sirve;
    }
    if (sugerencias && sugerencias.hidden === alguna) sugerencias.hidden = !alguna;
    return alguna;
  }

  /* Se arma la primera vez que una búsqueda da cero: quien encuentra lo que
     busca nunca paga el vocabulario. */
  let corregir = null;

  /* Cuántos quedan a la vista en cada categoría, y cuántos coinciden con lo
     escrito sin contar el filtro de categoría: esos son la cuenta de cada
     chip mientras se busca. */
  function filtrar(consulta) {
    const visiblesPorGrupo = new Array(grupos.length).fill(0);
    const coincidenPorGrupo = new Array(grupos.length).fill(0);
    for (const item of items) {
      const coincidente = !consulta.length || coincide(item, consulta);
      const visible = coincidente && (categoriaActiva === TODAS || item.grupo === categoriaActiva);

      /* Solo se escribe cuando cambia. Con 2.860 nodos, tocar el atributo de
         todos en cada tecla es la diferencia entre un filtro instantáneo y uno
         que se siente pegajoso en un teléfono. */
      if (item.li.hidden === visible) item.li.hidden = !visible;
      if (visible) visiblesPorGrupo[item.grupo]++;
      if (coincidente) coincidenPorGrupo[item.grupo]++;
    }
    return { visiblesPorGrupo, coincidenPorGrupo };
  }

  const sumar = (cuentas) => cuentas.reduce((a, b) => a + b, 0);

  /* Al buscar, los resultados no van cada uno en su categoría sino todos en
     una sola lista: el más parecido a lo escrito primero y, entre parecidos,
     el que más se vende. Partidos por categoría, el que uno buscaba quedaba
     secciones más abajo sin que nadie lo viera: «alcohol» mostraba primero
     unas tabletas Antialcohólicas y los 14 alcoholes iban en otra sección.

     La lista es una categoría más, sin título, que se arma la primera vez que
     se busca, delante de las demás. Los productos se mudan a ella y no se
     copian: el "Agregar" sigue siendo el mismo botón, y el orden de la página
     es el que se ve, también con el teclado y con el lector de pantalla. */
  let unidos = null;
  let listaUnida = null;
  let mostrados = [];

  function juntar(consulta) {
    const enOrden = items.filter((item) => !item.li.hidden);
    for (const item of enOrden) item.parecido = parecido(item, consulta);
    /* Entre igual de parecidos, primero lo que hay (1 de diciembre de 2026):
       el que busca "omeprazol" quiere ver antes el que puede pedir ya. */
    enOrden.sort((a, b) => a.parecido - b.parecido || a.falta - b.falta || a.puesto - b.puesto);

    if (!unidos) {
      unidos = document.createElement('section');
      unidos.className = 'cat-grupo cat-unidos';
      unidos.innerHTML = '<div class="cat-fila"><ul class="cat-lista"></ul></div>';
      listaUnida = unidos.querySelector('ul');
      grupos[0].before(unidos);
    }
    unidos.hidden = enOrden.length === 0;
    unidos.style.setProperty('--items', enOrden.length);

    if (enOrden.length === mostrados.length && enOrden.every((item, i) => item === mostrados[i])) return;
    const fragmento = document.createDocumentFragment();
    for (const item of enOrden) {
      /* El color y el icono de la caja vienen de su categoría (data-tipo en
         la sección); fuera de ella, los lleva el producto. */
      item.li.dataset.tipo ??= tipos[item.grupo];
      fragmento.append(item.li);
    }
    listaUnida.append(fragmento);
    mostrados = enOrden;
  }

  /* Sin búsqueda, cada producto vuelve a su categoría, en el orden de
     siempre y antes del "Ver los N" que cierra la repisa. */
  function separar() {
    if (!listaUnida?.firstElementChild) return;
    const devueltos = grupos.map(() => document.createDocumentFragment());
    for (const item of items) devueltos[item.grupo].append(item.li);
    devueltos.forEach((fragmento, i) => casas[i].prepend(fragmento));
    unidos.hidden = true;
    mostrados = [];
  }

  /* Mientras se busca, cada chip dice cuántos resultados hay en su
     categoría, van de la que más tiene a la que menos y los que no tienen
     ninguno se esconden (menos el elegido, para poder soltarlo). Sin búsqueda
     vuelven las cuentas y el orden de siempre. */
  function pintarChips(coinciden) {
    chipsCategoria.forEach((chip, i) => {
      const cuantos = coinciden?.[Number(chip.dataset.cat)];
      const texto = coinciden ? formatearNumero(cuantos) : totalesChip[i];
      if (cuentasChip[i] && cuentasChip[i].textContent !== texto) cuentasChip[i].textContent = texto;
      const oculto = cuantos === 0 && chip.getAttribute('aria-pressed') !== 'true';
      if (chip.hidden !== oculto) chip.hidden = oculto;
    });
    const orden = coinciden
      ? [...chipsCategoria].sort((a, b) => coinciden[Number(b.dataset.cat)] - coinciden[Number(a.dataset.cat)])
      : chipsCategoria;
    if (orden.some((chip, i) => chips.children[i + 1] !== chip)) chips.append(chipTodas, ...orden);
  }

  function aplicar() {
    pendiente = false;
    let consulta = armarConsulta(entrada.value);
    let { visiblesPorGrupo, coincidenPorGrupo } = filtrar(consulta);

    /* Cero resultados: antes de decir que no está, se prueba sin lo que se
       le suma al nombre ("traxil 1 mg" muestra el Traxil que hay, relajar en
       busqueda.js) y con las palabras corregidas. Si así aparece algo, se
       muestra y el contador avisa. La corrección no, si lo escrito nombra una
       necesidad: es una palabra de verdad ("sarna" se corregía a Sartax, un
       medicamento para la presión), y su enlace ya está arriba. */
    const sugerida = sugerir(entrada.value);
    const escrita = consulta;
    let corregida = null;
    if (consulta.length && sumar(visiblesPorGrupo) === 0) {
      const propuestas = [relajar(entrada.value)];
      if (!sugerida) {
        corregir ??= crearCorrector(items.map((item) => item.li.textContent.trim()));
        /* Corregida, pero no también relajada: "lexobron 750", que no está, mostraba Oxobron. */
        propuestas.push(corregir(entrada.value));
      }
      for (const propuesta of propuestas) {
        if (!propuesta) continue;
        const otra = armarConsulta(propuesta);
        const conOtra = filtrar(otra);
        if (sumar(conOtra.visiblesPorGrupo) > 0) {
          corregida = propuesta;
          consulta = otra;
          ({ visiblesPorGrupo, coincidenPorGrupo } = conOtra);
          break;
        }
      }
    }

    /* Quien busca o elige una categoría quiere todo lo que hay, no el
       resumen. */
    resumen?.classList.toggle('cat-resumen', categoriaActiva === TODAS && !consulta.length);

    const unida = consulta.length > 0 && grupos.length > 0;
    /* Con lo escrito también: entre los Tosan de «tosan infantil niños», primero el Infantil. */
    if (unida) juntar(corregida ? [...consulta, ...escrita] : consulta);
    else separar();
    pintarChips(unida ? coincidenPorGrupo : null);

    let total = 0;
    for (let i = 0; i < grupos.length; i++) {
      const cuantos = visiblesPorGrupo[i];
      total += cuantos;
      const oculto = unida || cuantos === 0;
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
        const enOtras = categoriaActiva !== TODAS && consulta.length ? sumar(coincidenPorGrupo) : 0;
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
    const resultados = `${formatearNumero(total)} ${total === 1 ? 'resultado' : 'resultados'}`;
    conteo.textContent = corregida
      ? `No encontramos «${entrada.value.trim()}». Te mostramos ${resultados} de «${corregida}».`
      : consulta.length
        ? resultados
        : CATALOGO.conteo(formatearNumero(total));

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
    // Mientras el teclado está componiendo (IME), Enter elige la palabra.
    if (evento.key === 'Enter' && !evento.isComposing) entrada.blur();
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
    chipTodas?.click();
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
