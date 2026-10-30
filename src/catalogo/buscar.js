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
import { CATALOGO, enlaceWhatsApp, mensajeBusquedaSinResultados } from '../data/negocio.js';
import { normalizar } from './normalizar.js';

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
  /* "Pastillas" es como se pide en el mostrador; en el sistema son "Tab." o
     "Comp.", y ninguna dice "pastilla". */
  { palabras: ['TABLETA', 'PASTILLA'], abreviatura: 'TAB' },
  { palabras: ['COMPRIMIDO', 'PASTILLA'], abreviatura: 'COMP' },
  { palabras: ['CAPSULA'], abreviatura: 'CAP' },
  { palabras: ['SUSPENSION'], abreviatura: 'SUSP' },
  /* Los inyectables dicen "Amp." (112) o "Vial" (39); "inyección", ninguno. */
  { palabras: ['AMPOLLA', 'INYECCION', 'INYECTABLE'], abreviatura: 'AMP' },
  { palabras: ['VIAL', 'INYECCION', 'INYECTABLE'] },
  { palabras: ['UNGUENTO'], abreviatura: 'UNG' },
  { palabras: ['ACETAMINOFEN', 'PARACETAMOL'] },
];

/* Lo que se pide por lo que es y en el sistema está por la marca: ningún nombre
   dice "condón", "pasta dental" ni "toalla sanitaria"; dicen Durex, Colgate
   Pasta y Kotex. Medido en octubre de 2026: esas búsquedas daban cero teniendo
   el producto, y cero se lee como "no lo tienen".

   Va en una sola dirección, al revés que EQUIVALENCIAS: "toalla" trae Kotex,
   pero "kotex" sigue trayendo solo Kotex. `dice` se reconoce entera, en plural
   o desde la quinta letra; `es` se busca como pedazo del nombre y `marcas` como
   palabra entera ("NAN" suelto encontraría "Ranitidina" y compañía).

   Solo productos de consumo. Ni síntomas ni clases de medicamentos ("dolor de
   cabeza", "antibiótico", "laxante"): decidir qué medicamento sirve para qué
   no le toca a un buscador. Eso sigue yendo por WhatsApp. */
const SINONIMOS = [
  { dice: ['SOLAR', 'SUNBLOCK', 'BLOQUEADOR'], es: ['SPF', 'FPS', 'BLOQUEADOR', 'UMBRELLA', 'FILTROSOL', 'NIVEA SUN'] },
  { dice: ['TOALLA', 'SANITARIA'], es: ['KOTEX'], marcas: ['SABA'] },
  { dice: ['DENTAL', 'DIENTE'], es: ['COLGATE', 'SENSODYNE', 'ORAL B', 'LISTERINE', 'DR FRESH'], marcas: ['GUM'] },
  { dice: ['ENJUAGUE'], es: ['LISTERINE'] },
  {
    dice: ['CONDON', 'PRESERVATIVO', 'PROFILACTICO'],
    es: ['DUREX', 'VIVE ORIG', 'VIVE AMOR', 'VIVE FRESA', 'VIVE RETARD', 'VIVE MENTA', 'VIVE UVA', 'VIVE CHICLE', 'VIVE CHOCOLATE', 'PIEL TEXTURIZADO', 'PIEL CLASICO'],
  },
  { dice: ['FORMULA'], es: ['ENFAMIL', 'ENFAGROW', 'NESTOGENO', 'SIMILAC', 'NUTRILON'], marcas: ['NAN', 'NIDO'] },
  { dice: ['PERFUME', 'FRAGANCIA'], es: ['COLONIA', 'AGUA FLORIDA'] },
  { dice: ['RASTRILLO', 'RASURADORA', 'RASURAR', 'AFEITADORA', 'AFEITAR'], es: ['PRESTOBARBA', 'GILLETTE HOJAS', 'SHAVE'] },
  { dice: ['PACHA', 'BIBERON', 'TETERO'], es: ['MAMADERA'], marcas: ['PEPE'] },
  { dice: ['CHUPON'], es: ['CHUPETE'] },
  { dice: ['VENDITA'], es: ['CURITA'] },
  { dice: ['CUBREBOCA', 'TAPABOCA'], es: ['MASCARILLA QUIRURGICA'] },
  { dice: ['DESODORANTE', 'ANTITRANSPIRANTE'], es: ['DESOD'] },
  { dice: ['SUERO'], es: ['PEDIALYTE', 'ORALECTRIL'] },
  { dice: ['MAQUILLAJE', 'PINTALABIOS'], es: ['BRILLO LABIAL', 'ESMALTE', 'DELINEADOR'] },
  { dice: ['CHAMPU'], es: ['SHAMPOO'] },
  { dice: ['TINTE'], es: ['KOLESTON', 'BIGEN'] },
  { dice: ['VAPORUB'], es: ['VICK X 1 LATA', 'VICK TARR'] },
  { dice: ['ROZADURA'], es: ['DESITIN'] },
];

