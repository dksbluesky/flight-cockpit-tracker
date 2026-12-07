import test from 'node:test';
import assert from 'node:assert/strict';
import { suggestedRunway } from '../src/domain/arrival.js';
import { runwayEnds } from '../src/data/runways.js';

test('suggests Kaohsiung runway 09 from an aircraft west of the airport', () => {
  const aircraft = { latitude: 22.6, longitude: 120.0 };
  assert.equal(suggestedRunway(aircraft, 'RCKH', runwayEnds)?.runway, '09');
});

test('does not guess a runway before the aircraft is near its destination', () => {
  assert.equal(suggestedRunway({ latitude: 31, longitude: 121 }, 'RCKH', runwayEnds), null);
  assert.equal(suggestedRunway({ latitude: 22.6, longitude: 120 }, '', runwayEnds), null);
});
