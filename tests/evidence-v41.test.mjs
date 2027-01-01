import test from 'node:test';
import assert from 'node:assert/strict';
import {PERSONAS} from '../src/data/personas.js';
import {TERRITORIOS} from '../src/data/territorios.js';
import {CLAIM_REVIEWS,PILOT_PERSON_IDS,citationText,coverageTasks,hasDocumentedClaim,personClaims} from '../src/evidence/claims.js';
import {sanitizeSession,shouldResumeAtlas} from '../src/features/atlas/atlasSession.js';

const byId=new Map(PERSONAS.map(person=>[person.id,person]));

test('las referencias del piloto apuntan a afirmaciones existentes y a un pasaje localizado',()=>{
  assert.equal(PILOT_PERSON_IDS.length,13);
  for(const id of PILOT_PERSON_IDS)assert.ok(byId.has(id),id);
  const reviewed=new Set();
  for(const [id,review] of Object.entries(CLAIM_REVIEWS).filter(([id])=>!id.includes('GERALD8KILDARE'))){
    const personId=id.split(':')[1];
    const claim=personClaims(byId.get(personId)).find(item=>item.id===id);
    assert.ok(claim,`No existe la afirmación ${id}`);
    assert.ok(review.sources.length,`${id} no tiene fuente`);
    for(const source of review.sources){
      // 8.3.0: RAMHG, CSIC, LAGIS and regional biographical dictionaries document the new families.
      // Renaissance and Reformation, hosted by the University of Toronto library.
      // 7.5.2: the Archivio di Stato di Bergamo, Lombardia Beni Culturali and the University of Milan, for the Colleoni family.
      // 6.4.5: Brosset’s Histoire de la Géorgie, digitised by the Internet Archive.
      // 6.5.2: Archontology, for exact reign dates with their Julian/Gregorian pairs.
      // 6.9.0: Store norske leksikon, for Christian Frederik.
      // 7.0.3: the Royal Family of Serbia and the Srpski legat foundation, for Karađorđe.
      // 7.10.0: Danish genealogical tables, the Royal Historical Commission and Lex biographies.
      // V10 · Opole city archives, the Polish History Museum's BazHum and the Central Archives of Historical Records.
      const allowedHosts=new Set(['www.christopherlong.co.uk','medievalgenealogy.org.uk','resources.huygens.knaw.nl','www.british-history.ac.uk','www.geschichtewiki.wien.gv.at','www.opole.pl','bazhum.muzhp.pl','agad.gov.pl','xn--revistadefilologiaespaola-uoc.revistas.csic.es','shop.fmg.ac','www.ramhg.es','www.lagis-hessen.de','www.sainte-chapelle.fr','www.patrimonionacional.es','dbe.rah.es','www.biolex.ios-regensburg.de','catholic-hierarchy.org','www.nobili-napoletani.it','www.slovenska-biografija.si','ffagh.org','slaegtsbibliotek.dk','commissionroyalehistoire.be','lex.dk','asbergamo.cultura.gov.it','lombardiabeniculturali.it','air.unimi.it','royalfamily.org','www.srpskilegat.rs','napoleon-online.de','archontology.org','celt.ucc.ie','en.wikisource.org','archive.org','duomo.firenze.it','hls-dhs-dss.ch','postalmuseum.si.edu','www.manfred-hiebl.de','www.mantovaducale.beniculturali.it','arpi.unipi.it','plato.stanford.edu','www.orderofmalta.int','orderofmaltawestern.us','storiapatriagenova.it','biblio.toscana.it','perspectivia.net','revistas.um.es','dev.irht.cnrs.fr','brionnais.fr','heritage.bnf.fr','tile.loc.gov','www.irlandeses.org','www.parmaelasuastoria.it','asmo.cultura.gov.it','kaiserin-eleonora.oeaw.ac.at','www.napoleon.org','ramhg.es','donegalhistory.ie','taisclann.ie','www.museorancagua.gob.cl','nbl.snl.no','sok.riksarkivet.se','biografiskleksikon.lex.dk','historia-hispanica.rah.es','www.kungahuset.se','www.hrp.org.uk','www.britnumsoc.org','www.chateauversailles.fr','censoarchivos.cultura.gob.es','www.westminster-abbey.org','saebi.isgv.de','austria-forum.org','deutscher-orden.com','heritage.oa.edu.ua','www.ipsb.nina.gov.pl','zbiory.mnk.pl','www.nps.gov','kosciuszko.muzhp.pl','jps.library.utoronto.ca','www.levantineheritage.com','www.socnumit.org','ojs.lib.uom.gr','www.schloss-zerbst.de','www.koninklijkeverzamelingen.nl','www.defesa.gov.pt','diocese-braga.pt','arquivomunicipal3.cm-lisboa.pt','www.kongehuset.no','kreml.ru','for-school.kreml.ru','www.hlk.steiermark.at','eve.fcsh.unl.pt','www.vle.lt','inventaris.onroerenderfgoed.be','mijngelderland.nl','en.wikisource.org','backoffice.biblio.ugent.be','justitie.belgium.be','archivesdepartementales.lenord.fr','www.luxembourg-city.com','www.mechelen.be','dialnet.unirioja.es','www.regmurcia.com','www.istar.oristano.it','www.ime.gr','api.pageplace.de','www.encyclopediaofukraine.com','hcr.ashmus.ox.ac.uk','culturalegnatia.culture.gov.gr','proleksis.lzmk.hr','www.patrimoniu.ro','cercetarinumismatice.ro','hrcak.srce.hr','medievalblackseaproject.princeton.edu','historia-hispanica.rah.es','pares.cultura.gob.es','www.lombardiabeniculturali.it','www.mcu.es','www.habsburger.net','www.tirol.gv.at','www.uibk.ac.at','ccfr.bnf.fr','www.rijksmuseum.nl','luxembourg.public.lu','citadelle.namur.be','www.canonvannederland.nl','www.archieven.nl','www.dbnl.org','catalogue.bnf.fr','sigilla.irht.cnrs.fr','orbi.uliege.be','connaitrelawallonie.wallonie.be','portail.biblissima.fr','www.enciclopedia.cat','www.treccani.it','www.historisches-lexikon-bayerns.de','www.rheinische-geschichte.lvr.de','rheinische-geschichte.lvr.de','www.deutsche-biographie.de','search.smb.museum','ttk.gov.tr','www.enciklopedija.hr','enciklopedija.hr','intezet.nori.gov.hu','muzeulbucurestiului.ro','galeriaportretelor.ro','clasate.cimec.ro','moldova650.asm.md','www.biblioteca-digitala.ro','biblioteca-digitala.ro','filatelia.md','www.persee.fr','www.bibliotheca.ro','flsc.usv.ro','filer.riksarkivet.se','collection.nationalmuseum.se','sok.riksarkivet.se','www.raa.se','islamansiklopedisi.org.tr','mek.oszk.hu','castleroute.culture.gov.gr','encyklopedie.brna.cz','archiv.brno.cz','archivdatenbank.gsta.spk-berlin.de','archives.cotedor.fr','archiviodistatofirenze.cultura.gov.it','archiviodistatomilano.cultura.gov.it','archiviodistatoroma.cultura.gov.it','archivy.olomouc.eu','atlasmiast.umk.pl','biography.hiu.cas.cz','ensina.rtp.pt','hbl.lzmk.hr','inventari-san.cultura.gov.it','lexikon.katolikus.hu','powiat-sredzki.pl','powiat.glogow.pl','public.psp.cz','repo.uni.opole.pl','tourism.olomouc.eu','www.archiviodistatovenezia.it','www.archiwum.cieszyn.pl','www.bundeskanzleramt.gv.at','www.khm.at','www.landtag.brandenburg.de','www.lisboa.pt','www.olomouc.eu','www.opava-city.cz','www.penzmuzeum.hu','www.szukajwarchiwach.gov.pl','www.vatican.va','www.vaticannews.va','www.wroclaw.pl','zamek.brzeg.pl','zpe.gov.pl','zwettl.gv.at','www.aeiou.at','germanhistorydocs.org','www.davidrumsey.com','uifs.zrc-sazu.si','www.parliament.uk','www.royal.uk','www.rct.uk','www.mzm.cz','www.kongehuset.dk','natmus.dk','www.nationalarchives.gov.uk','discovery.nationalarchives.gov.uk','www.gasconrolls.org','pergamos.lib.uoa.gr','tickets.museumvt.com','adw-goe.de','arcinsys.hessen.de','assets.cambridge.org','diglib.hab.de','dl.ub.uni-freiburg.de','numismatik.univie.ac.at','www.etd.ceu.edu','www.lwl.org','www.dib.ie','dutchrevolt.library.universiteitleiden.nl','www.koninklijkhuis.nl','www.royal-house.nl','www.geheugenvandrenthe.nl','www.arch.be','bibnum.chartes.psl.eu','francearchives.gouv.fr','www.archives-nationales.culture.gouv.fr','cour-de-france.fr','maps.lib.utexas.edu','www.nationaalarchief.nl','musee-lorrain.nancy.fr','dhialsace.bnu.fr','d-nb.info','www.britannica.com','journals.umcs.pl','www.catedrageneralcastanos.org','fmg.ac','doi.org','biografiskleksikon.lex.dk','arlima.net','lagis.hessen.de','lex.dk','id.loc.gov','bibliotecavirtual.defensa.gob.es','georgianencyclopedia.ge','www.georgianencyclopedia.ge','www.nplg.gov.ge','dspace.nplg.gov.ge','soigsi.com','cris.unibo.it','www.cambridge.org','revistas.ucm.es','snl.no','www.historischekommission-muenchen.de','web.archive.org','www.encyclopedia.com','www.napoleon-empire.org','www.his-data.de','dzieje.pl','web1.karlsruhe.de','e-archiv.li','personen.niedersaechsische-bibliographie.de','www.ibf-kassel.de','e-history.kz']);
      // Université de Perpignan, Digithèque MJP. Texts of the Rhine and Vienna instruments.
      allowedHosts.add('mjp.univ-perp.fr');
      assert.ok(allowedHosts.has(new URL(source.url).hostname),source.url);
      assert.ok(source.locator);
    }
    if(review.exactDate)assert.equal(Number(review.exactDate.slice(0,4)),claim.value);
    reviewed.add(personId);
  }
  assert.ok(reviewed.size>=9);
  assert.ok(Object.keys(CLAIM_REVIEWS).length>=45);
});

