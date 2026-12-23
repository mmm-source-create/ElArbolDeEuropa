import {englishCredit} from '../features/english/imageCredits.js';
import {useId} from 'react';
import {CHARGES} from './armsCharges.js';
import {escudoDe, nombreEmblema, esEmblemaNoHeraldico} from '../content/dinastias/escudos.js';

// Original drawings from each blazon: the arms are public heraldic designs,
// the artwork here is the Atlas's own and stays deliberately simple.
const TINCTURES = {oro: '#E1B338', plata: '#F2EEE3', gules: '#B8282E', azur: '#2A5BA8',
  sable: '#26221F', sinople: '#2F7D4A', purpura: '#7A3E8E'};
const SHIELD = 'M3 3H97V62C97 91 76 109 50 117C24 109 3 91 3 62Z';
const INK = '#2A1D14';

const LAYOUTS = {
  una: [[50, 56, 0.7]],
  tres: [[29, 34, 0.33], [71, 34, 0.33], [50, 78, 0.33]],
  'tres-jefe': [[22, 21, 0.22], [50, 21, 0.22], [78, 21, 0.22]],
  'tres-palo': [[50, 22, 0.56], [50, 54, 0.56], [50, 86, 0.48]],
  'dos-palo': [[50, 34, 0.62], [50, 76, 0.62]],
  // Around a bend, around a central figure, and on the border.
  'seis-orla': [[60, 17, .19], [82, 36, .19], [85, 64, .19], [15, 54, .19], [29, 77, .19], [47, 97, .19]],
  'ocho-orla': [[22, 20, .15], [50, 14, .15], [78, 20, .15], [15, 48, .15], [85, 48, .15], [21, 78, .15], [79, 78, .15], [50, 103, .15]],
  'cinco-aspa': [[29, 30, .26], [71, 30, .26], [50, 56, .26], [33, 80, .24], [67, 80, .24]],
  'ocho-bordura': [[50, 9, .1], [18, 9, .1], [82, 9, .1], [9, 38, .1], [91, 38, .1], [14, 74, .1], [86, 74, .1], [50, 109, .1]],
  'seis-cortado': [[22, 30, .22], [50, 30, .22], [78, 30, .22], [27, 82, .2], [50, 82, .2], [73, 82, .2]],
};

function charge(name, fill, cx, cy, scale, key) {
  const art = CHARGES[name];
  const [w, h] = art.box;
  return <g key={key} transform={`translate(${cx - (w * scale) / 2} ${cy - (h * scale) / 2}) scale(${scale})`}>
    <path d={art.d} fill={fill} fillRule={art.evenodd ? 'evenodd' : undefined} stroke={INK} strokeWidth={1.4} strokeLinejoin="round"/>
    {art.holes && <path d={art.holes} fill={TINCTURES[art.holeFill || 'azur']} fillRule={art.holesEvenodd ? 'evenodd' : undefined} stroke={INK} strokeWidth={art.holeFill ? .6 : 1}/>}
  </g>;
}
const stripes = (a, b, n, vertical, height = 120) => Array.from({length: n}, (_, i) => vertical
  ? <rect key={i} x={i * 100 / n} y={0} width={100 / n + .2} height={height} fill={i % 2 ? b : a}/>
  : <rect key={i} x={0} y={i * height / n} width={100} height={height / n + .2} fill={i % 2 ? b : a}/>);
function semee(name, fill, scale, step, key, height = 120) {
  const out = [];
  for (let row = 0, y = 8; y < height + 4; row += 1, y += step) for (let x = row % 2 ? step / 2 : 0; x < 106; x += step)
    out.push(charge(name, fill, x, y, scale, `${key}-${row}-${x}`));
  return out;
}
// Parallel bands at 45 degrees; `n` counts the pieces across the shield.
const diagonal = (a, b, n, height) => <g transform="rotate(45 50 60)">{Array.from({length: n + 4 + (height > 120 ? n : 0)}, (_, i) =>
  <rect key={i} x={-60} y={-10 + (i - 2) * (140 / n)} width={320} height={140 / n + .2} fill={i % 2 ? b : a}/>)}</g>;
