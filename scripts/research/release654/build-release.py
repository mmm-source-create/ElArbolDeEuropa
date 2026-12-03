# 6.5.4 · MacCarthy from the Dictionary of Irish Biography and the Castiglione line from Milan to Mantua.
import json
DIB='https://www.dib.ie/biography/'
TRE='https://www.treccani.it/enciclopedia/'
SRC={
 'dibdomnall':{'title':'Dictionary of Irish Biography · «Mac Carthaig (MacCarthy), Domnall Mór»','url':DIB+'mac-carthaig-maccarthy-domnall-mor-a5000','terr':['Irlanda','Desmond']},
 'dibfingen':{'title':'Dictionary of Irish Biography · «MacCarthy (Mac Carthaig), Fingen»','url':DIB+'maccarthy-mac-carthaig-fingen-a5002','terr':['Irlanda','Desmond']},
 'dibcallaghan':{'title':'Dictionary of Irish Biography · «MacCarthy, Callaghan»','url':DIB+'maccarthy-callaghan-a5121','terr':['Irlanda']},
 'dibdonogh':{'title':'Dictionary of Irish Biography · «MacCarthy, Donogh»','url':DIB+'maccarthy-donogh-a5128','terr':['Irlanda']},
 'dibdonough':{'title':'Dictionary of Irish Biography · «MacCarthy, Donough»','url':DIB+'maccarthy-donough-a5129','terr':['Irlanda']},
 'dibjustin':{'title':'Dictionary of Irish Biography · «MacCarthy, Justin»','url':DIB+'maccarthy-justin-a5134','terr':['Irlanda','Francia']},
 'cristoforo':{'title':'Paolo Mari · «Castiglioni, Cristoforo» · Dizionario Biografico degli Italiani, vol. 22 (1979)','url':TRE+'cristoforo-castiglioni_(Dizionario-Biografico)/','terr':['Milán','Mantua']},
 'baldassarre':{'title':'Treccani · Baldassarre Castiglione','url':TRE+'baldassarre-castiglione_(Dizionario-Biografico)/','terr':['Mantua']},
}
def s(key,loc,locEn): return {'title':SRC[key]['title'],'url':SRC[key]['url'],'locator':loc,'locatorEn':locEn}
def q(key,text): return s(key,f'«{text}».',f'“{text}”.')
def date(valor,cal,prec,nota,src,certeza='documentada'): return {'tipo':'precisa','valor':valor,'calendario':cal,'precision':prec,'certeza':certeza,'nota':nota,'fuentes':[src]}

# Passages copied from the entries (DIB read in the user's browser on 2026-12-03; Treccani by HTTP).
DM_REIGN=q('dibdomnall','Domnall Mór (d. 1206), king of Desmond, succeeded when his father, Diarmait Mac Carthaig (qv), was murdered on 6 November 1185')
DG_FATHER=q('dibfingen','Domnall Got was a son of Domnall Mór (qv) and a younger brother to Diarmait Dúna Droignéin (qv)')
DG_DEATH=q('dibfingen','According to the Annals of Inisfallen, Domnall Got Cairprech was finally tricked and killed (29 August 1252) by John fitz Thomas FitzGerald (qv)')
F_FATHER=q('dibfingen','He apparently succeeded his father, Domnall Got Cairprech MacCarthy (d. 1252), as king of Desmond on the latter\'s death')
F_DEATH=q('dibfingen','He was killed during an attack on Kinsale (29 September 1261) and was succeeded as king of Desmond by his brother, Cormac')
CA_FATHER=q('dibcallaghan','the son of Donough MacCarthy (qv) (1594–1665), 1st earl of Clancarty, of Macroom, Co. Cork, and Eleanor Butler')
CA_DEATH=q('dibcallaghan','When the earl died suddenly from apoplexy in Dublin in 1676 […] he was buried at Christ Church cathedral on the evening of 21 November 1676')
D4_FATHER=q('dibdonogh','only son of Callaghan MacCarthy (qv) (second son of Donough MacCarthy (qv), 1st earl)')
J_BIRTH=q('dibjustin','MacCarthy, Justin (c.1643–1694), Viscount Mountcashel and Baron Castleinch')
CR_BIRTH=q('cristoforo','Nacque in nobile e potente famiglia a Milano nel 1345, da Francesco e da Barbara di Guglielmo Birago')
CR_DEATH=q('cristoforo','si ritirò dall\'insegnamento nel 1423 […] e morì a Pavia il 16 maggio 1425')
BC_FATHER=q('cristoforo','Ebbe sei figli da Antonia da Baggio: Giovanni, Caterina, Francesco, Orsina, Isabella e Baldassarre. Quest\'ultimo fu capitano di ventura e capostipite dei Castiglione di Mantova')
C2_FATHER=q('cristoforo','da suo figlio Cristoforo nacque il Baldassarre autore del Cortegiano')
C2_DEATH=q('baldassarre','il padre, il quale perse la vita nel 1499 dopo una lunga agonia a seguito delle ferite riportate nella battaglia di Fornovo')

