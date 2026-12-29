import test from 'node:test';
import assert from 'node:assert/strict';
import {DUSTS} from '../web/dust-data.mjs';
import {createState, restore} from '../web/dust-engine.mjs';
import {keepPostcard} from '../web/dust-life.mjs';
import {QUESTS} from '../web/adventures.mjs';
import {english} from '../web/english.mjs';
import {decodeSave} from '../web/save-files.mjs';
import {sharedRecords} from '../web/star-records.mjs';
import {POSTCARD_TITLES} from '../web/postcard-titles.mjs';

test('each collectible postcard has a distinct Korean and English title and matching receipt', () => {
  const state = createState();
  const korean = new Set(), translations = new Set();
  for (const [index, star] of DUSTS.entries()) {
    for (const route of QUESTS) {
      const {postcard, isNew} = keepPostcard(state, {id:star.id, uid:index+1}, route.id);
      const [title, translation] = POSTCARD_TITLES[star.id][route.id];
      assert.ok(isNew);
      assert.equal(postcard.title, title);
      assert.equal(state.life.journal[0].text, title);
      assert.equal(english(title), translation);
      assert.doesNotMatch(translation, /[가-힣]/);
      korean.add(title);
      translations.add(translation.toLowerCase());
    }
  }
  assert.equal(korean.size, DUSTS.length * QUESTS.length);
  assert.equal(translations.size, korean.size);
});

test('loading and importing old postcards retitle only the matching cards and receipts', () => {
  const time = 1730000000000;
  const state = createState(time);
  const sola = state.dusts[0];
  const sirion = {id:'star',uid:2};
  state.nextUid = 3;
  for (const [star, route, oldTitle] of [[sola,'bookshelf','잎맥 사이의 길'],[sirion,'bookshelf','잎맥 사이의 길'],[sola,'window','직접 붙인 제목']]) {
    const {postcard} = keepPostcard(state, star, route, time);
    postcard.title = oldTitle;
    state.life.journal[0].text = oldTitle;
  }
  const {life} = state;
  const unlinked = {...life.journal.at(-1), id:life.nextId++, at:time-1};
  life.journal.push(unlinked);
  const expected = structuredClone(life);
  expected.postcards[1].title = expected.journal[1].text = '사각, 한 걸음 더';
  expected.postcards[2].title = expected.journal[2].text = '잎에 남긴 동그라미';

  const raw = JSON.stringify(state);
  for (const saved of [restore(raw,time), decodeSave(raw,time).state]) {
    assert.deepEqual(saved.life, expected);
    assert.equal(keepPostcard(saved,sola,'bookshelf',time+10).isNew, false);
    assert.deepEqual(restore(JSON.stringify(saved),time).life, expected);
    const records = sharedRecords(saved,sola).flatMap(section => section.entries);
    assert.equal(records.find(entry => entry.key === 'postcard:bookshelf').title, '잎에 남긴 동그라미');
  }
});
