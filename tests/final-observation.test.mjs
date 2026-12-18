import assert from 'node:assert/strict';
import test from 'node:test';
import {createState,restore,mix,finishMix,mergeCandidates,mergeDust,pet,getDust} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {completeObservation,farewellStatus,remainingSpecies,finalStar,inviteStar,completeCompanionFarewell} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';
import {defaultPreferences} from '../web/player-settings.mjs';
import {encodeSave,decodeSave} from '../web/save-files.mjs';
import {goldProduction,collectGold} from '../web/economy.mjs';
import {startAdventure,claimAdventure} from '../web/adventures.mjs';
import {keepPostcard} from '../web/dust-life.mjs';
import letters from '../web/final-postcard-text.mjs';
const now=Date.UTC(2026,11,6);
const ready=(d)=>Object.assign(d,{xp:10,readStories:[0,1,2,3,4]});
const farewell=(s,d)=>completeObservation(s,d.uid,readableRecords(s,d),now);

test('old saves require explicit opt-in, all five readings, return and same-species birth receipt',()=>{
 const s=createState(now),d=ready(s.dusts[0]);delete s.finalObservations;delete s.nariObservation;
 assert.deepEqual(restore(JSON.stringify(s),now).finalObservations,{});
 d.readStories.pop();assert.equal(farewellStatus(s,d),'locked');assert.equal(farewell(s,d),null);
 d.readStories.push(4);d.xp=8;assert.equal(farewellStatus(s,d),'locked');d.xp=10;
 s.pending={id:d.id,end:now+5000};assert.equal(farewellStatus(s,d),'pending');assert.equal(farewell(s,d),null);
 s.pending={id:'soot',end:now+5000};assert.equal(farewellStatus(s,d),'ready');
 for(const [key,value] of [['adventures',[{uid:d.uid}]],['deskRun',{uid:d.uid}],['starTrips',{trip:{uid:d.uid}}]]){
  const old=s[key];s[key]=value;assert.equal(farewellStatus(s,d),'away');assert.equal(farewell(s,d),null);s[key]=old;
 }
 assert.ok(farewell(s,d));assert.equal(s.pending.id,'soot');
});
test('first observation preserves the same UID, name, seat, resources, claims and personal records',()=>{
 const s=createState(now),old=ready(s.dusts[0]);old.nickname='밤콩';old.goldBanked=3;
 const younger={...old,uid:s.nextUid++,xp:0,nickname:'별콩',readStories:[]};s.dusts.push(younger);
 s.roomPositions.dust[old.uid]={x:30,y:55};s.life.requests[old.uid]=23;s.life.memories.push(String(old.uid));
 keepPostcard(s,old,'bookshelf',now);
 s.dailySparkles.drops.push({uid:old.uid,dustId:old.id,amount:2,x:35,y:65,day:old.sparkleDropDay});
 const gold=goldProduction(s,old,now).amount,resources=[s.gold,s.sparkles,JSON.stringify(s.materials)],nextUid=s.nextUid;
 const a=farewell(s,old),next=s.dusts[0];
 assert.equal(a.nickname,'밤콩');assert.equal(next,old);assert.equal(next.nickname,'밤콩');assert.ok(a.records.some(e=>e.shared&&e.kind==='postcard'));
 assert.deepEqual(s.roomPositions.dust[next.uid],{x:30,y:55});
 assert.deepEqual(s.dusts[1],younger);assert.equal(s.dusts.length,2);assert.equal(s.selectedUid,next.uid);assert.equal(s.nextUid,nextUid);
 assert.equal(s.life.requests[next.uid],23);assert.equal(s.dailySparkles.drops[0].uid,next.uid);
 assert.ok(s.life.memories.includes(String(next.uid)));assert.equal(s.life.postcards.length,1);
 assert.deepEqual([s.gold,s.sparkles,JSON.stringify(s.materials)],resources);
 assert.equal(collectGold(s,next.uid,now).amount,gold);assert.equal(collectGold(s,next.uid,now).amount||0,0);
 assert.equal(pet(s,now,next.uid).firstHello,false);
 assert.ok(startAdventure(s,next.uid,'bookshelf',now).ok);assert.equal(completeCompanionFarewell(s,next.uid,readableRecords(s,next),now),null);assert.ok(claimAdventure(s,next.uid,now+120000).ok);
 assert.ok(finalStar(s,next));assert.equal(farewell(s,next),null);
});
test('stored successor, other ordinary copies, archive and optional Nari reading round-trip in save/export',()=>{
 const s=createState(now),d=ready(s.dusts[0]);d.stored=true;s.selectedUid=null;
 for(let i=0;i<2;i++)s.dusts.push({...d,uid:s.nextUid++,xp:0,stored:false,readStories:[]});
 const a=farewell(s,d);s.nariObservation=2;assert.equal(s.dusts[0].stored,true);assert.equal(a.memoryKey,'growth:4');
 assert.deepEqual(mergeCandidates(s,a.newUid),[]);assert.deepEqual(mergeCandidates(s,2).map(d=>d.uid),[3]);
 assert.ok(mergeDust(s,2,3,now).ok);
 const copy=decodeSave(encodeSave(s,defaultPreferences(true),now),now).state;
 assert.deepEqual(copy.finalObservations,s.finalObservations);assert.equal(copy.nariObservation,2);
 assert.equal(copy.dusts.filter(d=>d.uid===a.newUid).length,1);
 const broken=structuredClone(copy);broken.finalObservations.crumb.newUid=999;
 assert.throws(()=>restore(JSON.stringify(broken),now),/invalid final/);
});
test('the full 50-species collection closes every birth route without charging materials',()=>{
 const s=createState(now);
 for(const [i,info] of DUSTS.entries()){
  const id=info.id;
  const d=i?{uid:s.nextUid++,id,stored:true}:s.dusts[0];if(i)s.dusts.push(d);ready(d);
  assert.ok(farewell(s,d),id);
  for(const lang of ['ko','en'])for(const key of ['name','title','front','back','story','note'])assert.ok(letters[id][lang][key],id);
  assert.ok(letters[id].sources.length);
  const materials=structuredClone(s.materials);assert.equal(mix(s,getDust(id),now).ok,false);assert.deepEqual(s.materials,materials);
  if(i===0){assert.ok(mix(s,{},now,()=>0).ok);assert.notEqual(s.pending.id,id);assert.ok(finishMix(s,now+1500));}
 }
 assert.deepEqual(remainingSpecies(s),[]);assert.equal(mix(s,{},now).reason,'allComplete');
 const loaded=decodeSave(encodeSave(s,defaultPreferences(true),now),now).state;
 assert.equal(Object.keys(loaded.finalObservations).length,DUSTS.length);
 delete loaded.finalObservations[DUSTS.at(-1).id];assert.deepEqual(remainingSpecies(loaded),[DUSTS.at(-1)]);
});

