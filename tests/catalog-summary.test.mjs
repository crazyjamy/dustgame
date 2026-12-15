import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const ui = readFileSync(new URL('../web/dust.mjs', import.meta.url), 'utf8');

test('the catalog summary shows individuals owned and the recipe link uses only the shared arrow', () => {
  const row = ui.split('\n').find(line => line.includes('data-collection-recipes>'));
  const summary = row.match(/<p class="collection-intro">(.*?)<\/p>/)[1];
  assert.ok(summary.includes('보유 중인 별 ${c.total}마리'));
  assert.ok(summary.includes("${c.total === 1 ? 'star' : 'stars'} owned"));
  assert.doesNotMatch(summary, /completeTypes|c\.types|DUSTS\.length/);
  assert.match(row, /detail-link catalog-recipe-link" data-collection-recipes>\$\{tripCopy\('조합 수첩','Recipe journal'\)\}<\/button>/);
  assert.match(ui, /modal\(tripCopy\('조합 수첩','Recipe journal'\),renderRecipeJournal\(\)\)/);
});
