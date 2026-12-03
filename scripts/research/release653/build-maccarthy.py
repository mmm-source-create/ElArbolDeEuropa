# 6.5.3 · MacCarthy: house history, four members and the corrected source of Domnall Mór.
import json, re
DNB='Dictionary of National Biography, 1885-1900'
W='https://en.wikisource.org/wiki/Dictionary_of_National_Biography,_1885-1900/'
SRC={
 'cormac':{'title':f'William Arthur Jobson Archbold · «MacCarthy, Cormac Laidhir Oge» · {DNB}, vol. 34','url':W+'MacCarthy,_Cormac_Laidhir_Oge'},
 'donough':{'title':f'Thomas Seccombe · «MacCarthy, Donough» · {DNB}, vol. 34','url':W+'MacCarthy,_Donough'},
 'justin':{'title':f'Richard Bagwell · «MacCarthy, Justin» · {DNB}, vol. 34','url':W+'MacCarthy,_Justin'},
 'ai':{'title':'Annals of Inisfallen · ed. y trad. Seán Mac Airt · CELT, University College Cork','url':'https://celt.ucc.ie/published/T100004/index.html'},
 'wiki':{'title':'MacCarthy dynasty · Wikipedia (inglés)','url':'https://en.wikipedia.org/wiki/MacCarthy_dynasty'},
 'dibdonal':{'title':'Dictionary of Irish Biography: Donal MacCarthy Mór','url':'https://www.dib.ie/index.php/biography/maccarthy-mor-donal-a5138'},
 'florence':{'title':f'«MacCarthy Reagh, Florence» · {DNB}, vol. 34','url':W+'MacCarthy_Reagh,_Florence'},
}
def s(key,loc,locEn): return {**SRC[key],'locator':loc,'locatorEn':locEn}
def date(valor,cal,prec,nota,src): return {'tipo':'precisa','valor':valor,'calendario':cal,'precision':prec,'certeza':'documentada','nota':nota,'fuentes':[src]}

AI_DEATH=s('ai','AI1206.7: «Domnall son of Mac Carthaig, high-king of Mumu, died […] on the Kalends of December […] and on Friday».','AI1206.7: “Domnall son of Mac Carthaig, high-king of Mumu, died […] on the Kalends of December […] and on Friday”.')
C_DEATH=s('cormac','«He died in 1536, and was buried at Kilcrea».','“He died in 1536, and was buried at Kilcrea”.')
C_FATHER=s('cormac','«son of Cormac Laidhir MacCarthy, lord of Muskerry (d. 1494)».','“son of Cormac Laidhir MacCarthy, lord of Muskerry (d. 1494)”.')
D_BIRTH=s('donough','«Donogh MacCarthy, the first earl (1594-1665)».','“Donogh MacCarthy, the first earl (1594-1665)”.')
D_DEATH=s('donough','«He died in London on 5 Aug. 1665».','“He died in London on 5 Aug. 1665”.')
D_TITLE=s('donough','«succeeded his father in the viscountcy on 20 Feb. 1640 […] By patent dated from Brussels, 27 Nov. 1658, he was created Earl of Clancarty».','“succeeded his father in the viscountcy on 20 Feb. 1640 […] By patent dated from Brussels, 27 Nov. 1658, he was created Earl of Clancarty”.')
J_DEATH=s('justin','«He died 1 July 1694 at the baths of Barèges».','“He died 1 July 1694 at the baths of Barèges”.')
J_FATHER=s('justin','«the third son of Donogh, first earl of Clancarty».','“the third son of Donogh, first earl of Clancarty”.')
D4_BIRTH=s('donough','«only son of Callaghan MacCarthy. was born at Blarney in 1668».','“only son of Callaghan MacCarthy. was born at Blarney in 1668”.')
D4_DEATH=s('donough','«He died at Praals-Hoff on 19 Sept. 1734».','“He died at Praals-Hoff on 19 Sept. 1734”.')

