import test from 'node:test';
import assert from 'node:assert/strict';
import {useTempoEdition} from '../web/tempo-entry.mjs';
import {isPracticeHost} from '../web/practice-host.mjs';
test('public E link isolates the new game without enabling practice or changing default saves',()=>{
 const root='https://crazyjamy.github.io/dustgame/';
 const check=(path,...args)=>useTempoEdition(new URL(path,root),...args);
 assert(!isPracticeHost(new URL(root).hostname));
 for(const path of ['','?dev=1','?tempo=e','/other/?tempo=E','https://example.org/dustgame/?tempo=E'])assert(!check(path,false,false));
 for(const path of ['?tempo=E','index.html?tempo=E','?dev=1&tempo=E']){
  assert(check(path,false,false));assert(!check(path,true,true));assert(!check(path,true,false,true));
 }
 assert(check('/playground/dustgame/?tempo=E',true,false));
});
