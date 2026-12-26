import fs from 'node:fs';
const path='src/lotes/999-familias-v10';
fs.mkdirSync(path,{recursive:true});
const personas=[],cambios={},fichas={},revisiones={};
function family(id,nombre,name,role,aliases,reinos,spouse,kids,refs,resumen,summary,parts){
  personas.push({id,nombre,titulo:'Consorte',aliases,reinos,conyuges:[spouse]});
  cambios[spouse]={conyuges:[id]};
  fichas[id]={name,role,aliases,resumen,summary,parts,refs:refs.map(([titulo,url])=>({titulo,url}))};
  function document(key,index){
    const [title,url,locator,locatorEn]=refs[index];
    revisiones['person:'+key]={reviewedAt:'2026-12-20',editor:'El Árbol de Europa',certainty:'documented',sources:[{title,url,locator,locatorEn}]};
  }
  document(id+':spouse:'+spouse,0);
  document(spouse+':spouse:'+id,0);
  for(const child of kids){
    cambios[child]={madre:id};
    document(child+':mother',1);
    document(child+':father',1);
  }
}
family('VIOLAOPOL','Viola de Opole','Viola of Opole','Duchess of Opole',['Wiola opolska'],['Silesia','Ducado de Opole'],'CASIMIRO1OPOLE',['WLADYSLAWOPOLE','EUFROSINAOPOLE'],[
 ['Miasto Opole · Władczynie Opola','https://www.opole.pl/dla-mieszkanca/aktualnosc/opolskie-ksiezne-byly-zaradne-i-przedsiebiorcze','Viola, esposa de Casimiro, y continuadora de su política de poblamiento.','Viola, wife of Casimir, and her continuation of his settlement policy.'],
 ['Miasto Opole · Miłość, która dała początek Opolu','https://www.opole.pl/dla-mieszkanca/aktualnosc/milosc-ktora-dala-poczatek-opolu','Hijos de Viola y Casimiro, Ladislao y Eufrosina. Tutela tras la muerte de Casimiro.','Children of Viola and Casimir, Władysław and Euphrosyne. Guardianship after Casimir’s death.']],
 'Duquesa de Opole y esposa de Casimiro I. Gobernó durante la minoría de sus hijos y mantuvo la política de poblamiento del ducado.',
 'Duchess of Opole and wife of Casimir I. She governed during her sons’ minority and continued the duchy’s settlement policy.',
 [['La tutela ducal','Guardianship of the duchy','La muerte de Casimiro en 1230 dejó a Viola al frente de un ducado en expansión. Sus hijos Miecislao y Ladislao eran menores de edad. Viola usó el título de duquesa de Opole y favoreció el establecimiento de nuevos pobladores.','Casimir’s death in 1230 left Viola in charge of an expanding duchy. Her sons Mieszko and Władysław were still minors. Viola used the title of Duchess of Opole and encouraged new settlers.'],
 ['Los descendientes de Viola','Viola’s descendants','Los dos hermanos gobernaron Opole. Su hermana Eufrosina fue madre de Ladislao I de Polonia. La tradición que vincula a Viola con la corte búlgara deja incierta la identidad de su padre.','Both brothers ruled Opole. Their sister Euphrosyne became the mother of Władysław I of Poland. The tradition linking Viola to the Bulgarian court leaves her father’s identity uncertain.']]);
