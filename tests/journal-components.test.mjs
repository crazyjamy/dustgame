import assert from 'node:assert/strict';
import test from 'node:test';
import {DUSTS} from '../web/dust-data.mjs';
import {personalPostcard, postcardPassages} from '../web/postcard-voices.mjs';
import {blueprintCard, postcardCard} from '../web/journal-components.mjs';
import {destinations, recipeQuantity} from '../web/star-trips.mjs';
import {recipeHint} from '../web/dust-life.mjs';

test('postcards on all three routes retain their trip and optional memory when the sender profile is folded', () => {
  let profiles = 0;
  for (const star of DUSTS) {
    for (const route of ['bookshelf', 'window', 'moonpath']) {
      const base = '항로에 남긴 편지.';
      const text = personalPostcard(star.id, route, base);
      const memory = ' 돌아오면 내 자리 곁에서 이 이야기를 들려줄게요.';
      const plain = postcardPassages(star, text);
      const remembered = postcardPassages(star, text + memory);
      assert.equal(remembered.body, plain.body + memory);
      assert.deepEqual(remembered.about, plain.about);
      if (plain.about) {
        profiles++;
        assert.equal(plain.body, base);
        assert.deepEqual(plain.about, {story:star.story, quote:star.quote});
        assert.equal(text, base + '\n\n이 길에서 떠올린 나의 시작\n' + star.story + '\n\n“' + star.quote + '”');
      } else {
        assert.equal(plain.body, text);
      }
    }
  }
  assert.ok(profiles > 0 && profiles < DUSTS.length * 3);
});

test('an older or edited letter keeps its complete text, including line breaks', () => {
  const star = DUSTS[5];
  const custom = '내가 쓴 글\n\n이 길에서 떠올린 나의 시작\n다른 이야기\n\n“안녕”';
  const saved = personalPostcard(star.id, 'window', '여행') + '\n나중에 덧붙인 글';
  for (const text of [custom, saved]) assert.deepEqual(postcardPassages(star, text), {body:text});
});

test('postcard titles, messages, signatures and profile text stay literal', () => {
  const text = '<별> & 친구';
  const card = postcardCard({title:text, body:text, sender:text, about:{story:text, quote:text}});
  assert.doesNotMatch(card, /<별>/);
  assert.equal(card.match(/&lt;별&gt; &amp; 친구/g).length, 5);
  assert.doesNotMatch(card, /<details[^>]* open/);
  assert.doesNotMatch(postcardCard({title:'첫 엽서', body:'안녕', sender:'솔라'}), /<details/);
});

test('blueprints use the same clue and craft conditions at both entry points', () => {
  for (const [discovered, stock, ready] of [[false,3,false], [true,2,false], [true,3,true]]) {
    const card = blueprintCard(destinations[1], {index:1, discovered, stock, required:recipeQuantity});
    assert.equal(card.includes('class="blueprint-clue"'), !discovered);
    assert.doesNotMatch(card, /도안 단서/);
    assert.equal(card.includes('data-trip-craft="1"'), discovered);
    assert.equal(/data-trip-craft="1"[^>]*disabled/.test(card), discovered && !ready);
    assert.ok(card.includes('보유 ' + stock + ' / 필요 3'));
    if (!discovered) assert.ok(card.includes('이슬 정수 별'));
  }
});

test('recipe previews show the opening hint and keep the rarity clue in the full view', () => {
  for (const star of DUSTS) {
    const preview = recipeHint(star.id, {preview:true});
    assert.ok(recipeHint(star.id).startsWith(preview + ' '));
    assert.equal(preview.match(/\./g).length, 1);
  }
});

test('a full galaxy offers storage for a craftable blueprint', () => {
  const card = blueprintCard(destinations[0], {
    index: 0, discovered: true, stock: recipeQuantity, required: recipeQuantity,
    craftLabel: '제작 후 보관'
  });
  assert.match(card, /data-trip-craft="0"[^>]*>제작 후 보관</);
  assert.doesNotMatch(card, /제작하고 놓기/);
});
