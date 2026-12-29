import CrownTimeline from '../../components/CrownTimeline.jsx';
import {ACCESOS_CORONAS} from '../../content/coronas/index.js';
import {RELEVOS} from '../../content/sucesiones/index.js';
import crownSources from '../../generated/crownSources.json' with {type: 'json'};
import {accesosDe} from '../../domain/government/crowns.js';
// 7.0.6: `dia` and `mes` carry the month of Europa (1789–1815) into the profile.
export default function AtlasCrowns({persona,...props}) {
 return <CrownTimeline persona={persona} accesos={accesosDe(persona,ACCESOS_CORONAS,RELEVOS)} fuentes={crownSources} compact {...props}/>;
}
