import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {FURNITURE,goldProduction,upgradeRoom} from '../web/economy.mjs';
import {ROOM_CHAPTERS,claimRoomChapter,readRoomChapter,routeUnlockLevel} from '../web/rooms.mjs';
import {unlockGalaxy} from '../web/furniture-quests.mjs';
import {upgradeGalaxy,hasUpgradeableFurniture} from '../web/furniture.mjs';
import {placedCount,furnitureLimit} from '../web/furniture-space.mjs';
import {defaultPreferences} from '../web/player-settings.mjs';
import {encodeSave,decodeSave,hasConcurrentProgress} from '../web/save-files.mjs';
import {looks,wardrobe,changeLook,studioView,roadView,roadmap,skyArt} from '../web/galaxy-looks.mjs';
import {sceneState,normalizeScene} from '../web/dev-scenes.mjs';
import {english} from '../web/english.mjs';
import {QUESTS} from '../web/adventures.mjs';
const ko=(k,e)=>k,en=(k,e)=>e;
const scene=mode=>sceneState(normalizeScene({mode,star:'crumb'}),0);
const steps=t=>roadmap({chapters:ROOM_CHAPTERS,furniture:FURNITURE,gates:unlockGalaxy,upgrades:upgradeGalaxy,limit:furnitureLimit,t,translate:t===ko?x=>x:english,routes:QUESTS,routeGate:routeUnlockLevel});
test('Lv.9 to 10 unlocks the studio and preserves independent story reward',()=>{
 const s=createState(0);s.roomLevel=9;s.gold=30000;
 assert.deepEqual(wardrobe(restore(JSON.stringify(s),0)),{owned:[],wear:{}});
 assert.equal(changeLook(s,'sky','tide',true),false);
 const old=roadView(s,steps(ko),ko,true);
 assert.match(old,/별빛 공방 열림/);assert.doesNotMatch(old,/data-studio/);
 assert.ok(upgradeRoom(s,'gold',10,0).ok);
 assert.doesNotMatch(roadView(s,steps(ko),ko,true),/data-studio/);
 assert.ok(changeLook(s,'sky','tide',true));
 assert.ok(readRoomChapter(s,10));assert.ok(claimRoomChapter(s,10).ok);
 const loaded=restore(JSON.stringify(s),0);
 assert.equal(claimRoomChapter(loaded,10).ok,false);
 assert.equal(loaded.galaxyLooks.wear.sky,'tide');
});
test('growth roadmap uses actual levels and does not advertise Lv.101',()=>{
 for(const t of [ko,en]){
  const list=steps(t);
  for(let level=1;level<=100;level++){
   const body=roadView({roomLevel:level},list,t,false);
   if(t===en)assert.doesNotMatch(body,/[가-힣]/);
   if(level<100)assert.ok(body.includes('Lv.'+list.find(([l])=>l>level)[0]));
   else assert.doesNotMatch(body,/Lv.101|gl-stop|NaN/);
  }
 }
 assert.equal(scene('skyEnd').roomLevel,100);
});
for(const item of looks)test(item.id+' preview, insufficient funds, exact balance, duplicate prevention and free reapply',()=>{
 let s=scene('studio');s.gold=item.cost-1;
 const {id,group}=item;
 const before=structuredClone(s);
 assert.match(studioView(s,group,id,false,ko),/부족한 금액 1골드/);
 assert.doesNotMatch(studioView(s,group,id,false,en),/[가-힣]/);
 assert.equal(changeLook(s,group,id,true),false);
 assert.equal(changeLook(s,group,id),false);
 assert.deepEqual(s,before);s.gold++;
 assert.match(studioView(s,group,id,true,en),/Confirm purchase/);
 assert.ok(changeLook(s,group,id,true));
 assert.equal(s.gold,0);assert.equal(s.sparkles,before.sparkles);
 assert.ok(hasConcurrentProgress(s,before,before));
 s=decodeSave(encodeSave(s,defaultPreferences(),0),0).state;
 assert.equal(changeLook(s,group,id,true),false);
 assert.ok(changeLook(s,group,'default'));
 assert.ok(changeLook(s,group,id));
 assert.equal(s.galaxyLooks.wear[group],id);
 assert.equal(s.gold,0);assert.equal(s.galaxyLooks.owned.length,1);
});
test('layered looks survive reload without changing production, stars or furniture',()=>{
 const s=scene('studio'),before=goldProduction(s,s.dusts[0],1800000),slots=placedCount(s);
 const wear={sky:'dawn',light:'ice',motion:'shower',edge:'ring'};
 for(const [key,id] of Object.entries(wear))assert.ok(changeLook(s,key,id,true));
 const loaded=restore(JSON.stringify(s),0);
 assert.deepEqual(loaded.galaxyLooks.wear,wear);
 assert.equal(loaded.gold,81000);
 assert.equal(placedCount(loaded),slots);
 assert.deepEqual(goldProduction(loaded,loaded.dusts[0],1800000),before);
 assert.match(skyArt(wear),/gl-dawn.*gl-sparks.*gl-trails.*gl-ring/);
});
test('reject malformed or unowned styles and unknown purchase ids',()=>{
 const s=scene('studio');
 assert.equal(changeLook(s,'sky','ice',true),false);
 assert.equal(changeLook(s,'sky','invalid',true),false);
 for(const v of [{owned:['tide','tide'],wear:{}},{owned:[],wear:{sky:'dawn'}},{owned:['ice'],wear:{sky:'ice'}},{owned:['bad'],wear:{}}]){
  assert.throws(()=>restore(JSON.stringify({...s,galaxyLooks:v}),0),/invalid galaxy looks/);
 }
});
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {skyLevel} from '../web/personal-sky.mjs';
import {styleLevel} from '../web/galaxy-looks.mjs';
test('studio handler routes locked players to growth, never charges on preview/cancel and rolls back failed saves',async()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const panel={isConnected:true,querySelector:()=>null,closest:()=>null};
 let view='',saved=false,redirect=false;
 const ctx={roomDialogOpen:false,state:scene('studio'),structuredClone,wardrobe,looks,styleLevel,changeLook,skyArt,studioView,tripCopy:ko,render:()=>{},toast:()=>{},
  openRooms:()=>{redirect=true;},save:()=>saved,storyModal:(_key,_reopen,_title,html,bind)=>{view=html;bind();},
  $:selector=>selector==='.gl-studio'?panel:null,document:{addEventListener(){}}};
 vm.runInNewContext(src.slice(src.indexOf('function openStudio('),src.indexOf('function renderShop(')),ctx);
 const click=(dataset,cancel=false)=>panel.onclick({target:{closest:()=>({dataset,hasAttribute:name=>cancel&&name==='data-look-cancel'})}});
 ctx.state.roomLevel=9;ctx.openStudio();assert.ok(redirect);assert.equal(view,'');
 ctx.state.roomLevel=10;ctx.openStudio();await click({lookTab:'light'});await click({lookPick:'rose'});
 assert.match(view,/구매 후 197,000골드/);
 await click({lookAction:'rose'});assert.match(view,/구매 확정/);await click({},true);
 assert.equal(ctx.state.gold,200000);
 await click({lookAction:'rose'});await click({lookCommit:'rose'});assert.equal(ctx.state.gold,200000);assert.deepEqual(wardrobe(ctx.state).owned,[]);
 saved=true;await click({lookCommit:'rose'});assert.equal(ctx.state.gold,197000);
 assert.equal(ctx.state.galaxyLooks.wear.light,'rose');
 await click({lookPick:'default'});await click({lookAction:'default'});assert.equal(ctx.state.galaxyLooks.wear.light,undefined);
 assert.equal(ctx.state.gold,197000);
});
test('selection, equipment and checkout remain distinct in both languages',()=>{
 const s=scene('studio');
 assert.ok(changeLook(s,'sky','tide',true));
 for(const t of [ko,en]){
  const html=studioView(s,'sky','dawn',false,t);
  assert.match(html,/data-look-pick="tide" aria-pressed="false" data-equipped="true"/);
  assert.match(html,/data-look-pick="dawn" aria-pressed="true" data-equipped="false"/);
  assert.match(html,/gl-options.*gl-wallet.*data-look-action="dawn"/s);
  assert.doesNotMatch(studioView(s,'sky','dawn',true,t),/data-look-pick/);
  assert.match(roadView({roomLevel:9},steps(t),t,true),/gl-goals" data-card-part="description"><span>.+?<\/span><span>/);
 }
});

test('map and mission share progress, grouped goals and exactly one surface',()=>{
 for(const t of [ko,en]){
  const list=steps(t);
  const full=roadView({roomLevel:9},list,t,false);
  const compact=roadView({roomLevel:9},list,t,true);
  assert.match(full,/record-list-divided" data-card-surface="group"/);
  assert.doesNotMatch(compact,/data-card-surface="group"/);
  for(const view of [full,compact]){
   assert.match(view,/Lv.9 \/ 10.*growth-track.*width:90%;background:var\(--color-progress-fill\)/s);
   assert.doesNotMatch(view,/<progress/);
  }
  assert.equal(full.match(/gl-stop/g).length,2);
  assert.equal(compact.match(/gl-stop/g).length,1);
 }
 const css=readFileSync(new URL('../web/galaxy-looks.css',import.meta.url),'utf8');
 for(const rule of css.matchAll(/#modal [^{}]*\.(?:gl-road|gl-meter|gl-stop|gl-goals|gl-chapter|room-unclaimed)[^{}]*\{([^}]*)\}/g))
  assert.doesNotMatch(rule[1].replaceAll('1px solid var(--color-border-subtle)',''),/#[a-f\d]{3,8}|\dpx/i);
});
test('first meeting tracks the right individual without charging or writing on view',async()=>{
 const {sharedRecords}=await import('../web/star-records.mjs');
 const {companionship,observeLife}=await import('../web/dust-life.mjs');
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const code=src.slice(src.indexOf('function friendshipHint('),src.indexOf('function storyBookSection('))+src.slice(src.indexOf('function friendProfileLink('),src.indexOf('function sharedStoryEntry('));
 const s=restore(JSON.stringify(scene('friends')),0);
 const [d,other]=s.dusts;
 const entry=sharedRecords(s,d).find(section=>section.id==='friends').entries.find(e=>e.kind==='friend');
 assert.equal(entry.otherUid,other.uid);
 const api=Function('state','companionship','tripCopy','esc','isAway','roomResidents','starZone','zoneTitle','dustName','displayCopy',code+';return {friendshipHint,friendProfileLink}')(s,companionship,en,x=>x.replaceAll('<','&lt;'),()=>false,s=>s.dusts,starZone,zoneTitle,d=>d.nickname||d.id,x=>x);
 other.nickname='<Nova>';
 const before=JSON.stringify(s);
 assert.match(api.friendshipHint(d,[entry]),/&lt;Nova> · (Playing|Napping)/);
 assert.match(api.friendProfileLink(entry),/data-detail-uid="2"/);
 assert.equal(JSON.stringify(s),before);
 observeLife(s,0);assert.equal(s.life.pairs.length,1);
 s.roomPositions.dust[other.uid].x=85;
 assert.match(api.friendshipHint(d,[entry]),/apart/);
 other.zone=1;s.roomLevel=10;
 assert.match(api.friendshipHint(d,[entry]),/data-join-friend="1".*Zone 2/);
 s.dusts.pop();assert.equal(api.friendProfileLink(entry),'');
 assert.equal(api.friendProfileLink({kind:'growth'}),'');
});

import {viewZone,renameZone,zoneTitle,starZone} from '../web/galaxy-zones.mjs';
test('legacy shared sky stays on all existing zones until individually changed',()=>{
 const s=scene('zones');
 s.galaxyLooks={owned:['tide','ice'],wear:{sky:'tide',light:'ice'}};
 viewZone(s,1);
 assert.equal(wardrobe(s).wear.sky,'tide');
 assert.ok(changeLook(s,'sky','default'));
 viewZone(s,0);assert.ok(changeLook(s,'light','default'));
 viewZone(s,2);assert.deepEqual(wardrobe(s).wear,{sky:'tide',light:'ice'});
 viewZone(s,1);assert.deepEqual(wardrobe(s).wear,{light:'ice'});
});
test('reuse all four layers for free, including after backup restore and level up',()=>{
 const s=scene('zones'),gold=s.gold;
 const ids={sky:'lilac',light:'rose',motion:'shower',edge:'ring'};
 for(const [g,id] of Object.entries(ids))assert.ok(changeLook(s,g,id,true));
 viewZone(s,2);assert.deepEqual(wardrobe(s).wear,{});
 for(const [g,id] of Object.entries(ids)){
  assert.equal(changeLook(s,g,id,true),false);
  assert.ok(changeLook(s,g,id));
 }
 assert.ok(changeLook(s,'sky','default'));
 const r=decodeSave(encodeSave(s,defaultPreferences(),0),0).state;
 assert.equal(r.gold,gold-34000);
 assert.equal(wardrobe(r).wear.sky,undefined);
 viewZone(r,0);assert.deepEqual(wardrobe(r).wear,ids);
 r.roomLevel=30;viewZone(r,3);assert.deepEqual(wardrobe(r).wear,{});
});
test('zone names persist, escape in preview, reset, and detect conflicting saves',()=>{
 const s=scene('zones'),prev=structuredClone(s);
 assert.ok(renameZone(s,'  <Moon>  '));
 assert.ok(hasConcurrentProgress(s,prev,prev));
 assert.match(studioView(s,'sky','default',false,en),/Zone 1 · &lt;Moon&gt;/);
 const r=restore(JSON.stringify(s),0);
 assert.equal(zoneTitle(r,0,ko),'공간 1 · <Moon>');
 assert.equal(renameZone(r,'a'.repeat(17)),false);
 assert.ok(renameZone(r,' '));assert.equal(zoneTitle(r,0,en),'Zone 1');
 assert.equal(renameZone(createState(0),'Moon'),false);
});
test('reject invalid zone names and forged equipment on import',()=>{
 const s=scene('zones');renameZone(s,'Sun');
 for(const names of [{3:'bad'},{0:'a'.repeat(17)},[]]){
  s.zones.names=names;assert.throws(()=>restore(JSON.stringify(s),0),/invalid zone names/);
 }
 delete s.zones.names;
 for(const byZone of [{1:{sky:'tide'}},{3:{}},{0:{}},{1:{sky:'ice'}}]){
  s.galaxyLooks={owned:['ice'],wear:{},byZone};
  assert.throws(()=>restore(JSON.stringify(s),0),/invalid zone looks/);
 }
});

test('growth map uses one group around chapter rows and common card parts for actions',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const map=src.slice(src.indexOf('function roomListContent'),src.indexOf('function openRooms'));
 assert.match(map,/galaxyMilestone\(r,steps\)/);
 assert.match(map,/expansionCard\(r,next,steps,true,/);
 assert.match(map,/room-decades" data-card-surface="group"/);
 assert.match(map,/details data-card-surface="row".*data-story-section/);
 assert.match(map,/storyRow\(header\)/);
 assert.match(map,/room-chapter-body" data-card-layout="action"/);
 assert.match(map,/room-chapter-actions" data-card-part="actions"/);
 assert.match(map,/data-card-part="action" data-room-decor/);
});

test('growth map chapter and cost rows use flat shared tokens and keep the current level distinct',()=>{
 const css=readFileSync(new URL('../web/galaxy-looks.css',import.meta.url),'utf8');
 const layout=css.slice(css.indexOf('/* Read the chapter as one group'));
 assert.match(layout,/\.room-chapter-body \{\s*gap: var\(--space-panel\)/);
 assert.match(layout,/\.gl-stop \+ \.gl-stop \{\s*border-block-start: 1px solid var\(--color-border-subtle\)/);
 assert.match(layout,/\.growth-levels tbody tr \{\s*border-block-start: 1px solid var\(--color-border-subtle\)/);
 assert.match(layout,/\.growth-levels tr\[aria-current="step"\] \{\s*background-color: var\(--color-surface-tag\)/);
 assert.match(layout,/\.growth-levels tr\[aria-current="step"\] small \{[^}]*color: var\(--color-action-primary\)/);
 assert.match(layout,/width: 25%; \}[\s\S]*width: 26%; \}/);
 assert.match(layout,/font-size: var\(--text-body\)/);
 assert.doesNotMatch(layout,/#(?:[0-9a-f]{3}|[0-9a-f]{6})(?=[;\s}])/i);
 const html=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
 assert.match(html,/galaxy-looks\.css\?v=map-reading-20261212/);
});


test('growth map and studio leave the back control to the shared parent stack',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const code=src.slice(src.indexOf('function openRooms('),src.indexOf('function showExpansionResult'));
 const opened=[];
 const context={roomDialogOpen:false,reopenPanel:null,roomListContent:()=>'<section>Growth</section>',
  settingsPage:(title,body)=>opened.push(body),
  $:()=>({classList:{add(){}}}),paintExpansion(){}};
 vm.runInNewContext(code,context);
 context.openRooms();
 context.reopenPanel();
 assert.equal(opened.length,2);
 for(const body of opened)assert.equal(body,'<div id="roomList" data-compact><section>Growth</section></div>');
 assert.match(src,/\}else storyModal\('galaxy-studio'/);
});

test('studio cover keeps the equipped look visible and uses only the shared title icon',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const code=src.slice(src.indexOf('function studioCover()'),src.indexOf('function openStudio('));
 for(const t of [ko,en]){
  const s=scene('studio');
  const cover=Function('state','wardrobe','looks','styleLevel','skyArt','tripCopy','uiIcon',code+';return studioCover()')(s,wardrobe,looks,styleLevel,skyArt,t,id=>'<i data-icon="'+id+'"></i>');
  assert.match(cover,/gl-cover-copy.*gl-cover-title" data-card-part="title"/);
  assert.match(cover,/data-icon="edit".*data-icon="next"/);
  const locked=Function('state','wardrobe','looks','styleLevel','skyArt','tripCopy','uiIcon',code+';return studioCover()')({...s,roomLevel:3},wardrobe,looks,styleLevel,skyArt,t,id=>'<i data-icon="'+id+'"></i>');
  assert.match(locked,/data-icon="lock".*Lv\.10/);
  assert.doesNotMatch(locked,/data-studio|<button|data-icon="next"/);
  assert.doesNotMatch(cover,/gl-haze/);
  assert.match(src,/showHorizon\(main\.querySelector\('\.gl-cover'\),currentRoom\(state\)\)/);
  for(const item of looks){
   const next=scene('studio');
   assert.ok(changeLook(next,item.group,item.id,true));
   const before=JSON.stringify(next);
   const html=Function('state','wardrobe','looks','styleLevel','skyArt','tripCopy','uiIcon',code+';return studioCover()')(next,wardrobe,looks,styleLevel,skyArt,t,id=>'<i data-icon="'+id+'"></i>');
   assert.match(html,/aria-hidden="true" class="gl-art/);
   assert.ok(html.includes(item.group==='sky'?'gl-'+item.id:item.group==='light'?'gl-sparks':item.group==='edge'?'gl-'+item.id:item.id==='shower'?'gl-trails':'gl-pulse'));
   assert.equal(JSON.stringify(next),before);
  }
 }
 const css=readFileSync(new URL('../web/galaxy-looks.css',import.meta.url),'utf8');
 const coverCss=css.slice(css.indexOf('/* The studio cover'),css.indexOf('/* The map uses'));
 assert.doesNotMatch(coverCss,/studio-orbit|\.gl-cover::after/);
 assert.match(coverCss,/grid-template-columns:minmax\(0,3fr\) minmax\(0,2fr\) var\(--size-icon-default\)/);
 assert.match(coverCss,/gl-cover-copy\{grid-column:1/);
 assert.match(coverCss,/gl-cover-next\{grid-column:3/);
 assert.match(coverCss,/linear-gradient\(to right,var\(--color-glass-overlay\),var\(--color-glass-surface\) 42%,transparent 70%\)/);
 assert.match(coverCss,/min-height:var\(--size-cover-min\)/);
 const html=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
 assert.match(html,/galaxy-looks\.css\?v=[^"]*studio-cover-20261213/);
 assert.match(html,/dust\.mjs\?v=[^"]*studio-cover-20261213/);
});

test('only the guide lists all level costs and unlocks, the map keeps earned decorations',async()=>{
 const {ROOMS,currentRoom}=await import('../web/rooms.mjs');
 const {chapterGoals}=await import('../web/galaxy-looks.mjs');
 const {storyRow,storyStep,recordGroup,disclosureSummary}=await import('../web/story-timeline.mjs');
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const code=src.slice(src.indexOf('function roomPriceText('),src.indexOf('function openRooms('));
 const {galaxyStory,galaxyStoryRead,galaxyStoryProgress,galaxyStoryGroups}=await import('../web/galaxy-stories.mjs');
 for(const t of [ko,en])for(let level=1;level<=100;level++){
  const state=scene('skyEnd');state.roomLevel=level;state.roomGrowth.claimed=ROOM_CHAPTERS.filter(c=>c.level<level&&c.level%20===0).map(c=>c.level);
  const before=JSON.stringify(state);
  const values={roomResidents:()=>[{}],galaxyMapStart:null,albumDot:"*",icon:()=>"",furnitureArt:id=>`<svg data-item="${id}"></svg>`,ornamentArt:()=>"",skyLevel,hasUpgradeableFurniture,galaxyStory,galaxyStoryRead,galaxyStoryProgress,galaxyStoryGroups,state,userPrefs:{language:t===ko?'ko':'en'},tripCopy:t,uiIcon:()=>'',ROOMS,ROOM_CHAPTERS,QUESTS,routeUnlockLevel,FURNITURE,unlockGalaxy,upgradeGalaxy,furnitureLimit,roadmap,roadView,chapterGoals,currentRoom,placedCount,storyStep,storyRow,recordGroup,disclosureSummary,styleLevel,starSpaceCounts:r=>({used:1,free:r.capacity-1,away:0}),starSpaceText:r=>'1 / '+r.capacity,mySkyEntry:()=>level>=90?'<button data-my-sky>My sky</button>':'',esc:x=>String(x),displayCopy:t===ko?x=>x:english};
  const [html,guide]=Function(...Object.keys(values),code+';return [roomListContent(),galaxyStages()]')(...Object.values(values));

  const shopSource=src.slice(src.indexOf('function shopGalaxyCard('),src.indexOf('function studioCover('));
  const renderShop=Function(...Object.keys(values),'shopGalaxyOpen',code+shopSource+';return shopGalaxyCard(currentRoom(state),ROOMS[state.roomLevel])');
  const shop=renderShop(...Object.values(values),true);
  if(level===9){
   const next=ROOMS[level];
   for(const gold of [next.goldCost-1,next.goldCost])for(const sparkles of [next.cost-1,next.cost]){
    const view=renderShop(...Object.values({...values,state:{...state,gold,sparkles}}),false);
    const summary=view.split('</summary>')[0];
    const onlySparkles=gold<next.goldCost&&sparkles>=next.cost;
    assert.equal(summary.includes(t===ko?'반짝이 2,400개':'2,400 sparkles'),onlySparkles);
    assert.equal(summary.includes(t===ko?'9,720골드':'9,720 gold'),!onlySparkles);
    assert.equal((view.match(/data-upgrade-room=/g)||[]).length,2);
    assert.equal(view.includes('data-guide-pet'),gold<next.goldCost&&sparkles<next.cost);
   }
  }
  assert.doesNotMatch(shop,/galaxy-current|rooms-intro|현재 은하계 상세|Current galaxy details/);
  assert.equal((shop.match(/<details/g)||[]).length,level<100?1:0);
  assert.equal((shop.match(/data-quest-guide="progress"/g)||[]).length,1);
  if(level===100)assert.doesNotMatch(shop,/shop-galaxy-price/);
  for(const page of [html,shop]){
   assert.doesNotMatch(page,/data-expansion-sky|확장하면 열려요|Unlocks on expansion/);
   assert.equal((page.match(/data-upgrade-room=/g)||[]).length,level<100?2:0);
   assert.doesNotMatch(page,/undefined|NaN|Lv\.101/);
  }
  {
   const page=html;
   assert.equal((page.match(/data-studio/g)||[]).length,Number(level>=styleLevel));
   assert.equal((page.match(/data-my-sky/g)||[]).length,Number(level>=skyLevel));
   assert.equal((page.match(/data-storage-tab="furniture"/g)||[]).length,Number(level===100&&hasUpgradeableFurniture(state)));
   assert.equal((page.match(/class="galaxy-stories"/g)||[]).length,1);
   assert.equal((page.match(/class="galaxy-current"/g)||[]).length,1);
   assert.doesNotMatch(page,/data-open-rooms|mission-return|room-cost-details/);
   const keys=[...page.matchAll(/data-story-section="([^"]+)"/g)].map(m=>m[1]);
   assert.equal(new Set(keys).size,keys.length);
   const costs=[...page.matchAll(/<th scope="row">Lv\.(\d+)<\/th>/g)].map(m=>+m[1]);
   assert.deepEqual(costs,[]);
  }
  assert.doesNotMatch(html+shop,/data-story-section="galaxy-plan"|growth-levels|gl-stop/);
  assert.equal((html.match(/data-room-decor=/g)||[]).length,state.roomGrowth.claimed.length);
  assert.doesNotMatch(guide,/data-room-decor|data-upgrade-room|NaN|undefined/);
  assert.match(guide,/data-story-section="galaxy-plan"/);
  if(level<100){
   const card=page=>page.split('<section class="galaxy-expansion"')[1].split('</section>')[0];
   assert.match(card(html),/data-card-surface="card"/);
   for(const page of [shop,html]){
    const buttons=card(page).split('class="room-payment"')[1];
    assert.doesNotMatch(buttons,/또는|>or<|Pay with gold or sparkles/);
    assert.match(buttons,/role="group" aria-label=/);
    assert.equal((buttons.match(/data-upgrade-room=/g)||[]).length,2);
    assert.equal(buttons.includes('data-guide-pet'),state.gold<ROOMS[level].goldCost&&state.sparkles<ROOMS[level].cost);
   }
   assert.match(card(html),/growth-prices/);
   assert.doesNotMatch(card(html),/<details|<summary|새 이야기 \+1|New story \+1/);
   assert.match(card(html),/class="expansion-preview"[^]*class="room-next-unlocks"/);
   const content=page=>card(page).split('<ul class="room-next-unlocks">')[1];
   assert.ok(content(shop));
   assert.equal(content(shop),content(html));
   assert.doesNotMatch(card(shop),/<details|<summary/);
   assert.equal((card(html).match(t===ko?/열리는 이야기 · /g:/Story unlock · /g)||[]).length,1);
   if(level===3&&t===ko)assert.match(card(html),/열리는 이야기 · 조용한 밤의 온기/);
   if(galaxyStory(level+1).chapter)assert.match(card(html),t===ko?/읽고 받는 보상/:/Story reward/);
   assert.doesNotMatch(html,/growth-balance|보유 재화 보기|View balance/);
   assert.match(html,/class="growth-path"[^>]*>\s*<div class="galaxy-milestones"/);
   if(level===3&&t===ko)assert.equal(html.split('열 제어 모듈 획득 임무').length-1,1);
   assert.match(html,/class="galaxy-milestones" aria-hidden="true"><i><\/i><\/div>\s*<div class="galaxy-current"[\s\S]*?<\/div><section class="galaxy-expansion"/);
   if(level===3&&t===ko)assert.match(card(html),/열 제어 모듈 획득 임무/);
   assert.ok(html.indexOf('growth-path')<html.indexOf('data-upgrade-room'));
   assert.ok(html.includes('aria-current="step">Lv.'+level+'<'));
   if(level===10)assert.match(html,/data-item="glassjar"/);
   assert.ok(html.indexOf('data-upgrade-room')<html.indexOf('class="galaxy-stories"'));
   assert.ok(html.includes('data-target-level="'+(level+1)+'"'));
  }
  if(level===9){
   assert.equal((html.match(t===ko?/먼 하늘 원정/g:/Distant expedition/g)||[]).length,1);
   assert.doesNotMatch(html.split('data-story-section="galaxy-plan"')[0],/class="gl-stop"/);
  }
  if(level>1){
   const result=Function(...Object.keys(values),code+';return expansionReceipt(currentRoom({...state,roomLevel:state.roomLevel-1}))')(...Object.values(values));
   assert.equal((result.match(/data-room-story=/g)||[]).length,1);
   assert.ok(result.includes(`data-room-story="${level}"`));
   assert.equal((result.match(/data-growth-sky/g)||[]).length,1);
   assert.ok(result.includes(`Lv.${level-1} → Lv.${level}`));
   assert.equal(result.includes(t===ko?'마지막 은하계 도착':'Final galaxy reached'),level===100);
   assert.doesNotMatch(result,/data-room-reward|data-upgrade-room|undefined|NaN|Lv.101/);
   if(level===10){
    assert.match(result,t===ko?/공간 2 열림/:/Zone 2 opens/);
    assert.match(result,t===ko?/별빛 공방 열림/:/Starlight Studio opens/);
    assert.match(result,t===ko?/설치물 자리 \+1/:/Furniture slots \+1/);
   }
  }
  const planning=[...guide.matchAll(/<th scope="row">Lv\.(\d+)</g)].map(m=>Number(m[1]));
  assert.deepEqual(planning.sort((a,b)=>a-b),Array.from({length:100},(_,i)=>i+1));
  const archive=html.split('data-story-section="galaxy-stories">')[1].split('class="galaxy-shortcuts')[0];
  assert.equal(html.includes('class="galaxy-milestones"'),level<100);
  assert.deepEqual([...archive.matchAll(/data-room-story="(\d+)"/g)].map(m=>Number(m[1])),Array.from({length:Math.min(level,10)},(_,i)=>i+1+Math.floor((level-1)/10)*10).filter(n=>n<=level));
  assert.equal((archive.match(/<option /g)||[]).length,level<=10?0:Math.ceil(level/10));
  assert.equal((html.match(/data-galaxy-next-story/g)||[]).length,1);
  assert.match(html,/data-story-section="galaxy-stories">/);
  assert.doesNotMatch(html,/class="gl-road"|room-cost-details" open|room-past-chapters" open|Lv\.101/);
  assert.equal(html.includes('data-upgrade-room='),level<100);
  assert.equal(html.includes('data-storage-tab="furniture"'),level===100&&hasUpgradeableFurniture(state));
  assert.equal(html.includes('data-studio'),level>=10);
  assert.equal(html.includes('data-my-sky'),level>=90);
  const goalLevels=[...guide.matchAll(/class="gl-stop" data-card-layout="action"><b data-card-part="meta">Lv\.(\d+)<\/b>/g)].map(m=>Number(m[1]));
  assert.deepEqual(goalLevels.sort((a,b)=>a-b),steps(t).map(([l])=>l));
  if(level===3){assert.match(html,t===ko?/별 자리 <strong>\+2/:/Star spaces <strong>\+2/);assert.match(html,t===ko?/설치물 자리 <strong>\+1/:/Furniture slots <strong>\+1/);assert.doesNotMatch(html,/Lv\.2<\/b>|Lv\.3<\/b>/);}
  assert.equal(JSON.stringify(state),before);
 }
});

test('growth-map history disclosures use one common chevron and flat rows',()=>{
 const css=readFileSync(new URL('../web/galaxy-looks.css',import.meta.url),'utf8');
 assert.match(css,/details\.room-past-chapters \{[^}]*padding: 0;[^}]*background: transparent;/s);
 assert.match(css,/details\.room-past-chapters > summary > span \{[^}]*flex: 1 1 auto;[^}]*text-align: start;/s);
 assert.match(css,/details\.room-past-chapters > summary::after \{[^}]*content: none;[^}]*display: none;/s);
 const html=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
 assert.match(html,/galaxy-looks\.css\?v=[^"]+disclosure-qa-mobile78-receipt-shelter61-sky70-w700p88(?:-ios133)?"/);
});

test('은하계 성장의 접힘 행은 다른 행과 같은 반응, 여백, 화살표를 쓴다',()=>{
 const read=f=>readFileSync(new URL('../web/'+f,import.meta.url),'utf8'),css=read('galaxy-looks.css'),app=read('dust.mjs');
 assert.match(read('story-timeline.mjs'),/<summary class="ui-disclosure-summary"\$\{item\?' data-card-item':''\}>/);
 // 받을 보상, 지난 단계, 성장 단계, 비용표, 이후 구간, 보상 장식
 assert.equal((app.match(/\$\{disclosureSummary\([^\n]*?,true\)\}/g)||[]).length,6);
 assert.match(app,/<summary class="album-line"><span class="guide-symbol">/);
 assert.match(css,/\.ui-disclosure-summary\[data-card-item\] \{[^}]*border-radius: var\(--radius-field\)/);
 assert.match(css,/:is\(\.galaxy-current,\.galaxy-rewards,\.galaxy-archive,\.galaxy-plan\) > \.ui-disclosure-summary \{[^}]*padding: var\(--space-action\) var\(--space-panel\);\s*min-height: var\(--size-action-large\)/);
 // 카드 안의 이야기 묶음은 면과 모서리를 다시 그리지 않는다.
 assert.match(css,/:is\(\.galaxy-shortcuts,\.galaxy-links\) \{[^}]*background: transparent;\s*border-radius: var\(--radius-flat\)/);
});

test('remaining furniture upgrades include stored and legacy crafted items regardless of balance',()=>{
 const s=createState(0);s.roomLevel=100;s.gold=0;
 assert.equal(hasUpgradeableFurniture(s),false);
 s.ownedFurniture=['rug'];assert.equal(hasUpgradeableFurniture(s),true);
 s.furnitureLevels.rug=10;assert.equal(hasUpgradeableFurniture(s),false);
 s.starTrips={crafted:[true,false,false]};assert.equal(hasUpgradeableFurniture(s),true);
 s.starTrips.levels=[10,0,0];assert.equal(hasUpgradeableFurniture(s),false);
 s.starTrips.crafted[1]=true;s.starTrips.levels[1]=9;assert.equal(hasUpgradeableFurniture(s),true);
});
test('studio cover keeps the equipped look visible and uses only the shared title icon',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const code=src.slice(src.indexOf('function studioCover()'),src.indexOf('function openStudio('));
 for(const t of [ko,en]){
  const s=scene('studio');
  const cover=Function('state','wardrobe','looks','styleLevel','skyArt','tripCopy','uiIcon',code+';return studioCover()')(s,wardrobe,looks,styleLevel,skyArt,t,id=>'<i data-icon="'+id+'"></i>');
  assert.match(cover,/gl-cover-copy.*gl-cover-title" data-card-part="title"/);
  assert.match(cover,/data-icon="planet".*data-icon="next"/);
  assert.doesNotMatch(cover,/gl-haze/);
  assert.match(src,/showHorizon\(main\.querySelector\('\.gl-cover'\),currentRoom\(state\)\)/);
  for(const item of looks){
   const next=scene('studio');
   assert.ok(changeLook(next,item.group,item.id,true));
   const before=JSON.stringify(next);
   const html=Function('state','wardrobe','looks','styleLevel','skyArt','tripCopy','uiIcon',code+';return studioCover()')(next,wardrobe,looks,styleLevel,skyArt,t,id=>'<i data-icon="'+id+'"></i>');
   assert.match(html,/aria-hidden="true" class="gl-art/);
   assert.ok(html.includes(item.group==='sky'?'gl-'+item.id:item.group==='light'?'gl-sparks':item.group==='edge'?'gl-'+item.id:item.id==='shower'?'gl-trails':'gl-pulse'));
   assert.equal(JSON.stringify(next),before);
  }
 }
 const css=readFileSync(new URL('../web/galaxy-looks.css',import.meta.url),'utf8');
 const coverCss=css.slice(css.indexOf('/* The studio cover'),css.indexOf('/* The map uses'));
 assert.doesNotMatch(coverCss,/studio-orbit|\.gl-cover::after/);
 assert.match(coverCss,/grid-template-columns:minmax\(0,3fr\) minmax\(0,2fr\) var\(--size-icon-default\)/);
 assert.match(coverCss,/gl-cover-copy\{grid-column:1/);
 assert.match(coverCss,/gl-cover-next\{grid-column:3/);
 assert.match(coverCss,/linear-gradient\(to right,var\(--color-glass-overlay\),var\(--color-glass-surface\) 42%,transparent 70%\)/);
 assert.match(coverCss,/min-height:var\(--size-cover-min\)/);
 const html=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
 assert.match(html,/galaxy-looks\.css\?v=[^"]*studio-cover-20261213/);
 assert.match(html,/dust\.mjs\?v=[^"]*studio-cover-20261213/);
});

test('설정과 상점에서 같은 성장 카드와 둥근 행을 사용한다',()=>{
 const css=readFileSync(new URL('../web/galaxy-looks.css',import.meta.url),'utf8');
 const app=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.equal(app.split('<div id="roomList" data-compact>${roomListContent()}</div>').length-1,2);
 assert.match(app,/<details class="ui-disclosure galaxy-plan" data-story-section="galaxy-plan">/);
 assert.match(css,/#roomList\[data-compact\] :is\(button,summary\)\[data-card-item\] \{\s*border-radius: var\(--radius-field\)/);
 assert.match(css,/\.expansion-preview \{[^}]*gap: var\(--space-caption\)/);
 assert.match(css,/\.expansion-gains strong \{\s*color: var\(--color-action-primary\)/);
});

test('성장 지도는 공통 글자 크기를 유지하고 카드와 행의 간격을 구분한다',()=>{
 const css=readFileSync(new URL('../web/galaxy-looks.css',import.meta.url),'utf8');
 const stack=css.split('#modal #roomList[data-compact] {')[1].split('}')[0];
 assert.doesNotMatch(stack,/--type-(metadata|item-title):/);
 assert.match(stack,/gap: var\(--space-panel\)/);
 assert.match(css,/\.galaxy-plan,\.galaxy-links\) \{\s*margin-block-start: calc\(var\(--space-related\) - var\(--space-panel\)\)/);
 for(const part of ['.growth-prices > button','.growth-prize > button','.expansion-gains']){
  assert.ok(css.split(part+' {').slice(1).some(rule=>rule.split('}')[0].includes('font-size: var(--text-body)')),part);
 }
 assert.match(css,/\.expansion-preview > b \{[^}]*font-size: var\(--type-section-title\)/);
 assert.match(css,/\.galaxy-milestones i \{[^}]*animation: galaxy-current-ring/);
});

test('성장 단계 제목과 펼친 카드 간격은 8px 토큰을 쓰고 구분선 양쪽에 여백을 중복하지 않는다',()=>{
 const css=readFileSync(new URL('../web/galaxy-looks.css',import.meta.url),'utf8');
 assert.match(css,/\.galaxy-plan > \.room-decades \{[^}]*margin: var\(--space-related\) 0 0;/);
 assert.match(css,/\.galaxy-plan \.growth-timeline \{ gap: 0;/);
 assert.match(css,/\.galaxy-plan \.growth-step:not\(:last-child\)::after \{ bottom: 0;/);
 assert.match(css,/\.room-decades \.gl-chapter \.gl-stop \{\s*padding-block: var\(--space-action\);/);
});