test('el filtro exige al menos una afirmación documentada y con fuente individual',()=>{
  assert.equal(hasDocumentedClaim(byId.get('CARLOS5')),true);
  assert.equal(hasDocumentedClaim(byId.get('FEL3ESP')),true);
  assert.equal(hasDocumentedClaim({id:'sin-revisiones',nac:1500,muer:1510}),false);
  assert.equal(hasDocumentedClaim(null),false);
  assert.equal(sanitizeSession({version:1,soloDocumentados:true}).soloDocumentados,true);
  assert.equal(sanitizeSession({version:1,soloDocumentados:'true'}).soloDocumentados,false);
  assert.equal(shouldResumeAtlas('/es/?continuar=1&evidencia=1'),false);
});

test('Milán y los títulos italianos de los Austrias reflejan los hitos contrastados',()=>{
  const govt=(id,territory)=>personClaims(byId.get(id)).filter(c=>c.field==='Gobierno'&&c.value.territorio===territory);
  const milanCarlos=govt('CARLOS5','Milán');
  assert.equal(milanCarlos.length,1);
  assert.equal(milanCarlos[0].interval.from,1535);
  assert.equal(milanCarlos[0].certainty,'inferred');
  const milanFelipe=govt('FEL2ESP','Milán');
  assert.deepEqual(milanFelipe.map(c=>c.interval.from).sort(),[1546,1556]);
  assert.equal(milanFelipe.find(c=>c.interval.from===1546).certainty,'disputed');
  assert.equal(milanFelipe.find(c=>c.interval.from===1556).certainty,'documented');
  for(const id of ['CARLOS5','FEL2ESP','FEL3ESP','FEL4ESP','CARLOS2ESP'])assert.equal(govt(id,'Cerdeña').length,1,id);
  assert.equal(govt('JUANA1CAST','Cerdeña')[0].value.condicion,'titular');
  for(const territory of ['Milán','Nápoles','Trinacria','Cerdeña'])assert.equal(govt('CARLOS2ESP',territory).length,1,territory);
  const ferdinandHungary=govt('FERN1EMP','Hungría')[0];
  assert.equal(ferdinandHungary.value.condicion,'rama');
  assert.match(ferdinandHungary.value.ambito,/Noroeste/);
  for(const [territory,year] of [['Bohemia',1646],['Hungría',1647],['Alemania',1653]]){
    const claims=govt('FERN4BOH',territory);
    assert.equal(claims.length,1,territory);
    assert.equal(claims[0].interval.from,year);
    assert.equal(claims[0].value.condicion,'corregente');
    assert.equal(claims[0].certainty,'documented');
  }
  assert.equal(govt('FERN4BOH','Sacro Imperio').length,0);
});

