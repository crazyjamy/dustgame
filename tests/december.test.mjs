import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {today,light,sky,otherSkyCard,collectOtherSky} from '../web/constellation.mjs';
import {depart,collectTrip} from '../web/star-trips.mjs';
import {editions,activeStory,selectStory,status,creditReturn,markChapterRead,collectedChapters,completedPostcards} from '../web/monthly-sky.mjs';
import {monthlyViews} from '../web/monthly-sky-view.mjs';
const boundary=Date.parse('2026-11-30T15:00:00Z'),nov='2026-11-30',dec='2026-12-01',day='2026-12-08';
const cas=editions.find(s=>s.id==='Cas'),ori=editions.find(s=>s.id==='Ori');
const views=()=>monthlyViews({esc:String});
const reload=s=>restore(JSON.stringify(s),boundary);
test('KST midnight changes actual observing target, not a fixed month',t=>{
 const clock=t.mock.method(Date,'now',()=>boundary-1);
 assert.equal(today(),nov);assert.equal(activeStory({},today()).name,sky(nov)[0]);
 clock.mock.mockImplementation(()=>boundary);
 assert.equal(today(),dec);assert.equal(activeStory({},today()).name,sky(dec)[0]);
});
test('existing Cassiopeia postcard and read state survive migration',()=>{
 const s=createState();s.monthlySky={entries:{Cas:{travelers:['a','b','c','d','e'],read:[1],cardSeen:true,senderStarId:'crumb'}}};
 const previous=structuredClone(s.monthlySky.entries.Cas), saved=reload(s);
 assert.deepEqual(saved.monthlySky.entries.Cas,previous);
 assert.equal(collectedChapters(saved,day).filter(c=>c.story.id==='Cas').length,5);
 assert.equal(completedPostcards(saved,day).find(p=>p.story.id==='Cas').sender,'e');
 assert.match(views().panel(saved,day,'Cas'),/data-month-card="Cas"/);
});
test('legacy monthly target does not intercept actual daily returns, saved progress retained',()=>{
 const s=createState();s.monthlySky={target:'Ori',entries:{Ori:{travelers:['a','b'],creditDays:[dec,dec],read:[0]}}};
 assert.equal(activeStory(s,day).name,sky(day)[0]);
 assert.equal(selectStory(s,ori,day),false);
 assert.equal(creditReturn(s,'new',day).story.name,sky(day)[0]);
 assert.equal(status(reload(s),ori,day).opened,2);
});
test('five actual returns unlock chapters immediately, no scheduled dates, and one postcard',()=>{
 const s=createState(), story=activeStory(s,day);
 for(let i=0;i<5;i++){
  light(s,'star',false,day);
  assert.equal(creditReturn(s,'star',day).opened,true);
  assert.equal(status(s,story,day).opened,i+1);
  assert.ok(views().reader(s,day,story.id,i));
 }
 assert.equal(creditReturn(s,'star',day),null);
 assert.equal(completedPostcards(reload(s),day).filter(p=>p.story.id===story.id).length,1);
 assert.equal(collectedChapters(s,day).filter(c=>c.story.id===story.id&&c.date===day).length,5);
 assert.ok(markChapterRead(s,story,4,day));
 assert.equal(collectedChapters(reload(s),day).find(c=>c.story.id===story.id&&c.index===4).fresh,false);
});
test('previous-day trip claimed after KST midnight credits the receipt day exactly once',t=>{
 let now=boundary-86400000;t.mock.method(Date,'now',()=>now);
 let s=createState(now);assert.ok(depart(s,s.dusts[0],1,'',()=>0,now));
 now=boundary;s=reload(s);assert.ok(collectTrip(s,now,()=>0));
 light(s,'star',false,today());const credited=creditReturn(s,'star',today());
 assert.equal(credited.story.name,sky(dec)[0]);assert.equal(collectTrip(s,now,()=>0),false);
 assert.deepEqual(reload(s).monthlySky.entries[credited.story.id].creditDays,[dec]);
});
test('archive uses constellations, no monthly selector nor duplicate latest preview',()=>{
 const s=createState();const story=activeStory(s,day);
 creditReturn(s,'star',day);
 const html=views().panel(s,day,story.id);
 assert.match(html,/관측한 별자리 이야기/);assert.match(html,/data-month-trip/);
 assert.doesNotMatch(html,/읽을 달|최근에 열린 이야기|공개 예정/);
});
test('old pending credits unlock without losing historical dates or read state',()=>{
 const s=createState();s.monthlySky={entries:{Ori:{travelers:['a','b','c','d','e'],creditDays:[dec,dec,dec,dec,dec],read:[0]}}};
 assert.equal(status(s,ori,day).opened,5);
 const chapters=collectedChapters(s,day).filter(c=>c.story.id==='Ori');
 assert.equal(chapters.find(c=>c.index===0).date,dec);
 assert.equal(chapters.find(c=>c.index===4).date,day);
 assert.equal(chapters.find(c=>c.index===0).fresh,false);
});
test('calendar archive opens explicit constellation detail, not a monthly selector',()=>{
 const s=createState();const story=activeStory(s,day);
 creditReturn(s,'star',day);
 const v=views(), archive=v.archive(s,day), detail=v.detail(s,day,story.id);
 assert.match(archive,new RegExp('data-sky-detail="'+story.id+'"'));
 assert.match(archive,/<button[^>]*data-sky-detail/);
 assert.doesNotMatch(archive,/data-month-read|<select/);
 assert.match(detail,new RegExp('data-month-read="'+story.id+'-0"'));
 assert.doesNotMatch(detail,new RegExp('data-month-read="'+story.id+'-1"'));
 assert.doesNotMatch(detail,/귀환 별빛|data-month-trip/);
 assert.equal(v.detail(s,day,'missing'),null);
});

