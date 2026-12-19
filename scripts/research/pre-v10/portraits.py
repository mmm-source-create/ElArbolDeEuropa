# Research manifest only. Asset conversion uses the repository's existing Sharp pipeline.
import json,re,urllib.request,os,concurrent.futures,html
pages={}
for f in ['scripts/assets/sources/portraits-pre-v10-metadata.json']:
 for p in json.load(open(f))['query']['pages'].values():
  if p.get('imageinfo'):pages[p['title'][5:]]=p['imageinfo'][0]
choices=[
('EMPECINADO','Juan Martín Díez, el Empecinado by Goya.jpg','Retrato contemporáneo','Contemporary portrait','c. 1814–1815'),
('ESPOZMINA','General Francisco Espoz y Mina (by anonymous author).jpg','Retrato contemporáneo','Contemporary portrait','1815–1823'),
('JERONIMOMERINO','Merino.JPG','Representación histórica','Historical representation','1846'),
('JUANPALAREA','Mariano brandi-Retrato de Juan Palarea.jpg','Grabado contemporáneo','Contemporary engraving','1814–1819'),
('JULIANSANCHEZ','Mariano brandi-Retrato de Julián Sánchez el Charro.jpg','Grabado contemporáneo','Contemporary engraving','1814–1819'),
('MANUELLORENZO','Manuel Lorenzo, Military and Governor of Santiago De Cuba, by Antonio María Esquivel.jpg','Retrato contemporáneo','Contemporary portrait','Siglo XIX'),
('WLADYSLAW2EXILIO','Władysław II (Wizerunki książąt i królów polskich).jpg','Representación posterior','Later representation','1888'),
('BOLESLAO1ALTO','Bolesław I Wysoki tomb effigy.PNG','Reproducción histórica de una efigie funeraria','Historical reproduction of a tomb effigy','Siglo XIX'),
('ENRIQUE1BARBUDO','HenrytheBearded.jpg','Miniatura medieval posterior','Later medieval illumination','c. 1353'),
('ENRIQUE2SIL','Henryk II Pobożny (Hedwig Codex).jpg','Miniatura medieval posterior','Later medieval illumination','1353'),
('EDUVIGESANDECHS','Hedwig von Schlesien.jpg','Miniatura medieval posterior','Later medieval illumination','1353'),
('ENRIQUE4PROBUS','Codex Manesse Heinrich von Breslau.jpg','Miniatura medieval, identificación probable','Medieval illumination, probable identification','1305–1340'),
('BOLESLAO2LEGNICA','Bolesław Rogatka z babcią.jpg','Miniatura medieval posterior','Later medieval illumination','Antes de 1452'),
('LESZEKBLANCO','Leszek Biały (1194-1226).jpg','Representación posterior','Later representation','Siglo XIX; reproducción de 1913'),
('LESZEKNEGRO','Gryfina and Leszek II the Black.PNG','Pintura histórica posterior','Later history painting','1879'),
('CASIMIRO2POL','Kazimierz Sprawiedliwy (1177-1194).jpg','Representación posterior','Later representation','Siglo XIX; reproducción de 1913'),
('GRZYMISLAWACRAC','Grzymisława.jpg','Reproducción histórica de un sello','Historical reproduction of a seal','1854'),
('MIESZKO4SIL','Mieszko IV.JPG','Representación posterior','Later representation','Siglo XVII'),
('BOLKO1SWIDNICA','Bolko I. Schweidnitz.png','Reproducción de una efigie funeraria','Reproduction of a tomb effigy','1868'),
('BOLKO2ZIEBICE','Bolko II. von Münsterberg.png','Reproducción de una efigie funeraria','Reproduction of a tomb effigy','Antes de 1872'),
('PREM2','Jan Matejko, Przemysł II.jpg','Representación posterior','Later representation','Siglo XIX'),
('ODONIC','Władysław Odonic.jpg','Representación posterior','Later representation','Siglo XIX; reproducción de 1939'),
('KONRAD1MAZ','Konrad I Mazowiecki.jpg','Representación posterior','Later representation','Siglo XIX')]
# Historical identifications must survive in both languages.
notes={
 'ENRIQUE4PROBUS':('Codex Manesse, fol. 11v: duque Heinrich von Breslau, identificado probablemente con Enrique IV Probus.','Codex Manesse, fol. 11v: Duke Heinrich von Breslau, probably identified as Henry IV Probus.'),
 'BOLESLAO2LEGNICA':('Escena de la leyenda de santa Eduviges: Bolko aparece de niño, bañado por su abuela, en presencia de Ana de Bohemia.','Scene from Saint Hedwig’s legend: Bolko appears as a child, bathed by his grandmother in Anna of Bohemia’s presence.'),
 'LESZEKNEGRO':('Gryfina y Leszek el Negro, composición histórica de Jan Matejko de 1879. No es un retrato tomado del natural.','Gryfina and Leszek the Black, Jan Matejko’s 1879 historical composition. It is not a portrait made from life.'),
 'BOLKO2ZIEBICE':('Representación conjunta de las efigies funerarias de Bolko II y su esposa Jutta.','Joint representation of the tomb effigies of Bolko II and his wife Jutta.')}