family('BARBARAMAZV10','Bárbara de Mazovia','Barbara of Masovia','Duchess and regent of Masovia',['Barbara Aleksandrówna'],['Mazovia'],'BOLESLAO4MAZ',['KONRAD3MAZ'],[
 ['Kronika Zamkowa · Źródła pisane do dziejów zamku książąt mazowieckich w Warszawie','https://bazhum.muzhp.pl/media/texts/none/2007-tom-12-5354/kronika_zamkowa_roczniki-r2007-t1_2_53_54-s187-210.pdf#page=14','Regencia tras Boleslao IV, Bárbara como viuda y mayoría de Conrado en 1462.','Regency after Bolesław IV, his widow Barbara and Konrad’s majority in 1462.'],
 ['AGAD · Miscellanea Historico-Archivistica XXV','https://agad.gov.pl/wp-content/uploads/2022/11/tom-25.pdf#page=179','Bárbara Aleksandrówna como madre y reparto entre los cuatro hijos de Boleslao IV.','Barbara Aleksandrówna as mother and partition among Bolesław IV’s four sons.']],
 'Viuda de Boleslao IV de Varsovia y madre de Conrado III el Rojo. Ejerció la regencia durante la minoría de sus hijos.',
 'Widow of Bolesław IV of Warsaw and mother of Konrad III the Red. She acted as regent during her sons’ minority.',
 [['Dos generaciones de regentes','Two generations of regents','Tras la muerte de Boleslao IV se hizo cargo de la regencia su madre, Ana. Cuando Ana murió en 1458, Bárbara condujo el gobierno hasta que su hijo mayor, Conrado, alcanzó la mayoría en 1462.','Bolesław IV’s mother Anna assumed the regency on his death. When Anna died in 1458, Barbara took charge of the government until her eldest son Konrad came of age in 1462.'],
 ['Los dominios de Varsovia','The Warsaw inheritance','En 1471 los cuatro hermanos se reunieron en Zakroczym para dividir el patrimonio de su padre. Conrado compartió el reparto con Casimiro III, Boleslao V y Janusz II.','In 1471 the four brothers met at Zakroczym to divide their father’s lands. Konrad shared the inheritance with Casimir III, Bolesław V and Janusz II.']]);
family('NATIAGEO','Natia Amirejibi','Natia Amirejibi','Queen consort of Georgia',['ნათია ამირეჯიბი'],['Georgia'],'CONST1GEO',['ALEX1GEO'],[
 ['Georgian Encyclopedia · ქუცნა ამირეჯიბი','https://www.georgianencyclopedia.ge/ka/form/20493','Párrafo final, Natia, hija de Kutsna y esposa de Constantino I.','Final paragraph, Natia as Kutsna’s daughter and wife of Constantine I.'],
 ['Georgian Encyclopedia · ალექსანდრე I დიდი','https://www.georgianencyclopedia.ge/ka/pdf-export/20233#page=1','Primer párrafo, Alejandro hijo de Constantino I y Natia, criado por su abuela Rusa.','Opening paragraph, Alexander as son of Constantine I and Natia, raised by his grandmother Rusa.']],
 'Reina de Georgia por su matrimonio con Constantino I. Su hijo Alejandro I creció junto a Rusa, madre de Natia.',
 'Queen of Georgia through her marriage to Constantine I. Her son Alexander I was raised by Natia’s mother Rusa.',
 [['La familia de Nabakhtevi','The family at Nabakhtevi','Los padres de Natia, Kutsna y Rusa, aparecen juntos en la pintura mural de la iglesia de Nabakhtevi. La familia participó en la restauración de establecimientos religiosos tras las campañas de Tamerlán.','Natia’s parents, Kutsna and Rusa, appear together in a wall painting in the church at Nabakhtevi. The family helped restore religious foundations after Timur’s campaigns.'],
 ['La educación de Alejandro','Alexander’s upbringing','El matrimonio de Natia con Constantino I vinculó a los Amirejibi con la casa real de Georgia. Rusa se ocupó de la crianza de su nieto Alejandro, que llegó al trono en 1412.','Natia’s marriage to Constantine I linked the Amirejibi family to the Georgian royal house. Rusa raised her grandson Alexander, who came to the throne in 1412.']]);
for(const [file,data] of Object.entries({lote:{titulo:'Opole, Mazovia y Georgia'},personas,cambios,fichas,revisiones}))
 fs.writeFileSync(path+'/'+file+'.json',JSON.stringify(data,null,2)+'\n');
