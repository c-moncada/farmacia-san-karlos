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
  /* 6 de diciembre de 2026: la tobramicina (sin ella, los colirios de tobramicina con dexametasona se
     juntaban como dexametasona sola) y "ciprofloxacino" y "moxifloxacino", como los escriben algunas notas. */
  ['ciprofloxacina', 'ciprofloxacino'], ['levofloxacina'], ['moxifloxacina', 'moxifloxacino'], ['norfloxacina'], ['doxiciclina'],
  ['tetraciclina'], ['clindamicina'], ['metronidazol'], ['tinidazol'], ['secnidazol'], ['nitrofurantoína'], ['trimetoprim', 'trimetoprima'],
  ['sulfametoxazol'], ['gentamicina'], ['tobramicina'], ['cloranfenicol'], ['lincomicina'], ['neomicina'], ['clostebol'], ['mupirocina'],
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
  /* 6 de diciembre de 2026: los de los colirios para la alergia y el glaucoma. El timolol y la dorzolamida
     van aunque no armen grupo: sin ellos, Krytantek (dorzolamida, timolol y brimonidina) pasaba por brimonidina sola. */
  ['olopatadina'], ['brimonidina'], ['timolol'], ['dorzolamida'],
].map(conRegla);

function conRegla(nombres) {
  return { nombre: nombres[0], nombres, regla: new RegExp(`\\b(${nombres.map((n) => normalizar(n)).join('|')})\\b`) };
}

/* Solo para el buscador (3 de diciembre de 2026): los que nombran las notas y
   ACTIVOS no tiene. No van en ACTIVOS porque ahí arman "Mismo componente" y
   /componente/…, que piden revisar cada grupo. Salieron de las palabras del
   primer renglón de las notas que el nombre del producto no dice. */
const SOLO_BUSCADOR = [
  ['algestona', 'dihidroxiprogesterona'], ['estradiol'], ['etinilestradiol'],
  ['levonorgestrel'], ['norgestrel'], ['noretisterona'], ['drospirenona'], ['dienogest'], ['ciproterona'], ['clormadinona'],
  ['progesterona'], ['medroxiprogesterona'], ['cabergolina'], ['clonazepam'], ['clordiazepóxido'], ['clidinio'],
  ['fentermina'], ['ergotamina'], ['litio'], ['risperidona'], ['levodopa'], ['carbidopa'], ['amantadina'], ['piracetam'],
  ['citicolina'], ['vincamina'], ['bumetanida'], ['metildopa'], ['isosorbida'], ['cilostazol'], ['heparina'],
  ['etamsilato'], ['hidrosmina'], ['ruscogeninas', 'ruscus', 'rusco'], ['ebastina'], ['ketotifeno'], ['carbinoxamina'],
  ['feniramina'], ['pirilamina'], ['triprolidina', 'tripolidina'], ['doxilamina'], ['meclizina'], ['pamabrom'],
  ['levodropropizina'], ['clenbuterol'], ['indometacina'], ['ácido mefenámico', 'mefenámico'], ['clonixinato'],
  ['metotrexato'], ['hidroxicloroquina'], ['minociclina'], ['penicilina'], ['bacitracina'], ['polimixina'], ['tirotricina'],
  ['paromomicina', 'aminosidina'], ['quinfamida'], ['nifuroxazida'], ['isoconazol'], ['clioquinol'], ['podofilina'],
  ['policresuleno'], ['decualinio'], ['cetilpiridinio'], ['benzalconio'], ['benzocaína'], ['dibucaína'], ['fenazopiridina'],
  ['flavoxato'], ['propinox'], ['cinitaprida'], ['metisoprinol', 'inosina pranobex'], ['metadoxina'], ['silimarina'],
  ['ácido ursodesoxicólico', 'ursodesoxicólico'], ['enoxolona'], ['colagenasa'], ['hidroquinona'], ['resorcina', 'resorcinol'],
  ['fitomenadiona', 'vitamina K'], ['benfotiamina'], ['nicotinamida'], ['taurina'], ['ornitina'], ['citidina'], ['uridina'],
  ['condroitina', 'condroitin'], ['bromelina'], ['papaína'], ['pepsina'], ['saccharomyces'], ['lactobacillus'],
  ['serenoa', 'palma enana'], ['valeriana'], ['pasiflora'], ['alcanfor'], ['mentol'], ['bismuto'], ['magnesio'], ['calcio'],
  ['potasio'], ['fluoruro'], ['yodopovidona', 'povidona'], ['insulina'], ['homatropina'], ['ácido algínico', 'algínico'],
  ['ácido salicílico', 'salicílico'], ['ácido bórico', 'bórico'], ['omega 3'],
  ['zinc'], ['vitamina C', 'ácido ascórbico'], ['vitamina D', 'vitamina D3', 'colecalciferol'], ['bacillus clausii'],
  ['hiedra', 'hedera helix'], ['fosfato de sodio'], ['DEET'],
  /* 6 de diciembre de 2026, de las notas del lote 18: los de las gotas para los ojos y los que faltaban. */
  ['ofloxacina', 'ofloxacino'], ['latanoprost'], ['azelastina'], ['metilcelulosa'], ['antipirina'],
  ['nepafenaco'], ['fluorometolona'], ['tetrizolina', 'tetrahidrozolina'], ['hipromelosa', 'hidroxipropilmetilcelulosa'],
  ['ácido hialurónico', 'hialurónico', 'hialuronato'], ['verapamilo'], ['disulfiram'], ['peróxido de benzoilo', 'benzoilo'],
  ['ciclobenzaprina'], ['glucosamina'], ['acexamato', 'ácido acexámico', 'acexámico'],
].map(conRegla);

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
  return [...ACTIVOS, ...SOLO_BUSCADOR].filter(({ regla }) => regla.test(composicion) && !regla.test(delNombre)).flatMap(({ nombres }) =>
    nombres.map(normalizar),
  );
}
