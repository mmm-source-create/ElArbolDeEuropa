# 6.5.5 · Rulers for large or important territories that had almost none: Desmond, Hesse, Courland,
# Toulouse and Egypt. Every date and parent comes with the passage that states it.
import json, os
DIB='https://www.dib.ie/biography/'
DB='https://www.deutsche-biographie.de/'
BR='https://www.britannica.com/biography/'
SRC={
 'cormac':('Dictionary of Irish Biography · «Mac Carthaig, Cormac»',DIB+'mac-carthaig-cormac-a5005',['Irlanda','Desmond']),
 'diarmait':('Dictionary of Irish Biography · «Mac Carthaig, Diarmait Mór»',DIB+'mac-carthaig-diarmait-mor-a5004',['Irlanda','Desmond']),
 'domnall':('Dictionary of Irish Biography · «Mac Carthaig (MacCarthy), Domnall Mór»',DIB+'mac-carthaig-maccarthy-domnall-mor-a5000',['Irlanda','Desmond']),
 'ruad':('Dictionary of Irish Biography · «MacCarthy (Mac Carthaig), Domnall Ruad»',DIB+'maccarthy-mac-carthaig-domnall-ruad-a5001',['Irlanda','Desmond']),
 'heinrich':('Neue Deutsche Biographie · «Heinrich I., Landgraf von Hessen»',DB+'sfz70067.html',['Hesse']),
 'ludwig':('Neue Deutsche Biographie · «Ludwig I. der Friedsame, Landgraf von Hessen»',DB+'sfz54744.html',['Hesse']),
 'wilhelm':('Allgemeine Deutsche Biographie · «Wilhelm II., Landgraf von Hessen»',DB+'sfz56458.html',['Hesse']),
 'gotthard':('Neue Deutsche Biographie · «Gotthard Kettler»',DB+'sfz57062.html',['Curlandia']),
 'jakob':('Neue Deutsche Biographie · «Jakob Kettler, Herzog von Kurland»',DB+'sfz40741.html',['Curlandia']),
 'biron':('Neue Deutsche Biographie · «Biron, Ernst Johann Reichsgraf von»',DB+'sfz11371.html',['Curlandia','Rusia']),
 'toulouse':('Foundation for Medieval Genealogy · Medieval Lands · Toulouse','https://fmg.ac/Projects/MedLands/TOULOUSE.htm',['Toulouse']),
 'kamil':('Encyclopaedia Britannica · «Al-Malik al-Kāmil»',BR+'al-Malik-al-Kamil',['Egipto','Siria']),
 'baybars':('Encyclopaedia Britannica · «Baybars I»',BR+'Baybars-I',['Egipto','Siria']),
 'qalawun':('Encyclopaedia Britannica · «Qalāʾūn»',BR+'Qalaun',['Egipto']),
}
def q(key,text): return {'title':SRC[key][0],'url':SRC[key][1],'locator':f'«{text}».','locatorEn':f'“{text}”.'}
def date(valor,cal,nota,src,certeza='documentada'):
 prec={4:'ano',7:'mes',10:'dia'}[len(valor)]
 return {'tipo':'precisa','valor':valor,'calendario':cal,'precision':prec,'certeza':certeza,'nota':nota,'fuentes':[src]}

P={}  # passages
P['cormac_rule']=q('cormac','In 1123, his brother Tadc having fallen seriously ill, Cormac took the kingship of Desmumu in his presence')
P['cormac_death']=q('cormac','in 1138 his career came to an untimely end. […] Cormac was assassinated in his house at Mag Tamnach (Mahoonagh, Co. Limerick) by two of his own retainers')
P['diarmait_father']=q('diarmait','was the product of an unusual union between Cormac Mac Carthaig (qv) (d. 1138) and a lady of the declining Leinster Uí Lorcáin dynasty')
P['diarmait_rule']=q('diarmait','Diarmait succeeded as king of Desmond after Donnchad died in 1144')
P['diarmait_death']=q('domnall','succeeded when his father, Diarmait Mac Carthaig (qv), was murdered on 6 November 1185')
P['dd_father']=q('domnall','his son, Diarmait Dúna Droignéin Mac Carthaig (d. 1229), more commonly called Diarmait Cluasach (the long-eared), deposed Fíngen within months')
P['dd_rule']=q('domnall','It is certain he was king of Desmond following Fíngen\'s death at the hands of the Uí Shúilliubáin (O\'Sullivans) in 1209')
P['dd_death']=q('domnall','According to the annals Diarmait was killed by a thunderbolt at his castle of Dún Draignéin (Castlemore in Muskerry East, Co. Cork) in 1229')
P['ruad_rule']=q('ruad','In 1262 Domnall probably succeeded the slain Cormac ‘na Mangerton’ MacCarthy as king of Desmond')
P['ruad_death']=q('ruad','Domnall himself fell grievously ill but recovered and ruled till his death (February 1302)')
P['heinrich_birth']=q('heinrich','Heinrich I. Landgraf von Hessen, * 24.6.1244, † 21.12.1308 Marburg/Lahn')
P['heinrich_father']=q('heinrich','Aus d. Haus Brabant; V Hzg. Heinrich II. v. Brabant († 1248)')
P['heinrich_rule']=q('heinrich','der endgültige Friede zwischen Markgraf Heinrich von Meißen und seinen Söhnen einerseits, Landgräfin Sophie und H. andererseits auch erst gegen Ende 1264 geschlossen wurde')
P['ludwig_birth']=q('ludwig','Ludwig I. der Friedsame Landgraf von Hessen, * 6.2.1402 Spangenberg, † 17.1.1458 Spangenberg')
P['ludwig_rule']=q('ludwig','V Landgf. Hermann II. v. H. († 1413) […] Als einziger Agnat des hess. Hauses stand L. nach dem frühen Tod der Eltern unter der Vormundschaft Hzg. Heinrichs von Braunschweig')
P['wilhelm_birth']=q('wilhelm','Wilhelm II., Landgraf von Hessen, Bruder des vorigen, wurde am 30. März 1468 geboren')
P['wilhelm_death']=q('wilhelm','W. erlag am 11. Juli 1509 seinen Leiden')
P['wilhelm_rule']=q('wilhelm','die Verwaltung des gesammten Niederhessens, dessen Besitz ihm dann 1493 dauernd zufiel')
P['philipp_father']=q('wilhelm','Zwei Kinder, Elisabeth, geboren am 4. März 1502, und Philipp, geboren am 13. November 1504, überlebten die Eltern')
P['gotthard_dates']=q('gotthard','Gotthard (nannte sich stets Godderd) Kettler letzter Meister des Deutschen Ordens in Livland, erster Herzog von Kurland, * 1517 Eggeringhausen bei Mellrich (Westfalen), † 17.5.1587 Schloß Mitau (Kurland)')
P['gotthard_rule']=q('gotthard','Am 5.3.1562 legte er sein Ordensamt nieder, löste den Ordensstaat auf, indem er dem Vertreter des Polenkönigs den Lehnseid als Herzog leistete')
P['jakob_dates']=q('jakob','Jakob Kettler Herzog von Kurland, * 28.10.1610 (Datierung alter Stil) Schloß Goldingen, † 31.12.1681 (Datierung alter Stil) Schloß Mitau')
P['jakob_rule']=q('jakob','am 15./25.8.1642 rechtmäßiger Herzog')
P['biron_dates']=q('biron','Biron, Ernst Johann Reichsgraf von Herzog von Kurland und Semgallen, * 23.11.1690 Kalnezeem (Kurland), † 29.12.1772 Mitau')
P['biron_rule']=q('biron','1730 wurde er Reichsgraf und 1737 zum Herzog von Kurland gewählt')
P['biron_restored']=q('biron','Elisabeth wies ihm Jaroslawl als Wohnort an und Katharina II. setzte ihn 1762 in Kurland wieder ein')
P['biron_abdication']=q('biron','Am 25.11.1769 dankte er ab')
P['peter']=q('biron','Peter (15.2.1724-13.1.1800), Herzog von Kurland und Semgallen, da er bei Preußen keinen Rückhalt fand, dankte er am 28.3.1795 zu Gunsten Rußlands ab')
P['alfonso_birth']=q('toulouse','ALPHONSE JOURDAIN de Toulouse (castle of Mount Pèlerin near Tripoli 1103-Caesarea 16 Apr 1148)')
P['alfonso_rule']=q('toulouse','He succeeded his brother in 1112 as ALPHONSE I Comte de Toulouse, Duc de Narbonne et Marquis de Provence, minor until 1121')
P['raymond5_birth']=q('toulouse','RAYMOND de Toulouse (1134-Nimes Dec 1194, bur Notre Dame de Nîmes). The Chronicle of Nîmes records the birth in 1134 of "R. comes filius Ildefonsi comitis"')
P['raymond5_rule']=q('toulouse','He succeeded his father in 1148 as RAYMOND V Comte de Toulouse, Duc de Narbonne, Marquis de Provence, jointly with his brother Alphonse II')
P['raymond6_father']=q('toulouse','Ctss Beatrix agreed terms with "Raymond comte de Toulouse fils de Faidite" for the marriage of her daughter Ermensende and his son "Raymond fils de Constance"')
P['kamil']=q('kamil','al-Malik al-Kāmil (born 1180—died 1238) was a sultan (from 1218) of the Ayyūbid line, who ruled Egypt, Palestine, and Syria during the Fifth and Sixth crusades')
P['baybars']=q('baybars','Baybars I (born 1223, north of the Black Sea—died July 1, 1277, Damascus, Syria) was the most eminent of the Mamlūk sultans of Egypt and Syria, which he ruled from 1260 to 1277')
P['qalawun']=q('qalawun','Qalāʾūn (died 1290) was a Mamlūk sultan of Egypt (1279–90), the founder of a dynasty that ruled that country for a century')

