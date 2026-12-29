import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DUSTS} from '../web/dust-data.mjs';
import {createState} from '../web/dust-engine.mjs';
import {lifeScene,roomSpot,nearFavorite,companionship,storyCompanion,personality,observeLife} from '../web/dust-life.mjs';
import {setStarZone,setPropZone} from '../web/galaxy-zones.mjs';
const now=Date.UTC(2026,11,16),src=p=>readFileSync(new URL('../web/'+p,import.meta.url),'utf8');
function world(n){const s=createState(now);s.roomLevel=100;s.dusts=Array.from({length:n},(_,i)=>({uid:i+1,id:DUSTS[i%DUSTS.length].id,xp:8,stored:false,readStories:[]}));s.nextUid=n+1;
 s.ownedFurniture=[...new Set(s.dusts.map(d=>personality(d.id).favorite.id))];s.decorations=[...s.ownedFurniture];s.furnitureLevels=Object.fromEntries(s.decorations.map(id=>[id,3]));return s;}
function compare(s){const before=JSON.stringify(s),scene=lifeScene(s),resident=s.dusts.filter(d=>!d.stored&&!s.adventures.some(q=>q.uid===d.uid)&&s.deskRun?.uid!==d.uid&&s.starTrips?.trip?.uid!==d.uid);
 assert.deepEqual([...scene.keys()],resident.map(d=>d.uid));
 for(const d of resident){const c=scene.get(d.uid);assert.deepEqual(c.spot,roomSpot(s,d));assert.equal(c.near,nearFavorite(s,d));assert.deepEqual(c.pair,companionship(s,d));assert.deepEqual(c.storyOther,storyCompanion(s,d));}
 assert.equal(JSON.stringify(s),before);}
test('scene snapshot matches original layout and relationship helpers across empty, sparse and 50-star scenes',()=>{
 for(const n of [0,1,2,9,10,25,50]){const s=world(n);compare(s);s.dusts.forEach((d,i)=>{setStarZone(d,i%3);if(i%4===0)s.roomPositions.dust[d.uid]={x:22+i%10,y:40};if(i%7===0)d.stored=true;});s.decorations.forEach((id,i)=>setPropZone(s,id,i%3));if(n>3)s.adventures.push({uid:3});compare(s);}
});
test('same-species friend and distinct story companion order preserved; scene recomputes on move and storage',()=>{
 const s=world(3);s.dusts[1].id=s.dusts[0].id;for(const d of s.dusts)s.roomPositions.dust[d.uid]={x:40,y:40};
 compare(s);let c=lifeScene(s).get(1);assert.equal(c.pair.other.uid,2);assert.equal(c.storyOther.uid,3);
 s.dusts[1].stored=true;s.roomPositions.dust[3]={x:90,y:90};compare(s);assert.equal(lifeScene(s).get(1).pair,null);
});
test('dense scene observes all 50 stars once, preserves memories and does not duplicate on repeat',()=>{
 const s=world(50);let events=observeLife(s,now);assert.ok(events.length>0);const life=JSON.stringify(s.life);
 assert.deepEqual(observeLife(s,now+2000),[]);assert.equal(JSON.stringify(s.life),life);
});
test('UI suppresses unchanged bubble writes, preserves input delay and uses dense-only animation scoping',()=>{
 const ui=src('dust.mjs'),css=src('live-star-motion.css'),gesture=src('petting.mjs');
 assert.match(ui,/bubble&&bubble.textContent!==label/);assert.match(ui,/visible.length>9\?'dense-life'/);
 assert.match(ui,/host.dataset.petting\|\|host.dataset.response/);assert.match(ui,/Math.max\(nextIdleEmotion,Date.now\(\)\+12000\)/);
 assert.match(css,/\.live-emotion \.dust-body/);assert.match(css,/\.dense-life \.room-dust:not\(\.selected,\.live-emotion,\.rubbing,\.happy\)/);
 assert.match(gesture,/portrait.dataset.petting='true'/);assert.match(gesture,/delete portrait.dataset.petting/);
});

test('DEV dense scene has all fifty unique stars and isolated practice data, no gifts initially; restores normally',async()=>{
 const {normalizeScene,sceneState}=await import('../web/dev-trip-scenes.mjs');
 const {restore}=await import('../web/dust-engine.mjs');
 const s=sceneState(normalizeScene({mode:'denseLife'}),now);
 assert.equal(s.roomLevel,100);assert.equal(s.dusts.length,50);assert.deepEqual(s.dusts.map(d=>d.id),DUSTS.map(d=>d.id));
 assert.ok(s.dusts.every(d=>d.xp===8&&!d.stored&&!d.zone));assert.deepEqual(s.starTrips.stock,[5,5,5]);
 assert.equal(restore(JSON.stringify(s),now,{allowEmpty:true}).dusts.length,50);
 assert.equal(sceneState(normalizeScene({mode:'denseLife'}),now).starTrips.stock[0],5);
});

test('idle stars rest by region on a phone and by the whole sky on wider windows',()=>{
 const css=src('live-star-motion.css'),ui=src('dust.mjs');
 const quiet=':not(.selected,.live-emotion,.rubbing,.happy) :is(';
 assert.match(ui,/density>12\?'crowded-page'/);
 const wide=css.indexOf('@media (min-width:600px) {\n .dense-life .room-dust'+quiet);
 assert.ok(wide>0);
 for(const scope of ['.crowded-page .room-dust','.dense-life .room-dust[data-beyond]','.dense-life .room-dust']){
  const at=css.indexOf(scope+quiet);assert.ok(at>=0,scope);
  const parts=css.slice(at+(scope+quiet).length).split(')')[0].split(',');
  for(const part of ['.dust-body','.dust-shadow','.eye-open'])assert.ok(parts.includes(part),scope+part);
 }
 // The only unscoped dense rule left keeps the host and its pickup still.
 assert.equal(css.split('.dense-life .room-dust'+quiet).length-1,1);
 assert.match(css,/\.dense-life \.room-dust:not\(\.selected,\.live-emotion,\.rubbing,\.happy\),\n\.dense-life [^{]+\+ \.gold-slot \{\n  animation:none!important;/);
});