PEOPLE=[
 {"id":"CORMACOGMUSKERRY","nombre":"Cormac Láidir Óg MacCarthy","dinastia":"MacCarthy","reinos":["Irlanda","Desmond"],"titulo":"Señor de Muskerry","muer":1536,"slug":"cormac-laidir-og-maccarthy","aliases":["Cormac Laidhir Oge MacCarthy","Cormac Óg Láidir Mac Cárthaigh","Cormac Oge Laidir MacCarthy"],
  "documentacion":{"fechas":{"muer":date("1536","juliano","ano","Muerte en 1536; no se conoce el día.",C_DEATH)}}},
 {"id":"DONOUGH1CLANCARTY","nombre":"Donough MacCarthy, I conde de Clancarty","dinastia":"MacCarthy","reinos":["Irlanda"],"titulo":"Vizconde de Muskerry / Conde de Clancarty","nac":1594,"muer":1665,"slug":"donough-maccarthy-i-conde-de-clancarty","aliases":["Donogh MacCarthy","Donough MacCarty, 1st Earl of Clancarty","Viscount Muskerry"],
  "documentacion":{"fechas":{"nac":date("1594","juliano","ano","Nacido en 1594; no se conoce el día.",D_BIRTH),"muer":date("1665-08-05","juliano","dia","Muerto en Londres; fecha en el calendario juliano, vigente en Inglaterra.",D_DEATH)}}},
 {"id":"JUSTINMOUNTCASHEL","nombre":"Justin MacCarthy, vizconde de Mountcashel","dinastia":"MacCarthy","reinos":["Irlanda","Francia"],"titulo":"Vizconde de Mountcashel / General","padre":"DONOUGH1CLANCARTY","muer":1694,"slug":"justin-maccarthy-vizconde-de-mountcashel","aliases":["Justin McCarthy, Viscount Mountcashel","Mouskry","Lord Mountcashel"],
  "documentacion":{"fechas":{"muer":date("1694-07-01","gregoriano","dia","Muerto en los baños de Barèges, en Francia; fecha en el calendario gregoriano, vigente allí.",J_DEATH)}}},
 {"id":"DONOUGH4CLANCARTY","nombre":"Donough MacCarthy, IV conde de Clancarty","dinastia":"MacCarthy","reinos":["Irlanda"],"titulo":"Conde de Clancarty","nac":1668,"muer":1734,"slug":"donough-maccarthy-iv-conde-de-clancarty","aliases":["Donough MacCarty, 4th Earl of Clancarty","Donogh MacCarthy"],
  "documentacion":{"fechas":{"nac":date("1668","juliano","ano","Nacido en Blarney en 1668; no se conoce el día.",D4_BIRTH),"muer":date("1734-09-19","gregoriano","dia","Muerto en Praals-Hoff, junto a Altona; fecha tal como la da la fuente.",D4_DEATH)}}},
]

REV=lambda *sources:{"reviewedAt":"2026-12-03","editor":"El Árbol de Europa","certainty":"documented","sources":list(sources)}
REVIEWS={
 "person:DOMNALLMORMAC:death":REV(AI_DEATH),
 "person:CORMACOGMUSKERRY:death":REV(C_DEATH),
 "person:DONOUGH1CLANCARTY:birth":REV(D_BIRTH),
 "person:DONOUGH1CLANCARTY:death":REV(D_DEATH),
 "person:JUSTINMOUNTCASHEL:death":REV(J_DEATH),
 "person:JUSTINMOUNTCASHEL:father":REV(J_FATHER),
 "person:DONOUGH4CLANCARTY:birth":REV(D4_BIRTH),
 "person:DONOUGH4CLANCARTY:death":REV(D4_DEATH),
}