PEOPLE=[
 {"id":"DOMNALLGOTMAC","nombre":"Domnall Got Cairprech MacCarthy","dinastia":"MacCarthy","reinos":["Irlanda","Desmond"],"titulo":"Rey","padre":"DOMNALLMORMAC","muer":1252,"slug":"domnall-got-cairprech-maccarthy","aliases":["Domnall Got Cairprech Mac Carthaig","Domhnall Gall Cairbreach Mac Cárthaigh","Donal Gott MacCarthy"],
  "documentacion":{"notas":[{"campo":"Gobiernos","estado":"aclaracion","texto":"El Dictionary of Irish Biography considera probable, sin asegurarlo, que fuera rey de Desmond tras la muerte de su hermano Cormac Finn en 1247; por eso no se registra un reinado con fechas."}],
   "fechas":{"muer":date("1252-08-29","juliano","dia","Muerto a traición por John fitz Thomas FitzGerald, según los Anales de Inisfallen que cita el DIB.",DG_DEATH)}}},
 {"id":"FINGENMAC1261","nombre":"Fíngen MacCarthy","dinastia":"MacCarthy","reinos":["Irlanda","Desmond"],"titulo":"Rey","padre":"DOMNALLGOTMAC","muer":1261,"slug":"fingen-maccarthy","aliases":["Fingen Mac Carthaig","Fínghin Mac Cárthaigh","Fineen MacCarthy","Fínghin Reanna Róin"],
  "gobiernos":[{"territorio":"Desmond","desde":1252,"hasta":1261,"titulo":"Rey","clase":"reinado","condicion":"efectivo"}],
  "documentacion":{"fechas":{"muer":date("1261-09-29","juliano","dia","Muerto en un ataque contra Kinsale.",F_DEATH)}}},
 {"id":"CALLAGHAN3CLANCARTY","nombre":"Callaghan MacCarthy, III conde de Clancarty","dinastia":"MacCarthy","reinos":["Irlanda"],"titulo":"Conde de Clancarty","padre":"DONOUGH1CLANCARTY","muer":1676,"slug":"callaghan-maccarthy-iii-conde-de-clancarty","aliases":["Callaghan MacCarty, 3rd Earl of Clancarty","Callaghan MacCarthy"],
  "documentacion":{"fechas":{"muer":date("1676","juliano","ano","Muerto de apoplejía en Dublín en 1676. Su propia ficha del DIB da el 21 de noviembre como día del entierro; la de su hijo lo da como día de la muerte.",CA_DEATH)}}},
 {"id":"CRISTOFOROCASTIGLIONI","nombre":"Cristoforo Castiglioni","dinastia":"Castiglione-Mantua","reinos":["Milán"],"titulo":"Jurista","nac":1345,"muer":1425,"slug":"cristoforo-castiglioni","aliases":["Cristoforo da Castiglione","Christophorus Castellioneus","Cristoforo Castiglione, jurista"],
  "documentacion":{"fechas":{"nac":date("1345","juliano","ano","Nacido en Milán en 1345; no se conoce el día.",CR_BIRTH),"muer":date("1425-05-16","juliano","dia","Muerto en Pavía.",CR_DEATH)}}},
 {"id":"BALDASSARRECASTIGLIONECONDOT","nombre":"Baldassarre Castiglione, condotiero","dinastia":"Castiglione-Mantua","reinos":["Mantua"],"titulo":"Condotiero","padre":"CRISTOFOROCASTIGLIONI","slug":"baldassarre-castiglione-condotiero","aliases":["Baldassarre Castiglioni","Baldassarre da Castiglione, capitano di ventura"]},
]

