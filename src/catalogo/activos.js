/* Los principios activos que el sitio reconoce, para "Mismo componente"
 * (equivalentes.js) y para el buscador (activosDe). Aparte desde el 1 de
 * diciembre de 2026, para que lista-html.js los use sin importar equivalentes.js,
 * que importa vitrina-html.js, que importa lista-html.js.
 */
import { normalizar } from './normalizar.js';

/* Los principios activos que se reconocen: el primero de cada renglón es como
   se muestra, los demás son otros nombres del mismo (acetaminofén y
   paracetamol son lo mismo). También van los que suelen venir combinados
   (trimebutina, hierro, B12, cafeína, relajantes musculares): así una
   combinación no se confunde con el principio activo suelto. */
export const ACTIVOS = [
  ['acetaminofén', 'paracetamol'], ['ibuprofeno'], ['naproxeno'], ['diclofenaco'], ['ketorolaco'], ['metamizol', 'dipirona'],
  ['meloxicam'], ['celecoxib'], ['etoricoxib'], ['piroxicam'], ['nimesulida'], ['dexketoprofeno'], ['ketoprofeno'],
  ['amoxicilina'], ['ácido clavulánico', 'clavulánico', 'clavulanato'], ['ampicilina'], ['dicloxacilina'], ['cefalexina'],
  ['cefadroxilo'], ['cefixima'], ['ceftriaxona'], ['cefuroxima'], ['azitromicina'], ['claritromicina'], ['eritromicina'],
  ['ciprofloxacina'], ['levofloxacina'], ['moxifloxacina'], ['norfloxacina'], ['doxiciclina'], ['tetraciclina'],
  ['clindamicina'], ['metronidazol'], ['tinidazol'], ['secnidazol'], ['nitrofurantoína'], ['trimetoprim', 'trimetoprima'],
  ['sulfametoxazol'], ['gentamicina'], ['cloranfenicol'], ['lincomicina'], ['neomicina'], ['clostebol'], ['mupirocina'],
  ['ácido fusídico', 'fusídico'], ['fluconazol'], ['itraconazol'], ['ketoconazol'], ['clotrimazol'], ['miconazol'],
  ['terbinafina'], ['nistatina'], ['tolnaftato'], ['albendazol'], ['mebendazol'], ['nitazoxanida'], ['ivermectina'],
  ['permetrina'], ['aciclovir'], ['valaciclovir'], ['omeprazol'], ['esomeprazol'], ['pantoprazol'], ['lansoprazol'],
  ['ranitidina'], ['famotidina'], ['metoclopramida'], ['domperidona'], ['loperamida'], ['hioscina', 'butilhioscina', 'butilescopolamina'],
  ['simeticona', 'dimeticona'], ['bisacodilo'], ['lactulosa'], ['ondansetrón'], ['dimenhidrinato'], ['trimebutina'],
  ['loratadina'], ['desloratadina'], ['cetirizina'], ['levocetirizina'], ['fexofenadina'], ['clorfenamina', 'clorfeniramina'],
  ['difenhidramina'], ['hidroxicina'], ['montelukast'], ['salbutamol'], ['budesonida'], ['beclometasona'], ['fluticasona'],
  ['ipratropio'], ['ambroxol'], ['bromhexina'], ['dextrometorfano'], ['guaifenesina'], ['carbocisteína'], ['acetilcisteína'],
  ['fenilefrina'], ['pseudoefedrina'], ['oximetazolina'], ['nafazolina'], ['losartán'], ['irbesartán'], ['valsartán'],
  ['candesartán'], ['telmisartán'], ['olmesartán'], ['enalapril'], ['captopril'], ['lisinopril'], ['ramipril'],
  ['amlodipino', 'amlodipina'], ['nifedipina'], ['atenolol'], ['metoprolol'], ['bisoprolol'], ['carvedilol'], ['propranolol'],
  ['hidroclorotiazida'], ['clortalidona'], ['indapamida'], ['espironolactona'], ['furosemida'], ['atorvastatina'],
  ['rosuvastatina'], ['simvastatina'], ['ezetimiba'], ['fenofibrato'], ['gemfibrozilo'], ['clopidogrel'], ['warfarina'],
  ['digoxina'], ['metformina'], ['glibenclamida'], ['glimepirida'], ['gliclazida'], ['sitagliptina'], ['vildagliptina'],
  ['linagliptina'], ['dapagliflozina'], ['empagliflozina'], ['pioglitazona'], ['levotiroxina'], ['metimazol', 'tiamazol'],
  ['prednisona'], ['prednisolona'], ['dexametasona'], ['betametasona'], ['hidrocortisona'], ['metilprednisolona'],
  ['mometasona'], ['clobetasol'], ['deflazacort'], ['alopurinol'], ['colchicina'], ['tamsulosina'], ['finasterida'],
  ['sildenafil'], ['tadalafilo', 'tadalafil'], ['carbamazepina'], ['fenitoína'], ['ácido valproico', 'valproico', 'valproato'],
  ['gabapentina'], ['pregabalina'], ['sertralina'], ['fluoxetina'], ['escitalopram'], ['ácido fólico'], ['bencidamina'],
  ['lidocaína'], ['óxido de zinc'],
  ['hierro', 'ferroso', 'férrico'], ['vitamina B12', 'metilcobalamina', 'cianocobalamina'], ['cafeína'], ['orfenadrina'],
  ['metocarbamol'], ['carisoprodol'], ['clorzoxazona'], ['tizanidina'], ['pridinol'], ['tiamina'], ['piridoxina'],
  /* 1 de diciembre de 2026. El bicarbonato y el ácido cítrico, para que Alka-Seltzer no se junte con
     una aspirina sola. */
  ['sucralfato'], ['fosfomicina'], ['rupatadina'], ['diosmina'], ['hesperidina'], ['otilonio'], ['flunarizina'],
  ['betahistina'], ['ácido acetilsalicílico', 'acetilsalicílico'], ['tiocolchicósido'], ['bicarbonato'], ['ácido cítrico', 'cítrico'],
  ['ciprofibrato'], ['pancreatina'], ['dobesilato de calcio', 'dobesilato'], ['subsalicilato de bismuto', 'subsalicilato'],
  ['bromfeniramina'],
].map((nombres) => ({
  nombre: nombres[0],
  nombres,
  regla: new RegExp(`\\b(${nombres.map((n) => normalizar(n)).join('|')})\\b`),
}));

/* Los que el primer renglón de la nota (la composición, escrita con su fuente
   y aprobada) nombra y el nombre no: el buscador los suma al producto, así
   "fluconazol" encuentra también Diflucan y "sildenafil", Viagra. Solo la
   composición, nunca para qué sirve: decidir eso no le toca al buscador. Con
   todos sus nombres: "butilhioscina" encuentra Buscapina, que la nota llama
   hioscina. */
export function activosDe(nombre, nota) {
  if (!nota) return [];
  const composicion = normalizar(nota.split('\n')[0]);
  const delNombre = normalizar(nombre);
  return ACTIVOS.filter(({ regla }) => regla.test(composicion) && !regla.test(delNombre)).flatMap(({ nombres }) =>
    nombres.map(normalizar),
  );
}
