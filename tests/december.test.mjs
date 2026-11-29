// node --test tests/december.test.mjs (Node 20+, no packages required)
import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {today,light} from '../web/constellation.mjs';
import {depart,collectTrip} from '../web/star-trips.mjs';
import {currentStory,activeStory,selectStory,status,creditReturn,markChapterRead,collectedChapters} from '../web/monthly-sky.mjs';
import {monthlyViews} from '../web/monthly-sky-view.mjs';

const boundary=Date.parse('2026-11-30T15:00:00Z');
const nov='2026-11-30', dec='2026-12-01';
const cas=currentStory(nov), ori=currentStory(dec);
const views=()=>monthlyViews({esc:String,notePanel:(title,body)=>title+body});
const reload=(state,now=boundary)=>restore(JSON.stringify(state),now);
function seed(n) {
  const state=createState(boundary-3600000);
  for(let i=1;i<=n;i++) creditReturn(state,'별'+i,nov);
  return state;
}
test('KST midnight switches the edition at the exact millisecond',t=>{
  const clock=t.mock.method(Date,'now',()=>boundary-1);
  assert.equal(today(),nov);
  assert.equal(currentStory(today()).id,'Cas');
  clock.mock.mockImplementation(()=>boundary);
  assert.equal(today(),dec);
  assert.equal(currentStory(today()).id,'Ori');
  assert.equal(ori.title,'세 단추 아래의 작은 안개');
});
test('completed Cassiopeia stays readable with its original postcard sender',()=>{
  const s=seed(5);
  markChapterRead(s,cas,1,nov);
  s.monthlySky.entries.Cas.cardSeen=true; // value written by the postcard dialog
  const previous=structuredClone(s.monthlySky.entries.Cas);
  assert.equal(creditReturn(s,'12월 별',dec).story.id,'Ori');
  const saved=reload(s), book=views();
  assert.deepEqual(saved.monthlySky.entries.Cas,previous);
  assert.equal(collectedChapters(saved,dec).filter(c=>c.story.id==='Cas').length,5);
  for(let i=0;i<5;i++)assert.equal(book.reader(saved,dec,'Cas',i).title,cas.episodes[i][0]);
  assert.match(book.panel(saved,dec,'Cas'),/data-month-card="Cas"/);
  assert.ok(book.postcard(cas,status(saved,cas,dec).sender).includes(cas.letter));
  assert.ok(book.postcard(cas,status(saved,cas,dec).sender).includes('별5'));
});
test('unfinished unpinned archive does not intercept December returns',()=>{
  const s=seed(2);
  const book=views();
  assert.match(book.panel(s,dec,'Cas'),/data-month-target="Cas"/);
  assert.equal(activeStory(s,dec).id,'Ori');
  assert.equal(creditReturn(s,'새 손님',dec).story.id,'Ori');
  const saved=reload(s);
  assert.equal(status(saved,cas,dec).credits,2);
  assert.equal(status(saved,ori,dec).opened,1);
  assert.ok(book.reader(saved,dec,'Cas',1));
  assert.equal(book.reader(saved,dec,'Cas',2),null);
  assert.doesNotMatch(book.panel(saved,dec,'Cas'),/data-month-card="Cas"/);
});
for (const day of [nov,dec]) test('pinned archive until its fifth return, selected on '+day,()=>{
  const s=seed(4);
  assert.ok(selectStory(s,cas,day));
  const saved=reload(s);
  assert.equal(activeStory(saved,dec).id,'Cas');
  assert.equal(creditReturn(saved,'마지막 손님',dec).story.id,'Cas');
  assert.equal(status(saved,cas,dec).sender,'마지막 손님');
  assert.equal(activeStory(reload(saved),dec).id,'Ori');
  assert.equal(creditReturn(saved,'다음 손님',dec).story.id,'Ori');
});
test('Orion release and receipt gates on both sides of every KST midnight',t=>{
  let now=boundary-1;
  t.mock.method(Date,'now',()=>now);
  const s=seed(0), book=views();
  assert.equal(book.reader(s,today(),'Ori',0),null);
  now=boundary;
  assert.equal(book.reader(s,today(),'Ori',0),null);
  for(let i=0;i<5;i++)creditReturn(s,'동행'+i,today());
  const saved=reload(s);
  for(const [i,d] of [1,7,14,21,28].entries()){
    now=boundary+(d-1)*86400000-1;
    assert.equal(status(saved,ori,today()).opened,i);
    assert.equal(book.reader(saved,today(),'Ori',i),null);
    now++;
    assert.equal(status(saved,ori,today()).opened,i+1);
    assert.equal(book.reader(saved,today(),'Ori',i).title,ori.episodes[i][0]);
    const entry=collectedChapters(saved,today()).find(x=>x.story.id==='Ori'&&x.index===i);
    assert.equal(entry.date,today());
    assert.equal(book.panel(saved,today(),'Ori').includes('data-month-card="Ori"'),i===4);
  }
});
for(const pinned of [false,true])test('November trip claimed after midnight, pinned='+pinned,t=>{
  let now=boundary-86400000;
  t.mock.method(Date,'now',()=>now);
  let s=createState(now);
  if(pinned)selectStory(s,cas,today());
  assert.ok(depart(s,s.dusts[0],1,'',()=>0,now));
  assert.ok(s.starTrips.trip.end<boundary);
  assert.equal(collectTrip(s,now,()=>0),false);
  now=boundary;
  s=reload(s,now);
  const sender=s.dusts[0].nickname||'동행별';
  assert.ok(collectTrip(s,now,()=>0));
  light(s,sender,false,today());
  const id=pinned?'Cas':'Ori';
  assert.equal(creditReturn(s,sender,today()).story.id,id);
  s=reload(s,now);
  assert.deepEqual(s.monthlySky.entries[id].creditDays,[dec]);
  assert.equal(status(s,pinned?ori:cas,dec).credits,0);
  assert.equal(collectTrip(s,now,()=>0),false);
  assert.equal(status(s,pinned?cas:ori,dec).credits,1);
});

test('zero-credit expedition button names its target in both languages',async()=>{
  const {english}=await import('../web/english.mjs');
  for(const story of [cas,ori]){
    const label=story.name+' 별빛을 모으러 탐험하기';
    assert.ok(views().panel(seed(0),dec,story.id).includes('data-month-trip="'+story.id+'">'+label+'</button>'));
    assert.equal(english(label),'Go on an expedition for '+english(story.name)+' starlight');
  }
});
