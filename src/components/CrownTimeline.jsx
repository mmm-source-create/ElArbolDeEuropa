import {useMemo} from 'react';
import {crownTimelineModel,crownSituationOnDay} from '../domain/government/crownTimelineModel.js';
import CrownTimelineView from './CrownTimelineView.jsx';

export default function CrownTimeline({persona,accesos=[],dia=null,...props}) {
 // The accessions derive from the person; callers build a new array on each render.
 // eslint-disable-next-line react-hooks/exhaustive-deps
 const model=useMemo(()=>crownTimelineModel(persona,accesos),[persona]);
 // 7.0.6: a month answers by its last day; the stages stay annual.
 const shown=useMemo(()=>model&&Number.isInteger(dia)?{...model,at:year=>crownSituationOnDay(persona,year,dia)}:model,[model,persona,dia]);
 return <CrownTimelineView persona={persona} model={shown} {...props}/>;
}