test('a remaining companion grows through care and each paid return, also after loading an older save', async()=>{
 const {depart, collectTrip}=await import('../web/star-trips.mjs');
 const {startDesk, finishDesk}=await import('../web/desk-exploration.mjs');
 const s=createState(now),first=ready(s.dusts[0]);
 const d={...first,uid:s.nextUid++,xp:0,readStories:[]};s.dusts.push(d);
 pet(s,now,d.uid);assert.equal(d.carePoints,undefined);
 farewell(s,first);
 const loaded=restore(JSON.stringify(s),now),friend=loaded.dusts.find(x=>x.uid===d.uid);
 for(const t of [2000,4000,6000])assert.ok(pet(loaded,now+t,friend.uid).ok);
 assert.equal(friend.xp,1);assert.equal(friend.carePoints,0);
 assert.equal(pet(loaded,now+6001,friend.uid).ok,false);
 assert.ok(startAdventure(loaded,friend.uid,'bookshelf',now+8000).ok);
 assert.equal(pet(loaded,now+14000,friend.uid).ok,false);
 assert.ok(claimAdventure(loaded,friend.uid,now+35000).ok);
 assert.equal(claimAdventure(loaded,friend.uid,now+35000).ok,false);
 assert.equal(friend.xp,2);
 assert.ok(depart(loaded,friend,2,'leaf',()=>0,now+36000,0));
 assert.equal(collectTrip(loaded,now+36000),false);
 assert.ok(collectTrip(loaded,now+65000));assert.equal(collectTrip(loaded,now+65000),false);
 assert.equal(friend.xp,3);
 assert.ok(startDesk(loaded,friend.uid,now+70000).ok);finishDesk(loaded,now+71000);
 assert.equal(friend.xp,3);
 assert.ok(startDesk(loaded,friend.uid,now+75000).ok);
 Object.assign(loaded.deskRun,{picked:['cotton','leaf','dew'],pushed:true,secret:true});
 assert.ok(finishDesk(loaded,now+76000).complete);assert.equal(friend.xp,4);
});

