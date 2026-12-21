import React from 'react';
import {institutions} from '../content/institutions.js';
import {ClaimLink} from './ClaimLink.jsx';
const headings={union:['Unión personal','Personal union'],succession:['Sucesión','Succession'],constitution:['Monarquía electiva','Elective monarchy'],election:['Elección','Election'],coronation:['Coronación','Coronation'],claim:['Pretensión','Claim'],regency:['Regencia','Regency']};
const names={WEN2:['Wenceslao II','Wenceslaus II'],WEN3:['Wenceslao III','Wenceslaus III'],CARLOS4:['Carlos IV','Charles IV'],ENRIQ3FRA:['Enrique de Valois','Henry of Valois'],LUIS13FRA:['Luis XIII','Louis XIII'],MARIADEMEDICI:['María de Médici','Marie de Medici'],ANAAUSTRIAFRA:['Ana de Austria','Anne of Austria'],LUIS14FRA:['Luis XIV','Louis XIV']};
const places={'Sacro Imperio':'Holy Roman Empire',Bohemia:'Bohemia',Polonia:'Poland',Lituania:'Lithuania','Polonia-Lituania':'Poland–Lithuania',Francia:'France'};
export default function Institutions({person,place,en=false}){
 const items=institutions.filter(i=>person?[i.holder,i.governor,i.claimant].includes(person):i.places.includes(place));
 if(!items.length)return null;
 const k=en?1:0,lang=en?'en':'es';
 return <details className="public-content-card entity-evidence" id="corona-gobierno" suppressHydrationWarning>
   <summary>{en?'Crown and government':'Corona y gobierno'} <small>{items.length}</small></summary>
   {items.map(i=>{
     const id='evidence-'+i.kind+'-'+i.years[0];
     return <article id={id} key={id}>
       <h3>{headings[i.kind][k]} · {i.years.join('–')} · {en?places[i.places[0]]:i.places[0]}</h3>
       <div className="institution-roles">
         {[[i.holder,'Titular','Sovereign'],[i.governor,'Gobierno efectivo','Effective rule'],[i.claimant,'Pretendiente','Claimant']].map(([who,es,english])=>who&&<span key={es}>{en?english:es} · <a href={`/${lang}?atlas=1&familia=${who}`}>{names[who][k]}</a></span>)}
         {i.electors&&<span>{en?'Electors':'Electores'} · <b>{i.electors[k]}</b></span>}
       </div>
       <p>{i.text[k]}</p>
       <div className="institution-maps">{i.years.map(y=><a key={y} href={`/${lang}?atlas=1&escena=europa&anio=${y}`}>{en?'Map':'Mapa'} · {y} →</a>)}</div>
       {[i.source,i.endSource].filter(Boolean).map(s=><small key={s[1]}><a href={s[1]}>{s[0]}</a> · {s[2+k]}</small>)}
       <ClaimLink anchor={id} en={en} checked/>
     </article>
   })}
 </details>;
}
