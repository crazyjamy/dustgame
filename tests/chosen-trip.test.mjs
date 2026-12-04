import test from 'node:test';
import assert from 'node:assert/strict';

import { destinations, depart } from '../web/star-trips.mjs';

function baseState() {
  return {
    dusts: [{ uid: 'a', id: 'sola', xp: 0 }],
    adventures: [], adventureCount: 0, gold: 0, sparkles: 0,
    materials: { essence: { leaf: 0, dew: 0, moon: 0, sun: 0, wind: 0, star: 0 } },
    life: { postcards: [], journal: [] },
    ownedFurniture: [], decorations: [], furnitureLevels: {}, roomLevel: 1,
  };
}

test('조건을 만족하는 목적지를 지정하면 그곳으로 떠나고 엽서 추첨을 하지 않는다', () => {
  const s = baseState();
  const ok = depart(s, s.dusts[0], 5, 'leaf', () => 0, 0, 2);
  assert.equal(ok, true);
  assert.equal(Math.floor(s.starTrips.trip.q / 2), 2);
  assert.equal(s.starTrips.trip.chosen, true);
  assert.equal(s.starTrips.trip.postcardStop, null);
});

test('조건이 안 맞는 목적지는 지정할 수 없다', () => {
  const s = baseState();
  assert.equal(depart(s, s.dusts[0], 3, 'leaf', () => 0, 0, 1), false); // 감람석 능선은 이슬 정수 별만
  assert.equal(depart(s, s.dusts[0], 1, 'leaf', () => 0, 0, 2), false); // 달의 바다는 Lv.5 이상
  assert.equal(s.starTrips.trip, null);
});

test('목적지를 지정하지 않으면 기존 랜덤 탐험과 같다', () => {
  const s = baseState();
  assert.equal(depart(s, s.dusts[0], 1, 'leaf', () => 0, 0), true);
  assert.equal(s.starTrips.trip.chosen, undefined);
  assert.equal(destinations[Math.floor(s.starTrips.trip.q / 2)].name, '작은 소행성');
});
