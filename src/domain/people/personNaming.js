import {normalizarBusquedaPublica} from './personLabels.js';

// These are identifiers in their own right, not a licence to put any new
// nickname in a heading. Additions require an editorial explanation here.
export const HISTORICAL_NAME_EXCEPTIONS = Object.freeze({
 LLYWELYNGRANDE:'The Great is his established name; the princes of Gwynedd have no fixed regnal numbers.',
 LLYWELYNULTIMO:'The Last is the established name of the last native Prince of Wales.',
 MALATESTASONETOS:'Of the Sonnets distinguishes him from the other lords named Malatesta.',
 RODOLFO2HAB:'The Old is his established name; Rudolf II of Habsburg is the emperor in this Atlas.',
 HARTMANN4KYBURG:'The Elder distinguishes the uncle from the nephew who ruled Kyburg with him.',
 HARTMANN5KYBURG:'The Younger distinguishes the nephew from the uncle who ruled Kyburg with him.',
 ROMANELGRANDE:'The Great is his established historiographical name; Rus princes have no fixed regnal numbers.',
 MSTISLAVUDALOI:'The Daring distinguishes him from the other princes named Mstislav.',
 MSTISLAVELBUENO:'The Good distinguishes him from the other princes named Mstislav.',
 FIODORELNEGRO:'The Black is the established name of the Prince of Smolensk and Yaroslavl.',
 OLEGELROJO:'The Red distinguishes him from the other princes of Ryazan named Oleg.',
 FRANCISCOFEBONAV:'Francisco Febo / Francis Phoebus is the established identifying name; a numeral is not imposed on the heading.',
 CARLOS5:'The conventional imperial name; Charles I is retained among his offices and aliases.',
 MAXIM1:'The conventional imperial name; the role supplies the Holy Roman context.',
 MAXIM2:'The conventional imperial name, rather than selecting one of his several royal crowns.',
 MATIAS1HUN:'Corvinus is the established historiographical byname.',
 CARLOS3NAP:'Durazzo identifies one ruler with different regnal numbers in Naples and Hungary.',
 JUANSINTIERRA:'English normally uses John without a regnal number; Spanish retains Juan I.',
 EDUV1:'The established names Eduviges de Polonia and Jadwiga of Poland omit a numeral; the former saintly style and numeral remain an alias.',
 ENRIQUEJOVEN:'The Young King distinguishes the crowned son from his father Henry II.',
 ESTENSTUREVIEJO:'The Elder distinguishes two regents who have no regnal number.',
 ESTENSTUREJOVEN:'The Younger distinguishes two regents who have no regnal number.',
 WILLIAMYOUNGERBRUN:'The Younger is an established identifier within the ducal genealogy.',
 // 9.4: Welf dukes of Lüneburg whose regnal numbers differ from one genealogy to the next; the byname identifies them.
 ENRIQCLEMBRUN:'Henry the Mild is the established identifier; his numeral differs between the Lüneburg and Wolfenbüttel lines.',
 OTTOCOJOLUN:'Otto the Lame is the established identifier; MedLands and the NDB number the Lüneburg Ottos differently.',
 ENRIQMEDIOLUN:'Henry the Middle is the established identifier between Henry the Elder and Henry the Younger.',
 ERNESTOCONF:'Ernest the Confessor is the established identifier of the Lutheran duke; no numeral is in common use.',
 AUGUSTOVIEJOLUN:'The Elder distinguishes him from his nephew Augustus the Younger of Wolfenbüttel.',
 MARTINJOVENSIC:'The Younger distinguishes the Sicilian king from his father Martin of Aragon.',
 MIHAIBRAVE:'The traditional Spanish form identifies Michael the Brave without inventing a number.',
 PETRUTANAR:'The Younger distinguishes the Wallachian ruler without inventing a number.',
 PETRUSCHIOPUL:'The Lame distinguishes the Moldavian ruler without inventing a number.',
 MIHNEACELRAU:'The Bad is an established identifying byname in the Wallachian series.',
 VLAD5TANAR:'The Younger is the recorded identifying form of this Wallachian ruler.',
 VLADINECATUL:'The Drowned distinguishes the Wallachian ruler without inventing a number.',
 PATRASCUCELBUN:'The Good distinguishes the Wallachian ruler without inventing a number.',
 MIHNEATURCITUL:'The Turk is the recorded identifying byname in the Wallachian series.',
 STEFANSURDUL:'The Deaf distinguishes the Wallachian ruler without inventing a number.',
 ALEXANDRUCELRAU:'The Bad distinguishes the Wallachian ruler without inventing a number.',
 IANCUSASUL:'The Saxon is an established identifying byname in the Moldavian series.',
 // 17.08: children who died young or had no title. The byname belongs to the father, who tells them apart from their many namesakes of Burgundy.
 CARLOSBORG1372:'Son of Philip the Bold names the father and distinguishes the child from other members of the house; it is not a byname.',
 LUISBORG1377:'Son of Philip the Bold names the father and distinguishes the child from other members of the house; it is not a byname.',
 BONABORG1379:'Daughter of Philip the Bold names the father and distinguishes the child from other members of the house; it is not a byname.',
 CATALINABORG1391:'Daughter of John the Fearless names the father and distinguishes the child from other members of the house; it is not a byname.',
 ANTONIOBORG1431:'First son of Philip the Good names the father and distinguishes the child from other members of the house; it is not a byname.',
 JOSSEBORG:'Son of Philip the Good names the father and distinguishes the child from other members of the house; it is not a byname.',
});

export function displayedNickname(person) {
 const nickname=person?.sobrenombre||'';
 return nickname&&normalizarBusquedaPublica(person.nombre).includes(normalizarBusquedaPublica(nickname))?'':nickname;
}

export function nameReviewIssues(person) {
 const issues=[];
 if(!person.nombre?.trim()||person.nombre!==person.nombre.trim())issues.push('empty-or-untrimmed-name');
 if(/^(?:San|Santa|Santo) /.test(person.nombre))issues.push('saint-style-in-heading');
 // Ottoman sultans have conventional single regnal names; emperors are checked
 // against explicit exceptions instead of being assigned an arbitrary kingdom.
 if(/^[\p{L}’'-]+(?: [\p{L}’'-]+)? [IVXLCDM]+$/u.test(person.nombre)
   &&person.gobiernos?.some(g=>['Rey','Reina','Zar'].includes(g.titulo))
   &&!HISTORICAL_NAME_EXCEPTIONS[person.id])issues.push('royal-name-without-context');
 if(person.sobrenombre&&!displayedNickname(person)&&!HISTORICAL_NAME_EXCEPTIONS[person.id])issues.push('nickname-repeated-in-name');
 return issues;
}