REV=lambda *sources,c='documented':{"reviewedAt":"2026-12-03","editor":"El Árbol de Europa","certainty":c,"sources":list(sources)}
REVIEWS={
 "person:DOMNALLMORMAC:government:Desmond:1185:1206:Rey":REV(DM_REIGN),
 "person:DOMNALLGOTMAC:father":REV(DG_FATHER),
 "person:DOMNALLGOTMAC:death":REV(DG_DEATH),
 "person:FINGENMAC1261:father":REV(F_FATHER),
 "person:FINGENMAC1261:death":REV(F_DEATH),
 "person:FINGENMAC1261:government:Desmond:1252:1261:Rey":REV(F_FATHER,F_DEATH,c='inferred'),
 "person:CALLAGHAN3CLANCARTY:father":REV(CA_FATHER),
 "person:CALLAGHAN3CLANCARTY:death":REV(CA_DEATH),
 "person:DONOUGH4CLANCARTY:father":REV(D4_FATHER),
 "person:CRISTOFOROCASTIGLIONI:birth":REV(CR_BIRTH),
 "person:CRISTOFOROCASTIGLIONI:death":REV(CR_DEATH),
 "person:BALDASSARRECASTIGLIONECONDOT:father":REV(BC_FATHER),
 "person:CRISTOFOROCASTIGLIONE:father":REV(C2_FATHER),
 "person:CRISTOFOROCASTIGLIONE:death":REV(C2_DEATH),
}

