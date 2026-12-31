import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore,mergeDust} from '../web/dust-engine.mjs';
import {keepPostcard} from '../web/dust-life.mjs';
import {renameDust} from '../web/dust-character.mjs';
import {encodeSave,decodeSave} from '../web/save-files.mjs';
import {sharedRecords,readableRecords} from '../web/star-records.mjs';
import {completeObservation} from '../web/star-lifecycle.mjs';
import {postcardSignature} from '../web/postcard-sender.mjs';
import {postcardCard} from '../web/journal-components.mjs';
import {collectTrip,depart} from '../web/star-trips.mjs';
import {displayCopy} from '../web/language.mjs';
import {english} from '../web/english.mjs';

const now=Date.UTC(2026,11,29),ko=(k)=>k,en=(k,e)=>e;
function twoSolas(){
 const s=createState(now),first=s.dusts[0];
 s.dusts.push({...structuredClone(first),uid:2,nickname:''});s.nextUid=3;
 return restore(JSON.stringify(s),now);
}
const label=(s,d)=>sharedRecords(s,d).flatMap(x=>x.entries).find(e=>e.kind==='postcard').label;

test('T-18 a returning star signs a new card, and a repeat trip never re-signs it',()=>{
 const s=twoSolas(),[a,b]=s.dusts;
 renameDust(s,2,'밤이');
 for(const star of [b,a]){
  assert.ok(depart(s,star,1,'moon',()=>0,now));
  s.starTrips.trip.postcardStop='bookshelf';
  assert.ok(collectTrip(s,s.starTrips.trip.end,()=>0));
 }
 assert.equal(s.life.postcards.length,1);
 assert.deepEqual(s.life.postcards[0].sender,{uid:2,nickname:'밤이'});
 assert.match(label(s,b),/이 별이 보낸 엽서$/);
 assert.match(label(s,a),/같은 종류의 별이 함께 모은 엽서$/);
});

test('T-18 the name on the card survives rename, merge, reload and export',()=>{
 const s=twoSolas();
 renameDust(s,2,'밤이');
 keepPostcard(s,s.dusts[1],'window',now);
 renameDust(s,2,'새이름');
 assert.ok(mergeDust(s,1,2,now).ok);
 assert.equal(s.dusts.length,1);
 for(const saved of [restore(JSON.stringify(s),now),decodeSave(encodeSave(s,{version:1,volume:35,sound:false,visualEffects:true,introSeen:true,motionReduced:false,language:'ko'}),now).state]){
  const [card]=saved.life.postcards;
  assert.deepEqual(card.sender,{uid:2,nickname:'밤이'});
  assert.equal(postcardSignature(card,ko,ko),'솔라 ‘밤이’ 보냄');
  assert.match(label(saved,saved.dusts[0]),/함께 모은 엽서$/);
 }
});

test('T-18 an unnamed sender is told apart by number, in both languages',()=>{
 const s=twoSolas(),{postcard}=keepPostcard(s,s.dusts[1],'window',now);
 assert.equal(postcardSignature(postcard,ko,displayCopy),'솔라 #2 보냄');
 assert.equal(postcardSignature(postcard,en,x=>english(x)),'From '+english('솔라')+' #2');
 const html=postcardCard({title:'t',body:'b',sender:'솔라',signature:'<솔라> 보냄'});
 assert.match(html,/<span translate="no">&lt;솔라&gt; 보냄<\/span>/);
 for(const line of ['이 별이 보낸 엽서예요.','이 별이 보낸 엽서'])assert.doesNotMatch(english(line),/[가-힣]/);
});

test('T-18 older cards stay unsigned and a broken sender never blocks a save',()=>{
 const s=twoSolas(),{postcard}=keepPostcard(s,s.dusts[0],'window',now);
 delete postcard.sender;
 let saved=restore(JSON.stringify(s),now);
 assert.equal('sender' in saved.life.postcards[0],false);
 assert.equal(postcardSignature(saved.life.postcards[0],ko,ko),'');
 assert.equal(keepPostcard(saved,saved.dusts[1],'window',now+1).isNew,false);
 assert.equal('sender' in saved.life.postcards[0],false);
 for(const sender of [null,'밤이',{uid:0,nickname:''},{uid:3,nickname:''},{uid:1.5,nickname:''},{uid:1,nickname:'<b>'},{uid:1}]){
  postcard.sender=sender;
  saved=restore(JSON.stringify(s),now);
  assert.equal(saved.life.postcards.length,1);
  assert.equal('sender' in saved.life.postcards[0],false);
 }
});

test('T-18 the final observation keeps the signed card',()=>{
 const s=twoSolas(),d=s.dusts[0];
 d.xp=10;d.readStories=[0,1,2,3,4];
 keepPostcard(s,d,'window',now);
 assert.ok(completeObservation(s,1,readableRecords(s,d),now));
 assert.deepEqual(restore(JSON.stringify(s),now).life.postcards[0].sender,{uid:1,nickname:''});
});

test('new mail stays unread on reload, while old saves and repeat trips keep a read card quiet',()=>{
 const s=twoSolas();
 keepPostcard(s,s.dusts[0],'bookshelf',now);
 const loaded=restore(JSON.stringify(s),now);
 assert.equal(loaded.life.postcards[0].unread,true);
 delete loaded.life.postcards[0].unread;
 const old=restore(JSON.stringify(loaded),now);
 assert.equal(keepPostcard(old,old.dusts[1],'bookshelf',now+1).isNew,false);
 assert.equal(old.life.postcards[0].unread,undefined);
});