/* Dos palabras que juntas son una cosa y cada una sola es otra: como todas
   tienen que aparecer en el nombre, "protector solar" se quedaba en cero aunque
   "solar" solo encontrara. "Protector" solo sigue trayendo los de lactancia. */
const FRASES = [
  [/\b(PROTECTOR|BLOQUEADOR|FILTRO|CREMA)(E?S)? SOLAR(ES)?\b/g, 'SOLAR'],
  [/\bTOALLAS? (SANITARIA|FEMENINA|HIGIENICA)S?\b/g, 'TOALLA'],
  [/\bCREMAS? (DENTAL(ES)?|DE DIENTES)\b/g, 'PASTA DENTAL'],
  [/\bENJUAGUES? BUCAL(ES)?\b/g, 'ENJUAGUE'],
  [/\bTINTES? (PARA |DE )(EL )?(CABELLO|PELO)\b/g, 'TINTE'],
  [/\b(CREMA|ESPUMA|GEL) (DE |PARA )?AFEITAR\b/g, 'SHAVE'],
  [/\bSUEROS? ORAL(ES)?\b/g, 'SUERO'],
  [/\bFORMULAS? (INFANTIL(ES)?|(PARA |DE )BEBES?)\b/g, 'FORMULA'],
  [/\bLECHE ((PARA |DE )BEBES?|EN POLVO)\b/g, 'FORMULA'],
];

/* La gente escribe frases: "jarabe para la tos", "crema para quemaduras".
   Como cada palabra tiene que aparecer en el nombre, un "para" dejaba la
   búsqueda en cero. Se ignoran, salvo que sean lo único que se escribió. */
const PALABRAS_VACIAS = new Set([
  'A', 'AL', 'CON', 'DE', 'DEL', 'EL', 'EN', 'LA', 'LAS', 'LOS', 'PARA', 'POR', 'UN', 'UNA', 'Y',
]);

/* En el sistema casi todo está en singular ("Pañal", "Crema", "Gasa") y la
   gente busca en plural: "pañales", "cremas", "vitaminas" y "jabones" daban
   cero, contra 7, 172, 8 y 39 en singular. Se busca también la raíz, que
   como pedazo del nombre encuentra las dos formas. Con cuatro letras como
   mínimo: "bebes" queda en "bebe" y no en "beb", que es "bebible". */
function singular(termino) {
  if (termino.endsWith('ES') && termino.length >= 6) return termino.slice(0, -2);
  if (termino.endsWith('S') && termino.length >= 5) return termino.slice(0, -1);
  return null;
}

/* Las formas en que puede aparecer un término dentro de un nombre. */
function variantes(termino) {
  const salida = [{ texto: termino, entera: false }];
  const raiz = singular(termino);
  if (raiz) salida.push({ texto: raiz, entera: false });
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
  for (const { dice, es, marcas = [] } of SINONIMOS) {
    const reconocida = dice.some(
      (palabra) => (termino.length >= 5 && palabra.startsWith(termino)) || termino.startsWith(palabra),
    );
    if (!reconocida) continue;
    for (const texto of es) salida.push({ texto, entera: false });
    for (const texto of marcas) salida.push({ texto, entera: true });
  }
  return salida;
}

/* De lo que se escribió, la lista de términos con sus variantes. Vacía si no
   hay nada escrito. */
export function armarConsulta(texto) {
  const unida = FRASES.reduce((actual, [frase, una]) => actual.replace(frase, una), normalizar(texto));
  const terminos = unida.split(' ').filter(Boolean);
  const utiles = terminos.filter((termino) => !PALABRAS_VACIAS.has(termino));
  return (utiles.length ? utiles : terminos).map(variantes);
}

