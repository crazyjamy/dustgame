import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DUSTS} from '../web/dust-data.mjs';
import {personality} from '../web/dust-life.mjs';
import {english} from '../web/english.mjs';
import {renameDust} from '../web/dust-character.mjs';
import {MOOD_NAMES,STAR_NAMES,nameIdeas} from '../web/name-ideas.mjs';

const words=(table,at)=>Object.values(table).flatMap(row=>row[at].split(' '));
test('every species has three names of its own and every temperament twelve, in both languages',()=>{
 assert.deepEqual(Object.keys(STAR_NAMES).sort(),DUSTS.map(d=>d.id).sort());
 assert.deepEqual(Object.keys(MOOD_NAMES).sort(),[...new Set(DUSTS.map(d=>personality(d.id).mood.name))].sort());
 for(const at of [0,1]){
  for(const row of Object.values(STAR_NAMES))assert.equal(row[at].split(' ').length,3);
  for(const row of Object.values(MOOD_NAMES))assert.equal(row[at].split(' ').length,12);
 }
});
test('names are unique, valid nicknames and never a species or fairy name',()=>{
 const reserved=new Set([...DUSTS.flatMap(d=>[d.name,english(d.name)]),'루미','나리','모아','제니','Lumi','Nari','Moa','Jenny'].map(n=>n.toLowerCase()));
 for(const at of [0,1]){
  const all=[...words(STAR_NAMES,at),...words(MOOD_NAMES,at)];
  assert.equal(new Set(all.map(n=>n.toLowerCase())).size,all.length,all.filter((n,i)=>all.indexOf(n)!==i).join());
  for(const name of all){
   assert.match(name,at?/^[A-Z][a-z]+$/:/^[가-힣]+$/);
   assert.ok(!reserved.has(name.toLowerCase()),name);
   const s={dusts:[{uid:1,id:'crumb',nickname:''}]};
   assert.equal(renameDust(s,1,name).ok,true,name);
  }
 }
});
test('a star suggests its own names first and skips nicknames already in use',()=>{
 for(const language of ['ko','en'])for(const d of DUSTS){
  const at=language==='en'?1:0,own=STAR_NAMES[d.id][at].split(' '),ideas=nameIdeas(d.id,{language});
  assert.deepEqual(ideas.slice(0,3).sort(),[...own].sort());
  assert.equal(ideas.length,63);assert.equal(new Set(ideas).size,63);
  const rest=nameIdeas(d.id,{language,used:[' '+own[0].toUpperCase()+' ']});
  assert.ok(!rest.includes(own[0]));assert.equal(rest.length,62);
 }
 assert.deepEqual(nameIdeas('crumb',{used:nameIdeas('crumb')}),[]);
});
test('suggesting never saves and the Lv.5 rule stays',()=>{
 const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const bind=ui.slice(ui.indexOf('function bindNameIdeas'),ui.indexOf('function nicknameDialog'));
 assert.doesNotMatch(bind,/save\(|renameDust/);
 assert.match(ui,/function nicknameDialog\(uid\)\{[^;]*;if\(!d\|\|level\(d\.xp\)<5\)return;/);
});