const wave = (y, amplitude = 5) => `M-10 ${y}${Array.from({length: 6}, (_, i) => `q10 ${i % 2 ? amplitude * 2 : -amplitude * 2} 20 0`).join('')}`;
const COUNTERCHANGE = {arriba: [0, 60], abajo: [60, 60]};

// A field inside another one (a quarter, half of the shield, a chief, an escutcheon) is a nested drawing with
// its own box: 100 wide and as tall as its shape asks, so the figures inside keep their proportions.
function panel(capas, x, y, width, height, clip, key) {
  const H = 100 * height / width;
  return <svg key={key} x={x} y={y} width={width} height={height} viewBox={`0 0 100 ${H}`} preserveAspectRatio="none">{capas.map((c, i) => layer(c, `${key}-${i}`, clip, true, H))}</svg>;
}

function layer(capa, index, clip, quarter = false, H = 120) {
  const [kind, ...args] = capa;
  const t = name => TINCTURES[name] || name;
  const key = `${kind}-${index}`, frame = `M0 0H100V${H}H0Z`;
  // Figures are placed for a shield of 120; in a lower field they come closer and shrink to fit.
  const placed = ([x, y, s]) => [x, y * H / 120, Math.min(s, s * H / 100)];
  switch (kind) {
    case 'campo': return <rect key={key} width={100} height={H} fill={t(args[0])}/>;
    case 'fajado': return <g key={key}>{stripes(t(args[0]), t(args[1]), args[2], false, H)}</g>;
    case 'palado': return <g key={key}>{stripes(t(args[0]), t(args[1]), args[2], true, H)}</g>;
    case 'bandado': return args[2] ? <g key={key}>{diagonal(t(args[0]), t(args[1]), args[2], H)}</g> : <g key={key} transform="rotate(45 50 60)">{Array.from({length: 14}, (_, i) =>
      <rect key={i} x={-60} y={-40 + i * (200 / 14)} width={220} height={200 / 14 + .2} fill={t(i % 2 ? args[1] : args[0])}/>)}</g>;
    case 'tronchado': return <g key={key}><rect width={100} height={H} fill={t(args[0])}/><path d={`M0 0L100 ${H}H0Z`} fill={t(args[1])}/></g>;
    case 'cuartelado-liso': return <g key={key}><rect width={100} height={120} fill={t(args[0])}/>
      <rect x={50} width={50} height={60} fill={t(args[1])}/><rect y={60} width={50} height={60} fill={t(args[1])}/></g>;
    case 'jaquelado': return <g key={key}>{Array.from({length: 42}, (_, i) =>
      <rect key={i} x={(i % 6) * 100 / 6} y={Math.floor(i / 6) * H / 7} width={100 / 6 + .2} height={H / 7 + .2}
        fill={t((i % 6 + Math.floor(i / 6)) % 2 ? args[1] : args[0])}/>)}</g>;
    // Vair: rows of blue bells on silver, each row half a bell out of step.
    case 'veros': return <g key={key}><rect width={100} height={H} fill={TINCTURES.plata}/>{Array.from({length: Math.ceil(H / 20) * 6}, (_, i) => {
      const row = Math.floor(i / 6), x = (i % 6) * 20 - (row % 2 ? 10 : 0), y = row * 20;
      return <path key={i} d={`M${x} ${y + 20}V${y + 14}L${x + 5} ${y + 9}V${y + 4}L${x + 10} ${y}L${x + 15} ${y + 4}V${y + 9}L${x + 20} ${y + 14}V${y + 20}Z`} fill={TINCTURES.azur}/>;
    })}</g>;
    // Chequers of a metal and of vair, in five rows of three.
    case 'jaquelado-veros': return <g key={key}>{layer(['veros'], `${index}-v`, clip, quarter, H)}{Array.from({length: 15}, (_, i) => i % 2 ? null : <rect key={i} x={(i % 3) * 100 / 3} y={Math.floor(i / 3) * H / 5} width={100 / 3} height={H / 5} fill={t(args[0])}/>)}</g>;
    case 'terciado-banda': return <g key={key}><rect width={100} height={H} fill={t(args[1])}/><path d={`M${100 / 3} 0H100V${H * 2 / 3}Z`} fill={t(args[0])}/><path d={`M0 ${H / 3}V${H}H${200 / 3}Z`} fill={t(args[2])}/></g>;
    case 'fusado': return <g key={key}><rect width={100} height={H} fill={t(args[0])}/>
      <g transform="rotate(-28 50 60)">{Array.from({length: H > 120 ? 216 : 120}, (_, i) => {
        const col = i % 12, row = Math.floor(i / 12), x = -40 + col * 18 + (row % 2 ? 9 : 0), y = -30 + row * 18;
        return <path key={i} d={`M${x} ${y - 9}L${x + 9} ${y}L${x} ${y + 9}L${x - 9} ${y}Z`} fill={t(args[1])}/>;
      })}</g></g>;
    // Indented per pale: five points of each tincture.
    case 'partido-dentado': return <g key={key}><rect width={100} height={H} fill={t(args[1])}/>
      <path d={`M0 0H50${Array.from({length: 5}, (_, i) => `L78 ${(i + .5) * H / 5}L22 ${(i + 1) * H / 5}`).join('')}H0Z`} fill={t(args[0])}/></g>;
    case 'faja': return <rect key={key} x={0} y={H / 3} width={100} height={H * 13 / 60} fill={t(args[0])}/>;
    case 'fajas': return <g key={key} fill={t(args[0])}>{(args[2] || Array.from({length: args[1]}, (_, i) => (2 * i + 1) * H / (2 * args[1] + 1))).map(y =>
      <rect key={y} x={0} y={y} width={100} height={args[3] || H / (2 * args[1] + 1)}/>)}</g>;
    case 'fajas-ondeadas': return <g key={key} fill="none" stroke={t(args[0])} strokeWidth={12}>{Array.from({length: args[1]}, (_, i) => <path key={i} d={wave((i + 1) * 104 / (args[1] + 1))}/>)}</g>;
    case 'bandas-ondeadas': return <g key={key} fill="none" stroke={t(args[0])} strokeWidth={8} transform="rotate(45 50 56)">{[46, 66].map(y => <path key={y} d={`${wave(y, 4).replace('M-10', 'M-50')}${Array.from({length: 5}, (_, i) => `q10 ${i % 2 ? 8 : -8} 20 0`).join('')}`}/>)}</g>;
    case 'faja-jaquelada': return <g key={key}>{Array.from({length: 24}, (_, i) =>
      <rect key={i} x={(i % 12) * 100 / 12} y={40 + Math.floor(i / 12) * 13} width={100 / 12 + .2} height={13.2}
        fill={t((i % 12 + Math.floor(i / 12)) % 2 ? args[1] : args[0])}/>)}</g>;
    case 'cruz': return <g key={key} fill={t(args[0])}><rect x={38} width={24} height={H}/><rect y={38} width={100} height={24}/></g>;
    case 'banda': return <path key={key} d="M-10 8L8 -10 110 92 92 110Z" fill={t(args[0])} transform={`scale(1 ${H / 100})`}/>;
    case 'bandas': return <g key={key} fill={t(args[0])} transform="rotate(45 50 60)">{[34, 70].map(y => <rect key={y} x={-60} y={y} width={220} height={16}/>)}</g>;
    case 'banda-jaquelada': return <g key={key} transform="rotate(45 50 56)">{Array.from({length: 54}, (_, i) =>
      <rect key={i} x={-40 + (i % 18) * 10} y={41 + Math.floor(i / 18) * 10} width={10.2} height={10.2} fill={t((i % 18 + Math.floor(i / 18)) % 2 ? args[1] : args[0])}/>)}</g>;
    case 'banda-losanges': return <g key={key} fill={t(args[0])} stroke={INK} strokeWidth={.8} transform="rotate(45 50 56)">{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-22 + i * 24} 56l12 -14 12 14 -12 14z`}/>)}</g>;
    case 'cotiza': return <path key={key} d="M-6 2L2 -6 106 98 98 106Z" fill={t(args[0])} transform={`scale(1 ${H / 100})`}/>;
    case 'cabrio': return <path key={key} d="M50 38L112 100V122L50 60 -12 122V100Z" fill={t(args[0])}/>;
    // A chevron of the opposite tincture on each half of a shield parted per pale.
    case 'cabrio-trocado': return <g key={key}><path d="M50 38V60L-12 122V100Z" fill={t(args[0])}/><path d="M50 38V60L112 122V100Z" fill={t(args[1])}/></g>;
    // The staircase of the Gradenigo, in bend.
    case 'escalera': return <path key={key} d="M-4 4H18V24H36V44H54V64H72V84H90V104H108V120H78V108H60V88H42V68H24V48H6V28H-4Z" fill={t(args[0])} stroke={t(args[1])} strokeWidth={3}/>;
    case 'mantelado': return <g key={key}><rect width={100} height={H} fill={t(args[0])}/><path d={`M50 0C46 ${H * .4} 24 ${H * .72} 0 ${H}H100C76 ${H * .72} 54 ${H * .4} 50 0Z`} fill={t(args[1])}/></g>;
    case 'entado': return <g key={key}><path d={`M50 ${H - 48}C62 ${H - 34} 70 ${H - 14} 76 ${H}H24C30 ${H - 14} 38 ${H - 34} 50 ${H - 48}Z`} fill={t(args[0])} stroke={INK} strokeWidth={.8}/>{args[1] && charge(args[1], t(args[2]), 50, H - 19, .24, `${key}-p`)}</g>;
    case 'bordura': return <path key={key} d={quarter ? frame : SHIELD} fill="none" stroke={t(args[0])} strokeWidth={20} clipPath={quarter ? undefined : `url(#${clip})`}/>;
    case 'bordura-componada': return <g key={key} clipPath={quarter ? undefined : `url(#${clip})`}>
      <path d={quarter ? frame : SHIELD} fill="none" stroke={t(args[0])} strokeWidth={20}/>
      <path d={quarter ? frame : SHIELD} fill="none" stroke={t(args[1])} strokeWidth={20} strokeDasharray="10 10"/></g>;
    case 'lambel': return <g key={key} fill={t(args[0])}><rect x={16} y={11} width={68} height={6}/>
      {[24, 47, 70].map(x => <path key={x} d={`M${x} 16H${x + 7}L${x + 9} 30H${x - 2}Z`}/>)}</g>;
    case 'lambel-cuatro': return <g key={key} fill={t(args[0])}><rect x={0} y={9} width={100} height={5}/>
      {[14, 36, 58, 80].map(x => <path key={x} d={`M${x} 14H${x + 6}L${x + 8} 28H${x - 2}Z`}/>)}</g>;
    // Half of each figure, joined down the middle (dimidiation).
    case 'mitades': { const [x, y, size] = args[4], side = 100 * size; return <g key={key}>{[0, 1].map(i =>
      <svg key={i} x={x + (i - 1) * side / 2} y={y - side / 2} width={side / 2} height={side} viewBox={`${i * 50} 0 50 100`}>{charge(args[i * 2], t(args[i * 2 + 1]), 50, 50, 1, i)}</svg>)}</g>; }
    case 'trechor': return <g key={key} fill="none" stroke={t(args[0])} strokeWidth={2.4}>{[[10, .8], [15, .7]].map(([move, scale]) => quarter
      ? <rect key={move} x={move} y={move} width={100 - 2 * move} height={H - 2 * move}/> : <path key={move} d={SHIELD} transform={`translate(${move} ${move}) scale(${scale})`}/>)}</g>;
    case 'crancelin': return <g key={key} transform="rotate(32 50 60)" fill={t(args[0])}>
      <rect x={-20} y={54} width={140} height={8}/>
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-4 + i * 18} 54l5-9 5 9z`}/>)}</g>;
    case 'figura': return <g key={key}>{LAYOUTS[args[2] || 'una'].map(placed).map(([x, y, s], i) => charge(args[0], t(args[1]), x, y, s, `${key}-${i}`))}</g>;
    // A figure painted in chequers: the same path cuts a chequered field.
    case 'figura-jaquelada': { const art = CHARGES[args[0]], [x, y, size] = args[3] || [50, 56, .8], cut = `${clip}-${key}`; return <g key={key} transform={`translate(${x - art.box[0] * size / 2} ${y - art.box[1] * size / 2}) scale(${size})`}>
      <clipPath id={cut}><path d={art.d}/></clipPath><g clipPath={`url(#${cut})`}>{Array.from({length: 144}, (_, i) => <rect key={i} x={(i % 12) * 100 / 12} y={Math.floor(i / 12) * 100 / 12} width={8.6} height={8.6} fill={t((i % 12 + Math.floor(i / 12)) % 2 ? args[2] : args[1])}/>)}</g>
      <path d={art.d} fill="none" stroke={INK} strokeWidth={1.4}/></g>; }
    // One figure at a given place and size.
    case 'pieza': { const [x, y, s] = placed(args[2]); return charge(args[0], t(args[1]), x, y, s, key); }
    case 'sembrado': return <g key={key}>{semee(args[0], t(args[1]), args[2] || .17, args[3] || 21, key, H)}</g>;
    case 'escusones-portugal': return <g key={key}>{[[50, 34], [30, 58], [50, 58], [70, 58], [50, 82]].map(([x, y], i) => <g key={i}>
      <path d={`M${x - 8} ${y - 10}H${x + 8}V${y + 2}C${x + 8} ${y + 8} ${x + 4} ${y + 11} ${x} ${y + 13}C${x - 4} ${y + 11} ${x - 8} ${y + 8} ${x - 8} ${y + 2}Z`} fill={TINCTURES.azur} stroke={INK} strokeWidth={.8}/>
      {[[0, -5], [-4, -1], [4, -1], [0, 3], [0, 8]].map(([dx, dy], j) => <circle key={j} cx={x + dx} cy={y + dy} r={1.6} fill={TINCTURES.plata}/>)}</g>)}</g>;
    case 'castillos-bordura': return <g key={key}>{[[50, 10], [15, 22], [85, 22], [11, 52], [89, 52], [22, 88], [78, 88]].map(([x, y], i) => charge('castillo', TINCTURES.oro, x, y, .13, `${key}-${i}`))}</g>;
    case 'medici': return <g key={key}>
      {[[27, 46], [73, 46], [32, 74], [68, 74], [50, 98]].map(([x, y], i) => charge('roel', TINCTURES.gules, x, y, .24, `${key}-${i}`))}
      {charge('roel', TINCTURES.azur, 50, 22, .3, `${key}-top`)}
      {[[44, 20], [56, 20], [50, 28]].map(([x, y], i) => charge('lis', TINCTURES.oro, x, y, .09, `${key}-lis-${i}`))}</g>;
    case 'cuartelado': return <g key={key}>{args[0].map((field, i) => panel(field, (i % 2) * 50, Math.floor(i / 2) * H / 2, 50, H / 2, clip, `${key}-${i}`))}</g>;
    case 'partido': return <g key={key}>{args[0].map((field, i) => panel(field, i * 100 / args[0].length, 0, 100 / args[0].length, H, clip, `${key}-${i}`))}</g>;
    case 'cortado': return <g key={key}>{args[0].map((field, i) => panel(field, 0, i * H / args[0].length, 100, H / args[0].length, clip, `${key}-${i}`))}</g>;
    case 'jefe': return panel(typeof args[0] === 'string' ? [['campo', args[0]]] : args[0], 0, 0, 100, args[1] || 36, clip, key);
    // Counterchanged halves: the figure takes the other tincture below the line.
    case 'trocado': return <g key={key}>{Object.entries(COUNTERCHANGE).map(([half, [y, h]], i) => <svg key={half} x={0} y={y} width={100} height={h} viewBox={`0 ${y} 100 ${h}`}>{LAYOUTS[args[3] || 'una'].map(([x, cy, size], n) => charge(args[0], t(args[i + 1]), x, cy, size, `${half}-${n}`))}</svg>)}</g>;
    case 'escuson': { const [w, x, y] = args[1] || [30, 35, 38]; return <g key={key}>
      <svg x={x} y={y} width={w} height={w * 1.2} viewBox="0 0 100 120"><g clipPath={`url(#${clip})`}>{args[0].map((c, i) => layer(c, `${key}-${i}`, clip))}</g><path d={SHIELD} fill="none" stroke={INK} strokeWidth={3}/></svg></g>; }
    default: return null;
  }
}