/* Todos los términos tienen que aparecer, en cualquier orden y en cualquier
   parte del nombre: "jbe niño" encuentra "Ambroxol Jbe Niño 120ml", y "amox"
   encuentra "Amoxicilina" sin que haya que escribirla entera. */
export function coincide(item, consulta) {
  return consulta.every((opciones) =>
    opciones.some((opcion) =>
      opcion.entera ? item.palabras.includes(` ${opcion.texto} `) : item.clave.includes(opcion.texto),
    ),
  );
}

/* ---------------------------------------------------------------------------
   Errores de tipeo

   En el teléfono y con nombres de medicamento, la gente escribe como suena:
   "omeprasol", "acitromicina", "setirizina", "jarave", "pedialite". Todas
   daban cero, y cero se lee como "no lo tienen". Cuando una búsqueda no
   encuentra nada, cada palabra que no aparece en ningún nombre se cambia por
   la más parecida del catálogo y se muestra eso, avisando qué se cambió.

   "Parecida" es: igual una vez plegados los sonidos que el español escribe
   de dos maneras (s/z/c, b/v, y/ll/i, la h muda, c/qu/k, g/j), o a una
   letra de distancia (dos, en palabras de 8 o más) contando una letra de
   más, de menos, cambiada o dos letras dadas vuelta. También contra el
   principio de cada palabra, porque se busca mientras se escribe: "omepras"
   ya encuentra "omeprazol". Entre dos igual de parecidas gana la que está en
   más productos.

   Sin DOM, para que se pueda probar en Node (buscar.test.js).
--------------------------------------------------------------------------- */

/* Palabras de verdad que no están en ningún nombre: no son errores de tipeo, y
   estaban a una o dos letras de otra cosa. "Quemadura" llevaba a la levadura de
   cerveza, "infección" a 166 inyectables, "antibiótico" a un jabón, "laxante" a
   un medicamento para el colesterol y "dolor" a los colorantes. En salud, un
   producto equivocado es peor que el vacío, que ofrece preguntar por WhatsApp. */
const SIN_CORREGIR = new Set([
  'ANTIBIOTICO', 'ARTRITIS', 'CABEZA', 'CASPA', 'DOLOR', 'HONGO', 'INFECCION', 'INSOMNIO', 'LAXANTE', 'MAQUINA', 'QUEMADURA',
]);

function plegar(palabra) {
  return palabra
    .replace(/CH/g, '#')
    .replace(/H/g, '')
    .replace(/QU([EI])/g, 'K$1')
    .replace(/C([EI])/g, 'S$1')
    .replace(/C/g, 'K')
    .replace(/Z/g, 'S')
    .replace(/G([EI])/g, 'J$1')
    .replace(/V/g, 'B')
    .replace(/LL|Y/g, 'I')
    .replace(/(.)\1+/g, '$1')
    .replace(/#/g, 'CH');
}

/* Distancia entre dos palabras (letras de más, de menos, cambiadas o dos
   vecinas dadas vuelta), cortando apenas pasa del tope. */
function distancia(a, b, tope) {
  if (Math.abs(a.length - b.length) > tope) return tope + 1;
  let antes = [];
  let fila = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const nueva = [i];
    let minimo = i;
    for (let j = 1; j <= b.length; j++) {
      const costo = a[i - 1] === b[j - 1] ? 0 : 1;
      let d = Math.min(fila[j] + 1, nueva[j - 1] + 1, fila[j - 1] + costo);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, antes[j - 2] + 1);
      nueva.push(d);
      minimo = Math.min(minimo, d);
    }
    if (minimo > tope) return tope + 1;
    antes = fila;
    fila = nueva;
  }
  return fila[b.length];
}

/**
 * @param {string[]} nombres  los nombres de los productos de la página
 * @returns {(texto: string) => string|null}  lo buscado con las palabras
 *   corregidas, o null si no hay nada que corregir
 */
