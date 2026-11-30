import assert from 'node:assert/strict';
import test from 'node:test';
import { DUSTS } from '../web/dust-data.mjs';
import { level, stage } from '../web/dust-engine.mjs';
import { starAppearance } from '../web/star-art.mjs';

const looks = (shape, xp) => starAppearance(shape, stage(xp), level(xp));

test('each species grows through five different contours before the final look settles', () => {
  for (const { name, shape } of DUSTS) {
    const stages = [0, 2, 4, 6, 8].map(xp => looks(shape, xp));
    assert.equal(new Set(stages.map(look => look.path)).size, 5, name);
    for (const { path } of stages) {
      assert.match(path, /^M[\d\s.CQHLV-]+Z$/, name);
    }
    assert.ok(stages.slice(0, 4).every(look => !look.pattern), name);
    assert.ok(stages[4].pattern, name);
    assert.deepEqual(looks(shape, 10), stages[4], name);
  }
});

test('related stars share early buds and gain individual contours from level three', () => {
  const distinctAt = xp => new Set(DUSTS.map(star => looks(star.shape, xp).path)).size;
  assert.equal(distinctAt(0), 3);
  assert.equal(distinctAt(2), 8);
  for (const xp of [4, 6, 8]) assert.equal(distinctAt(xp), DUSTS.length);
});