G=lambda terr,d,h,tit,cl,**kw:{"territorio":terr,"desde":d,"hasta":h,"titulo":tit,"clase":cl,"condicion":"efectivo",**kw}
PEOPLE=[
 {"id":"CORMACMACCARTHAIG","nombre":"Cormac Mac Carthaig","dinastia":"MacCarthy","reinos":["Irlanda","Desmond"],"titulo":"Rey","muer":1138,"slug":"cormac-mac-carthaig","aliases":["Cormac MacCarthy","Cormac Mac Cárthaigh","Cormac mac Muiredaig"],
  "gobiernos":[G("Desmond",1123,1138,"Rey","reinado",nota="Depuesto por sus nobles a comienzos de 1127, recuperó el trono ese mismo año.")],
  "documentacion":{"fechas":{"muer":date("1138","juliano","Asesinado en su casa de Mag Tamnach (Mahoonagh); la fuente no da el día.",P['cormac_death'])}}},
 {"id":"DIARMAITMACCARTHAIG","nombre":"Diarmait Mac Carthaig","dinastia":"MacCarthy","reinos":["Irlanda","Desmond"],"titulo":"Rey","padre":"CORMACMACCARTHAIG","muer":1185,"slug":"diarmait-mac-carthaig","aliases":["Diarmait Mór Mac Carthaig","Dermot MacCarthy","Diarmait Cille Badhúna"],
  "gobiernos":[G("Desmond",1144,1185,"Rey","reinado",nota="Su hijo Cormac Liathánach lo depuso y encarceló en 1176; recuperó el reino ese mismo año.")],
  "documentacion":{"fechas":{"muer":date("1185-11-06","juliano","Asesinado por Geoffrey de Cogan durante una negociación.",P['diarmait_death'])}}},
 {"id":"DIARMAITDUNADROIGNEIN","nombre":"Diarmait Dúna Droignéin Mac Carthaig","dinastia":"MacCarthy","reinos":["Irlanda","Desmond"],"titulo":"Rey","padre":"DOMNALLMORMAC","muer":1229,"slug":"diarmait-duna-droignein-mac-carthaig","aliases":["Diarmait Cluasach","Dermot MacCarthy of Dundrinan"],
  "gobiernos":[G("Desmond",1209,1229,"Rey","reinado",controlDisputado=[{"desde":1211,"hasta":1229}],nota="Desde 1211 disputó el reino con su primo Cormac Óc.")],
  "documentacion":{"fechas":{"muer":date("1229","juliano","Muerto por un rayo en su castillo de Dún Draignéin, según los anales; la fuente no da el día.",P['dd_death'])}}},
 {"id":"DOMNALLRUADMAC","nombre":"Domnall Ruad MacCarthy","dinastia":"MacCarthy","reinos":["Irlanda","Desmond"],"titulo":"Rey","muer":1302,"slug":"domnall-ruad-maccarthy","aliases":["Domnall Ruad Mac Carthaig","Donal Roe MacCarthy","Domhnall Ruadh Mac Cárthaigh"],
  "gobiernos":[G("Desmond",1262,1302,"Rey","reinado")],
  "documentacion":{"fechas":{"muer":date("1302-02","juliano","La fuente da el mes, febrero, sin el día.",P['ruad_death'])}}},
 {"id":"HEINRICH1HESSE","nombre":"Enrique I de Hesse","sobrenombre":"el Niño","dinastia":"Hesse","reinos":["Hesse","Sacro Imperio"],"titulo":"Landgrave","padre":"ENRIQ2BR","nac":1244,"muer":1308,"slug":"enrique-i-de-hesse","aliases":["Heinrich I. von Hessen","Heinrich das Kind","Henry I, Landgrave of Hesse"],
  "gobiernos":[G("Hesse",1264,1308,"Landgrave","landgraviato",nota="Su madre, Sofía de Brabante, defendió la herencia de Hesse desde 1247 y gobernó en su nombre durante la minoría.")],
  "documentacion":{"fechas":{"nac":date("1244-06-24","juliano","Fecha tal como la da la NDB.",P['heinrich_birth']),"muer":date("1308-12-21","juliano","Muerto en Marburgo.",P['heinrich_birth'])}}},
 {"id":"LUDWIG1HESSE","nombre":"Luis I de Hesse","sobrenombre":"el Pacífico","dinastia":"Hesse","reinos":["Hesse","Sacro Imperio"],"titulo":"Landgrave","nac":1402,"muer":1458,"slug":"luis-i-de-hesse","aliases":["Ludwig I. der Friedsame","Louis I, Landgrave of Hesse"],
  "gobiernos":[G("Hesse",1413,1458,"Landgrave","landgraviato",nota="Menor de edad al morir su padre, Hermann II, en 1413; quedó bajo la tutela del duque Enrique de Brunswick.")],
  "documentacion":{"fechas":{"nac":date("1402-02-06","juliano","Nacido en Spangenberg.",P['ludwig_birth']),"muer":date("1458-01-17","juliano","Muerto en Spangenberg.",P['ludwig_birth'])}}},
 {"id":"WILHELM2HESSE","nombre":"Guillermo II de Hesse","sobrenombre":"el Mediano","dinastia":"Hesse","reinos":["Hesse","Sacro Imperio"],"titulo":"Landgrave","nac":1468,"muer":1509,"slug":"guillermo-ii-de-hesse","aliases":["Wilhelm II. der Mittlere","William II, Landgrave of Hesse"],
  "gobiernos":[G("Hesse",1493,1509,"Landgrave","landgraviato",nota="Landgrave de la Baja Hesse desde 1493; reunió toda Hesse en 1500, a la muerte de su primo Guillermo III.")],
  "documentacion":{"fechas":{"nac":date("1468-03-30","juliano","Día que da la ADB; la ficha de autoridad de la Deutsche Biographie admite 1468 o 1469.",P['wilhelm_birth']),"muer":date("1509-07-11","juliano","Muerto tras una larga enfermedad.",P['wilhelm_death'])}}},
 {"id":"GOTTHARDKETTLER","nombre":"Gotthard Kettler","dinastia":"Kettler","reinos":["Curlandia"],"titulo":"Duque de Curlandia","nac":1517,"muer":1587,"slug":"gotthard-kettler","aliases":["Godderd Kettler","Gotthard Ketteler","Gotthard, duque de Curlandia y Semigalia"],
  "gobiernos":[G("Curlandia",1562,1587,"Duque","ducado",nota="Último maestre de la Orden Teutónica en Livonia; secularizó el territorio y se hizo duque vasallo de Polonia-Lituania el 5 de marzo de 1562.")],
  "documentacion":{"fechas":{"nac":date("1517","juliano","Nacido en Eggeringhausen, en Westfalia; no se conoce el día.",P['gotthard_dates']),"muer":date("1587","juliano","La NDB da el 17 de mayo de 1587 en el castillo de Mitau sin indicar el calendario; por eso se registra solo el año.",P['gotthard_dates'])}}},
 {"id":"JAKOBKETTLER","nombre":"Jacobo Kettler","dinastia":"Kettler","reinos":["Curlandia"],"titulo":"Duque de Curlandia","nac":1610,"muer":1681,"slug":"jacobo-kettler","aliases":["Jakob Kettler","Jacob Kettler","Jacobo de Curlandia"],
  "gobiernos":[G("Curlandia",1642,1681,"Duque","ducado")],
  "documentacion":{"fechas":{"nac":date("1610-10-28","juliano","Nacido en el castillo de Goldingen; la NDB indica que la fecha es de estilo antiguo.",P['jakob_dates']),"muer":date("1681-12-31","juliano","Muerto en el castillo de Mitau; fecha de estilo antiguo según la NDB.",P['jakob_dates'])}}},
 {"id":"ERNSTJOHANNBIRON","nombre":"Ernesto Juan de Biron","dinastia":"Biron","reinos":["Curlandia","Rusia"],"titulo":"Duque de Curlandia","nac":1690,"muer":1772,"slug":"ernesto-juan-de-biron","aliases":["Ernst Johann von Biron","Ernst Johann von Bühren","Ernst Johann Biron"],
  "gobiernos":[G("Curlandia",1737,1740,"Duque","ducado",nota="Elegido duque en 1737 gracias a Ana de Rusia; derrocado como regente del Imperio ruso en noviembre de 1740 y desterrado."),G("Curlandia",1762,1769,"Duque","ducado",nota="Catalina II lo restituyó en Curlandia en 1762; abdicó el 25 de noviembre de 1769.")],
  "documentacion":{"fechas":{"nac":date("1690","juliano","La NDB da el 23 de noviembre de 1690 sin indicar el calendario; se registra solo el año.",P['biron_dates']),"muer":date("1772","juliano","La NDB da el 29 de diciembre de 1772, en Mitau, sin indicar el calendario; se registra solo el año.",P['biron_dates'])}}},
 {"id":"PETERBIRON","nombre":"Pedro de Biron","dinastia":"Biron","reinos":["Curlandia"],"titulo":"Duque de Curlandia","padre":"ERNSTJOHANNBIRON","nac":1724,"muer":1800,"slug":"pedro-de-biron","aliases":["Peter von Biron","Peter von Biron, Herzog von Kurland","Pedro de Curlandia"],
  "gobiernos":[G("Curlandia",1769,1795,"Duque","ducado",nota="Abdicó el 28 de marzo de 1795 en favor de Rusia, que se anexionó el ducado.")],
  "documentacion":{"fechas":{"nac":date("1724","juliano","La NDB da el 15 de febrero de 1724 sin indicar el calendario; se registra solo el año.",P['peter']),"muer":date("1800","gregoriano","La NDB da el 13 de enero de 1800 sin indicar el calendario; se registra solo el año.",P['peter'])}}},
 {"id":"ALFONSOJORDAN","nombre":"Alfonso Jordán","dinastia":"Toulouse","reinos":["Toulouse"],"titulo":"Conde de Tolosa","nac":1103,"muer":1148,"slug":"alfonso-jordan","aliases":["Alphonse Jourdain","Alfonso Jordan","Alfonso I de Tolosa"],
  "gobiernos":[G("Toulouse",1112,1148,"Conde","condado",controlDisputado=[{"desde":1114,"hasta":1122}],nota="Menor de edad hasta 1121. Guillermo IX de Aquitania se proclamó conde y ocupó Toulouse en 1114; los ciudadanos lo aclamaron a él en 1122.")],
  "documentacion":{"fechas":{"nac":date("1103","juliano","Nacido en el castillo de Monte Peregrino, junto a Trípoli, y bautizado en el Jordán.",P['alfonso_birth']),"muer":date("1148-04-16","juliano","Muerto en Cesarea.",P['alfonso_birth'])}}},
 {"id":"RAMON5TOLOSA","nombre":"Raimundo V de Tolosa","dinastia":"Toulouse","reinos":["Toulouse"],"titulo":"Conde de Tolosa","padre":"ALFONSOJORDAN","nac":1134,"muer":1194,"slug":"raimundo-v-de-tolosa","aliases":["Raymond V de Toulouse","Ramon V de Tolosa","Raymond V, Count of Toulouse"],
  "gobiernos":[G("Toulouse",1148,1194,"Conde","condado",nota="Gobernó junto con su hermano Alfonso II.")],
  "documentacion":{"fechas":{"nac":date("1134","juliano","Nacimiento registrado por la crónica de Nîmes; no se conoce el día.",P['raymond5_birth']),"muer":date("1194-12","juliano","Muerto en Nîmes; la fuente da el mes sin el día.",P['raymond5_birth'])}}},
 {"id":"ALKAMIL","nombre":"Al-Kamil","dinastia":"Ayubí","reinos":["Egipto","Siria"],"titulo":"Sultán","nac":1180,"muer":1238,"slug":"al-kamil","aliases":["Al-Malik al-Kāmil","Al-Kamil Muhammad","Meledín"],
  "gobiernos":[G("Egipto",1218,1238,"Sultán","sultanato")],
  "documentacion":{"fechas":{"nac":date("1180","juliano","La fuente da solo el año.",P['kamil']),"muer":date("1238","juliano","La fuente da solo el año.",P['kamil'])}}},
 {"id":"BAYBARS","nombre":"Baibars","dinastia":"Mamelucos bahríes","reinos":["Egipto","Siria"],"titulo":"Sultán","nac":1223,"muer":1277,"slug":"baibars","aliases":["Baybars I","Al-Malik al-Ẓāhir Baybars","Baibars al-Bunduqdari"],
  "gobiernos":[G("Egipto",1260,1277,"Sultán","sultanato"),G("Siria",1260,1277,"Sultán","sultanato")],
  "documentacion":{"fechas":{"nac":date("1223","juliano","Nacido al norte del mar Negro; no se conoce el día.",P['baybars']),"muer":date("1277-07-01","juliano","Muerto en Damasco.",P['baybars'])}}},
 {"id":"QALAWUN","nombre":"Qalawun","dinastia":"Mamelucos bahríes","reinos":["Egipto"],"titulo":"Sultán","muer":1290,"slug":"qalawun","aliases":["Qalāʾūn","Al-Manṣūr Qalāwūn","Qalaun"],
  "gobiernos":[G("Egipto",1279,1290,"Sultán","sultanato")],
  "documentacion":{"fechas":{"muer":date("1290","juliano","Muerto cuando preparaba el asedio de Acre; la fuente no da el día.",P['qalawun'])}}},
]

