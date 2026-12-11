import assert from 'node:assert/strict';
import test from 'node:test';
import {createState,restore} from '../web/dust-engine.mjs';
import {completeObservation,completeCompanionFarewell,inviteStar} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';
import {hasConcurrentProgress} from '../web/save-files.mjs';
const now=Date.UTC(2026,11,11);
test('stale tab cannot overwrite a saved farewell or invitation; same generation can continue',()=>{
 const s=createState(now),d=Object.assign(s.dusts[0],{xp:10,readStories:[0,1,2,3,4]});
 assert.ok(completeObservation(s,d.uid,readableRecords(s,d),now));
 const previous=structuredClone(s),other=structuredClone(s);
 assert.ok(completeCompanionFarewell(other,d.uid,readableRecords(other,other.dusts[0]),now));
 const saved=restore(JSON.stringify(other),now);
 assert.equal(hasConcurrentProgress(saved,previous,s),true);
 assert.equal(hasConcurrentProgress(saved,previous,saved),false);
 const empty=structuredClone(saved),returning=structuredClone(saved);
 assert.ok(inviteStar(returning,d.uid,now+1000).ok);
 assert.equal(hasConcurrentProgress(returning,empty,saved),true);
 assert.equal(hasConcurrentProgress(returning,empty,returning),false);
});
test('protected adventures, gifts, sky notes and observation histories detect conflicting progress',()=>{
 for(const key of ['otherSkyNotes','nightSky','starGifts','starTrips']){
  const previous={[key]:{count:0}},other={[key]:{count:1}};
  assert.equal(hasConcurrentProgress(other,previous,previous),true,key);
  assert.equal(hasConcurrentProgress(other,previous,other),false,key);
 }
});