test('an optional individual farewell frees just its seat and preserves the first postcard and name across saves', async()=>{
 const {completeCompanionFarewell}=await import('../web/star-lifecycle.mjs');
 const {collectDailySparkle}=await import('../web/daily-sparkles.mjs');
 for(const stored of [true,false]){
  const s=createState(now),first=ready(s.dusts[0]);
  const friend={...first,uid:s.nextUid++,nickname:'작은별',stored,readStories:[0,1,2,3],goldBanked:2};
  s.dusts.push(friend);
  const a=farewell(s,first),final=s.dusts[0],nextUid=s.nextUid;
  const leave=()=>completeCompanionFarewell(s,friend.uid,readableRecords(s,friend),now);
  assert.equal(leave(),null);friend.readStories.push(4);
  if(!stored){
   assert.ok(startAdventure(s,friend.uid,'bookshelf',now).ok);assert.equal(leave(),null);
   assert.ok(claimAdventure(s,friend.uid,now+25000).ok);
  }
  s.dailySparkles.drops.push({uid:friend.uid,dustId:friend.id,amount:1,x:35,y:65,day:friend.sparkleDropDay});
  const before=structuredClone(a),earned=goldProduction(s,friend,now).amount,gold=s.gold,sparkles=s.sparkles;
  const item=leave();assert.equal(item.nickname,'작은별');assert.equal(s.gold,gold+earned);
  assert.equal(s.sparkles,sparkles);assert.deepEqual(a.records,before.records);
  assert.equal(a.newUid,final.uid);assert.equal(s.nextUid,nextUid);assert.equal(s.dusts.length,1);
  assert.equal(leave(),null);assert.equal(completeCompanionFarewell(s,final.uid,[],now),null);
  const copy=decodeSave(encodeSave(s,defaultPreferences(true),now),now).state;
  assert.deepEqual(copy.finalObservations.crumb.companions,[item]);assert.deepEqual(copy.dusts.map(x=>x.uid),[a.newUid]);
  assert.ok(collectDailySparkle(copy,friend.uid,now).ok);assert.equal(collectDailySparkle(copy,friend.uid,now).ok,false);
  assert.equal(mix(copy,getDust(friend.id),now).reason,'complete');
 }
});

