import test from 'node:test';
import assert from 'node:assert/strict';
import {EVENTOS} from '../src/content/eventos/index.js';
import {HISTORICAL_EVENTS} from '../src/data/historicalEvents.js';
import {eventRouteById, eventPath} from '../src/content/eventos/rutas.js';
import {conexiones, eventConnections} from '../src/content/eventos/conexiones.js';

test('Event IDs, calendars, routes and bilingual roles', () => {
  const dates = new Map(HISTORICAL_EVENTS.map(r=>[r.id,r]));
  assert.equal(dates.size,HISTORICAL_EVENTS.length);
  assert.equal(new Set(EVENTOS.map(e=>e.id)).size,EVENTOS.length);
  for (const id of Object.keys(conexiones)) assert.ok(EVENTOS.some(e=>e.id===id));
  for (const event of EVENTOS) {
    const record = dates.get(event.fecha);
    assert.ok(record.inicio.calendario);
    const route = eventRouteById(event.id);
    assert.equal(route.fecha,event.fecha);
    for (const lang of ['es','en']) {
      assert.ok(eventPath(route,lang).endsWith('/'+event[lang].slug));
      const data = eventConnections(event,lang);
      if (!conexiones[event.id]) continue;
      assert.deepEqual(Object.keys(data.roles).sort(),[...event.personas].sort());
      assert.ok(data.consecuencias[0].localizador);
    }
  }
});