REV=lambda *s,c='documented':{"reviewedAt":"2026-12-04","editor":"El Árbol de Europa","certainty":c,"sources":list(s)}
REVIEWS={
 "person:CORMACMACCARTHAIG:death":REV(P['cormac_death']),
 "person:CORMACMACCARTHAIG:government:Desmond:1123:1138:Rey":REV(P['cormac_rule'],P['cormac_death']),
 "person:DIARMAITMACCARTHAIG:father":REV(P['diarmait_father']),
 "person:DIARMAITMACCARTHAIG:death":REV(P['diarmait_death']),
 "person:DIARMAITMACCARTHAIG:government:Desmond:1144:1185:Rey":REV(P['diarmait_rule'],P['diarmait_death']),
 "person:DOMNALLMORMAC:father":REV(P['diarmait_death']),
 "person:DIARMAITDUNADROIGNEIN:father":REV(P['dd_father']),
 "person:DIARMAITDUNADROIGNEIN:death":REV(P['dd_death']),
 "person:DIARMAITDUNADROIGNEIN:government:Desmond:1209:1229:Rey":REV(P['dd_rule'],P['dd_death'],c='disputed'),
 "person:DOMNALLRUADMAC:death":REV(P['ruad_death']),
 "person:DOMNALLRUADMAC:government:Desmond:1262:1302:Rey":REV(P['ruad_rule'],P['ruad_death'],c='inferred'),
 "person:HEINRICH1HESSE:birth":REV(P['heinrich_birth']),
 "person:HEINRICH1HESSE:death":REV(P['heinrich_birth']),
 "person:HEINRICH1HESSE:father":REV(P['heinrich_father']),
 "person:HEINRICH1HESSE:government:Hesse:1264:1308:Landgrave":REV(P['heinrich_rule'],P['heinrich_birth'],c='inferred'),
 "person:LUDWIG1HESSE:birth":REV(P['ludwig_birth']),
 "person:LUDWIG1HESSE:death":REV(P['ludwig_birth']),
 "person:LUDWIG1HESSE:government:Hesse:1413:1458:Landgrave":REV(P['ludwig_rule'],P['ludwig_birth']),
 "person:WILHELM2HESSE:birth":REV(P['wilhelm_birth']),
 "person:WILHELM2HESSE:death":REV(P['wilhelm_death']),
 "person:WILHELM2HESSE:government:Hesse:1493:1509:Landgrave":REV(P['wilhelm_rule'],P['wilhelm_death']),
 "person:FELIPEHESSE:father":REV(P['philipp_father']),
 "person:GOTTHARDKETTLER:birth":REV(P['gotthard_dates']),
 "person:GOTTHARDKETTLER:death":REV(P['gotthard_dates']),
 "person:GOTTHARDKETTLER:government:Curlandia:1562:1587:Duque":REV(P['gotthard_rule'],P['gotthard_dates']),
 "person:JAKOBKETTLER:birth":REV(P['jakob_dates']),
 "person:JAKOBKETTLER:death":REV(P['jakob_dates']),
 "person:JAKOBKETTLER:government:Curlandia:1642:1681:Duque":REV(P['jakob_rule'],P['jakob_dates']),
 "person:ERNSTJOHANNBIRON:birth":REV(P['biron_dates']),
 "person:ERNSTJOHANNBIRON:death":REV(P['biron_dates']),
 "person:ERNSTJOHANNBIRON:government:Curlandia:1737:1740:Duque":REV(P['biron_rule']),
 "person:ERNSTJOHANNBIRON:government:Curlandia:1762:1769:Duque":REV(P['biron_restored'],P['biron_abdication']),
 "person:PETERBIRON:father":REV(P['peter']),
 "person:PETERBIRON:birth":REV(P['peter']),
 "person:PETERBIRON:death":REV(P['peter']),
 "person:PETERBIRON:government:Curlandia:1769:1795:Duque":REV(P['biron_abdication'],P['peter']),
 "person:ALFONSOJORDAN:birth":REV(P['alfonso_birth']),
 "person:ALFONSOJORDAN:death":REV(P['alfonso_birth']),
 "person:ALFONSOJORDAN:government:Toulouse:1112:1148:Conde":REV(P['alfonso_rule'],P['alfonso_birth']),
 "person:RAMON5TOLOSA:father":REV(P['raymond5_birth']),
 "person:RAMON5TOLOSA:birth":REV(P['raymond5_birth']),
 "person:RAMON5TOLOSA:death":REV(P['raymond5_birth']),
 "person:RAMON5TOLOSA:government:Toulouse:1148:1194:Conde":REV(P['raymond5_rule'],P['raymond5_birth']),
 "person:RAMON6TOLOSA:father":REV(P['raymond6_father']),
 "person:ALKAMIL:birth":REV(P['kamil']),
 "person:ALKAMIL:death":REV(P['kamil']),
 "person:ALKAMIL:government:Egipto:1218:1238:Sultán":REV(P['kamil']),
 "person:BAYBARS:birth":REV(P['baybars']),
 "person:BAYBARS:death":REV(P['baybars']),
 "person:BAYBARS:government:Egipto:1260:1277:Sultán":REV(P['baybars']),
 "person:BAYBARS:government:Siria:1260:1277:Sultán":REV(P['baybars']),
 "person:QALAWUN:death":REV(P['qalawun']),
 "person:QALAWUN:government:Egipto:1279:1290:Sultán":REV(P['qalawun']),
}

