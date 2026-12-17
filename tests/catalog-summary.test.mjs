import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const ui = readFileSync(new URL('../web/dust.mjs', import.meta.url), 'utf8');

test('the catalog summary shows individuals owned directly above the filters', () => {
  const row = ui.split('\n').find(line => line.includes('보유 중인 별 ${c.total}'));
  const summary = row.match(/<p class="collection-intro">(.*?)<\/p>/)[1];
  assert.ok(summary.includes('보유 중인 별 ${c.total}마리'));
  assert.ok(summary.includes("${c.total === 1 ? 'star' : 'stars'} owned"));
  assert.doesNotMatch(summary, /completeTypes|c\.types|DUSTS\.length/);
  assert.doesNotMatch(ui,/data-memory-album|data-collection-recipes/);
  assert.match(row, /<\/p>\$\{choiceFilters/);
  assert.ok(ui.includes('known.map(d=>recipeRow(d))'));
  assert.ok(ui.includes('if(remainingSpecies(state).length)return'));
  assert.ok(ui.includes('${recipeRecord(d,false)}'));
});

test('collection headings and counts use shared section and metadata roles', () => {
  for (const label of ['테마 수집','별자리 관측 기록','나리의 관측']) {
    const heading = ui.split('\n').find(line => line.includes("<h2 data-section-title>${tripCopy('"+label+"'"));
    assert.ok(heading, label);
    assert.match(heading, /<small data-card-part="meta">/);
  }
});