BIOS={
 "CORMACOGMUSKERRY":{"name":"Cormac Láidir Óg MacCarthy","role":"Lord of Muskerry",
  "resumen":"Señor de Muskerry, rama de los MacCarthy con sede en Blarney. En 1520 mandó la coalición que derrotó a los Fitzgerald en Mourne, cerca de Mallow, y dejó a los Butler como poder dominante en Munster. Murió en 1536.",
  "summary":"Lord of Muskerry, the MacCarthy branch seated at Blarney. In 1520 he led the coalition that defeated the Fitzgeralds at Mourne, near Mallow, leaving the Butlers as the dominant power in Munster. He died in 1536.",
  "parts":[["Señor de Muskerry","Lord of Muskerry","Era hijo de Cormac Láidir MacCarthy, señor de Muskerry, muerto en 1494, y de Mary Fitzmaurice, hija del noveno señor de Kerry. En 1510, tras la expedición contra Limerick, se unió a los ingleses de Munster.","He was the son of Cormac Láidir MacCarthy, lord of Muskerry, who died in 1494, and of Mary Fitzmaurice, daughter of the ninth lord of Kerry. In 1510, after the expedition against Limerick, he joined the English of Munster."],
   ["La batalla de Mourne","The battle of Mourne","Encabezó la coalición contra los Fitzgerald, que terminó en 1520 con la batalla de Mourne. Su victoria dejó a los Butler como poder dominante en Munster. Thomas Howard, conde de Surrey, quiso después hacerlo barón y lo describió como «un hombre serio y sabio».","He led the coalition against the Fitzgeralds, which ended in 1520 with the battle of Mourne. His victory left the Butlers as the dominant power in Munster. Thomas Howard, Earl of Surrey, later wished to make him a baron and described him as “a sad, wise man”."],
   ["Últimos años","Last years","En 1524 derrotó a O'Conor Kerry, que había atacado su territorio. Murió en 1536 y fue enterrado en Kilcrea. Con su esposa, Catherine Barry, tuvo a Teige, muerto en 1566, y a Julia.","In 1524 he defeated O'Conor Kerry, who had raided his territory. He died in 1536 and was buried at Kilcrea. With his wife, Catherine Barry, he had Teige, who died in 1566, and Julia."]],
  "refs":["cormac"]},
 "DONOUGH1CLANCARTY":{"name":"Donough MacCarthy, 1st Earl of Clancarty","role":"Viscount Muskerry and Earl of Clancarty",
  "resumen":"Vizconde de Muskerry desde 1640 y general de las fuerzas irlandesas de Munster en las guerras de la década de 1640. Rindió Ross Castle en 1652, se exilió en el continente y fue creado conde de Clancarty en 1658. Murió en Londres en 1665.",
  "summary":"Viscount Muskerry from 1640 and general of the Irish forces of Munster in the wars of the 1640s. He surrendered Ross Castle in 1652, went into exile on the continent and was created Earl of Clancarty in 1658. He died in London in 1665.",
  "parts":[["Vizconde de Muskerry","Viscount Muskerry","Nació en 1594. Era hijo de Cormac Óg MacCarthy, primer vizconde de Muskerry, que había recibido extensas tierras cerca de Cork de Isabel I y Jacobo I. Sucedió a su padre en el vizcondado el 20 de febrero de 1640. Se casó con Eleanor Butler, hermana de James Butler, primer duque de Ormond.","He was born in 1594. He was the son of Cormac Óg MacCarthy, first Viscount Muskerry, who had received large grants of land near Cork from Elizabeth I and James I. He succeeded his father in the viscountcy on 20 February 1640. He married Eleanor Butler, sister of James Butler, first Duke of Ormonde."],
   ["La guerra de la década de 1640","The war of the 1640s","Fue general de las fuerzas irlandesas de Munster por Carlos I. Estuvo entre los últimos en rendirse: derrotado por Ludlow en Kerry en 1652, entregó Ross Castle, su último reducto, el 27 de junio. Juzgado por la muerte de varios ingleses cerca de Cork, fue absuelto y marchó al continente con muchos de sus seguidores.","He was general of the Irish forces of Munster for Charles I. He was among the last to lay down his arms: defeated by Ludlow in Kerry in 1652, he surrendered Ross Castle, his last stronghold, on 27 June. Tried for the deaths of several Englishmen near Cork, he was acquitted and withdrew to the continent with many of his followers."],
   ["Conde de Clancarty","Earl of Clancarty","Por una patente fechada en Bruselas el 27 de noviembre de 1658 fue creado conde de Clancarty. Con la Restauración recuperó la mayor parte de sus tierras. Murió en Londres el 5 de agosto de 1665. Tuvo tres hijos: Charles, muerto en junio de ese mismo año en una batalla naval contra los neerlandeses, Callaghan y Justin.","By a patent dated at Brussels on 27 November 1658 he was created Earl of Clancarty. At the Restoration he recovered most of his lands. He died in London on 5 August 1665. He had three sons: Charles, killed in June that same year in a naval battle against the Dutch, Callaghan and Justin."]],
  "refs":["donough"]},
 "JUSTINMOUNTCASHEL":{"name":"Justin MacCarthy, Viscount Mountcashel","role":"Viscount Mountcashel and general",
  "resumen":"Tercer hijo del primer conde de Clancarty y general jacobita. Sirvió a Luis XIV, mandó tropas de Jacobo II en Irlanda, fue creado vizconde de Mountcashel en 1689 y en 1690 llevó a Francia los regimientos irlandeses que dieron origen a la Brigada Irlandesa. Murió en Barèges en 1694.",
  "summary":"Third son of the first Earl of Clancarty and a Jacobite general. He served Louis XIV, commanded James II's troops in Ireland, was created Viscount Mountcashel in 1689 and in 1690 took to France the Irish regiments that formed the Irish Brigade. He died at Barèges in 1694.",
  "parts":[["Al servicio de Francia","In French service","Era el tercer hijo de Donough MacCarthy, primer conde de Clancarty, y de Eleanor Butler, hermana del duque de Ormond. Entró pronto al servicio francés y en la corte de Luis XIV se le conocía como Mouskry, forma francesa de Muskerry. Volvió a Inglaterra en 1678.","He was the third son of Donough MacCarthy, first Earl of Clancarty, and of Eleanor Butler, sister of the Duke of Ormonde. He entered French service early and was known at the court of Louis XIV as Mouskry, the French form of Muskerry. He returned to England in 1678."],
   ["General de Jacobo II","General of James II","Con Tyrconnel recibió el regimiento de Ormond y fue mayor general y teniente general. En 1689 sometió Bandon y recibió a Jacobo II en Cork. Se sentó en el Parlamento de mayo de 1689 y fue creado vizconde de Mountcashel. Derrotado en Newtownbutler el 31 de julio, fue hecho prisionero y escapó de Enniskillen, una huida discutida porque había dado su palabra.","Under Tyrconnell he received Ormonde's regiment and became major-general and lieutenant-general. In 1689 he subdued Bandon and welcomed James II at Cork. He sat in the Parliament of May 1689 and was created Viscount Mountcashel. Defeated at Newtownbutler on 31 July, he was taken prisoner and escaped from Enniskillen, a contested escape since he had given his parole."],
   ["La Brigada Irlandesa","The Irish Brigade","Fue elegido para mandar los regimientos irlandeses que Luis XIV pidió a cambio de las tropas de Lauzun, y llegó con ellos a Brest en 1690. Murió en los baños de Barèges el 1 de julio de 1694, según la Gazette de France, a causa de heridas recibidas en varias acciones.","He was chosen to command the Irish regiments that Louis XIV requested in exchange for Lauzun's troops, and reached Brest with them in 1690. He died at the baths of Barèges on 1 July 1694, according to the Gazette de France, of wounds received in several actions."]],
  "refs":["justin"]},
 "DONOUGH4CLANCARTY":{"name":"Donough MacCarthy, 4th Earl of Clancarty","role":"Earl of Clancarty",
  "resumen":"Nieto del primer conde de Clancarty. Jacobita, perdió por proscripción en 1691 los títulos y las extensas tierras de la familia en Cork. Indultado por Guillermo III con la condición de dejar Inglaterra, vivió en una isla del Elba junto a Altona, donde murió en 1734.",
  "summary":"Grandson of the first Earl of Clancarty. A Jacobite, he lost the family's titles and extensive lands in Cork through attainder in 1691. Pardoned by William III on condition that he left England, he lived on an island in the Elbe near Altona, where he died in 1734.",
  "parts":[["Heredero de Blarney","Heir of Blarney","Nació en Blarney en 1668, hijo único de Callaghan MacCarthy, tercer conde de Clancarty, y de Elizabeth Fitzgerald. Bajo la influencia de su tío Justin se hizo católico y el 20 de octubre de 1684 se casó con Elizabeth Spencer, hija del conde de Sunderland.","He was born at Blarney in 1668, the only son of Callaghan MacCarthy, third Earl of Clancarty, and of Elizabeth Fitzgerald. Under the influence of his uncle Justin he became a Catholic and on 20 October 1684 married Elizabeth Spencer, daughter of the Earl of Sunderland."],
   ["La pérdida de los títulos","The loss of the titles","Siguió a Jacobo II. Fue proscrito el 11 de mayo de 1691, y la mayor parte de sus tierras confiscadas pasó a William Bentinck. Con ello terminó el poder de los MacCarthy de Muskerry.","He followed James II. He was attainted on 11 May 1691, and most of his forfeited lands passed to William Bentinck. This ended the power of the MacCarthys of Muskerry."],
   ["El exilio","Exile","Guillermo III lo indultó con una pensión, con la condición de que dejara el reino. Se instaló con su esposa en una isla del Elba, cerca de Altona, y murió en Praals-Hoff el 19 de septiembre de 1734. Su hijo Robert, gobernador de Terranova, intentó en vano recuperar las tierras.","William III pardoned him with a pension, on condition that he left the kingdom. He settled with his wife on an island in the Elbe, near Altona, and died at Praals-Hoff on 19 September 1734. His son Robert, governor of Newfoundland, tried in vain to recover the lands."]],
  "refs":["donough"]},
}

