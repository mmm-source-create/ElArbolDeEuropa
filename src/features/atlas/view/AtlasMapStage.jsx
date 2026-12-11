import {MapaEuropa} from '../MapaEuropa.jsx';

// Mapa del Atlas para la persona seleccionada.
export default function AtlasMapStage({vm}) {
  const {anioGlobal, fechaMes, initialMapViewport, locale, recordMapViewport, seleccion, seleccionarPersonaPorId} = vm;
  const en=locale==='en';
  return (
    <section className="workspace-stage workspace-map-stage" aria-label={en?'Map of territories':'Mapa de territorios'}>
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