// A reviewed Wikimedia Commons image takes precedence over the drawing; the
// drawing remains for houses without one and where `drawn` asks for it.
export default function DynastyArms({dinastia, size = 56, className = '', drawn = false,locale='es',label,arms}) {
  const id = useId().replace(/:/g, '');
  // `arms` draws a given blazon ({blason, capas}) instead of the arms of the house.
  const escudo = arms || escudoDe(dinastia);
  if (!escudo) return null;
  // The credit travels with the image as a tooltip; pages show it in full at
  // their foot or on the licences page.
  if (escudo.imagen && (!drawn || esEmblemaNoHeraldico(escudo))) return <img className={`dynasty-arms dynasty-arms-image ${esEmblemaNoHeraldico(escudo) ? 'dynasty-arms-tughra' : ''} ${className}`.trim()} src={escudo.imagen.archivo}
    width={size} height={Math.round(size * 1.2)} alt={escudo.tipo === 'tughra' ? locale === 'en' ? 'Tughra of Orhan, earliest surviving Ottoman tughra' : 'Tuğra de Orhan, primera tuğra otomana conservada' : escudo.tipo === 'signo' ? locale === 'en' ? 'Princely sign of Sviatoslav, drawing of his tenth-century seal' : 'Signo principesco de Sviatoslav, dibujo de su sello del siglo X' : label||escudo.alt?.[locale]||`${locale==='en'?'Arms':'Armas'}: ${locale==='en'?escudo.en?.blazon||escudo.blason:escudo.blason}`} title={`${nombreEmblema(escudo, locale)}: ${escudo.imagen.autor} · ${locale==='en'?englishCredit(escudo.imagen.licencia):escudo.imagen.licencia} · ${locale==='en'?englishCredit(escudo.imagen.procedencia||'Wikimedia Commons'):escudo.imagen.procedencia||'Wikimedia Commons'}`}
    loading="lazy" decoding="async"/>;
  const clip = `arms-${id}`;
  return <svg className={`dynasty-arms ${className}`.trim()} viewBox="0 0 100 120" width={size} height={size * 1.2}
    role="img" aria-label={label||`${locale==='en'?'Arms':'Armas'}: ${locale==='en'?escudo.en?.blazon||escudo.blason:escudo.blason}`}>
    <title>{label||(locale==='en'?escudo.en?.blazon||escudo.blason:escudo.blason)}</title>
    <defs>
      <clipPath id={clip}><path d={SHIELD}/></clipPath>
    </defs>
    <g clipPath={`url(#${clip})`}>{escudo.capas.map((capa, i) => layer(capa, i, clip))}</g>
    <path d={SHIELD} fill="none" stroke={INK} strokeWidth={2.4}/>
  </svg>;
}

