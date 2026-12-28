import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {english} from '../web/english.mjs';
import {NEW_FURNITURE, furnitureChapters} from '../web/furniture-twenty.mjs';
import {FURNITURE} from '../web/economy.mjs';

const web = new URL('../web/', import.meta.url);
const read = file => readFileSync(new URL(file, web), 'utf8');
const hangul = /[가-힣]/;
const translated = text => assert.doesNotMatch(english(text), hangul, text);

test('every furniture description and story reads as whole English', () => {
  for (const item of NEW_FURNITURE) [item.name, item.memory, item.prop].forEach(translated);
  for (const {id} of FURNITURE.filter(item => item.id !== 'starmobile')) furnitureChapters(id).flat().forEach(translated);
});

test('fixed notices from the game rules have an English sentence', () => {
  let count = 0;
  for (const file of readdirSync(web).filter(name => name.endsWith('.mjs') && !/^(en-|dev-)/.test(name))) {
    for (const [, text] of read(file).matchAll(/\bmessage:\s*'([^'\n]*[가-힣][^'\n]*[.!?])'/g)) {
      translated(text);
      count++;
    }
  }
  assert.ok(count > 40, `only ${count} notices found`);
});

test('suggested goals have an English title, description and button', () => {
  let count = 0;
  for (const [, text] of read('progression.mjs').matchAll(/\b(?:title|description|cta|reward):\s*'([^'\n]*[가-힣][^'\n]*)'/g)) {
    translated(text);
    count++;
  }
  assert.ok(count > 40, `only ${count} goal strings found`);
  for (const level of [2, 35, 100]) translated(`은하계 Lv.${level} · ${level * 2}마리의 자리`);
  for (const spaces of [6, 40]) translated(`은하계 ${spaces}자리가 가득 찼어요. 모험 중인 친구 자리도 포함돼요.`);
});

test('the detailed game guide has no sentence left behind', () => {
  const source = read('dust.mjs');
  const start = source.indexOf('function guide(');
  const body = source.slice(start, source.indexOf('\nfunction ', start + 1)).replace(/\$\{tripCopy\([^}]*\)\}/g, '<i>');
  const parts = body.split(/<[^>]*>/).map(text => text.trim()).filter(text => hangul.test(text) && !/[`$=]/.test(text));
  assert.ok(parts.length > 30, `only ${parts.length} sentences found`);
  parts.forEach(translated);
});

test('labels joined from several parts are translated as they appear on screen', () => {
  const lines = [
    ['우주먼지 · 조용한 관찰자 · 보관 중', 'Stardust · Quiet observer · In storage'],
    ['우주먼지 · 조용한 관찰자 · 모험 중', 'Stardust · Quiet observer · On an expedition'],
    ['시작 · 읽음 · 다시 읽기', 'Start · Finished · Read again'],
    ['02 · 행동 완료 · 앞의 기억을 먼저 읽어요', '02 · Action complete · Read the earlier memory first'],
    ['은하계 Lv.12 · 설치물 7종', 'Galaxy Lv.12 · Furniture types 7'],
    ['함께 지낸 친구와 함께한 첫 순간', 'A first moment with an old friend'],
    ['솔라와 움브라의 이름이 같은 페이지에 남아 있어요. 처음 가까이 앉아 서로의 시간을 나누었어요. 지금 서로 다른 자리에 있어도 함께 지낸 첫 순간은 이곳에 남아요.', 'Sola and Umbra share a page. They once sat down close together and shared a little time. Wherever they are now, that first moment is still here.'],
  ];
  for (const [ko, en] of lines) assert.equal(english(ko), en);
  translated('설치물 획득 조건 보기');
  translated('키보드: 방향키 이동 / E 밀기 / Space 줍기 · ‘나중에 계속’으로 중단해도 이어갈 수 있어요.');
});

test('requests keep one spacing: the verb, a space, then 주세요', () => {
  for (const file of readdirSync(web).filter(name => name.endsWith('.mjs') || name === 'index.html')) {
    // 들어주다 (to grant a wish) is a single dictionary word.
    const joined = read(file).match(/[가-힣]+(?<!들어)주세요/g) || [];
    assert.deepEqual(joined, [], file);
  }
});

test('the travel feature is always called an expedition in English', () => {
  for (const file of readdirSync(web).filter(name => name.endsWith('.mjs') && !/^(dev-|licenses)/.test(name))) {
    const prose = read(file).replace(/^\s*\/\/.*$/gm, '').replace("'invalid adventures'", '');
    assert.doesNotMatch(prose, /[a-z’] adventures?\b(?=[ .,!?’'"`<])|\b(?:random|first|next|your|plan a|open|check) trips?\b(?=[ .,!?’'"`<])/i, file);
  }
});

test('constellation chapter titles use sentence case', async () => {
  const names = /^(?:I|I’m|M\d+|VAR|Milky|Way|Northern|Southern|Cross|Little|Big|Dipper(?:’s)?|Thuban.*)$/;
  const {default: entries} = await import('../web/en-sky-b.mjs');
  const titles = new Set([...read('en-sky-b.mjs').matchAll(/^(?!\w+: `)([^|\n]+)\|[^|\n]+\|[^|\n]+$/gm)].map(match => match[1]));
  assert.ok(titles.size > 130, `only ${titles.size} titles found`);
  assert.ok(entries.length > 0);
  for (const title of titles) {
    const capitals = title.split(' ').slice(1).map(word => word.replace(/^\W+|\W+$/g, '')).filter(word => /^[A-Z]/.test(word) && !names.test(word));
    assert.deepEqual(capitals, [], title);
  }
});