HOUSE={"MacCarthy":{"name":"MacCarthy",
 "es":["Casa gaélica de Munster que reinó en Desmond, en el sur de Irlanda, desde el siglo XII. Se dividió en varias ramas, MacCarthy Mór, Reagh, Muskerry y Duhallow, que resistieron durante siglos el avance anglonormando e inglés hasta perder títulos y tierras a finales del siglo XVII.",
  "El nombre procede de Carthach, rey de los Eóganacht de Cashel, que según los Anales de Inisfallen murió quemado en 1045; sus descendientes adoptaron Mac Carthaig como apellido. En 1118 los reyes de Connacht, Mide y Uí Briúin, llegados a Glenn Magair (Glanmire), pactaron con el hijo de Mac Carthaig, y Munster quedó repartido entre Desmond, de los MacCarthy, y Thomond, de los Ua Briain. En 1127 los anales ya llaman a Cormac, hijo de Mac Carthaig, rey de Desmumu.",
  "Domnall Mór reinó unos veinte años y, según los mismos anales, nunca se sometió a los extranjeros; murió el 1 de diciembre de 1206. Las ramas ganaron autonomía: los MacCarthy Reagh en Carbery y los de Muskerry en Blarney, donde Cormac Láidir Óg derrotó a los Fitzgerald en Mourne en 1520. Donal MacCarthy Mór aceptó en 1565 el título inglés de conde de Clancare; su hija Ellen se casó en 1588 con Florence MacCarthy Reagh, unión que reunía las dos ramas principales y que la Corona castigó con prisión.",
  "La rama de Muskerry se adaptó a la nobleza irlandesa: Donough fue vizconde de Muskerry, jefe de las fuerzas de Munster en la década de 1640 y conde de Clancarty desde 1658. Su hijo Justin, vizconde de Mountcashel, llevó a Francia en 1690 los regimientos que formaron la Brigada Irlandesa. La proscripción del cuarto conde en 1691 acabó con el poder de la casa, cuyos descendientes sirvieron en Francia, Nápoles y la marina británica."],
 "en":["A Gaelic house of Munster that reigned in Desmond, in southern Ireland, from the twelfth century. It split into several branches, MacCarthy Mór, Reagh, Muskerry and Duhallow, which resisted Anglo-Norman and English expansion for centuries until they lost their titles and lands at the end of the seventeenth century.",
  "The name comes from Carthach, king of the Eóganacht of Cashel, who according to the Annals of Inisfallen was burned to death in 1045; his descendants adopted Mac Carthaig as a surname. In 1118 the kings of Connacht, Mide and Uí Briúin, having reached Glenn Magair (Glanmire), made peace with the son of Mac Carthaig, and Munster was divided between Desmond, held by the MacCarthys, and Thomond, held by the Uí Briain. By 1127 the annals already call Cormac, son of Mac Carthaig, king of Desmumu.",
  "Domnall Mór reigned for some twenty years and, according to the same annals, never submitted to the foreigners; he died on 1 December 1206. The branches gained autonomy: the MacCarthy Reagh in Carbery and those of Muskerry at Blarney, where Cormac Láidir Óg defeated the Fitzgeralds at Mourne in 1520. Donal MacCarthy Mór accepted the English title of Earl of Clancare in 1565; his daughter Ellen married Florence MacCarthy Reagh in 1588, a union that joined the two main branches and that the Crown punished with imprisonment.",
  "The Muskerry branch adapted to the Irish peerage: Donough was Viscount Muskerry, leader of the Munster forces in the 1640s and Earl of Clancarty from 1658. His son Justin, Viscount Mountcashel, took to France in 1690 the regiments that formed the Irish Brigade. The attainder of the fourth earl in 1691 ended the power of the house, whose descendants served in France, Naples and the British navy."],
 "territories":["Desmond","Irlanda","Condado de Clancare"],
 "people":["DOMNALLMORMAC","CORMACOGMUSKERRY","DONALMACCARTHYMOR","FLORENCEMACCARTHY","DONOUGH1CLANCARTY","JUSTINMOUNTCASHEL","DONOUGH4CLANCARTY"],
 "refs":[SRC[k]['url'] for k in ['ai','dibdonal','florence','cormac','donough','justin']]}}

