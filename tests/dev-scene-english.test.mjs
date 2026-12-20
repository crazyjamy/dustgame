import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {english} from '../web/english.mjs';
import * as dev from '../web/dev-trip-scenes.mjs';
import {DUSTS} from '../web/dust-data.mjs';

const game=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');

test('every DEV scene has an English name shared by the picker and the toolbar',()=>{
 const source=game.match(/const DEV_SCENE_EN=(\{[^}]+\});/)[1];
 const names=Function('return '+source)();
 for(const id of Object.keys(dev.sceneNames)){
  assert.ok(names[id],id);
  assert.doesNotMatch(names[id],/[가-힣]/,id);
 }
 assert.match(game,/esc\(devSceneLabel\(activeScene\)\)/);
});

test('story entry names in the DEV toolbar translate whole, or part by part when the whole mixes',()=>{
 for(const {id} of DUSTS)for(const entry of dev.storyEntries(id)){
  const whole=english(entry.name),label=/[가-힣]/.test(whole)?entry.name.split(' · ').map(part=>english(part)).join(' · '):whole;
  assert.doesNotMatch(label,/[가-힣]/,entry.name);
 }
 assert.equal(dev.storyEntries('lemon').length>0,true);
});