clean=lambda s:html.unescape(re.sub('<[^>]+>',' ',s)).strip()
manifest={};es={};en={};os.makedirs('.cache/portraits-pre-v10',exist_ok=True)
for id,file,t,te,date in choices:
 p=pages[file];m=p['extmetadata'];field=lambda k:clean(m.get(k,{}).get('value',''))
 artist=field('Artist');artist=re.sub(r'\s+',' ',artist)
 if id=='JERONIMOMERINO':artist='Autor no identificado; colección de Antonio Pirala'
 elif 'Unknown' in artist:artist='Autor no identificado'
 elif id in ['PREM2','ODONIC']:artist='Jan Matejko'
 elif id=='JUANPALAREA':artist='Mariano Brandi, según dibujo de Zacarías González Velázquez'
 elif id=='JULIANSANCHEZ':artist='Mariano Brandi'
 if id in ['CASIMIRO2POL','LESZEKBLANCO','KONRAD1MAZ']:artist='Jan Matejko'
 path=f'/personas-img/{id}_pre_v10.webp';source=p['descriptionurl'];url=p['url'].split('?')[0];cache=f'.cache/portraits-pre-v10/{id}.raw'
 manifest[id]={'cache':cache,'download':url,'metadata':source,'reviewedAt':'2026-12-17'}
 obj={'archivo':path,'encuadre':'50% 25%','tipo':t,'obra':file.rsplit('.',1)[0].replace('_',' '),'autor':artist,'fecha':date,'alt':file.rsplit('.',1)[0].replace('_',' '),'fuente':'Wikimedia Commons','fuenteUrl':source,'derechos':'Dominio público' if field('LicenseShortName')=='Public domain' else field('LicenseShortName'),'derechosUrl':field('LicenseUrl') or 'https://creativecommons.org/publicdomain/mark/1.0/'}
 if id in notes:obj['nota']=notes[id][0]
 es[id]=obj;en[id]={k:v for k,v in obj.items() if k in ['obra','autor','alt']};en[id].update(tipo=te,fecha=date.replace('Siglo XIX','Nineteenth century').replace('Siglo XVII','Seventeenth century').replace('Antes de','Before').replace('reproducción de','reproduction dated'),derechos='Public domain' if obj['derechos']=='Dominio público' else obj['derechos'])
 en[id]['autor']=artist.replace('Autor no identificado; colección de Antonio Pirala','Unidentified artist; Antonio Pirala collection').replace('Autor no identificado','Unidentified artist').replace('según dibujo de','after a drawing by').replace('Anonymoous plate','Anonymous engraver')
 if id in notes:en[id]['nota']=notes[id][1]
# Keep artwork titles as catalogued, but localise identification and alternative text.
names={
'EMPECINADO':('Juan Martín Díez, el Empecinado','Juan Martín Díez, El Empecinado'),
'ESPOZMINA':('Francisco Espoz y Mina','Francisco Espoz y Mina'),
'JERONIMOMERINO':('Jerónimo Merino','Jerónimo Merino'),
'JUANPALAREA':('Juan Palarea Blanes','Juan Palarea Blanes'),
'JULIANSANCHEZ':('Julián Sánchez García','Julián Sánchez García'),
'MANUELLORENZO':('Manuel Lorenzo Oterino','Manuel Lorenzo Oterino'),
'WLADYSLAW2EXILIO':('Ladislao II de Polonia','Władysław II of Poland'),
'BOLESLAO1ALTO':('Boleslao I de Silesia','Bolesław I of Silesia'),
'ENRIQUE1BARBUDO':('Enrique I de Silesia','Henry I of Silesia'),
'ENRIQUE2SIL':('Enrique II de Silesia','Henry II of Silesia'),
'EDUVIGESANDECHS':('Eduviges de Andechs','Hedwig of Andechs'),
'ENRIQUE4PROBUS':('Enrique IV Probus, identificación probable','Henry IV Probus, probable identification'),
'BOLESLAO2LEGNICA':('Boleslao II de Legnica junto a santa Eduviges','Bolesław II of Legnica with Saint Hedwig'),
'LESZEKBLANCO':('Leszek el Blanco','Leszek the White'),
'LESZEKNEGRO':('Gryfina y Leszek el Negro','Gryfina and Leszek the Black'),
'CASIMIRO2POL':('Casimiro II de Polonia','Casimir II of Poland'),
'GRZYMISLAWACRAC':('Grzymisława de Cracovia','Grzymisława of Kraków'),
'MIESZKO4SIL':('Miecislao IV de Silesia','Mieszko IV of Silesia'),
'BOLKO1SWIDNICA':('Bolko I de Świdnica','Bolko I of Świdnica'),
'BOLKO2ZIEBICE':('Bolko II de Ziębice y Jutta','Bolko II of Ziębice and Jutta'),
'PREM2':('Premislao II de Polonia','Przemysł II of Poland'),
'ODONIC':('Ladislao Odonic','Władysław Odonic'),
'KONRAD1MAZ':('Conrado I de Mazovia','Konrad I of Masovia')}
for id,(spanish,english) in names.items():
 es[id]['alt']=f'Representación de {spanish}'
 en[id]['alt']=f'Representation of {english}'
 es[id]['autor']=es[id]['autor'].replace('Nicolaus of Prussia (attributed)','Nicolás de Prusia (atribuido)')

json.dump(manifest,open('scripts/assets/sources/portraits-pre-v10.json','w'),ensure_ascii=False,indent=2)
open('src/data/imagenesPersonasPreV10.js','w').write('export const PORTRAITS_PRE_V10='+json.dumps(es,ensure_ascii=False,indent=2)+';\n')
open('src/features/english/portraitsPreV10.js','w').write('export const PORTRAITS_PRE_V10_EN='+json.dumps(en,ensure_ascii=False,indent=2)+';\n')
def download(item):
 id,m=item
 if os.path.exists(m['cache']):return id,'cached'
 try:
  r=urllib.request.urlopen(urllib.request.Request(m['download'],headers={'User-Agent':'TreeOfEurope historical portraits/1.0'}),timeout=40);s=r.read();open(m['cache'],'wb').write(s);return id,len(s)
 except Exception as e:return id,str(e)
print('Portrait metadata prepared:',len(manifest))