test('las discrepancias no se convierten en fechas documentadas ni se ocultan en la cita',()=>{
  const fernando=personClaims(byId.get('FERN2ARAG')).find(item=>item.field==='Nacimiento');
  assert.equal(fernando.certainty,'disputed');
  assert.equal(fernando.exactDate,null);
  assert.equal(fernando.sources.length,2);
  assert.match(citationText(fernando,'Fernando II'),/1452-03-10.*1452-05-10/);
  const juana=personClaims(byId.get('JUANA1CAST'));
  assert.equal(juana.find(item=>item.field==='Gobierno'&&item.value.territorio==='Castilla').certainty,'documented');
  assert.equal(juana.find(item=>item.field==='Gobierno'&&item.value.territorio==='Navarra').certainty,'disputed');
  // V5.34 resolvió la discrepancia: el título napolitano termina en 1554, cuando Carlos V cedió el reino a Felipe.
  assert.equal(juana.find(item=>item.field==='Gobierno'&&item.value.territorio==='Nápoles').certainty,'documented');
  const carlos=personClaims(byId.get('CARLOS5'));
  assert.equal(carlos.find(item=>item.field==='Gobierno'&&item.value.territorio==='Castilla').certainty,'documented');
  // El ejercicio imperial (1519–1556) y la titularidad hasta 1558 se registran por separado desde V5.34.
  assert.deepEqual(carlos.filter(item=>item.field==='Gobierno'&&item.value.territorio==='Sacro Imperio').map(item=>[item.interval.from,item.certainty]),[[1519,'documented'],[1557,'documented']]);
  assert.ok(coverageTasks(PERSONAS,Infinity,TERRITORIOS).some(task=>task.kind==='conflict'&&task.personId==='JUANA1CAST'));
});