B=lambda name,role,res,summ,parts,refs:{"name":name,"role":role,"resumen":res,"summary":summ,"parts":parts,"refs":refs}
BIOS={
 "CORMACMACCARTHAIG":B("Cormac Mac Carthaig","King of Desmond",
  "Rey de Desmond desde 1123 y señor supremo de Munster. Luchó contra Tairdelbach Ua Conchobair de Connacht y contra los Ua Briain, y mandó construir la capilla de Cormac en la Roca de Cashel. Fue asesinado en 1138.",
  "King of Desmond from 1123 and overking of Munster. He fought Tairdelbach Ua Conchobair of Connacht and the Ua Briain, and built Cormac's Chapel on the Rock of Cashel. He was assassinated in 1138.",
  [["Ascenso","Rise","Era hijo de Muiredach y nieto de Carthach, el antepasado que dio nombre a la familia. En 1123, con su hermano Tadc gravemente enfermo, tomó la realeza de Desmond con el apoyo de sus vasallos más poderosos.","He was the son of Muiredach and grandson of Carthach, the ancestor who gave the family its name. In 1123, with his brother Tadc gravely ill, he took the kingship of Desmond with the backing of his most powerful vassals."],
   ["Guerra con Connacht","War with Connacht","Tairdelbach Ua Conchobair de Connacht, aspirante a rey supremo de Irlanda, invadió Munster en 1126. A comienzos de 1127 los nobles de Cormac lo depusieron y él se retiró a Lismore, pero los Ua Briain de Thomond lo restituyeron ese mismo año. En 1134 devastó el centro de Connacht y saqueó Athlone.","Tairdelbach Ua Conchobair of Connacht, claimant to the high-kingship of Ireland, invaded Munster in 1126. Early in 1127 Cormac's nobles deposed him and he withdrew to Lismore, but the Ua Briain of Thomond restored him that same year. In 1134 he ravaged central Connacht and sacked Athlone."],
   ["Iglesias y muerte","Churches and death","Fue un gran mecenas de la Iglesia y de su reforma. Tras su restauración mandó construir la capilla de Cormac, en estilo románico, en la Roca de Cashel. En 1138, por instigación de Ua Briain, dos de sus propios servidores lo asesinaron en su casa de Mag Tamnach. Su hijo Diarmait reinó desde 1144.","He was a great patron of the Church and of its reform. After his restoration he built Cormac's Chapel, in Romanesque style, on the Rock of Cashel. In 1138, at Ua Briain's instigation, two of his own retainers murdered him in his house at Mag Tamnach. His son Diarmait reigned from 1144."]],["cormac"]),
 "DIARMAITMACCARTHAIG":B("Diarmait Mac Carthaig","King of Desmond",
  "Hijo de Cormac Mac Carthaig y rey de Desmond desde 1144. Se sometió a Enrique II de Inglaterra en 1171 y cedió parte de su reino a los anglonormandos en 1177, pero se sublevó contra ellos en 1182. Geoffrey de Cogan lo asesinó el 6 de noviembre de 1185.",
  "Son of Cormac Mac Carthaig and king of Desmond from 1144. He submitted to Henry II of England in 1171 and ceded part of his kingdom to the Anglo-Normans in 1177, but rose against them in 1182. Geoffrey de Cogan murdered him on 6 November 1185.",
  [["Rey de Desmond","King of Desmond","Tras el asesinato de su padre, Cormac, en 1138, reinó su tío Donnchad. Diarmait le sucedió cuando Donnchad murió en 1144. Se alió con los Ua Conchobair de Connacht contra los Ua Briain de Thomond, sus enemigos en la frontera norte de Desmond.","After his father Cormac's murder in 1138, his uncle Donnchad reigned. Diarmait succeeded him when Donnchad died in 1144. He allied with the Ua Conchobair of Connacht against the Ua Briain of Thomond, his enemies on Desmond's northern border."],
   ["Los anglonormandos","The Anglo-Normans","En octubre de 1171, cuando Enrique II desembarcó en Irlanda, le juró fidelidad y le entregó rehenes. En 1176 su hijo Cormac Liathánach lo depuso y lo encarceló, pero murió ese mismo año y Diarmait recuperó el reino. En 1177 cedió siete cantrefs a Robert fitz Stephen y Miles de Cogan, que habían tomado Cork.","In October 1171, when Henry II landed in Ireland, he swore fealty to him and handed over hostages. In 1176 his son Cormac Liathánach deposed and imprisoned him, but died that same year and Diarmait recovered the kingdom. In 1177 he ceded seven cantreds to Robert fitz Stephen and Miles de Cogan, who had taken Cork."],
   ["Rebelión y muerte","Rebellion and death","Tras el asesinato de Miles de Cogan en 1182 se unió a la gran rebelión de Desmond. Geoffrey de Cogan lo asesinó durante una negociación el 6 de noviembre de 1185. Le sucedieron sus hijos Domnall Mór y, después, Fíngen.","After Miles de Cogan was murdered in 1182 he joined the great rebellion in Desmond. Geoffrey de Cogan murdered him at a parley on 6 November 1185. He was succeeded by his sons Domnall Mór and, later, Fíngen."]],["diarmait","domnall"]),
 "DIARMAITDUNADROIGNEIN":B("Diarmait Dúna Droignéin Mac Carthaig","King of Desmond",
  "Hijo de Domnall Mór y rey de Desmond, con seguridad desde 1209. Disputó el reino con su pariente Cormac Óc y se apoyó en los anglonormandos, con los que emparentó por matrimonio. Murió en 1229, según los anales alcanzado por un rayo.",
  "Son of Domnall Mór and king of Desmond, certainly from 1209. He contested the kingdom with his kinsman Cormac Óc and relied on the Anglo-Normans, with whom he married. He died in 1229, struck by lightning according to the annals.",
  [["Sucesión","Succession","Al morir su padre en 1206 heredó el reino su tío Fíngen, pero Diarmait, llamado también Diarmait Cluasach, «el de las orejas largas», lo depuso a los pocos meses. Los anales no coinciden en la fecha de su ascenso; con seguridad era rey tras la muerte de Fíngen en 1209.","When his father died in 1206 his uncle Fíngen inherited the kingdom, but Diarmait, also called Diarmait Cluasach, “the long-eared”, deposed him within months. The annals disagree on the date of his accession; he was certainly king after Fíngen's death in 1209."],
   ["Guerra civil","Civil war","En 1211 el sheriff de Cork lo capturó, y Cormac Óc, nieto de Diarmait Mac Carthaig, se proclamó rey de Desmond. Al ser liberado estalló una guerra entre los dos, cada uno con aliados anglonormandos. Hacia 1216 se casó con Petronilla Bloet, hermana del sheriff de Waterford.","In 1211 the sheriff of Cork captured him, and Cormac Óc, grandson of Diarmait Mac Carthaig, made himself king of Desmond. When he was released a war broke out between the two, each with Anglo-Norman allies. Around 1216 he married Petronilla Bloet, sister of the sheriff of Waterford."],
   ["Muerte","Death","En 1218–1219 tomó dos castillos de los Butler, y en 1221 Enrique III le pidió obediencia al nuevo justiciar. Según los anales murió en 1229 alcanzado por un rayo en su castillo de Dún Draignéin, en Muskerry, como castigo por sus malas acciones.","In 1218–1219 he captured two Butler castles, and in 1221 Henry III asked him to obey the new justiciar. According to the annals he died in 1229, struck by lightning at his castle of Dún Draignéin, in Muskerry, as punishment for his evil deeds."]],["domnall","diarmait"]),
 "DOMNALLRUADMAC":B("Domnall Ruad MacCarthy","King of Desmond",
  "Rey de Desmond, probablemente desde 1262 hasta su muerte en febrero de 1302. Tras años de debilidad se impuso a sus vasallos, arbitró la sucesión de los O'Brien de Thomond y se acercó a la corona inglesa. Fue enterrado en el convento franciscano de Cork.",
  "King of Desmond, probably from 1262 until his death in February 1302. After years of weakness he prevailed over his vassals, arbitrated the O'Brien succession in Thomond and came to terms with the English crown. He was buried in the Franciscan friary of Cork.",
  [["Origen","Origin","Era hijo de Cormac Finn MacCarthy, rey de Desmond muerto en 1247. Aparece por primera vez en 1261 luchando junto a los FitzGerald y al justiciar contra su primo Fíngen. En 1262 probablemente sucedió como rey a Cormac «na Mangerton», muerto ese año.","He was the son of Cormac Finn MacCarthy, king of Desmond, who died in 1247. He first appears in 1261 fighting with the FitzGeralds and the justiciar against his cousin Fíngen. In 1262 he probably succeeded as king Cormac “na Mangerton”, killed that year."],
   ["Un reino disputado","A contested kingdom","Los hijos de Cormac Óc y Maurice fitz Thomas FitzGerald lo derrotaron en Áth Malais en 1270. Afianzó su poder tras la muerte de sus rivales y cedió el sur de Desmond a Domnall Máel Cairprech, señor de Cairbre. En 1281 los O'Brien lo llamaron a Thomond para repartir el reino entre sus pretendientes.","The sons of Cormac Óc and Maurice fitz Thomas FitzGerald defeated him at Áth Malais in 1270. He strengthened his power after his rivals died and granted southern Desmond to Domnall Máel Cairprech, lord of Cairbre. In 1281 the O'Briens called him to Thomond to divide the kingdom among their claimants."],
   ["Últimos años","Last years","En 1285 Eduardo I le concedió salvoconducto para viajar a la corte, y en 1290–1291 pagó una multa por la paz del rey. Murió en febrero de 1302 y fue enterrado en el convento franciscano de Cork. Le sucedió su hijo Domnall Óc.","In 1285 Edward I granted him safe conduct to travel to court, and in 1290–1291 he paid a fine for the king's peace. He died in February 1302 and was buried in the Franciscan friary of Cork. His son Domnall Óc succeeded him."]],["ruad"]),
 "HEINRICH1HESSE":B("Henry I, Landgrave of Hesse","Landgrave of Hesse",
  "Primer landgrave de Hesse como territorio propio. Hijo de Enrique II de Brabante y de Sofía, nieta de santa Isabel de Hungría, heredó Hesse tras la guerra de sucesión de Turingia. En 1292 fue admitido formalmente entre los príncipes del Imperio. Murió en Marburgo en 1308.",
  "The first landgrave of Hesse as a territory of its own. The son of Henry II of Brabant and of Sophie, granddaughter of Saint Elizabeth of Hungary, he inherited Hesse after the Thuringian war of succession. In 1292 he was formally admitted among the princes of the Empire. He died at Marburg in 1308.",
  [["La herencia de Turingia","The Thuringian inheritance","Nació el 24 de junio de 1244. Cuando los landgraves de Turingia se extinguieron en 1247, su madre, Sofía de Brabante, reclamó la herencia para él y defendió Hesse frente al arzobispado de Maguncia. La paz con el margrave de Meissen, que se quedó Turingia, se cerró a finales de 1264.","He was born on 24 June 1244. When the landgraves of Thuringia died out in 1247, his mother, Sophie of Brabant, claimed the inheritance for him and defended Hesse against the archbishopric of Mainz. Peace with the margrave of Meissen, who kept Thuringia, was concluded at the end of 1264."],
   ["Príncipe del Imperio","Prince of the Empire","Con él empieza la historia de Hesse como país independiente. En 1292 el rey le entregó Boyneburg y Eschwege como feudo imperial hereditario y lo admitió formalmente en el rango de príncipe del Imperio.","The history of Hesse as an independent land begins with him. In 1292 the king granted him Boyneburg and Eschwege as a hereditary imperial fief and formally admitted him to the rank of prince of the Empire."],
   ["Sucesión","Succession","Influido por su segunda esposa, Matilde de Cléveris, dividió el país entre sus dos hijos mayores, uno de cada matrimonio. Murió en Marburgo el 21 de diciembre de 1308 y fue enterrado en la iglesia de Santa Isabel.","Influenced by his second wife, Matilda of Cleves, he divided the land between his two eldest sons, one from each marriage. He died at Marburg on 21 December 1308 and was buried in the church of Saint Elizabeth."]],["heinrich"]),
 "LUDWIG1HESSE":B("Louis I, Landgrave of Hesse","Landgrave of Hesse",
  "Landgrave de Hesse de 1413 a 1458, llamado el Pacífico. Huérfano y menor de edad al heredar, consolidó el territorio frente al arzobispado de Maguncia, que renunció a dominar Hesse tras la paz de Fráncfort de 1427. El papa le dio en 1450 el título de príncipe de la paz.",
  "Landgrave of Hesse from 1413 to 1458, called the Peaceable. An orphan and a minor when he inherited, he consolidated the territory against the archbishopric of Mainz, which gave up its ambitions over Hesse after the peace of Frankfurt in 1427. In 1450 the pope gave him the title of prince of peace.",
  [["Minoría","Minority","Nació en Spangenberg el 6 de febrero de 1402, hijo del landgrave Hermann II y de Margarita de Núremberg. Único varón de la casa, quedó tras la temprana muerte de sus padres bajo la tutela del duque Enrique de Brunswick, mientras la nobleza hesiana mantenía el gobierno del país.","He was born at Spangenberg on 6 February 1402, the son of Landgrave Hermann II and Margaret of Nuremberg. The only male of the house, after his parents' early deaths he was placed under the guardianship of Duke Henry of Brunswick, while the Hessian nobility kept the land governed."],
   ["Frente a Maguncia","Against Mainz","Se impuso al arzobispado de Maguncia, rival de sus antepasados, y la paz de Fráncfort de 1427 confirmó el resultado. Así quedó frenada para siempre la expansión de Maguncia en Hesse. En 1450 el papa le concedió en Roma el título de «princeps pacis».","He prevailed over the archbishopric of Mainz, his ancestors' rival, and the peace of Frankfurt in 1427 confirmed the outcome. Mainz's expansion in Hesse was thus checked for good. In 1450 the pope granted him in Rome the title of “princeps pacis”."],
   ["Legado","Legacy","Se casó en 1433 con Ana de Sajonia y preparó el matrimonio de su hijo Enrique con la heredera de los condes de Katzenelnbogen. Murió en Spangenberg el 17 de enero de 1458. Su largo gobierno afianzó el estado territorial de Hesse; sus hijos Luis II y Enrique III se repartieron el país.","He married Anne of Saxony in 1433 and arranged the marriage of his son Henry to the heiress of the counts of Katzenelnbogen. He died at Spangenberg on 17 January 1458. His long rule strengthened the territorial state of Hesse; his sons Louis II and Henry III divided the land."]],["ludwig"]),
 "WILHELM2HESSE":B("William II, Landgrave of Hesse","Landgrave of Hesse",
  "Landgrave de la Baja Hesse desde 1493 y de toda Hesse desde 1500. Reunió las dos mitades del país y la herencia de Katzenelnbogen y combatió al elector del Palatinado. Murió el 11 de julio de 1509 tras una larga enfermedad; fue padre de Felipe el Magnánimo.",
  "Landgrave of Lower Hesse from 1493 and of all Hesse from 1500. He reunited the two halves of the land and the Katzenelnbogen inheritance and fought the Elector Palatine. He died on 11 July 1509 after a long illness; he was the father of Philip the Magnanimous.",
  [["Baja Hesse","Lower Hesse","Nació el 30 de marzo de 1468, según la ADB. Destinado en principio a la Iglesia, se educó en la corte de su tío Eberardo de Wurtemberg. Cuando su hermano Guillermo I partió en peregrinación en 1491 asumió el gobierno de la Baja Hesse, que pasó a ser suya en 1493.","He was born on 30 March 1468, according to the ADB. Intended at first for the Church, he was educated at the court of his uncle Eberhard of Württemberg. When his brother William I went on pilgrimage in 1491 he took over the government of Lower Hesse, which became his in 1493."],
   ["Toda Hesse","All of Hesse","La muerte repentina de su primo Guillermo III en febrero de 1500 le dio también la Alta Hesse y reunió el país. Encargado de ejecutar la proscripción imperial contra el elector Felipe del Palatinado, le hizo la guerra con un fuerte ejército.","The sudden death of his cousin William III in February 1500 also gave him Upper Hesse and reunited the land. Charged with enforcing the imperial ban against Elector Philip of the Palatinate, he made war on him with a strong army."],
   ["Enfermedad y muerte","Illness and death","Una larga enfermedad lo apartó del gobierno, y confió la regencia a su esposa Ana de Mecklemburgo. Murió el 11 de julio de 1509. Le sobrevivieron Isabel, nacida en 1502, y Felipe, nacido en 1504, el futuro landgrave Felipe el Magnánimo.","A long illness removed him from government, and he entrusted the regency to his wife Anne of Mecklenburg. He died on 11 July 1509. He was survived by Elisabeth, born in 1502, and Philip, born in 1504, the future Landgrave Philip the Magnanimous."]],["wilhelm"]),
 "GOTTHARDKETTLER":B("Gotthard Kettler","Duke of Courland",
  "Último maestre de la Orden Teutónica en Livonia y primer duque de Curlandia. En 1561 se sometió a Polonia-Lituania y en 1562 secularizó el estado de la orden y se convirtió en duque hereditario de Curlandia y Semigalia, con residencia en Mitau. Murió en 1587.",
  "The last master of the Teutonic Order in Livonia and the first Duke of Courland. In 1561 he submitted to Poland–Lithuania and in 1562 secularised the Order's state and became hereditary Duke of Courland and Semigallia, residing at Mitau. He died in 1587.",
  [["Maestre de Livonia","Master of Livonia","Nació en 1517 en Eggeringhausen, en Westfalia, en una familia noble acomodada. En 1559, en plena guerra de Livonia, era ya maestre gobernante junto al anciano Fürstenberg, al que obligó a abdicar el 17 de septiembre.","He was born in 1517 at Eggeringhausen, in Westphalia, into a wealthy noble family. In 1559, in the midst of the Livonian War, he was already ruling master alongside the aged Fürstenberg, whom he forced to abdicate on 17 September."],
   ["Duque de Curlandia","Duke of Courland","El 28 de noviembre de 1561 firmó en Vilna la sumisión a Polonia. El 5 de marzo de 1562 renunció a su cargo en la orden, disolvió el estado de la orden y prestó juramento como duque al representante del rey polaco. Recibió Curlandia y Semigalia, al sur del Daugava, pero no Riga.","On 28 November 1561 he signed at Vilnius the submission to Poland. On 5 March 1562 he resigned his office in the Order, dissolved the Order's state and swore fealty as duke to the Polish king's representative. He received Courland and Semigallia, south of the Daugava, but not Riga."],
   ["El ducado","The duchy","Instaló su corte en Mitau, entonces una pequeña población, y concedió privilegios a los antiguos vasallos de la orden, que formaron los estamentos del ducado. Murió en el castillo de Mitau en 1587. La NDB da el 17 de mayo sin indicar el calendario.","He set up his court at Mitau, then a small town, and granted privileges to the Order's former vassals, who became the estates of the duchy. He died at Mitau castle in 1587. The NDB gives 17 May without stating the calendar."]],["gotthard"]),
 "JAKOBKETTLER":B("Jacob Kettler","Duke of Courland",
  "Duque de Curlandia de 1642 a 1681 y nieto de Gotthard Kettler. Hizo de su pequeño ducado una potencia mercantil, con flota propia y colonias en Gambia y Tobago. La guerra entre Suecia y Polonia hundió su obra en 1658. Murió en Mitau en 1681.",
  "Duke of Courland from 1642 to 1681 and grandson of Gotthard Kettler. He made his small duchy a mercantile power, with its own fleet and colonies in the Gambia and Tobago. The war between Sweden and Poland wrecked his work in 1658. He died at Mitau in 1681.",
  [["Heredero","Heir","Nació en el castillo de Goldingen el 28 de octubre de 1610, según el calendario antiguo. Era hijo del duque Guillermo y de Sofía, hija del último duque de Prusia. En agosto de 1642, al morir su tío Federico, se convirtió en duque legítimo. En 1645 se casó con Luisa Carlota de Brandeburgo.","He was born at Goldingen castle on 28 October 1610, Old Style. He was the son of Duke William and of Sophie, daughter of the last Duke of Prussia. In August 1642, on the death of his uncle Frederick, he became the lawful duke. In 1645 he married Louise Charlotte of Brandenburg."],
   ["Flota y colonias","Fleet and colonies","Quiso un poder casi absoluto basado en el comercio. Firmó la neutralidad con Suecia en 1647 y un tratado comercial con Portugal en 1648. El 25 de octubre de 1651 tomó posesión de la desembocadura del Gambia y en 1654 de la isla de Tobago. Ese mismo año Cromwell reconoció Gambia como curlandesa.","He sought near-absolute power based on trade. He signed neutrality with Sweden in 1647 and a commercial treaty with Portugal in 1648. On 25 October 1651 he took possession of the mouth of the Gambia, and in 1654 of the island of Tobago. That same year Cromwell recognised the Gambia as Courlandish."],
   ["La guerra del norte","The Northern War","La guerra entre Suecia y Polonia, desde 1655, arruinó su obra: en 1658 los suecos lo apresaron, los neerlandeses ocuparon Tobago y se perdieron muchos barcos. Murió en el castillo de Mitau el 31 de diciembre de 1681, según el calendario antiguo.","The war between Sweden and Poland, from 1655, ruined his work: in 1658 the Swedes captured him, the Dutch occupied Tobago and many ships were lost. He died at Mitau castle on 31 December 1681, Old Style."]],["jakob"]),
 "ERNSTJOHANNBIRON":B("Ernst Johann von Biron","Duke of Courland",
  "Favorito de la emperatriz Ana de Rusia, duque de Curlandia desde 1737 y regente de Rusia durante unas semanas de 1740. Derrocado y desterrado, Catalina II lo devolvió a Curlandia en 1762. Abdicó en su hijo Pedro en 1769 y murió en Mitau en 1772.",
  "Favourite of Empress Anna of Russia, Duke of Courland from 1737 and regent of Russia for a few weeks in 1740. Overthrown and exiled, he was restored to Courland by Catherine II in 1762. He abdicated in favour of his son Peter in 1769 and died at Mitau in 1772.",
  [["Ascenso","Rise","Nació en 1690 en Kalnezeem, en Curlandia, en una familia de pequeña nobleza ajena a la caballería curlandesa. Fue secretario y luego mayordomo de Ana Ivánovna, duquesa viuda de Curlandia. Cuando Ana fue emperatriz, lo hizo conde del Imperio en 1730, y en 1737 fue elegido duque de Curlandia.","He was born in 1690 at Kalnezeem, in Courland, into a minor noble family outside the Courland knighthood. He was secretary and then steward to Anna Ivanovna, dowager Duchess of Courland. When Anna became empress she made him a count of the Empire in 1730, and in 1737 he was elected Duke of Courland."],
   ["Regente y desterrado","Regent and exile","En su lecho de muerte, en octubre de 1740, Ana lo nombró regente de su sobrino nieto Iván VI. El 20 de noviembre Münnich lo derrocó y fue desterrado a Pelym, en Siberia. Isabel le asignó después Yaroslavl como residencia.","On her deathbed, in October 1740, Anna named him regent for her great-nephew Ivan VI. On 20 November Münnich overthrew him and he was exiled to Pelym, in Siberia. Elizabeth later assigned him Yaroslavl as his residence."],
   ["Regreso","Return","Catalina II lo restituyó en Curlandia en 1762. Abdicó el 25 de noviembre de 1769 y le sucedió su hijo Pedro. Murió en Mitau en 1772 y, según la NDB, dejó un buen recuerdo como duque.","Catherine II restored him to Courland in 1762. He abdicated on 25 November 1769 and his son Peter succeeded him. He died at Mitau in 1772 and, according to the NDB, left a good memory as duke."]],["biron"]),
 "PETERBIRON":B("Peter von Biron","Duke of Courland",
  "Hijo de Ernesto Juan de Biron y último duque de Curlandia, de 1769 a 1795. Sin apoyo de Prusia, abdicó en favor de Rusia el 28 de marzo de 1795 y se retiró a su ducado de Sagan, en Silesia. Murió en 1800.",
  "Son of Ernst Johann von Biron and the last Duke of Courland, from 1769 to 1795. Without Prussian support, he abdicated in favour of Russia on 28 March 1795 and retired to his duchy of Sagan, in Silesia. He died in 1800.",
  [["Familia","Family","Nació en 1724, hijo de Ernesto Juan de Biron y de Benigna Gottliebe von Trotta-Treyden, y compartió el destierro de su padre tras 1740.","He was born in 1724, the son of Ernst Johann von Biron and Benigna Gottliebe von Trotta-Treyden, and shared his father's exile after 1740."],
   ["Duque de Curlandia","Duke of Courland","Sucedió a su padre cuando este abdicó en noviembre de 1769. En 1786 compró el ducado de Sagan, en Silesia.","He succeeded his father when the latter abdicated in November 1769. In 1786 he bought the duchy of Sagan, in Silesia."],
   ["El fin del ducado","The end of the duchy","Sin respaldo de Prusia, abdicó el 28 de marzo de 1795 en favor de Rusia, que se anexionó Curlandia, y se retiró a Sagan. Murió en 1800. De su hija Dorotea, casada con Edmond de Talleyrand-Périgord, descienden los duques de Sagan.","Without Prussian backing, he abdicated on 28 March 1795 in favour of Russia, which annexed Courland, and retired to Sagan. He died in 1800. The dukes of Sagan descend from his daughter Dorothea, who married Edmond de Talleyrand-Périgord."]],["biron"]),
 "ALFONSOJORDAN":B("Alfonso Jordan","Count of Toulouse",
  "Conde de Tolosa de 1112 a 1148. Nacido en Tierra Santa en 1103 y bautizado en el Jordán, heredó Tolosa siendo niño, la perdió frente a Guillermo IX de Aquitania y la recuperó en 1122. Murió en Cesarea en 1148, durante la segunda cruzada.",
  "Count of Toulouse from 1112 to 1148. Born in the Holy Land in 1103 and baptised in the Jordan, he inherited Toulouse as a child, lost it to William IX of Aquitaine and recovered it in 1122. He died at Caesarea in 1148, during the Second Crusade.",
  [["Nacido en Tierra Santa","Born in the Holy Land","Era hijo del conde Raimundo de Saint-Gilles, el cruzado. Nació en 1103 en el castillo de Monte Peregrino, junto a Trípoli, y recibió el nombre del río Jordán, en el que fue bautizado. A la muerte de su padre, en 1105, fue conde de Rodez.","He was the son of Count Raymond of Saint-Gilles, the crusader. He was born in 1103 at the castle of Mount Pilgrim, near Tripoli, and was named after the river Jordan, in which he was baptised. On his father's death in 1105 he became count of Rodez."],
   ["Conde de Tolosa","Count of Toulouse","En 1112 sucedió a su hermano como conde de Tolosa, duque de Narbona y marqués de Provenza, menor de edad hasta 1121. Guillermo IX de Aquitania se proclamó conde y ocupó Tolosa en 1114. En 1122 los ciudadanos se rebelaron contra el gobernador de Guillermo y aclamaron a Alfonso como su señor legítimo.","In 1112 he succeeded his brother as count of Toulouse, duke of Narbonne and marquis of Provence, a minor until 1121. William IX of Aquitaine proclaimed himself count and took Toulouse in 1114. In 1122 the citizens rebelled against William's governor and acclaimed Alfonso as their lawful lord."],
   ["Muerte","Death","Se casó con Faydide de Uzès, madre de su sucesor, Raimundo V. Partió a la segunda cruzada y murió en Cesarea el 16 de abril de 1148.","He married Faydide of Uzès, the mother of his successor, Raymond V. He set out on the Second Crusade and died at Caesarea on 16 April 1148."]],["toulouse"]),
 "RAMON5TOLOSA":B("Raymond V, Count of Toulouse","Count of Toulouse",
  "Conde de Tolosa de 1148 a 1194, hijo de Alfonso Jordán. Se casó en 1154 con Constanza, hija de Luis VI de Francia, de la que se separó en 1165; su hijo fue Raimundo VI. En 1152 dio las normas que llevaron al gobierno municipal de los capitulares de Tolosa. Murió en Nîmes en 1194.",
  "Count of Toulouse from 1148 to 1194, son of Alfonso Jordan. In 1154 he married Constance, daughter of Louis VI of France, from whom he separated in 1165; their son was Raymond VI. In 1152 he issued the rules that led to the capitoulat, the municipal government of Toulouse. He died at Nîmes in 1194.",
  [["Heredero","Heir","La crónica de Nîmes registra su nacimiento en 1134, hijo del conde Alfonso Jordán y de Faydide de Uzès. Sucedió a su padre en 1148 como conde de Tolosa, duque de Narbona y marqués de Provenza, junto con su hermano Alfonso II.","The chronicle of Nîmes records his birth in 1134, the son of Count Alfonso Jordan and Faydide of Uzès. He succeeded his father in 1148 as count of Toulouse, duke of Narbonne and marquis of Provence, jointly with his brother Alfonso II."],
   ["Gobierno","Government","En 1152 dictó las normas que dieron origen al capitulado de Tolosa, el gobierno municipal de la ciudad. El 10 de agosto de 1154 se casó con Constanza de Francia, hija de Luis VI y viuda de Eustaquio IV de Boulogne; se separaron en 1165.","In 1152 he issued the rules that gave rise to the capitoulat of Toulouse, the city's municipal government. On 10 August 1154 he married Constance of France, daughter of Louis VI and widow of Eustace IV of Boulogne; they separated in 1165."],
   ["Muerte","Death","Murió en Nîmes en diciembre de 1194 y fue enterrado en Notre-Dame de Nîmes. Le sucedió su hijo Raimundo VI.","He died at Nîmes in December 1194 and was buried in Notre-Dame of Nîmes. His son Raymond VI succeeded him."]],["toulouse"]),
 "ALKAMIL":B("Al-Kamil","Ayyubid sultan",
  "Sultán ayubí desde 1218, sobrino de Saladino. Gobernó Egipto, Palestina y Siria durante la quinta y la sexta cruzadas: negoció la retirada de los cruzados de Egipto en 1221 y en 1229 cedió Jerusalén al emperador Federico II. Murió en 1238.",
  "Ayyubid sultan from 1218, nephew of Saladin. He ruled Egypt, Palestine and Syria during the Fifth and Sixth Crusades: he negotiated the crusaders' withdrawal from Egypt in 1221 and in 1229 ceded Jerusalem to Emperor Frederick II. He died in 1238.",
  [["Sultán","Sultan","Nació en 1180 y era sobrino de Saladino. Accedió al sultanato ayubí en 1218 y nada más hacerlo tuvo que hacer frente a los ejércitos de la quinta cruzada, dirigida contra Damieta.","He was born in 1180 and was a nephew of Saladin. He succeeded to the Ayyubid sultanate in 1218 and at once had to face the armies of the Fifth Crusade, directed against Damietta."],
   ["La quinta cruzada","The Fifth Crusade","Combatió a los cruzados y acabó negociando su retirada de Egipto en 1221. Durante el conflicto recibió a san Francisco de Asís, que quería convertirlo al cristianismo.","He fought the crusaders and eventually negotiated their withdrawal from Egypt in 1221. During the conflict he received Saint Francis of Assisi, who wished to convert him to Christianity."],
   ["Jerusalén","Jerusalem","En 1229 cedió Jerusalén y otras ciudades de Palestina al emperador Federico II, jefe de la sexta cruzada. Murió en 1238, y su muerte reavivó las disputas entre los ayubíes.","In 1229 he ceded Jerusalem and other towns of Palestine to Emperor Frederick II, leader of the Sixth Crusade. He died in 1238, and his death revived the disputes among the Ayyubids."]],["kamil"]),
 "BAYBARS":B("Baybars","Mamluk sultan",
  "El más destacado de los sultanes mamelucos de Egipto y Siria, que gobernó de 1260 a 1277. Esclavo kipchak llegado al ejército ayubí, venció a los cruzados en Mansura en 1250 y a los mongoles en 1260. Combatió a los estados cruzados y reformó la administración. Murió en Damasco en 1277.",
  "The most eminent of the Mamluk sultans of Egypt and Syria, ruling from 1260 to 1277. A Kipchak slave who entered the Ayyubid army, he defeated the crusaders at Mansurah in 1250 and the Mongols in 1260. He fought the crusader states and reformed the administration. He died at Damascus in 1277.",
  [["Esclavo y soldado","Slave and soldier","Nació hacia 1223 entre los turcos kipchak, al norte del mar Negro. Tras la invasión mongola fue vendido como esclavo y acabó en poder del sultán ayubí as-Salih Ayyub, que lo hizo instruir como soldado. En febrero de 1250 mandó el ejército que derrotó en Mansura a Luis IX de Francia.","He was born around 1223 among the Kipchak Turks, north of the Black Sea. After the Mongol invasion he was sold as a slave and came into the hands of the Ayyubid sultan as-Salih Ayyub, who had him trained as a soldier. In February 1250 he commanded the army that defeated Louis IX of France at Mansurah."],
   ["Sultán","Sultan","Ese mismo año participó en el asesinato del último sultán ayubí, Turan Shah. En septiembre de 1260 dirigió la vanguardia que derrotó a los mongoles cerca de Nablus. De regreso, mató al sultán Qutuz y se convirtió en el cuarto sultán mameluco.","That same year he took part in the murder of the last Ayyubid sultan, Turan Shah. In September 1260 he led the vanguard that defeated the Mongols near Nablus. On the way back he killed Sultan Qutuz and became the fourth Mamluk sultan."],
   ["Legado","Legacy","Quiso emular a Saladino en la guerra contra los estados cruzados de Siria y reformó la administración interna. Murió en Damasco el 1 de julio de 1277. Una biografía popular, la Sirat Baybars, sigue viva en el mundo árabe.","He sought to emulate Saladin in the war against the crusader states of Syria and reformed the internal administration. He died at Damascus on 1 July 1277. A popular romance, the Sirat Baybars, is still read in the Arab world."]],["baybars"]),
 "QALAWUN":B("Qalawun","Mamluk sultan",
  "Sultán mameluco de Egipto de 1279 a 1290 y fundador de una dinastía que gobernó el país durante un siglo. Venció a los mongoles en Homs en 1281, tomó Trípoli a los cruzados en 1289 y mandó construir el complejo de Qalawun en El Cairo. Murió en 1290.",
  "Mamluk sultan of Egypt from 1279 to 1290 and founder of a dynasty that ruled the country for a century. He defeated the Mongols at Homs in 1281, took Tripoli from the crusaders in 1289 and built the Qalawun complex in Cairo. He died in 1290.",
  [["Ascenso","Rise","En la década de 1250 fue uno de los primeros y más leales partidarios de Baibars, y su carrera avanzó con rapidez cuando este fue sultán. Tras la muerte de Baibars en 1277 depuso y desterró a dos de sus hijos, y en 1279 se convirtió en sultán.","In the 1250s he was an early and devoted supporter of Baybars, and his career advanced quickly once Baybars became sultan. After Baybars's death in 1277 he deposed and exiled two of his sons, and in 1279 he became sultan himself."],
   ["Mongoles y cruzados","Mongols and crusaders","Afianzó su poder tras vencer a un rival en 1280. Pactó una tregua con los templarios y acabó con la amenaza mongola en la batalla de Homs, en 1281. En 1289 rompió su tregua con los cruzados y tomó Trípoli, la mayor ciudad que aún tenían.","He secured his power after defeating a rival in 1280. He made a truce with the Templars and ended the Mongol threat at the battle of Homs in 1281. In 1289 he broke his truce with the crusaders and took Tripoli, the largest town they still held."],
   ["Muerte","Death","Murió en 1290 mientras preparaba el asedio de Acre. Su hijo Jalil tomó Acre en 1291. Fomentó el comercio y las obras públicas y mandó construir el complejo funerario y hospitalario de Qalawun en El Cairo.","He died in 1290 while preparing the siege of Acre. His son Khalil took Acre in 1291. He encouraged trade and public works and built the Qalawun funerary and hospital complex in Cairo."]],["qalawun"]),
}

