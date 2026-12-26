import {TERRITORIOS,TITULOS_POR_CLASE,CONDICIONES,gobiernoEfectivo} from '../../../src/data/territorios.js';
export function auditarTerritorios(personas, catalogo=TERRITORIOS) {
 const issues=[]; const add=(severity,code,subject,message)=>issues.push({severity,code,subject,message});
 const gobiernos=[];
 for(const [nombre,t] of Object.entries(catalogo)) {
  if(!['entidad','compuesta','agrupacion'].includes(t.naturaleza)) add('ERROR','ENTITY_NATURE',nombre,'Naturaleza no válida');
  if(!t.clase) add('ERROR','ENTITY_CLASS',nombre,'Falta la clase territorial');
  for(const hijo of t.componentes||[]) if(!catalogo[hijo]) add('ERROR','COMPONENT_UNKNOWN',nombre,`Componente desconocido: ${hijo}`);
  const visit=(n,path=[])=>{if(path.includes(n)){add('ERROR','COMPONENT_CYCLE',nombre,[...path,n].join(' → '));return;}for(const h of catalogo[n]?.componentes||[])visit(h,[...path,n]);};visit(nombre);
 }
 for(const p of personas) {
  for(const t of p.reinos||[]) if(!catalogo[t])add('ERROR','TERRITORY_UNKNOWN',p.id,t);
  const seen=new Set();
  for(const [i,g] of (p.gobiernos||[]).entries()) {
   const key=`${p.id}#${i+1}`;gobiernos.push({p,g,key});
   for(const field of ['territorio','titulo','clase','condicion'])if(!g[field])add('ERROR',`GOV_${field.toUpperCase()}_MISSING`,key,`Falta ${field}`);
   const t=catalogo[g.territorio];
   if(!t)add('ERROR','GOV_TERRITORY_UNKNOWN',key,g.territorio);
   if(t?.naturaleza==='compuesta'&&Number.isFinite(t.desde)&&g.desde<t.desde)add('ERROR','GOV_BEFORE_ENTITY',key,`Gobierno anterior a la formación de ${g.territorio} en ${t.desde}`);
   if(t?.naturaleza==='agrupacion')add('ERROR','GROUP_GOVERNMENT',key,`${g.territorio} es una agrupación, no admite gobiernos`);
   // 8.8.0: a rival prelate (the Utrecht schism) keeps the see's own title without becoming effective.
   // 9.4: so does a co-ruling Welf brother (Lüneburg), with the ducal title of the principality.
   // Lote 978: and Ramon Berenguer IV, who ruled Aragon as Petronilla's consort with the title of prince.
   const provincialSovereign=g.clase==='gobierno'&&['efectivo','ocupación','rival','corregente','rama','jure uxoris'].includes(g.condicion)&&t?.titulosDeGobierno?.includes(g.titulo);
   if(!TITULOS_POR_CLASE[g.clase]?.includes(g.titulo)&&!provincialSovereign)add('ERROR','TITLE_CLASS_MISMATCH',key,`${g.titulo} no corresponde a ${g.clase}`);
   if(!CONDICIONES.includes(g.condicion))add('ERROR','CONDITION_UNKNOWN',key,g.condicion);
   if(!Number.isFinite(g.desde)||!Number.isFinite(g.hasta)||g.desde>g.hasta)add('ERROR','GOV_DATES',key,'Intervalo no válido');
   if(g.efectivo===true&&['titular','pretensión'].includes(g.condicion))add('ERROR','CONDITION_CONTRADICTION',key,'Título nominal marcado efectivo');
   if(g.condicion==='rama'&&!g.ambito)add('ERROR','BRANCH_SCOPE_MISSING',key,'Falta ámbito de la rama');
   if(g.titulo?.includes('/'))add('ERROR','TITLE_AMBIGUOUS',key,g.titulo);
   const sig=[g.territorio,g.desde,g.hasta,g.clase,g.condicion,g.ambito||''].join('|');
   if(seen.has(sig))add('ERROR','DUPLICATE_GOVERNMENT',key,sig);seen.add(sig);
   const territorial=(t?.etapas||[]).map(e=>e.clase).concat(t?.clase||[]);
   const normalize=c=>({reino:'reinado',estado_pontificio:'pontificado',territorio_compuesto:'gobierno',republica:'gobierno'})[c]||c;
   // 6.1.3: the English Commonwealth (Cromwell’s protectorate) was a government, not a reign.
   const permitidas={Inglaterra:['gobierno'],Escocia:['gobierno'],Irlanda:['gobierno'],'Imperio otomano':['emirato'],Croacia:['banato'],Transilvania:['gobierno'], 'Transilvania habsbúrgica':['gobierno'],Valaquia:['voivodato'],Moldavia:['voivodato'],Bulgaria:['zarato'],Serbia:['despotado','gobierno'],Rusia:['principado'],Sajonia:['ducado'],Baviera:['electorado'],Brandeburgo:['margraviato'],Palatinado:['condado','principado'],Florencia:['ducado'],Nassau:['señorío','principado','ducado'],Urbino:['condado'],Anjou:['condado'],Hannover:['electorado'],Milán:['gobierno'], 'Países Bajos':['reinado'], 'Austria Interior':['ducado','archiducado','gobierno'], Silesia:['gobierno'], Moravia:['gobierno'], 'Palatinado-Neoburgo':['gobierno'],
     // 6.3.4: the French occupation of Savoy (1536–1559) is a government, not a ducal reign.
     Saboya:['gobierno'],
     // 7.0.3: the Serbian uprising was led by an elected supreme leader, not a prince; Brunswick-Wolfenbüttel was a duchy.
     'Principado de Brunswick-Wolfenbüttel':['ducado']};
   // A delegated administrator's office does not turn a county into a new
   // "government" territory. Validate the office and sovereign separately.
   const delegatedOffice=g.condicion==='gobierno delegado'&&g.soberano&&g.soberano!==p.id
     && (g.clase==='gobierno'&&['Gobernador','Gobernadora','Vicario general','Procurador','Virrey'].includes(g.titulo)
       || g.clase==='ducado'&&['Duque','Duquesa'].includes(g.titulo));
   if(g.titulo==='Virrey'&&!delegatedOffice)add('ERROR','DELEGATED_SOVEREIGN_MISSING',key,'El virrey requiere un gobierno delegado en nombre de otro soberano');
   // A sourced nominal office is not effective sovereignty or a change of territorial rank.
   const nominalOffice=g.clase==='gobierno'&&g.condicion==='titular'&&t?.titulosTitulares?.includes(g.titulo);
   const provincialBan=g.territorio==='Eslavonia'&&g.clase==='banato'&&g.titulo==='Ban';
   const documentedMoravianPrince=g.territorio==='Moravia'&&p.id==='OTAK1'&&g.desde===1223&&g.hasta===1223&&g.titulo==='Príncipe'&&g.clase==='principado';
   if(t&& !provincialSovereign && !nominalOffice && !delegatedOffice && !provincialBan && !documentedMoravianPrince && !(g.clase==='gobierno'&&g.condicion==='regencia') && !['regencia','estatuderato'].includes(g.clase)&& !territorial.map(normalize).concat(permitidas[g.territorio]||[]).includes(g.clase))add('ERROR','TERRITORY_CLASS_MISMATCH',key,`${g.territorio}: ${g.clase} no concuerda con su rango documentado`);
  }
 }
 for(let i=0;i<gobiernos.length;i++)for(let j=i+1;j<gobiernos.length;j++){
  const a=gobiernos[i],b=gobiernos[j];
  if(a.p.id===b.p.id||a.g.territorio!==b.g.territorio||a.g.clase!==b.g.clase)continue;
  if(!gobiernoEfectivo(a.g)||!gobiernoEfectivo(b.g))continue;
  if(Math.max(a.g.desde,b.g.desde)>=Math.min(a.g.hasta,b.g.hasta))continue;
  if([a.g,b.g].some(g=>['corregente','jure uxoris'].includes(g.condicion)))continue;
  if(a.g.soberano===b.p.id||b.g.soberano===a.p.id)continue;
  // Distinct provincial stadholder commissions are delegated offices, not
  // rival successions to a single sovereign throne. Their dated map scopes
  // are checked separately by the regional authority tests.
  if([a.g,b.g].every(g=>g.clase==='estatuderato'&&g.condicion==='gobierno delegado'&&g.ambito)&&a.g.ambito!==b.g.ambito)continue;
  if([a.g,b.g].some(g=>g.condicion==='rama') && a.g.ambito!==b.g.ambito)continue;
  add('WARNING','SUCCESSION_OVERLAP',`${a.key}/${b.key}`,`${a.g.territorio}: ${a.p.nombre} (${a.g.desde}–${a.g.hasta}) / ${b.p.nombre} (${b.g.desde}–${b.g.hasta})`);
 }
 return issues;
}