test('la fecha incierta no se transforma en fecha exacta y la cita utiliza nombres y localizadores',()=>{
  const uncertain=personClaims(byId.get('ISABPORT3')).find(item=>item.field==='Nacimiento');
  assert.equal(uncertain.certainty,'approximate');
  assert.equal(uncertain.interval.precision,'circa');
  assert.equal(uncertain.timeLabel,'¿1428?');
  assert.equal(uncertain.exactDate,null);
  const carlos=byId.get('CARLOS5');
  const father=personClaims(carlos).find(item=>item.field==='Padre');
  const text=citationText(father,carlos.nombre,'es',id=>byId.get(id)?.nombre);
  assert.match(text,/Felipe I de Castilla/);
  assert.match(text,/Biografía, párrafo 1/);
  assert.doesNotMatch(text,/FEL1CAST/);
  assert.ok(!personClaims(carlos).some(item=>item.field==='Gobierno'&&item.certainty==='pending'));
});

test('la cola editorial separa revisión pendiente de posible error y enlaza huecos territoriales',()=>{
  const tasks=coverageTasks(PERSONAS,Infinity,TERRITORIOS);
  assert.ok(tasks.some(task=>task.kind==='government'&&task.status==='not_researched'));
  assert.ok(tasks.some(task=>task.kind==='territory_gap'&&task.territory));
  assert.ok(tasks.every(task=>task.status!=='possible_error'||['chronology','conflict'].includes(task.kind)));
  assert.equal(new Set(tasks.map(task=>task.id)).size,tasks.length);
});