BIOS={
 "DOMNALLGOTMAC":{"name":"Domnall Got Cairprech MacCarthy","role":"Prince of Desmond",
  "resumen":"Hijo de Domnall Mór MacCarthy. Desde 1232 se hizo con una base de poder en Cairbre, en el suroeste de Cork, fundó el convento franciscano de Timoleague en 1240 y probablemente fue rey de Desmond desde 1247. Murió asesinado en 1252.",
  "summary":"Son of Domnall Mór MacCarthy. From 1232 he built a power base in Cairbre, in south-west Cork, founded the Franciscan friary of Timoleague in 1240 and probably became king of Desmond in 1247. He was murdered in 1252.",
  "parts":[["Cairbre","Cairbre","Era hijo de Domnall Mór, rey de Desmond, y hermano menor de Diarmait Dúna Droignéin. Apareció en 1232 y fue eliminando a sus rivales dentro de la familia hasta asentar su poder en Cairbre, en el suroeste de Cork. De ahí procede su sobrenombre, Cairprech.","He was the son of Domnall Mór, king of Desmond, and a younger brother of Diarmait Dúna Droignéin. He emerged in 1232 and removed his rivals within the family until his power was established in Cairbre, in south-west Cork. His epithet, Cairprech, comes from it."],
   ["Timoleague y la realeza","Timoleague and the kingship","En 1240 fundó el convento franciscano de Timoleague, prueba de su poder y prestigio. Según el Dictionary of Irish Biography, probablemente alcanzó la realeza de Desmond tras la muerte de su hermano Cormac Finn en 1247.","In 1240 he founded the Franciscan friary of Timoleague, evidence of his power and prestige. According to the Dictionary of Irish Biography, he probably became king of Desmond after the death of his brother Cormac Finn in 1247."],
   ["Muerte","Death","Según los Anales de Inisfallen, John fitz Thomas FitzGerald lo atrajo con engaños y lo mató el 29 de agosto de 1252. Su hijo Fíngen le sucedió y vengó su muerte.","According to the Annals of Inisfallen, John fitz Thomas FitzGerald tricked and killed him on 29 August 1252. His son Fíngen succeeded him and avenged his death."]],
  "refs":["dibfingen"]},
 "FINGENMAC1261":{"name":"Fíngen MacCarthy","role":"King of Desmond",
  "resumen":"Rey de Desmond desde 1252 y el gobernante irlandés más destacado de Munster en sus últimos años. El 24 de julio de 1261 derrotó en Callann al justiciar y a los magnates anglonormandos. Murió el 29 de septiembre de ese año atacando Kinsale.",
  "summary":"King of Desmond from 1252 and the most prominent Irish ruler of Munster in his last years. On 24 July 1261 he defeated the justiciar and the Anglo-Norman magnates at Callan. He was killed on 29 September that year attacking Kinsale.",
  "parts":[["Sucesor de Domnall Got","Successor of Domnall Got","Hijo de Domnall Got Cairprech MacCarthy, al parecer le sucedió como rey de Desmond cuando este murió en 1252. No se conoce el nombre de su madre. Aprovechó la base de poder que su padre había creado en Cairbre.","The son of Domnall Got Cairprech MacCarthy, he apparently succeeded him as king of Desmond when his father died in 1252. His mother's name is not known. He built on the power base his father had created in Cairbre."],
   ["Callann, 1261","Callan, 1261","Tras años de ataques contra los asentamientos anglonormandos, el 24 de julio de 1261 aprovechó el terreno abrupto de Callann, en las colinas sobre Kenmare, para infligir una derrota catastrófica al justiciar y a los magnates de Desmond. Entre los muertos estuvieron John fitz Thomas FitzGerald, que había matado a su padre, y su heredero Maurice. Su primo y rival Domnall Ruad MacCarthy luchaba en el bando contrario.","After years of attacks on Anglo-Norman settlements, on 24 July 1261 he used the rugged ground of Callan, in the hills above Kenmare, to inflict a catastrophic defeat on the justiciar and the magnates of Desmond. Among the dead were John fitz Thomas FitzGerald, who had killed his father, and his heir Maurice. His cousin and rival Domnall Ruad MacCarthy fought on the other side."],
   ["Kinsale","Kinsale","Murió el 29 de septiembre de 1261 en un ataque contra Kinsale. Le sucedió como rey de Desmond su hermano Cormac.","He was killed on 29 September 1261 during an attack on Kinsale. His brother Cormac succeeded him as king of Desmond."]],
  "refs":["dibfingen"]},
 "CALLAGHAN3CLANCARTY":{"name":"Callaghan MacCarthy, 3rd Earl of Clancarty","role":"Earl of Clancarty",
  "resumen":"Segundo hijo del primer conde de Clancarty. Educado en Francia para la Iglesia, dejó el seminario y en 1666 reclamó el condado tras la muerte de su hermano y de su sobrino. Se casó con Elizabeth Fitzgerald, hija del conde de Kildare, y murió en Dublín en 1676.",
  "summary":"Second son of the first Earl of Clancarty. Educated in France for the Church, he left the seminary and in 1666 claimed the earldom after the deaths of his brother and nephew. He married Elizabeth Fitzgerald, daughter of the Earl of Kildare, and died in Dublin in 1676.",
  "parts":[["Exilio y formación","Exile and education","Nació en Irlanda a finales de la década de 1630, segundo de los tres hijos de Donough MacCarthy, primer conde de Clancarty, y de Eleanor Butler, hermana del duque de Ormond. Con su familia en el exilio, pasó varios años en Port-Royal con su madre, entró en un seminario y en 1664 estudiaba en el colegio irlandés de Toulouse.","He was born in Ireland in the late 1630s, the second of three sons of Donough MacCarthy, first Earl of Clancarty, and of Eleanor Butler, sister of the Duke of Ormonde. With his family in exile, he spent several years at Port-Royal with his mother, entered a seminary and by 1664 was a student at the Irish college in Toulouse."],
   ["Conde de Clancarty","Earl of Clancarty","Su hermano mayor, Charles, murió en la batalla naval de Solebay en 1665. Se esperaba que heredara Justin, pero Callaghan dejó los estudios y volvió a Londres en septiembre de 1666 para reclamar el título y las tierras que su padre había recuperado. En 1667 se casó con Elizabeth Fitzgerald, hija del decimosexto conde de Kildare; tuvieron un hijo, Donough, y cuatro hijas.","His elder brother, Charles, was killed at the naval battle of Solebay in 1665. Justin had been expected to inherit, but Callaghan abandoned his studies and returned to London in September 1666 to claim the title and the lands his father had recovered. In 1667 he married Elizabeth Fitzgerald, daughter of the sixteenth Earl of Kildare; they had a son, Donough, and four daughters."],
   ["Muerte","Death","Se adaptó a la Iglesia de Irlanda, aunque al morir de apoplejía en Dublín en 1676 se le describió como ajeno a ella. Fue enterrado en la catedral de Christ Church la tarde del 21 de noviembre de 1676.","He conformed to the Church of Ireland, although when he died suddenly of apoplexy in Dublin in 1676 he was described as outside it. He was buried at Christ Church cathedral on the evening of 21 November 1676."]],
  "refs":["dibcallaghan","dibdonogh"]},
 "CRISTOFOROCASTIGLIONI":{"name":"Cristoforo Castiglioni","role":"Jurist",
  "resumen":"Jurista milanés, profesor de derecho en Pavía durante más de cuarenta años. Nació en Milán en 1345 y murió en Pavía el 16 de mayo de 1425. Su hijo Baldassarre fundó la rama mantuana de los Castiglione, de la que nació el autor de El cortesano.",
  "summary":"A Milanese jurist who taught law at Pavia for more than forty years. He was born in Milan in 1345 and died at Pavia on 16 May 1425. His son Baldassarre founded the Mantuan branch of the Castiglione, into which the author of The Book of the Courtier was born.",
  "parts":[["Origen","Origin","Nació en Milán en 1345 en una familia noble y poderosa, hijo de Francesco y de Barbara Birago. Estudió derecho, casi con seguridad en Pavía, donde se doctoró el 24 de noviembre de 1376 y entró en el colegio de doctores juristas en enero de 1377.","He was born in Milan in 1345 into a noble and powerful family, the son of Francesco and Barbara Birago. He studied law, almost certainly at Pavia, where he took his doctorate on 24 November 1376 and joined the college of doctors of law in January 1377."],
   ["Profesor en Pavía","Professor at Pavia","Enseñó derecho en la universidad de Pavía desde 1378 o 1380 y se retiró, ya muy anciano, en 1423. Sus consilia, dictámenes sobre casos concretos, prestan atención a la jurisdicción y al orden de las decisiones.","He taught law at the university of Pavia from 1378 or 1380 and retired, by then very old, in 1423. His consilia, opinions on particular cases, pay attention to jurisdiction and to the order of decisions."],
   ["Muerte y descendencia","Death and descendants","Murió en Pavía el 16 de mayo de 1425 y fue enterrado en la iglesia dominica de Santo Tomás. Tuvo seis hijos con Antonia da Baggio. El menor, Baldassarre, fue capitán de ventura y fundador de los Castiglione de Mantua; su hijo Cristoforo fue el padre de Baldassare Castiglione, autor de El cortesano.","He died at Pavia on 16 May 1425 and was buried in the Dominican church of San Tommaso. He had six children with Antonia da Baggio. The last, Baldassarre, was a condottiere and the founder of the Castiglione of Mantua; his son Cristoforo was the father of Baldassare Castiglione, author of The Book of the Courtier."]],
  "refs":["cristoforo"]},
 "BALDASSARRECASTIGLIONECONDOT":{"name":"Baldassarre Castiglione, condottiere","role":"Condottiere",
  "resumen":"Hijo del jurista milanés Cristoforo Castiglioni y de Antonia da Baggio. Capitán de ventura, fundó la rama de los Castiglione de Mantua. Fue padre de Cristoforo Castiglione y abuelo del autor de El cortesano.",
  "summary":"Son of the Milanese jurist Cristoforo Castiglioni and of Antonia da Baggio. A condottiere, he founded the branch of the Castiglione of Mantua. He was the father of Cristoforo Castiglione and the grandfather of the author of The Book of the Courtier.",
  "parts":[["Familia","Family","Era el menor de los seis hijos del jurista Cristoforo Castiglioni, profesor en Pavía, y de Antonia da Baggio.","He was the youngest of the six children of the jurist Cristoforo Castiglioni, a professor at Pavia, and of Antonia da Baggio."],
   ["Los Castiglione de Mantua","The Castiglione of Mantua","Según el Dizionario Biografico degli Italiani fue capitán de ventura y fundador de los Castiglione de Mantua. Su hijo Cristoforo sirvió a los Gonzaga, se casó con Aloisa Gonzaga y fue padre de Baldassare Castiglione, nacido en Casatico en 1478.","According to the Dizionario Biografico degli Italiani he was a condottiere and the founder of the Castiglione of Mantua. His son Cristoforo served the Gonzaga, married Aloisa Gonzaga and was the father of Baldassare Castiglione, born at Casatico in 1478."]],
  "refs":["cristoforo"]},
}

