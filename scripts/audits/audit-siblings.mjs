// V14 · Hermanos con la filiación desigual: hijos de un mismo progenitor de los que unos tienen registrado el otro
// progenitor y otros no. Es una lista de casos por investigar, nunca una deducción: puede tratarse de medios hermanos.
//   node scripts/audits/audit-siblings.mjs            muestra los casos sin explicar y las ausencias justificadas
import {PERSONAS} from '../../src/data/personas.js';

/** Ausencias investigadas en las que el dato no puede registrarse con una fuente. */
export const EXPLAINED_GAPS = {
  OLIVERIOMACHECOUL: 'Hijo del segundo matrimonio de Pedro I de Bretaña; su madre, Nicole, no está en el árbol.',
  ALIXDREUXSOISSONS: 'Hija del segundo matrimonio de Roberto I de Dreux; su madre, Hawise de Salisbury, no está en el árbol.',
  YOLANDACOUCY: 'Hija del primer matrimonio de Raúl I de Coucy; su madre, Inés de Henao, no está en el árbol.',
  TANGUYBRET: 'Hijo ilegítimo de Juan VI de Bretaña; no se sabe quién fue su madre.',
  PEDROBASTALENCON: 'Hijo ilegítimo de Pedro II de Alençon; no se sabe quién fue su madre.',
  MARIAABADESAALENCON: 'Hija ilegítima de Juan II de Alençon; no se sabe quién fue su madre.',
  JUANABASTNAV: 'Hija ilegítima de Carlos II de Navarra; su madre, Catalina de Esparza, no está en el árbol.',
  LEONELNAV: 'Hijo ilegítimo de Carlos II de Navarra; su madre, Catalina de Lizaso, no está en el árbol.',
  LANCELOTNAV: 'Hijo ilegítimo de Carlos III de Navarra; su madre, María Miguel de Esparza, no está en el árbol.',
  TOMASMARCHE: 'Hijo ilegítimo de Felipe VI; la madre no está en el árbol.',
  DIANAFRANCIA: 'Hija ilegítima de Enrique II de Francia; la madre no está en el árbol.',
  ENRIQUESAINTREMY: 'Hijo ilegítimo de Enrique II de Francia; la madre no está en el árbol.',
  PEDROCHARLOT: 'Hijo ilegítimo de Felipe II de Francia; la madre no está en el árbol.',
  EUDELINA: 'Hija ilegítima de Luis X; la madre no está en el árbol.',
  MARIASAINTVALLIER: 'Hija ilegítima de Luis XI; la madre no está en el árbol.',
  JUANAANGULEMABAR: 'Hija ilegítima de Carlos de Angulema; la madre no está en el árbol.',
  MAGDALENAJOUARRE: 'Hija ilegítima de Carlos de Angulema; la madre no está en el árbol.',
  SOUVERAINEANGULEMA: 'Hija ilegítima de Carlos de Angulema; la madre no está en el árbol.',
  JANETFLEMING: 'Hija ilegítima de Jacobo IV de Escocia; la madre no está en el árbol.',
  ISABELCHAUMONT: 'Hija ilegítima de Luis VI; la madre no está en el árbol.',
  EUDESFRA1096: 'Hijo probablemente ilegítimo de Felipe I; la madre no está en el árbol.',
  ENRIQUETAENTRAGUES: 'Hija del matrimonio de Marie Touchet con François de Balzac, que no está en el árbol.',
  FERNANDOALFONSOALF: 'Hijo ilegítimo de Alfonso I de Portugal; la madre no está en el árbol.',
  PEDROALFONSOAVIS: 'Hijo ilegítimo de Alfonso I de Portugal; la madre no está en el árbol.',
  ALFONSOMAESTREHOSP: 'Hijo ilegítimo de Alfonso I de Portugal; la madre no está en el árbol.',
  JUANALFONSOPORT1234: 'Hijo ilegítimo de Alfonso II de Portugal; la madre no está en el árbol.',
  ALFONSODINIS: 'Hijo ilegítimo de Alfonso III de Portugal; la madre no está en el árbol.',
  MARTINCHICHORRO: 'Hijo ilegítimo de Alfonso III de Portugal; la madre no está en el árbol.',
  LEONORALFONSOPORT: 'Hija ilegítima de Alfonso III de Portugal; la madre no está en el árbol.',
  RODRIGOALFONSOPORT: 'Hijo ilegítimo de Alfonso III de Portugal; la madre no está en el árbol.',
  ALFONSOSANCHESALB: 'Hijo ilegítimo de Dionisio I de Portugal; la madre no está en el árbol.',
  PEDROBARCELOS: 'Hijo ilegítimo de Dionisio I de Portugal; la madre no está en el árbol.',
  FERNANDOSANCHESPORT: 'Hijo ilegítimo de Dionisio I de Portugal; la madre no está en el árbol.',
  JUANALFONSOAROUCA: 'Hijo ilegítimo de Dionisio I de Portugal; la madre no está en el árbol.',
  MARIAALFONSOCERDA: 'Hija ilegítima de Dionisio I de Portugal; la madre no está en el árbol.',
  JUANMANUELGUARDA: 'Hijo ilegítimo de Eduardo I de Portugal; la madre no está en el árbol.',
  JORGELENCASTRE: 'Hijo ilegítimo de Juan II de Portugal; la madre no está en el árbol.',
  DUARTEARZBRAGA: 'Hijo ilegítimo de Juan III de Portugal; la madre no está en el árbol.',
  MARIACARNIDE: 'Hija ilegítima de Juan IV de Portugal; la madre no está en el árbol.',
  LUISACADAVAL: 'Hija ilegítima de Pedro II de Portugal; la madre no está en el árbol.',
  MIGUELLAFOES: 'Hijo ilegítimo de Pedro II de Portugal; la madre no está en el árbol.',
  JOSEARZBRAGA: 'Hijo ilegítimo de Pedro II de Portugal; la madre no está en el árbol.',
  ANTONIOPALHAVA: 'Hijo ilegítimo de Juan V de Portugal; la madre no está en el árbol.',
  GASPARPALHAVA: 'Hijo ilegítimo de Juan V de Portugal; la madre no está en el árbol.',
  JOSEPALHAVA: 'Hijo ilegítimo de Juan V de Portugal; la madre no está en el árbol.',
  NICOLAS1OPAVA: 'Hijo ilegítimo de Otakar II; la madre no está en el árbol.',
  SVIATOSLAVTVER: 'Hijo de la primera esposa de Yaroslav III, cuyo nombre MedLands da entre corchetes («[Natalia]»); no está en el árbol.',
  ROBERTOBORGSICILIA: 'MedLands (Burgundy Duchy) duda entre la primera y la segunda esposa de Roberto I de Borgoña.',
  SIMONBORG: 'MedLands (Burgundy Duchy) duda entre la primera y la segunda esposa de Roberto I de Borgoña.',
  JUANBORGCAMBRAI: 'Hijo ilegítimo de Juan Sin Miedo; la madre no está en el árbol.',
  GUIDOBORG: 'Hijo ilegítimo de Juan Sin Miedo; la madre no está en el árbol.',
  FELIPABORGROCHEBARON: 'Hija ilegítima de Juan Sin Miedo; la madre no está en el árbol.',
  CORNELIOBORG: 'Hijo ilegítimo de Felipe el Bueno; la madre no está en el árbol.',
  MARIABORGCHARNY: 'Hija ilegítima de Felipe el Bueno; la madre no está en el árbol.',
  ANTONIOGRANBASTARDO: 'Hijo ilegítimo de Felipe el Bueno; la madre no está en el árbol.',
  BALDUINOLILLE: 'Hijo ilegítimo de Felipe el Bueno; la madre no está en el árbol.',
  ANABORGRAVENSTEIN: 'Hija ilegítima de Felipe el Bueno; la madre no está en el árbol.',
  JUANBORGBRUJAS: 'Hijo ilegítimo de Felipe el Bueno; la madre no está en el árbol.',
  CATALINABORGLUYRIEUX: 'Hija ilegítima de Felipe el Bueno; la madre no está en el árbol.',
  MARGARITABORG1454: 'Hija ilegítima de Felipe el Bueno; la madre no está en el árbol.',
  RAFAELMERCATEL: 'Hijo ilegítimo de Felipe el Bueno; la madre no está en el árbol.',
  CORNELIABORG: 'Hija ilegítima de Felipe el Bueno; la madre no está en el árbol.',
  CATELINABORG: 'Hija ilegítima de Felipe el Bueno; la madre no está en el árbol.',
  YOLANDABORGAILLY: 'Hija ilegítima de Felipe el Bueno; la madre no está en el árbol.',
  DAVIDBORGUTR: 'Hijo ilegítimo de Felipe el Bueno; la madre no está en el árbol.',
  PHILIPPBORGUTR: 'Hijo ilegítimo de Felipe el Bueno; la madre no está en el árbol.',
  ALFONSOFADRIQUE: 'Hijo ilegítimo de Federico II de Sicilia, anterior a su matrimonio.',
  HERMANNCILLIFREISING: 'Hijo ilegítimo de Hermann II de Cilli.',
  MEDEACOLLEONI: 'Hija natural de Bartolomeo Colleoni; no consta que su madre sea Tisbe Martinengo.',
  GINEVRASFORZA: 'Hija ilegítima de Alessandro Sforza, nacida antes de su matrimonio con Costanza da Varano.',
  PETRURARESMOLD: 'Hijo ilegítimo de Esteban III de Moldavia.',
  STEFANDECANSKI: 'MedLands (Serbia) lo da como hijo ilegítimo de Milutin y de una amante sin nombre.',
  STEFANVLAD1SER: 'MedLands (Serbia) duda entre la segunda y la tercera esposa de Stefan Nemanjić.',
  BELOSLAVABUL: 'MedLands (Bulgaria) la da como hija de Ana, primera mujer de Iván Asen II, que no está en el árbol.',
  MATILDESABPORT: 'MedLands (Savoy) la da como hija de una primera esposa de Amadeo III, no de Matilde de Albon.',
  CATANJ: 'La madre se discute; MedLands (Hungary) no la registra entre los hijos de María de Bytom.',
  NIKITAROM: 'Treccani lo da como hermano de Anastasia Románovna, sin nombrar a la madre.',
  CONST2KAKH: 'Sin fuente localizada que nombre a la madre.',
  CHIAJNARARES: 'Sin fuente localizada que nombre a la madre.',
  ALMIRANTEBORBON: 'Hijo ilegítimo de Carlos I de Borbón; la madre no está en el árbol.',
  RENATONARBONA: 'Hijo ilegítimo de Carlos I de Borbón; MedLands no nombra a la madre.',
  HECTORBASTARDO: 'Hijo ilegítimo de Luis II de Borbón; MedLands no nombra a la madre.',
  JUANOBISPOPUY: 'Hijo ilegítimo de Juan I de Borbón; MedLands no nombra a la madre.',
  ALEJANDROBASTARDO: 'Hijo ilegítimo de Juan I de Borbón; MedLands no nombra a la madre.',
  JUANAFRAROUSSILLON: 'Hija legitimada de Luis XI y de Félise Reynard, que no está en el árbol.',
  LUISAMAISONBLANCHE: 'Hija natural de Luis XIV; la madre no está en el árbol.',
  ABATEBORBON: 'Hijo ilegítimo de Luis XV y de mademoiselle de Romans, que no está en el árbol.',
  CABALLEROORLEANS: 'Hijo legitimado de Felipe II de Orleans; la madre no está en el árbol.',
  FELIPAANGELICASEGUR: 'Hija legitimada de Felipe II de Orleans; la madre no está en el árbol.',
};

/** Children of one known parent whose siblings have the other parent recorded. */
export function unevenSiblings(people = PERSONAS) {
  const rows = [];
  for (const [known, missing] of [['padre', 'madre'], ['madre', 'padre']]) {
    const families = Map.groupBy(people.filter(p => p[known]), p => p[known]);
    for (const [parent, children] of families) {
      const partners = [...new Set(children.map(p => p[missing]).filter(Boolean))];
      if (!partners.length) continue;
      for (const child of children) if (!child[missing]) rows.push({id: child.id, missing, parent, partners});
    }
  }
  return rows;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const rows = unevenSiblings(), names = new Map(PERSONAS.map(p => [p.id, p.nombre]));
  const open = rows.filter(r => !EXPLAINED_GAPS[r.id]);
  console.log(`Hermanos con filiación desigual: ${rows.length} (${rows.length - open.length} justificados, ${open.length} por investigar)`);
  for (const r of open) console.log(`- ${r.id} ${names.get(r.id)}: falta ${r.missing}; sus hermanos por ${names.get(r.parent)} tienen ${r.partners.map(id => names.get(id)).join(' / ')}`);
}