// Author, licence and file page of a Commons image, shown under the shield.
export const ArmsSources = ({fuentes}) => fuentes.map(f => <small key={f.url}> <a href={f.url} target="_blank" rel="noreferrer">{f.titulo}</a>{f.voz && `, ${f.voz}`}.</small>);

export function ArmsCredit({dinastia, className = '', locale = 'es'}) {
  const escudo = escudoDe(dinastia);
  const imagen = escudo?.imagen;
  if (!imagen) return escudo ? <small className={`dynasty-arms-credit ${className}`.trim()}>{nombreEmblema(escudo, locale)}: {locale === 'en' ? 'drawn by the Atlas from the blazon' : 'dibujo del Atlas según el blasón'}.</small> : null;
  return <small className={`dynasty-arms-credit ${className}`.trim()}>
    {nombreEmblema(escudo)+': '}<a href={imagen.fuente} target="_blank" rel="noreferrer">{imagen.autor}</a>
    {' · '}{imagen.licenciaUrl ? <a href={imagen.licenciaUrl} target="_blank" rel="noreferrer license">{imagen.licencia}</a> : imagen.licencia}
    {' · '}{imagen.procedencia||'Wikimedia Commons'}
    {imagen.modificaciones && <span> · {imagen.modificaciones}</span>}
    {imagen.fuentesAdicionales?.map(f=><span key={f.fuente}> · <a href={f.fuente} target="_blank" rel="noreferrer">{f.titulo} · {f.autor}</a>{' · '}<a href={f.licenciaUrl} target="_blank" rel="noreferrer license">{f.licencia}</a></span>)}
  </small>;
}
