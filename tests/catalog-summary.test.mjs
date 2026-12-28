import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const ui = readFileSync(new URL('../web/dust.mjs', import.meta.url), 'utf8');

test('도감 위에는 만난 별 수를 두고, 필요한 필터만 보여 준다', () => {
  const block = ui.slice(ui.indexOf('function renderDustCollection('), ui.indexOf('function renderDustFilterResults('));
  const run = (found, grown, dustFilter = 'all') => {
    const ctx = {DUSTS: Array.from({length: 50}, (_, i) => ({id: i})), state: {}, dustFilter, counts: () => ({types: found}),
      completedSpecies: (_, id) => id < grown, tripCopy: ko => ko, renderDustFilterResults: () => '',
      choiceFilters: o => o.choices.map(c => c[1] + c[2]).join('/') + '|' + o.selected};
    return vm.runInNewContext(block + ';renderDustCollection()', ctx);
  };
  assert.match(run(11, 0), /<h2 [^>]*data-section-title>만난 별 <small data-card-part="meta">11\/50<\/small><\/h2>[^]*전체50\/미발견39\|all/);
  assert.doesNotMatch(run(11, 0), /data-quest-guide/, '나리의 추천은 나리 팝업에서 본다');
  assert.match(run(11, 2), /전체50\/미발견39\/성장 완료2/);
  assert.match(run(50, 3), /전체50\/성장 완료3/);
  assert.doesNotMatch(run(50, 0), /전체50/, '고를 것이 하나뿐이면 필터를 숨긴다');
  assert.match(run(50, 3, 'missing'), /\|all/, '사라진 필터에 머물지 않는다');
  assert.doesNotMatch(ui, /data-memory-album|data-collection-recipes/);
  assert.ok(ui.includes('known.map(d=>recipeRow(d))'));
  assert.ok(ui.includes('if(remainingSpecies(state).length)return'));
  assert.ok(ui.includes('${recipeRecord(d,false)}'));
});

test('collection headings and counts use shared section and metadata roles', () => {
  for (const label of ['테마 수집','별자리 관측 기록','남은 별자리','나리의 관측']) {
    const heading = ui.split('\n').find(line => line.includes("<h2 data-section-title>${tripCopy('"+label+"'"));
    assert.ok(heading, label);
    assert.match(heading, /<small data-card-part="meta">/);
  }
});