test('observation, farewell and recall have separate confirmation actions; no successor is created',async()=>{
 const {readFileSync}=await import('node:fs');
 const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(ui,/data-farewell-confirm/);assert.match(ui,/data-final-confirm/);assert.match(ui,/data-invite-star/);
 assert.match(ui,/마지막 관측 완료하기/);assert.match(ui,/다시 은하계로 초대하기/);
 assert.match(ui,/Number.isSafeInteger\(d.uid\)&&finalStar\(state,d\)\?'inherited-light'/);
 assert.match(ui,/Completed species cannot be born again/);
 assert.doesNotMatch(ui,/Light keepers cannot be sent away again/);
});
test('last star departs, normal save/export restores empty galaxy and invites exactly the same individual',()=>{
 const s=createState(now),d=ready(s.dusts[0]);d.nickname='밤콩';d.goldBanked=3;
 s.life.requests[d.uid]=Math.floor((now+9*3600000)/86400000);
 const uid=d.uid,originalNext=s.nextUid;
 assert.ok(farewell(s,d));
 const a=structuredClone(s.finalObservations[d.id]),gold=s.gold,earned=goldProduction(s,d,now).amount;
 const leave=completeCompanionFarewell(s,uid,readableRecords(s,d),now);
 assert.ok(leave);assert.equal(s.gold,gold+earned);assert.equal(s.dusts.length,0);assert.equal(s.selectedUid,null);
 assert.equal(s.nextUid,originalNext);assert.equal(completeCompanionFarewell(s,uid,[],now),null);
 const saved=decodeSave(encodeSave(s,defaultPreferences(true),now),now).state;
 assert.equal(saved.dusts.length,0);assert.equal(saved.finalObservations[d.id].memoryKey,a.memoryKey);
 const before=saved.gold,r=inviteStar(saved,uid,now+3600000);
 assert.ok(r.ok);assert.equal(r.star.uid,uid);assert.equal(r.star.nickname,'밤콩');assert.equal(r.star.xp,10);assert.equal(saved.nextUid,originalNext);
 assert.equal(saved.gold,before);assert.equal(goldProduction(saved,r.star,now+3600000).amount,0);
 assert.equal(saved.life.requests[uid],s.life.requests[uid]);assert.equal(inviteStar(saved,uid,now+3600000).ok,false);
 assert.deepEqual(restore(JSON.stringify(saved),now+3600000).dusts.map(x=>x.uid),[uid]);
 assert.ok(completeCompanionFarewell(saved,uid,readableRecords(saved,r.star),now+3600000));
 assert.equal(Object.keys(saved.finalObservations).length,1);assert.equal(saved.finalObservations[d.id].companions.length,1);
 assert.ok(inviteStar(restore(JSON.stringify(saved),now+3600000),uid,now+3600000).ok);
});
test('pre-change legacy successor and archived originals migrate without auto-resurrection',()=>{
 const s=createState(now),original=ready(s.dusts[0]);original.nickname='첫 솔라';
 const a=farewell(s,original);
 const successor={...original,uid:s.nextUid++,nickname:'후계 솔라'};
 s.dusts=[successor];s.selectedUid=successor.uid;delete s.farewellVersion;delete s.departedStars;
 delete a.kind;a.newUid=successor.uid;a.greeted=true;
 const migrated=restore(JSON.stringify(s),now);
 assert.equal(migrated.dusts.length,1);assert.equal(migrated.dusts[0].nickname,'후계 솔라');
 assert.equal(migrated.departedStars[original.uid].legacy,true);
 assert.equal(migrated.finalObservations.crumb.newUid,successor.uid);
 const r=inviteStar(migrated,original.uid,now);assert.ok(r.ok);assert.equal(r.star.nickname,'첫 솔라');
 assert.equal(migrated.dusts.length,2);assert.equal(inviteStar(migrated,original.uid,now).ok,false);
 assert.equal(restore(JSON.stringify(migrated),now).dusts.length,2);
 assert.ok(completeCompanionFarewell(migrated,successor.uid,readableRecords(migrated,successor),now));
 assert.ok(restore(JSON.stringify(migrated),now).departedStars[successor.uid]);
});
test('50 kinds can all depart, birth remains closed and an archived individual can return',()=>{
 const s=createState(now);
 for(const [i,info] of DUSTS.entries()){
  const d=i?{uid:s.nextUid++,id:info.id,stored:true,nickname:'',xp:10,readStories:[0,1,2,3,4]}:ready(s.dusts[0]);
  if(i)s.dusts.push(d);
  assert.ok(farewell(s,d));assert.ok(completeCompanionFarewell(s,d.uid,readableRecords(s,d),now));
  // Keep each departure in final observations; no new UID.
 }
 assert.equal(s.dusts.length,0);assert.equal(remainingSpecies(s).length,0);assert.equal(mix(s,{},now).reason,'allComplete');
 const saved=restore(JSON.stringify(s),now);assert.equal(Object.keys(saved.departedStars).length,50);
 assert.ok(inviteStar(saved,1,now).ok);assert.equal(remainingSpecies(saved).length,0);assert.equal(Object.keys(saved.finalObservations).length,50);
});
test('invitation checks capacity and blocks duplicate identity; damaged archives rejected',()=>{
 const s=createState(now),d=ready(s.dusts[0]);assert.ok(farewell(s,d));assert.ok(completeCompanionFarewell(s,d.uid,readableRecords(s,d),now));
 const absent=structuredClone(s.departedStars[d.uid]);
 for(let i=0;i<2;i++)s.dusts.push({uid:s.nextUid++,id:'soot',xp:0,stored:false,readStories:[]});
 assert.equal(inviteStar(s,d.uid,now).reason,'space');assert.deepEqual(s.departedStars[d.uid],absent);
 const bad=structuredClone(s);bad.departedStars[d.uid].star.id='soot';assert.throws(()=>restore(JSON.stringify(bad),now),/invalid departed star/);
});

