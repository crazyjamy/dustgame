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