people_json={pid:{"name":b["name"],"role":b["role"],"aliases":next(p for p in PEOPLE if p["id"]==pid)["aliases"],"resumen":b["resumen"],"summary":b["summary"],"refs":[{"titulo":SRC[k]["title"],"url":SRC[k]["url"]} for k in b["refs"]],"parts":b["parts"]} for pid,b in BIOS.items()}
import os; os.makedirs('src/content/v654',exist_ok=True)
json.dump(people_json,open('src/content/v654/people.json','w'),ensure_ascii=False,indent=1)
json.dump({k:{'titulo':v['title'],'url':v['url'],'territorios':v['terr']} for k,v in SRC.items()},open('src/content/v654/sources.json','w'),ensure_ascii=False,indent=1)
open('src/evidence/release654Reviews.js','w').write('// 6.5.4 · MacCarthy (DIB) and Castiglione (Treccani): each claim tied to the passage that states it.\nexport const RELEASE_654_REVIEWS='+json.dumps(REVIEWS,ensure_ascii=False,indent=2)+';\n')

# personas.js
p='src/data/personas.js'; t=open(p).read()
assert '"FINGENMAC1261"' not in t
line=lambda x:'  '+json.dumps(x,ensure_ascii=False,separators=(',',':'))+','
def after(anchor_id,items):
 global t
 anchor=next(l for l in t.split('\n') if l.strip().startswith('{"id":"%s"'%anchor_id))
 t=t.replace(anchor,anchor+'\n'+'\n'.join(line(x) for x in items),1)
