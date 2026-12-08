import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {distantSkyOptions,constellationFigure} from '../web/constellation.mjs';
import {editions,creditReturn,status,completedPostcards,collectedChapters,activeStory} from '../web/monthly-sky.mjs';
import {depart,journal} from '../web/star-trips.mjs';
const day='2026-12-08';
test('all 88 original stories retain five episodes and actual constellation figures',()=>{
 assert.equal(editions.length,88);
 for(const s of editions){assert.equal(s.episodes.length,5);assert.ok(s.letter);assert.ok(constellationFigure(s.name));}
});
test('distant returns share one archive and do not advance monthly target',()=>{
 const s=createState(), story=editions.find(x=>x.id==='Cru');
 for(let i=0;i<5;i++)assert.equal(creditReturn(s,'솔라',day,'crumb',story.id).opened,true);
 assert.equal(creditReturn(s,'솔라',day,'crumb',story.id),null);
 const saved=restore(JSON.stringify(s));
 assert.equal(status(saved,story,day).opened,5);
 assert.equal(status(saved,story,'2028-11-01').opened,5);
 assert.equal(completedPostcards(saved,day).filter(p=>p.story.id===story.id).length,1);
 assert.equal(collectedChapters(saved,day).filter(c=>c.story.id===story.id&&c.date===day).length,5);
 assert.equal(activeStory(saved,day).name, '페르세우스자리');
 assert.equal(status(saved,activeStory(saved,day),day).credits,0);
});
test('expedition metadata survives reload and target options have suitable cities',()=>{
 const s=createState();
 assert.ok(depart(s,s.dusts[0],1,'spark',()=>0,Date.now()));
 journal(s).trip.skyTarget='Cru';journal(s).trip.chosen=true;
 assert.equal(journal(restore(JSON.stringify(s))).trip.skyTarget,'Cru');
 for(const option of distantSkyOptions(day)){assert.ok(option.city.suitable);assert.ok(editions.some(story=>story.name===option.name));}
});