test('collection excludes uncollected today and detail uses real outline and locked rows',()=>{
 const s=createState(), story=activeStory(s,day), v=views();
 assert.equal(v.archive(s,day),'','empty collection has no introduction or empty archive section');
 creditReturn(s,'star',day);
 const detail=v.detail(s,day,story.id,'collection');
 assert.equal(detail.match(/data-card-surface="row"/g).length,5);
 assert.match(detail,/sky-story-figure"><svg/);
 assert.match(detail,/data-month-origin="collection"/);
 assert.doesNotMatch(detail,/아직 잠든 이야기/);
 for(let i=2;i<=5;i++)assert.ok(detail.includes(i+'화 · 별빛 '+i+'개에서 열려요'));
 assert.match(v.reader(s,day,story.id,0).html,/month-reader-icon[^>]*><svg/);
});

test('archive and reader distinguish saved reads from new episodes after reopening',()=>{
 const s=createState(),story=activeStory(s,day);
 creditReturn(s,'star',day);
 const v=views();
 assert.match(v.archive(s,day),/is-unread[^]*새 이야기 1편/);
 assert.ok(markChapterRead(s,story,0,day));
 assert.doesNotMatch(v.archive(s,day),/is-unread/);
 assert.match(v.archive(s,day),/읽음/);
 assert.doesNotMatch(views().reader(s,day,story.id,0).html,/story-shimmer/);
 creditReturn(s,'star',day);
 assert.match(v.archive(s,day),/새 이야기 1편/);
 assert.match(v.reader(s,day,story.id,1).html,/story-shimmer/);
});

test('comparison notes without an unlocked episode remain separate from the reading list',()=>{
 const s=createState(),v=views(),name=otherSkyCard(s,day).figure[0];
 assert.ok(collectOtherSky(s,day,name,day));
 assert.equal(v.archive(s,day),'');
 creditReturn(s,'star',day);
 assert.match(v.archive(s,day),/이야기 1\/5/);
 assert.doesNotMatch(v.archive(s,day),/이야기 0\/5/);
});
