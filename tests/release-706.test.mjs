import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {PERSONAS} from '../src/data/personas.js';
import {HISTORICAL_EVENTS, KEY_EVENTS_706} from '../src/data/historicalEvents.js';
import {sucesosEnMes, vidaEnDia} from '../src/domain/time/monthChronology.js';
import {civilRange} from '../src/domain/time/dayModel.js';
import {protagonistsAt} from '../src/cartography/europePanorama.js';
import {crownSituationOnDay} from '../src/domain/government/crownTimelineModel.js';
import {auditHistoricalDates} from '../scripts/audits/audit-historical-dates.mjs';

const byId = id => PERSONAS.find(p => p.id === id);
const month = value => sucesosEnMes({personas: PERSONAS, eventos: HISTORICAL_EVENTS, month: value});
const ids = items => items.map(item => item.evento?.id || `${item.kind}:${item.persona.id}`);

test('7.0.6: twenty dated events of 1789–1815, each with its day, calendar and source', () => {
  assert.equal(KEY_EVENTS_706.length, 20);
  assert.deepEqual(auditHistoricalDates(), []);
  for (const event of KEY_EVENTS_706) {
    assert.equal(event.inicio.precision, 'dia');
    assert(event.inicio.valor >= '1789' && event.inicio.valor < '1816', event.id);
    assert(event.fuentes.every(s => s.url.startsWith('https://') && s.locator && s.locatorEn), event.id);
  }
});

test('7.0.6: a month lists what the sources date inside it, by day', () => {
  assert.deepEqual(ids(month('1805-12')), ['key706-austerlitz-1805', 'key7100-death-fredheredden']);
  assert.deepEqual(ids(month('1789-07')), ['key643-revolucion-francesa-1789']);
  // Leipzig lasts four days and belongs to October 1813 only.
  const october = month('1813-10');
  assert(october.some(item => item.evento?.id === 'key706-leipzig-1813' && item.fin?.valor === '1813-10-19'));
  assert(!month('1813-11').some(item => item.evento?.id === 'key706-leipzig-1813'));
  // A long span (a pontificate) appears where it begins and where it ends, not in every month between.
  assert(!month('1805-06').some(item => item.evento?.id === 'pontificate-PAPA_PIO7'));
  assert(month('1800-03').some(item => item.evento?.id === 'pontificate-PAPA_PIO7' && !item.extremo));
  assert(month('1800-03').some(item => item.evento?.id === 'vacancy-PAPA_PIO6-PAPA_PIO7' && item.extremo === 'fin'));
  // A death in the registry is not repeated from the person's own documented date.
  const june1811 = month('1811-06');
  assert.equal(june1811.filter(item => (item.evento?.personas || [item.persona?.id]).includes('KARLFRIEDRICHBADEN')).length, 1);
  // Days come in order.
  const days = month('1815-03').map(item => item.valor);
  assert.deepEqual(days, [...days].sort());
});

test('7.0.6: protagonists of a month are alive at its end and led by its dated events', () => {
  const end = value => civilRange(value).last;
  const karl = byId('KARLFRIEDRICHBADEN');
  assert(vidaEnDia(karl, end('1811-05'), 1811));
  assert.equal(vidaEnDia(karl, end('1811-07'), 1811), null);
  const items = month('1805-12').filter(item => item.evento?.id === 'key706-austerlitz-1805').map(item => ({...item, reason: {es: 'Austerlitz', en: 'Austerlitz'}}));
  const people = protagonistsAt(PERSONAS, 1805, [], [], end('1805-12'), items);
  assert.deepEqual(people.slice(0, 3).map(e => e.person.id).sort(), ['ALEXANDER1RUS', 'FRAN2HRE', 'NAPOLEON1']);
  assert.deepEqual(people[0].reasons[0], {es: 'Austerlitz', en: 'Austerlitz'});
  // Without a month nothing changes.
  assert.deepEqual(protagonistsAt(PERSONAS, 1805, [], []).map(e => e.person.id), protagonistsAt(PERSONAS, 1805, [], [], null, []).map(e => e.person.id));
});

test('7.0.6: the Atlas profile answers a month by its last day', () => {
  // Murat leaves Berg in 1808 and is King of Naples from August 1808 (governments known to the day).
  const murat = byId('JOAQUINMURAT');
  const governments = day => crownSituationOnDay(murat, 1808, civilRange(day).last).grouped.flatMap(g => g.mandates.map(m => m.territorio));
  assert.notDeepEqual(governments('1808-01'), governments('1808-12'));
  const panel = fs.readFileSync(new URL('../src/features/atlas/view/AtlasBiographyPanel.jsx', import.meta.url), 'utf8');
  assert(panel.includes('dia={diaFicha} mes={mesFicha}') && panel.includes('personaEnDia(personaBio, diaFicha)'));
  const view = fs.readFileSync(new URL('../src/features/atlas/EuropeYearView.jsx', import.meta.url), 'utf8');
  assert(view.includes('<MonthChronology') && view.includes('sucesosEnMes('));
});
