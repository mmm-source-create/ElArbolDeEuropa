const ROMAN={9:'IX',10:'X',11:'XI',12:'XII',13:'XIII',14:'XIV',15:'XV',16:'XVI',17:'XVII',18:'XVIII',19:'XIX'};
export const centuryOf=year=>Math.ceil(year/100);
export const centuryLabel=(century,locale='es')=>`${locale==='en'?'c.':'s.'} ${ROMAN[century]||century}`;
export function centuriesBetween(from,to) {
  if(!Number.isFinite(from)||!Number.isFinite(to))return [];
  const list=[];
  for(let century=centuryOf(from);century<=centuryOf(to);century++)list.push(century);
  return list;
}