export function crearCorrector(nombres) {
  const items = nombres.map((nombre) => {
    const clave = normalizar(nombre);
    return { clave, palabras: ` ${clave} ` };
  });

  /* Las palabras del catálogo, cada una con cómo se escribe en el nombre (para
     mostrarla con su tilde o su eñe) y en cuántos productos aparece. */
  const vocabulario = new Map();
  for (const nombre of nombres) {
    const vistas = new Set();
    for (const cruda of nombre.split(/[^\p{L}]+/u)) {
      const palabra = normalizar(cruda);
      if (!/^[A-Z]{4,}$/.test(palabra) || vistas.has(palabra)) continue;
      vistas.add(palabra);
      const entrada = vocabulario.get(palabra);
      if (entrada) entrada.cuantos++;
      else vocabulario.set(palabra, { escrita: cruda.toLocaleLowerCase('es'), plegada: plegar(palabra), cuantos: 1 });
    }
  }
  /* "Jarabe" o "condón" casi no están escritas, pero se buscan bien por sus
     equivalencias: "jarave" tiene que llevar a "jarabe" y de ahí a los Jbe. */
  for (const palabras of [...EQUIVALENCIAS.map((e) => e.palabras), ...SINONIMOS.map((s) => s.dice)]) {
    for (const palabra of palabras) {
      if (vocabulario.has(palabra)) continue;
      const cuantos = items.filter((item) => coincide(item, [variantes(palabra)])).length;
      if (cuantos) vocabulario.set(palabra, { escrita: palabra.toLowerCase(), plegada: plegar(palabra), cuantos });
    }
  }

  const aparece = (termino) => items.some((item) => coincide(item, [variantes(termino)]));

  const recordadas = new Map();
  function masParecida(termino) {
    if (recordadas.has(termino)) return recordadas.get(termino);
    const tope = termino.length >= 8 ? 2 : termino.length >= 5 ? 1 : 0;
    const buscada = plegar(termino);
    let mejor = null;
    for (const [, palabra] of vocabulario) {
      const entera = distancia(buscada, palabra.plegada, tope);
      const principio =
        palabra.plegada.length > buscada.length
          ? distancia(buscada, palabra.plegada.slice(0, buscada.length), tope)
          : entera;
      const d = Math.min(entera, principio);
      if (d > tope) continue;
      if (!mejor || d < mejor.d || (d === mejor.d && palabra.cuantos > mejor.palabra.cuantos)) {
        mejor = { d, palabra };
      }
    }
    const resultado = mejor ? mejor.palabra.escrita : null;
    recordadas.set(termino, resultado);
    return resultado;
  }

  return function corregir(texto) {
    let cambio = false;
    /* Palabra por palabra de lo que se escribió, para devolver intacto lo que
       no hacía falta tocar ("500mg", las palabras de relleno, lo que sí está). */
    const salida = texto
      .trim()
      .split(/\s+/)
      .map((cruda) => {
        const termino = normalizar(cruda);
        if (!/^[A-Z]{4,}$/.test(termino) || PALABRAS_VACIAS.has(termino) || aparece(termino)) return cruda;
        if (SIN_CORREGIR.has(termino) || SIN_CORREGIR.has(singular(termino))) return cruda;
        const parecida = masParecida(termino);
        if (!parecida) return cruda;
        cambio = true;
        return parecida;
      });
    return cambio ? salida.join(' ') : null;
  };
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

  /* Se arma la primera vez que una búsqueda da cero: quien encuentra lo que
     busca nunca paga el vocabulario. */
  let corregir = null;

  function filtrar(consulta) {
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
    return visiblesPorGrupo;
  }

  const sumar = (cuentas) => cuentas.reduce((a, b) => a + b, 0);

  function aplicar() {
    pendiente = false;
    let consulta = armarConsulta(entrada.value);
    let visiblesPorGrupo = filtrar(consulta);

    /* Cero resultados: antes de decir que no está, se prueba con las palabras
       corregidas. Si así aparece algo, se muestra y el contador avisa. */
    let corregida = null;
    if (consulta.length && sumar(visiblesPorGrupo) === 0) {
      corregir ??= crearCorrector(items.map((item) => item.li.textContent.trim()));
      const propuesta = corregir(entrada.value);
      if (propuesta) {
        const otra = armarConsulta(propuesta);
        const conOtra = filtrar(otra);
        if (sumar(conOtra) > 0) {
          corregida = propuesta;
          consulta = otra;
          visiblesPorGrupo = conOtra;
        }
      }
    }

    /* Quien busca o elige una categoría quiere todo lo que hay, no el
       resumen. */
    resumen?.classList.toggle('cat-resumen', categoriaActiva === TODAS && !consulta.length);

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
