import test from 'node:test';
import assert from 'node:assert/strict';

import { tonightWidgetPayload, koreanDay } from '../mobile/tonight-widget-payload.mjs';

const at = iso => Date.parse(iso);

test('한국 날짜 기준으로 이달과 다음 달의 월간 별자리를 넘긴다', () => {
  const payload = tonightWidgetPayload({}, { language: 'ko' }, at('2026-12-02T03:00:00Z'));
  assert.equal(payload.v, 1);
  assert.equal(payload.language, 'ko');
  assert.deepEqual(payload.monthly.map(m => [m.from, m.id, m.releaseMonth, m.credits]), [
    ['2026-12-02', 'Ori', '2026-12', 0],
    ['2027-01-01', 'Tau', '2027-01', 0],
  ]);
  assert.equal(payload.monthly[0].name, '오리온자리');
  assert.equal(payload.monthly[0].nameEn, 'Orion');
});

test('한국 자정을 넘기면 다음 날로 센다', () => {
  assert.equal(koreanDay(at('2026-11-30T14:59:59Z')), '2026-11-30');
  assert.equal(koreanDay(at('2026-11-30T15:00:00Z')), '2026-12-01');
});

test('오늘 밤 별빛과 월간 별빛 수를 기록에서 가져온다', () => {
  const state = {
    nightSky: { counts: { 오리온자리: 3, 사자자리: 0, 잘못된: 'x' }, days: {} },
    monthlySky: { entries: { Ori: { travelers: ['솔라', '유로파'] } } },
  };
  const payload = tonightWidgetPayload(state, { language: 'en' }, at('2026-12-10T00:00:00Z'));
  assert.deepEqual(payload.night.counts, { 오리온자리: 3 });
  assert.equal(payload.language, 'en');
  assert.equal(payload.monthly[0].credits, 2);
});

test('기록이 없어도 위젯 요약을 만든다', () => {
  const payload = tonightWidgetPayload(null, null, at('2026-12-02T00:00:00Z'));
  assert.equal(payload.language, 'ko');
  assert.deepEqual(payload.night.counts, {});
  assert.equal(payload.monthly.length, 2);
});
