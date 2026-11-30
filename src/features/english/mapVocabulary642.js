export const MAP_LABELS_642={
 'Pontificado y Cisma de Occidente':'Papacy and Western Schism',
 'Orden de Livonia · rama autónoma de la Orden Teutónica':'Livonian Order · autonomous branch of the Teutonic Order',
 'Aviñón · coseñoría provenzal y tolosana':'Avignon · joint lordship of Provence and Toulouse',
 'Aviñón · coseñoría provenzal y francesa':'Avignon · joint lordship of Provence and France',
 'Aviñón bajo Provenza':'Avignon under Provence',
 'Comtat Venaissin':'Comtat Venaissin',
};
export const MAP_NOTES_642={
 'La comuna de Aviñón conserva su consulado hasta su abolición en 1251.':'The commune of Avignon retained its consulate until its abolition in 1251.',
 'Aviñón queda bajo la coseñoría de los condes de Provenza y Toulouse tras la abolición de la comuna en 1251.':'Avignon came under the joint lordship of the counts of Provence and Toulouse following the abolition of the commune in 1251.',
 'Aviñón comparte señorío provenzal y real francés; el conde de Provenza reúne toda la señoría en 1290.':'Avignon had a joint Provençal and French royal lordship; the Count of Provence acquired the entire lordship in 1290.',
 'Aviñón pertenece al conde de Provenza desde 1290. Juana I vende la ciudad a Clemente VI el 9 de junio de 1348, según el calendario juliano.':'Avignon belonged to the Count of Provence from 1290. Joanna I sold the city to Clement VI on 9 June 1348, in the Julian calendar.',
 'El Comtat Venaissin pasa al papado en 1274. La celda incluye tanto el Comtat como Aviñón, que permanece bajo señorío provenzal hasta 1348; los dos dominios se representan conjuntamente a esta escala.':'The Comtat Venaissin passed to the papacy in 1274. The cell includes both the Comtat and Avignon, which remained under Provençal lordship until 1348; the two domains are shown together at this scale.',
 'Compra de Aviñón el 9 de junio de 1348 (calendario juliano). La ciudad y el Comtat Venaissin permanecen bajo soberanía pontificia hasta su reunión con Francia en 1791.':'Purchase of Avignon on 9 June 1348 (Julian calendar). The city and the Comtat Venaissin remained under papal sovereignty until their union with France in 1791.',
 'Comuna de Aviñón hasta la abolición del consulado en 1251. La ciudad queda bajo coseñoría provenzal y tolosana, después francesa; desde 1290 pertenece al conde de Provenza y desde 1348 al papado.':'Commune of Avignon until the consulate’s abolition in 1251. The city passed under joint Provençal and Toulousain, subsequently French, lordship; it belonged solely to the Count of Provence from 1290 and to the papacy from 1348.',
 'La investidura de Carlos de Anjou estableció el vasallaje del reino y un censo anual. Durante la sucesión española hubo una disputa por la investidura; Carlos de Austria y después Carlos de Borbón obtuvieron reconocimiento pontificio. Los reyes conservaron el gobierno del reino. En 1788 se suprimió el homenaje público y el papado rechazó las ofertas del solo censo.':'Charles of Anjou’s investiture established the kingdom’s vassalage and an annual payment. Investiture was disputed during the Spanish succession; Charles of Austria and subsequently Charles of Bourbon obtained papal recognition. The kings retained government of the kingdom. Public homage was suppressed in 1788 and the papacy rejected offers of the annual payment alone.',
 'Parma nace como feudo pontificio de los Farnese. La guerra de Parma abrió un conflicto con Julio III y una fase de protección francesa. Desde el acuerdo de Londres de 1718 la superioridad sobre el ducado quedó disputada entre el papado y el Imperio.':'Parma was created as a papal fief for the Farnese. The War of Parma opened a conflict with Julius III and a period of French protection. From the 1718 London settlement, superiority over the duchy was disputed between the papacy and the Empire.',
};

for(const [prefix,en,from,through] of [
 ['Consulado de Aviñón','Consulate of Avignon',1200,1250],
 ['Aviñón · coseñoría provenzal y tolosana','Avignon · joint lordship of Provence and Toulouse',1251,1270],
 ['Aviñón · coseñoría provenzal y francesa','Avignon · joint lordship of Provence and France',1271,1289],
 ['Aviñón bajo Provenza','Avignon under Provence',1290,1347],
 ['Comtat Venaissin','Comtat Venaissin',1274,1347],
]) MAP_LABELS_642[`${prefix} · ${from}–${through}`]=`${en} · ${from}–${through}`;
