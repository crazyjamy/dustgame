import test from 'node:test';
import assert from 'node:assert/strict';
import {tempoSaveSuffix,canonicalGameUrl} from '../web/tempo-entry.mjs';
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
 assert.equal(check('/playground/dustgame/?tempo=E',true,false),'');
 assert.equal(check('/playground/dustgame/?tempo=E',true,true),'');
});
test('retire public tempo links without navigating or changing other URL state',()=>{
 const old=new URL('?tempo=E&lang=en#room',root);
 assert.equal(canonicalGameUrl(old,check(old,false,false)).href,root+'?lang=en#room');
 assert.equal(canonicalGameUrl(new URL(root),check('',false,false)),null);
 const dev=new URL('/playground/dustgame/?tempo=E&lang=en#room',root);
 assert.equal(canonicalGameUrl(dev,'',true).href,dev.origin+'/playground/dustgame/?lang=en#room');
 assert.equal(canonicalGameUrl(dev,'',false),null);
});