assert set(BIOS)==set(p['id'] for p in PEOPLE)
os.makedirs('src/content/v655',exist_ok=True)
people_json={pid:{"name":b["name"],"role":b["role"],"aliases":next(p for p in PEOPLE if p["id"]==pid)["aliases"],"resumen":b["resumen"],"summary":b["summary"],"refs":[{"titulo":SRC[k][0],"url":SRC[k][1]} for k in b["refs"]],"parts":b["parts"]} for pid,b in BIOS.items()}
json.dump(people_json,open('src/content/v655/people.json','w'),ensure_ascii=False,indent=1)
json.dump({k:{'titulo':v[0],'url':v[1],'territorios':v[2]} for k,v in SRC.items()},open('src/content/v655/sources.json','w'),ensure_ascii=False,indent=1)
open('src/evidence/release655Reviews.js','w').write('// 6.5.5 · New rulers of Desmond, Hesse, Courland, Toulouse and Egypt: each claim tied to its passage.\nexport const RELEASE_655_REVIEWS='+json.dumps(REVIEWS,ensure_ascii=False,indent=2)+';\n')

p='src/data/personas.js'; t=open(p).read()
assert '"ALKAMIL"' not in t
line=lambda x:'  '+json.dumps(x,ensure_ascii=False,separators=(',',':'))+','
def insert_after(anchor_id,items):
 global t
 anchor=next(l for l in t.split('\n') if l.strip().startswith('{"id":"%s"'%anchor_id))
 t=t.replace(anchor,anchor+'\n'+'\n'.join(line(x) for x in items),1)