people_json={pid:{"name":b["name"],"role":b["role"],"aliases":next(p for p in PEOPLE if p["id"]==pid)["aliases"],"resumen":b["resumen"],"summary":b["summary"],"refs":[{"titulo":SRC[k]["title"],"url":SRC[k]["url"]} for k in b["refs"]],"parts":b["parts"]} for pid,b in BIOS.items()}
json.dump(people_json,open('src/content/v653/people.json','w'),ensure_ascii=False,indent=1)
json.dump(HOUSE,open('src/content/v653/houses.json','w'),ensure_ascii=False,indent=1)
open('src/evidence/release653Reviews.js','w').write('// 6.5.3 · MacCarthy: each claim tied to the passage that states it.\nexport const RELEASE_653_REVIEWS='+json.dumps(REVIEWS,ensure_ascii=False,indent=2)+';\n')

# personas.js: insert after FLORENCEMACCARTHY; Domnall Mór gains his documented death date.
p='src/data/personas.js'; t=open(p).read()
anchor=next(l for l in t.split('\n') if l.strip().startswith('{"id":"FLORENCEMACCARTHY"'))
assert '"CORMACOGMUSKERRY"' not in t
t=t.replace(anchor,anchor+'\n'+'\n'.join('  '+json.dumps(x,ensure_ascii=False,separators=(',',':'))+',' for x in PEOPLE),1)
old='"aliases":["Domhnall Mór na Curraidh Mac Cárthaigh","Donal Mor MacCarthy"]}'
assert old in t
t=t.replace(old,'"aliases":["Domhnall Mór na Curraidh Mac Cárthaigh","Donal Mor MacCarthy"],"documentacion":{"fechas":{"muer":'+json.dumps(date("1206-12-01","juliano","dia","Muerto en Corr Tige Meic Urmainn el día de las calendas de diciembre, viernes, según los Anales de Inisfallen.",AI_DEATH),ensure_ascii=False,separators=(',',':'))+'}}}',1)
open(p,'w').write(t)

# sources.js: the Domnall Mór entry pointed to another Domhnall (d. after 1555).
p='src/content/sources.js'; t=open(p).read()
old='''    "titulo": "Domnall Mór MacCarthy",
    "url": "https://www.dib.ie/biography/maccarthy-mor-mac-carthaigh-domhnall-donal-a5007",'''
assert old in t
t=t.replace(old,'''    "titulo": "Annals of Inisfallen, AI1206.7 · CELT, University College Cork",
    "url": "https://celt.ucc.ie/published/T100004/index.html",''',1)
open(p,'w').write(t)
print('ok')
