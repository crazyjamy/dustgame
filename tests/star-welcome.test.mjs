import test from 'node:test';
import assert from 'node:assert/strict';
import {createState, mix, finishMix, restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {english} from '../web/english.mjs';
import {discoveryNote,meetingSpots,welcomeGuests,repeatNote} from '../web/star-welcome.mjs';

function birth(state,group,essence) {
  const now=Date.now();
  assert.ok(mix(state,{group,rarity:'common',essence},now).ok);
  return finishMix(state,now+1500).dust;
}
test('repeat welcomes show the individual and count without discovery progress or save changes',()=>{
 const s=createState(),other=birth(s,'pop','spark');
 assert.match(repeatNote(s,other,ko=>ko,x=>x),/로제타 #2.*다시 만난 별/);
 const child=birth(s,'daily','moon'),snapshot=structuredClone(s);
 const note=repeatNote(s,child,ko=>ko,x=>x);
 assert.match(note,/솔라 #3.*같은 종 2마리/);
 assert.doesNotMatch(note,/도감|첫 발견|discovery-meter/);
 assert.match(repeatNote(s,child,(_,en)=>en,english),/Sola #3.*2 of this kind/);
 assert.deepEqual(s,snapshot);
 assert.equal(restore(JSON.stringify(s)).dusts[2].stored,true);
});

test('welcome selects nearest resident and excludes away, stored and other zones',()=>{
  const s=createState();
  const child=birth(s,'pop','spark');
  const add=(uid,id,fields={})=>s.dusts.push({...child,uid,id,...fields});
  add(3,'pink',{stored:true});add(4,'pink',{zone:1});add(5,'pink');add(6,'pink');add(7,'crumb');
  s.starTrips={trip:{uid:5}};s.selectedUid=7;
  const points=new Map(s.dusts.map(d=>[d.uid,{point:[d.uid,0]}]));
  const pick=()=>welcomeGuests(s,child,points,4,0)[0]?.d.uid;
  assert.equal(pick(),6);
  s.adventures=[{uid:6},{uid:7}];s.deskRun={uid:1};
  assert.equal(pick(),undefined);
  assert.equal(welcomeGuests(s,child,new Map(),0,0).length,0);
});

test('a closer resident wins over the same species and a tie is stable',()=>{
  const s=createState();
  const other=birth(s,'pop','spark');
  const child=birth(s,'daily','moon');
  const points=new Map([[1,{point:[3,4]}],[other.uid,{point:[0,4]}]]);
  assert.equal(welcomeGuests(s,child,points,0,0)[0].d.uid,other.uid);
  points.get(other.uid).point=[0,5];
  assert.equal(welcomeGuests(s,child,points,0,0)[0].d.uid,1);
});

test('all visible neighbors answer in order, but only the first two approach',()=>{
 const s=createState()
 const child=birth(s,'pop','spark')
 for(let uid=3;uid<12;uid++)s.dusts.push({...child,uid})
 const points=new Map(s.dusts.map(d=>[d.uid,{point:[20,20+d.uid*23]}]))
 const guests=welcomeGuests(s,child,points,200,180)
 assert.equal(guests.length,10)
 assert.ok(guests.every((g,i)=>!i||g.distance>=guests[i-1].distance))
 const spots=meetingSpots(guests,[200,180],390,700,53)
 assert.equal(spots.length,2)
 for(const [x,y] of spots)assert.ok(Math.abs(Math.hypot(x-200,y-180)-53)<.01)
 assert.ok(Math.hypot(spots[0][0]-spots[1][0],spots[0][1]-spots[1][1])>44)
})
test('nearby stars and stars without a safe destination greet in place',()=>{
 const guests=[{point:[25,32],distance:20},{point:[65,65],distance:80}]
 assert.deepEqual(meetingSpots(guests,[10,10],70,70,53,[[44,44]]),guests.map(g=>g.point))
 assert.deepEqual(meetingSpots([], [50,60], 320,500,50),[])
})

test('first encounter matches the catalog number, translated intro and registered count',()=>{
 const s=createState(),child=birth(s,'pop','spark');
 const snapshot=structuredClone(s);
 assert.equal(child.uid,2);
 const note=discoveryNote(s,child,ko=>ko,x=>x);
 assert.match(note,/첫 발견 · No\.03/);
 assert.match(note,/로제타/);
 assert.match(note,/좋아하는 마음이 모여 분홍빛이 됐어요/);
 assert.match(note,/2 \/ 50/);
 for(const d of DUSTS){
  const en=discoveryNote(s,d,(_,en)=>en,english);
  assert.ok(en.includes('First discovery · No.'+d.dexNo));
  assert.doesNotMatch(en,/[가-힣]/);
 }
 assert.deepEqual(s,snapshot);
});

test('catalog milestones appear only at each tenth new kind and preserve theme rewards',()=>{
 const s=createState(),ko=k=>k;
 for(let n=1;n<=DUSTS.length;n++){
  const star=DUSTS[n-1];
  s.collectionBook.discovered=DUSTS.slice(0,n).map(d=>d.id);
  const snapshot=structuredClone(s);
  const html=discoveryNote(s,star,ko,ko);
  assert.equal(html.includes('class="discovery-stars"'),n%10===0);
  assert.equal(html.includes('별 도감 완성'),n===50);
  assert.deepEqual(s,snapshot);
 }
});

test('only the themes the new star finishes are announced, even at 50',()=>{
 const s=createState(),ko=k=>k;
 s.collectionBook.discovered=DUSTS.map(d=>d.id);
 const html=discoveryNote(s,{id:'soot'},ko,ko);
 assert.match(html,/별 도감 완성/);
 assert.match(html,/테마 완성 · 작은 이웃들 · 풀잎 산책/);
 assert.doesNotMatch(html,/달빛 친구들/);
 assert.match(html,/data-visit-theme="neighbors"/);
 const claimed=[...s.collectionBook.claimed,'neighbors'];
 const saved={...s,collectionBook:{...s.collectionBook,claimed}};
 assert.match(discoveryNote(saved,{id:'soot'},ko,ko),/data-visit-theme="forest"/);
 claimed.push('forest');
 assert.doesNotMatch(discoveryNote(saved,{id:'soot'},ko,ko),/data-visit-theme/);
 assert.doesNotMatch(discoveryNote(s,{id:'dandelion'},ko,ko),/테마 완성/);
 assert.deepEqual(s.collectionBook.claimed,[]);
});

test('a reached goal offers the next clue without pinning it or revealing its name',()=>{
 const s=createState(),ko=k=>k;
 s.collectionBook.target='soot';
 s.collectionBook.discovered=['crumb','soot'];
 const before=structuredClone(s);
 const note=discoveryNote(s,{id:'soot'},ko,ko);
 assert.match(note,/목표 달성 · #02/);
 assert.match(note,/data-visit-clue="pink"[^>]*>다음 별 단서 · #03/);
 assert.doesNotMatch(note,/로제타/);
 assert.deepEqual(s,before);
 assert.doesNotMatch(discoveryNote(s,{id:'pink'},ko,ko),/목표 달성|data-visit-clue/);
 s.collectionBook.discovered=DUSTS.map(d=>d.id);
 assert.doesNotMatch(discoveryNote(s,{id:'soot'},ko,ko),/data-visit-clue/);
});
