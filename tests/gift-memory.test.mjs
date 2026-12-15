import test from 'node:test';
import assert from 'node:assert/strict';
import {DUSTS} from '../web/dust-data.mjs';
import {createState,restore,mergeDust} from '../web/dust-engine.mjs';
import {giftStatus,giveStarGift,preferredMaterial} from '../web/star-gifts.mjs';
import {giftVoices,giftVoicesEn} from '../web/star-gift-voices.mjs';
import {destinations,journal} from '../web/star-trips.mjs';
import {readableRecords} from '../web/star-records.mjs';
import {english} from '../web/english.mjs';
import {completeObservation,completeCompanionFarewell,inviteStar} from '../web/star-lifecycle.mjs';
const now=Date.UTC(2026,11,15,0);
const day=86400000;
const giftRecord=(s,d,key='gift:favorite')=>readableRecords(s,d).find(e=>e.key===key);
function fixture(id){
 const s=createState(now),d=s.dusts[0];d.id=id;d.xp=6;
 journal(s).stock=[5,5,5];return {s,d};
}
test('all 50×3 gifts: only a preferred gift opens the species-specific bilingual memory',()=>{
 for(const {id} of DUSTS)for(const i of [0,1,2]){
  const {s,d}=fixture(id),preferred=i===preferredMaterial(id);
  assert.equal(giftRecord(s,d),undefined);
  assert.equal(giveStarGift(s,d.uid,i,now).preferred,preferred);
  const snapshot=JSON.stringify(s);
  const first=giftRecord(s,d,'gift:first');assert.equal(first.at,now);
  assert.equal(first.body,'처음 나눈 작은 선물을 별이 간직하고 있어요.');
  const record=giftRecord(s,d);
  if(preferred){
   const material=destinations[i].material;
   assert.equal(record.at,now);assert.equal(record.section,'place');assert.equal(record.read,true);
   assert.ok(record.body.includes(material));assert.ok(record.body.includes(giftVoices[id][1]));
   assert.equal(english(record.body),`You shared a gift: ${english(material)}. “${giftVoicesEn[id][1]}”`);
   assert.doesNotMatch(english(record.body),/undefined|[가-힣]/);
  }else assert.equal(record,undefined);
  assert.equal(JSON.stringify(s),snapshot,'reading does not change resources or records');
  const loaded=restore(snapshot,now);assert.deepEqual(giftRecord(loaded,loaded.dusts[0]),record);
 }
});
test('same material, different Sola and Umbra reactions; first gift and later favorite keep distinct dates',()=>{
 const sola=fixture('crumb'),umbra=fixture('soot');
 assert.equal(preferredMaterial('crumb'),preferredMaterial('soot'));
 giveStarGift(sola.s,1,1,now);giveStarGift(sola.s,1,0,now+day);
 giveStarGift(umbra.s,1,0,now);
 assert.match(giftRecord(sola.s,sola.d).body,/내 옆에 놓아도 돼/);
 assert.match(giftRecord(umbra.s,umbra.d).body,/한 바퀴 굴러볼래/);
 assert.equal(giftRecord(sola.s,sola.d,'gift:first').at,now);
 assert.equal(giftRecord(sola.s,sola.d).at,now+day);
});
test('species-wide preference does not create an individual memory; merge retains actual memory dates',()=>{
 const {s,d}=fixture('crumb');const other={uid:2,id:d.id,xp:6,stored:false,readStories:[]};s.dusts.push(other);s.nextUid=3;
 giveStarGift(s,other.uid,0,now);assert.equal(giftRecord(s,d),undefined);
 const memory=giftRecord(s,other);assert.ok(mergeDust(s,d.uid,other.uid,now).ok);
 assert.deepEqual(giftRecord(s,d),memory);
 assert.equal(giveStarGift(s,d.uid,0,now).ok,false);
});
test('new observation and farewell archives include the enriched text; re-invitation retains the same memory',()=>{
 const {s,d}=fixture('soot');d.xp=10;d.readStories=[0,1,2,3,4];
 giveStarGift(s,d.uid,0,now);const record=giftRecord(s,d);
 const archive=completeObservation(s,d.uid,readableRecords(s,d),now+1);
 assert.equal(archive.records.find(e=>e.key===record.key).body,record.body);
 const farewell=completeCompanionFarewell(s,d.uid,readableRecords(s,d),now+2);
 assert.equal(farewell.records.find(e=>e.key===record.key).body,record.body);
 assert.ok(inviteStar(s,d.uid,now+3).ok);
 const loaded=restore(JSON.stringify(s),now+3);
 assert.deepEqual(giftRecord(loaded,loaded.dusts[0]),record);
 assert.equal(giveStarGift(loaded,d.uid,0,now+3).ok,false);
});

test('a discovered material is shared by species while the first-gift note belongs to its recipient',()=>{
 const {s,d}=fixture('crumb'),other={...d,uid:s.nextUid++};
 s.dusts.push(other);
 assert.equal(giftStatus(s,other.uid,now).known,false);
 giveStarGift(s,d.uid,1,now);
 assert.equal(giftStatus(s,other.uid,now).known,false);
 giveStarGift(s,d.uid,preferredMaterial(d.id),now+day);
 const saved=restore(JSON.stringify(s),now+day);
 assert.equal(giftStatus(saved,other.uid,now+day).known,true);
 assert.equal(saved.starGifts.individuals[other.uid],undefined);
 assert.equal(giftStatus(saved,other.uid,now+day).done,false);
 assert.equal(giftStatus(saved,d.uid,now+day).done,true);
});
