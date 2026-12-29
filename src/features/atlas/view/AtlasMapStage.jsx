import {Maximize2} from 'lucide-react';
import {viewTransition} from '../../../ui/motion.js';
import {MapaEuropa} from '../MapaEuropa.jsx';

// Mapa del Atlas para la persona seleccionada.
export default function AtlasMapStage({vm, inset = false}) {
  const {anioGlobal, fechaMes, initialMapViewport, locale, recordMapViewport, seleccion, seleccionarPersonaPorId, setVistasActivas} = vm;
  const en=locale==='en';
  return (
    <section className="workspace-stage workspace-map-stage" aria-label={en?'Map of territories':'Mapa de territorios'}>
              {inset && <button type="button" className="atlas-map-enlarge" onClick={() => viewTransition('atlas', () => setVistasActivas({arbol: false, mapa: true}))}><Maximize2 size={14} aria-hidden="true"/>{en?'Enlarge map':'Ampliar mapa'}</button>}
              <MapaEuropa
                locale={locale}
                initialViewport={initialMapViewport}
                onViewportChange={recordMapViewport}
                seleccion={seleccion}
                anioGlobal={anioGlobal}
                fechaMes={fechaMes}
                onSelectPersona={seleccionarPersonaPorId}
              />
            </section>
  );
}