byid={x['id']:x for x in PEOPLE}
insert_after('DOMNALLMORMAC',[byid[i] for i in ['CORMACMACCARTHAIG','DIARMAITMACCARTHAIG','DIARMAITDUNADROIGNEIN','DOMNALLRUADMAC']])
insert_after('FELIPEHESSE',[byid[i] for i in ['HEINRICH1HESSE','LUDWIG1HESSE','WILHELM2HESSE']])
insert_after('CHARLESSAXCOURLAND',[byid[i] for i in ['GOTTHARDKETTLER','JAKOBKETTLER','ERNSTJOHANNBIRON','PETERBIRON']])
insert_after('RAMON6TOLOSA',[byid[i] for i in ['ALFONSOJORDAN','RAMON5TOLOSA']])
insert_after('SALADIN',[byid[i] for i in ['ALKAMIL','BAYBARS','QALAWUN']])
# Parents that the new records complete.
for pid,parent in [('DOMNALLMORMAC','DIARMAITMACCARTHAIG'),('FELIPEHESSE','WILHELM2HESSE'),('RAMON6TOLOSA','RAMON5TOLOSA')]:
 old='{"id":"%s",'%pid; assert old in t and t.count(old)==1
 seg_start=t.index(old); seg_end=t.index('\n',seg_start); seg=t[seg_start:seg_end]
 assert '"padre"' not in seg, pid
 t=t[:seg_start]+seg.replace('"dinastia":','"padre":"%s","dinastia":'%parent,1)+t[seg_end:]
open(p,'w').write(t)
print('ok',len(PEOPLE),'people',len(REVIEWS),'claims')