test('farewell and reopened memories share portrait, grouped disclosure and reading roles without changing saved records',async()=>{
 const {readFileSync}=await import('node:fs');
 const {storyRow,recordGroup}=await import('../web/story-timeline.mjs');
 const {storyParagraph,escapeText:esc}=await import('../web/story-text.mjs');
 const {departedOf,remainingCompanion}=await import('../web/star-lifecycle.mjs');
 const {hasHomeSpace}=await import('../web/rooms.mjs');
 const {uiIcon}=await import('../web/ui-icons.mjs');
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const slice=(a,b)=>src.slice(src.indexOf('function '+a+'('),src.indexOf('function '+b+'('));
 const markup=slice('farewellMemoryIdentity','openFinalArchive')+slice('profileRow','starStoryRow');
 const make=(state,english=false,space=true)=>{
  const tripCopy=(ko,en)=>english?en:ko;
  let panel,emotion;
  const args={state,tripCopy,esc,storyRow,recordGroup,storyParagraph,uiIcon,departedOf,remainingCompanion,finalStar,farewellStatus,
   hasHomeSpace:()=>space&&hasHomeSpace(state),displayCopy:t=>t,
   archiveName:(_,a)=>a.nickname||'솔라',archiveDate:()=>english?'Dec 13, 2026':'2026. 12. 13.',
   completionLabel:()=>tripCopy('성장 완료','Growth complete'),finalTitle:()=>tripCopy('마지막 관측','Final observation'),
   companionTitle:()=>tripCopy('함께한 별의 추억','Memories of a companion'),dustName:d=>d.nickname||'솔라',
   dustPortrait:d=>`<span class="dust-art" data-portrait="${d.uid}"></span>`,
   dustArt:id=>`<span class="dust-art" data-portrait-fallback="${id}"></span>`,
   modal:(title,html)=>{panel={title,html};},storyModal:(_key,_reopen,title,html)=>{panel={title,html};},
   playStoryEmotion:(_d,_kind,_index,_first,selector)=>{emotion=selector;}
  };
  const render=new Function(...Object.keys(args),markup+'\nreturn {openCompanionArchive,observationEntry,archiveRecordsMarkup,departedButtons};')(...Object.values(args));
  return {...render,getPanel:()=>panel,getEmotion:()=>emotion};
 };
 const s=createState(now),d=ready(s.dusts[0]);d.nickname='솔라 별';
 assert.ok(farewell(s,d));
 const profile=make(s).observationEntry(d);
 assert.match(profile,/class="star-farewell-actions"/);
 assert.match(profile,/class="star-link .*?data-card-surface="card" data-final-archive=/);
 assert.match(profile,/data-card-part="action" data-final-observation=/);
 assert.ok(completeCompanionFarewell(s,d.uid,readableRecords(s,d),now));
 const saved=restore(JSON.stringify(s),now),snapshot=JSON.stringify(saved);
 const immediate=make(s);
 immediate.openCompanionArchive(d.id,d.uid,true,d);
 assert.equal(immediate.getEmotion(),'.farewell-memory-identity');
 for(const english of [false,true]){
  const ui=make(saved,english);
  ui.openCompanionArchive(d.id,d.uid);
  const {html}=ui.getPanel();
  if(!english)assert.equal(html,immediate.getPanel().html);
  assert.match(html,/<header class="shared-book-profile farewell-memory-identity"><span class="dust-art"[^>]*><\/span><div><h3 data-card-part="title">솔라 별<\/h3><small data-card-part="meta">/);
  assert.match(html,/class="archive-record-list record-list-group record-list-divided" data-card-surface="group"/);
  assert.match(html,/data-story-section="archive-record:[^"]+"><summary class="shared-record-row chapter-list-row" data-card-surface="row"/);
  assert.match(html,/class="record-list-content archive-record-copy"/);
  assert.match(html,/class="story-body"/);
  assert.match(html,/class="archive-observation"><h4 data-card-part="title"/);
  assert.equal((html.match(/data-invite-star=/g)||[]).length,1);
  assert.match(html,new RegExp('data-invite-star="'+d.uid+'" (?!disabled)'));
  assert.match(make(saved,english,false).departedButtons(d.id),/data-invite-star="[^"]+" disabled/);
 }
 assert.equal(JSON.stringify(saved),snapshot);
 const returned=inviteStar(saved,d.uid,now+1000);assert.ok(returned.ok);
 const ui=make(saved);ui.openCompanionArchive(d.id,d.uid);
 assert.match(ui.getPanel().html,/data-portrait=/);
 assert.doesNotMatch(ui.getPanel().html,/data-invite-star=/);
});

test('farewell views use semantic spacing, reading and state tokens in the loaded stylesheet',async()=>{
 const {readFileSync}=await import('node:fs');
 const css=readFileSync(new URL('../web/star-detail.css',import.meta.url),'utf8');
 const index=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
 assert.match(css,/\.farewell-memory-identity \{[^}]*gap: var\(--space-action\)/);
 assert.match(css,/\.archive-record-copy \.story-body \{[^}]*color: var\(--color-text-reading\); font-size: var\(--type-reading\)/);
 assert.match(css,/\.archive-record-copy \.story-body \{[^}]*line-height: var\(--line-height-190\)/);
 assert.match(css,/\.archive-observation \{[^}]*var\(--color-border-subtle\)/);
 assert.match(index,/star-detail\.css\?v=shared56-farewell-design-20261213/);
});
