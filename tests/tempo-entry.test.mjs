import test from 'node:test';
import assert from 'node:assert/strict';
import {tempoSaveSuffix} from '../web/tempo-entry.mjs';
import {isPracticeHost} from '../web/practice-host.mjs';
const root='https://crazyjamy.github.io/dustgame/';
const check=(path,...args)=>tempoSaveSuffix(new URL(path,root),...args);
test('public launch starts apart from both prior saves, then shares one stable key across links',()=>{
 assert(!isPracticeHost(new URL(root).hostname));
 for(const path of ['','/dustgame','index.html','?dev=1','?tempo=e','?tempo=E','index.html?tempo=E','?dev=1&tempo=E','#room']){
  assert.equal(check(path,false,false),':E:launch');
  assert.equal(check(path,true,true),'');
  assert.equal(check(path,true,false,true),'');
 }
});
test('development, practice and other sites never open the public launch save',()=>{
 for(const path of ['/other/?tempo=E','/dustgame-other/','https://example.org/dustgame/?tempo=E'])assert.equal(check(path,false,false),'');
 assert.equal(check('/playground/dustgame/',true,false),'');
 assert.equal(check('/playground/dustgame/?tempo=E',true,false),':E');
 assert.equal(check('/playground/dustgame/?tempo=E',true,true),'');
});
