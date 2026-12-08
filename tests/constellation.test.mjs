import test from 'node:test';
import assert from 'node:assert/strict';
import { art, constellationFigure, light, sky, skyReason } from '../web/constellation.mjs';
import { monthlyStories } from '../web/monthly-story-data.mjs';

test('every constellation has a drawable outline and valid edges', () => {
  assert.equal(monthlyStories.length, 88);
  for (const {name} of monthlyStories) {
    const figure = constellationFigure(name);
    const [, stars, edges] = figure;
    assert.ok(stars.length >= 2);
    for (const [a,b] of edges) assert.ok(stars[a] && stars[b]);
    assert.doesNotMatch(art(figure, stars.length), /NaN|Infinity/);
  }
});

test('a Seoul winter evening selects Perseus and explains the altitude', () => {
  const day = '2026-12-08';
  const figure = sky(day);
  assert.equal(figure[0], '페르세우스자리');
  assert.match(skyReason(day, figure), /밝은 별 3개.*67°.*30일/);
  assert.match(skyReason(day, figure, true), /67°/);
  const state = {};
  light(state, '루미', false, day);
  assert.equal(state.nightSky.days[day].figure, figure[0]);
  assert.equal(state.nightSky.counts[figure[0]], 1);
});

test('a pre-upgrade observation retains its original figure, count and capacity', () => {
  const day = '2026-12-08', name = '카시오페이아자리';
  const state = {nightSky: {days: {[day]: {names: [], letters: 0, count: 4}}, counts: {[name]: 4}}};
  const figure = sky(day, state.nightSky.days[day]);
  assert.equal(figure[0], name);
  light(state, '루미', false, day);
  light(state, '루미', false, day);
  assert.equal(state.nightSky.days[day].count, 5);
  assert.deepEqual(state.nightSky.counts, {[name]: 5});
});

test('each eligible figure appears in the annual calendar, with the least recent count taking priority', () => {
  const figures = monthlyStories.map(({name}) => constellationFigure(name));
  const candidatesSeen = new Set(), selected = [];
  for (let noon = Date.UTC(2028,0,1,12); noon < Date.UTC(2029,0,1); noon += 86400000) {
    const day = new Date(noon).toISOString().slice(0,10);
    const elapsed = (noon - Date.UTC(2000,0,1,12)) / 86400000;
    const angle = 280.46061837 + 360.98564736629 * elapsed + 126.98;
    const radians = Math.PI / 180, latitude = 37.57 * radians;
    function height([ra, dec]) {
      return Math.asin(Math.sin(latitude) * Math.sin(dec*radians)
        + Math.cos(latitude) * Math.cos(dec*radians) * Math.cos((angle-ra*15)*radians)) / radians;
    }
    const eligible = figures.filter(([,stars]) => {
      const bright = [...stars].sort((a,b) => (a[2] ?? 7) - (b[2] ?? 7)).slice(0,3);
      return bright.every(s => height(s) >= 20) && stars.filter(s => height(s) >= 15).length * 2 >= stars.length;
    });
    const recent = selected.slice(-30);
    const count = figure => recent.filter(pick => pick === figure).length;
    const pick = sky(day);
    assert.ok(eligible.includes(pick), day);
    assert.equal(count(pick), Math.min(...eligible.map(count)), day);
    selected.push(pick);
    for (const figure of eligible) candidatesSeen.add(figure);
  }
  assert.equal(candidatesSeen.size, 50);
  assert.deepEqual(new Set(selected), candidatesSeen);
  sky('2027-12-31');
  assert.equal(sky('2028-02-29'), selected[59]);
  assert.equal(sky('2026-12-08', {figure: '안드로메다자리'})[0], '안드로메다자리');
});

test('the other sky notebook collects the exact complement of Seoul picks across 38 visits', async () => {
  const {otherSkyCard, collectOtherSky, otherSkyReason, otherSkyView} = await import('../web/constellation.mjs');
  const seoul = new Set(Array.from({length:365}, (_,i) => sky(new Date(Date.UTC(2026,0,i+1)).toISOString().slice(0,10))[0]));
  let state = {};
  const names = new Set();
  for (let i=0;i<38;i++) {
    const day=new Date(Date.UTC(2026,11,8+i*3)).toISOString().slice(0,10);
    const card=otherSkyCard(state,day), name=card.figure[0];
    assert.equal(card.total,38);
    assert.equal(card.saved,false);
    assert.ok(!seoul.has(name) && !names.has(name));
    assert.equal(collectOtherSky(state,day,name,'2020-01-01'),false);
    assert.equal(collectOtherSky(state,day,'wrong',day),false);
    assert.equal(collectOtherSky(state,day,name,day),true);
    state=JSON.parse(JSON.stringify(state));
    assert.deepEqual(otherSkyCard(state,day),{...card,saved:true});
    assert.equal(collectOtherSky(state,day,name,day),false);
    assert.match(otherSkyReason(day,card.figure,false),/서울 밤 9시.*지평선/);
    assert.match(otherSkyView(day,card.figure,true),/horizon/);
    names.add(name);
  }
  assert.equal(names.size+seoul.size,88);
  const later=otherSkyCard(state,'2028-01-01');
  assert.ok(later.saved);
  assert.equal(collectOtherSky(state,'2028-01-01',later.figure[0],'2028-01-01'),false);
  assert.equal(Object.keys(state.otherSkyNotes).length,38);
});

test('cities follow the constellation and the date at the same Seoul instant', async () => {
  const {comparisonCity,otherSkyView} = await import('../web/constellation.mjs');
  const day = '2026-12-08';
  for (const [name,expected] of [['남쪽물고기자리','Singapore'],['고물자리','Papeete'],['공작자리','Hobart']]) {
    const figure = constellationFigure(name);
    const city = comparisonCity(day,figure);
    assert.equal(city.english,expected);
    assert.ok(city.suitable && city.sunAltitude <= -12 && city.meanAltitude >= 20);
    assert.match(otherSkyView(day,figure,false), new RegExp(city.name));
  }
  const crown = constellationFigure('남쪽왕관자리');
  assert.equal(comparisonCity('2026-01-01',crown).suitable,false);
  assert.match(otherSkyView('2026-01-01',crown,false),/충족하는 비교 도시가 없어요/);
  assert.equal(comparisonCity('2026-07-01',crown).suitable,true);
});

test('city clocks use the observation instant, local half-hours, DST and the local year', async () => {
  const {cityLocalTime} = await import('../web/constellation.mjs');
  assert.equal(cityLocalTime('2026-12-08','Asia/Singapore',false),'오후 8:00');
  assert.equal(cityLocalTime('2026-12-08','Australia/Darwin',true),'9:30 PM');
  assert.match(cityLocalTime('2026-12-31','Pacific/Auckland',false),/2027년 1월 1일 오전 1:00 \(다음 날\)/);
  assert.match(cityLocalTime('2026-06-08','Pacific/Auckland',true),/June 9, 2026 12:00 AM \(next day\)/);
});