after('DOMNALLMORMAC',PEOPLE[0:2])
after('JUSTINMOUNTCASHEL',PEOPLE[2:3])
after('CRISTOFOROCASTIGLIONE',PEOPLE[3:5])
# The fourth earl now has his father; Justin's birth year is approximate in the DIB.
old='"titulo":"Conde de Clancarty","nac":1668'; assert old in t
t=t.replace(old,'"titulo":"Conde de Clancarty","padre":"CALLAGHAN3CLANCARTY","nac":1668',1)
old='"titulo":"Vizconde de Mountcashel / General","padre":"DONOUGH1CLANCARTY","muer":1694'; assert old in t
t=t.replace(old,'"titulo":"Vizconde de Mountcashel / General","padre":"DONOUGH1CLANCARTY","nac":1643,"nacAprox":true,"muer":1694',1)
old='"fechas":{"muer":{"tipo":"precisa","valor":"1694-07-01"'; assert old in t
t=t.replace(old,'"fechas":{"nac":'+json.dumps(date("1643","juliano","ano","Hacia 1643, según el DIB; la fuente no da una fecha exacta.",J_BIRTH,certeza="aproximada"),ensure_ascii=False,separators=(',',':'))+',"muer":{"tipo":"precisa","valor":"1694-07-01"',1)
# Baldassare's father gains his own father and the death year stated by the DBI.
old='{"id":"CRISTOFOROCASTIGLIONE","nombre":"Cristoforo Castiglione","dinastia":"Castiglione-Mantua","reinos":["Mantua"],"titulo":"Noble y militar","muer":1499,"conyuges":["LUIGIAGONZAGACASTIGLIONE"]}'
assert old in t
t=t.replace(old,old[:-1]+',"padre":"BALDASSARRECASTIGLIONECONDOT","documentacion":{"fechas":{"muer":'+json.dumps(date("1499","juliano","ano","Muerto en 1499 tras una larga agonía por las heridas recibidas en Fornovo.",C2_DEATH),ensure_ascii=False,separators=(',',':'))+'}}}',1)
open(p,'w').write(t)
print('ok')
