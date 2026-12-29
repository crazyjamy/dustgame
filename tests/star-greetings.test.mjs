import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createState,mix,finishMix,mergeDust,migrateCats,restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {normalizeScene,sceneState} from '../web/dev-trip-scenes.mjs';
import {GREETINGS,firstVisitor,greetingMemory,giveGreeting,greetingFrames,greetingOf,initGreetings,rememberWelcome,speciesGreeting} from '../web/star-greetings.mjs';

const six=Object.keys(GREETINGS);
const copy=s=>JSON.parse(JSON.stringify(s));
function add(s,id='crumb',fields={}){
 const star={uid:s.nextUid++,id,xp:0,stored:false,nickname:'',readStories:[],...fields};
 s.dusts.push(star);return star;
}
const birth=s=>{const now=Date.now();s.materials.group.daily=s.materials.rarity.common=9;s.materials.essence.moon=99;assert.ok(mix(s,{group:'daily',rarity:'common',essence:'moon'},now).ok);return finishMix(s,now+1500).dust;};

test('all 50 species keep their earlier greeting for the first star',()=>{
 assert.equal(DUSTS.length,50);
 for(const {id} of DUSTS){
  assert.ok(['spin','hop','sway'].includes(speciesGreeting(id)));
  const star={uid:7,id};giveGreeting({dusts:[star]},star);
  assert.equal(star.greeting,speciesGreeting(id));
 }
});
test('six stars of one species never share a greeting, whichever way they arrive',()=>{
 const old=createState();while(old.dusts.length<13)add(old);
 const loaded=restore(JSON.stringify(old));
 assert.deepEqual(loaded.dusts.slice(0,6).map(greetingOf).sort(),[...six].sort());
 for(const id of six)assert.ok(loaded.dusts.slice(0,12).filter(d=>d.greeting===id).length===2);
 assert.equal(loaded.dusts[0].greeting,'spin');
 const s=createState();while(s.dusts.length<6)birth(s);
 assert.equal(new Set(s.dusts.map(greetingOf)).size,6);
});
test('greetings survive reloads, and loading twice changes nothing',()=>{
 const fresh=createState();assert.equal(fresh.dusts[0].greeting,'spin');
 assert.deepEqual(restore(JSON.stringify(fresh)).dusts,copy(fresh).dusts);
 const s=createState();for(let i=0;i<8;i++)add(s,i%3?'crumb':'soot');
 const once=restore(JSON.stringify(s)),twice=restore(JSON.stringify(once));
 assert.deepEqual(twice.dusts.map(d=>d.greeting),once.dusts.map(d=>d.greeting));
 assert.ok(once.dusts.every(d=>d.metBy===undefined),'old saves never invent a first visitor');
 const cats=migrateCats(JSON.stringify({version:2,cats:[{id:'x'},{id:'y'}]}));
 assert.notEqual(cats.dusts[0].greeting,cats.dusts[1].greeting);
});
test('a merge keeps the receiving star, its greeting and its first visitor',()=>{
 const s=restore(JSON.stringify(createState())),friend=add(s,'soot',{nickname:'콩이'}),b=birth(s);
 b.stored=false;rememberWelcome(b,friend);
 const greeting=b.greeting;
 assert.ok(mergeDust(s,b.uid,1).ok);
 assert.equal(b.greeting,greeting);assert.equal(b.metBy.uid,friend.uid);
});
test('the first visitor is written once, follows a rename and outlives the visitor',()=>{
 const s=createState(),friend=add(s,'soot'),child=add(s),other=add(s,'pink');
 assert.equal(firstVisitor(s,child),null);assert.equal(rememberWelcome(child,undefined),false);
 assert.ok(rememberWelcome(child,friend));assert.equal(rememberWelcome(child,other),false);
 friend.nickname='콩이';assert.deepEqual(firstVisitor(s,child),{uid:2,id:'soot',nickname:'콩이'});
 const saved=restore(JSON.stringify(s));assert.deepEqual(firstVisitor(saved,saved.dusts[2]),{uid:2,id:'soot',nickname:'콩이'});
 saved.dusts=saved.dusts.filter(d=>d.uid!==friend.uid);
 assert.deepEqual(firstVisitor(saved,saved.dusts.find(d=>d.uid===child.uid)),{uid:2,id:'soot',nickname:''});
});
test('broken values are repaired without losing the save',()=>{
 const s=createState(),friend=add(s,'soot'),child=add(s);
 for(const metBy of [null,5,'x',{uid:99,id:'soot',nickname:''},{uid:child.uid,id:'crumb',nickname:''},{uid:friend.uid,id:'nope',nickname:''},{uid:friend.uid,id:'soot',nickname:'<b>'}]){
  const bad=copy(s);bad.dusts[2].metBy=metBy;bad.dusts[2].greeting='__proto__';
  const fixed=restore(JSON.stringify(bad));
  assert.equal(fixed.dusts[2].metBy,undefined);assert.ok(six.includes(fixed.dusts[2].greeting));
 }
});
test('a departed star keeps its greeting taken',()=>{
 const s={nextUid:3,dusts:[{uid:2,id:'crumb'}],departedStars:{1:{star:{uid:1,id:'crumb',greeting:'hop'}}}};
 initGreetings(s);assert.equal(s.departedStars[1].star.greeting,'hop');assert.notEqual(s.dusts[0].greeting,'hop');
});
test('each greeting moves differently and returns to rest',()=>{
 const shapes=six.map(greeting=>greetingFrames({id:'crumb',greeting}));
 assert.equal(new Set(shapes.map(f=>JSON.stringify(f))).size,6);
 for(const f of shapes){assert.equal(f[0].translate,'0 0');assert.equal(f.at(-1).translate,'0 0');assert.equal(f.at(-1).scale,'1 1');}
 for(const file of ['star-welcome.mjs','room-touch.mjs','dust.mjs'])assert.match(readFileSync(new URL('../web/'+file,import.meta.url),'utf8'),/greetingFrames\(/);
});
test('the DEV scene shows six Solas with six greetings and loads again',()=>{
 const s=restore(JSON.stringify(sceneState(normalizeScene({mode:'greetings'}))));
 assert.equal(new Set(s.dusts.filter(d=>d.id==='crumb').map(greetingOf)).size,6);
 assert.equal(s.dusts.filter(d=>d.id==='crumb').length,6);
});
test('T-12 the merge screen tells each star apart and never invents a first visitor',()=>{
 const s=createState(),friend=add(s,'soot'),old=add(s),child=add(s);
 old.greeting='hop';child.greeting='sway';rememberWelcome(child,friend);
 const ko=a=>a,en=(a,b)=>b,copy=name=>name;
 assert.deepEqual(greetingMemory(s,old,ko,copy),{greeting:'‘폴짝’ 인사',met:''});
 assert.match(greetingMemory(s,child,ko,copy).met,/^처음 반겨 준 별 .+ #2$/);
 friend.nickname='콩이';
 assert.match(greetingMemory(s,child,ko,copy).met,/‘콩이’$/);
 const line=greetingMemory(s,child,en,copy);
 assert.equal(line.greeting,'Sway greeting');assert.match(line.met,/^First greeted by 콩이 the /);
 const before=JSON.stringify(s);greetingMemory(s,child,ko,copy);assert.equal(JSON.stringify(s),before);
});
