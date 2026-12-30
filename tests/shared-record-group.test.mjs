import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {recordGroup,storyRow} from '../web/story-timeline.mjs';

test('record groups omit empty wrappers and preserve row actions and disclosure',()=>{
  assert.equal(recordGroup(['','']), '');
  const item=storyRow({title:'A < B',label:'3/5',action:'data-story="pisces"'});
  const disclosure=storyRow({title:'Note',label:'2026-12-09',disclosure:true,icon:'next'});
  const html=recordGroup([item,disclosure],'sky-archive-list');
  assert.match(html,/class="sky-archive-list record-list-group record-list-divided"/);
  assert.match(html,/A &lt; B/);
  assert.match(html,/data-story="pisces"/);
  assert.match(html,/<summary class="shared-record-row chapter-list-row/);
  assert.match(html,/data-icon="next"/);
  assert.match(recordGroup([item],'task-row-group','spaced'),/record-list-spaced/);
});
test('shared groups use flat row tokens and retain notebook interaction selectors',()=>{
  const css=readFileSync(new URL('../web/galaxy-theme.css',import.meta.url),'utf8');
  const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
  const sky=readFileSync(new URL('../web/monthly-sky-view.mjs',import.meta.url),'utf8');
  assert.match(css,/\.record-list-divided > \.chapter-list-row,\s*[^{}]+\{[^}]+border-radius: var\(--radius-flat\)/);
  assert.match(css,/\.record-list-divided > \* \+ \* \{ border-block-start: 1px solid var\(--color-border-subtle\)/);
  assert.match(source,/data-note-name=/);
  assert.match(source,/data-missing="seoul"/);
  assert.match(source,/recordGroup\(rows,'sky-notes-group','divided','group'\)/);
  assert.match(sky,/recordGroup\(items.map\(row\),'sky-archive-list','spaced','group'\)/);
});

test('QA disclosure and priority flows retain actions and limit initial missing list',async()=>{
 const {disclosureSummary}=await import('../web/story-timeline.mjs');
 assert.match(disclosureSummary('A < B','3/5'), /<summary class="ui-disclosure-summary">.*A &lt; B.*3\/5.*data-icon="next"/);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const css=readFileSync(new URL('../web/mobile-dialog.css',import.meta.url),'utf8');
 assert.match(source,/calendarLead\(today\(\),'collection'\)\}\$\{monthly.archive\(state,today\(\)\)\}\$\{renderObservingNotebook\(\)\}\$\{renderMissingSky\(\)/);
 assert.match(source,/rows.slice\(0,5\)/);
 assert.match(source,/rows.slice\(5\)/);
 assert.match(source,/name="sky-missing-region"/);
 const departure=source.slice(source.indexOf('function departureOptions'),source.indexOf('function openTrips'));
 assert.ok(departure.indexOf('trip-destination-summary')<departure.indexOf('data-trip-start'));
 assert.match(departure,/destinationChoice\(i,[\s\S]*data-trip-start/);
 assert.match(departure,/data-trip-mode[\s\S]*'random'[\s\S]*'chosen'[\s\S]*'observe'/);
 const detail=source.slice(source.indexOf('function skyPlanDetail('),source.indexOf('function selectedSkyRecords('));
 assert.match(detail,/data-observe-plan/);
 assert.doesNotMatch(detail,/data-(seoul|distant)-start|tripStarRow/);
 assert.match(source,/<section class="shelf-growth">[^\n]*\$\{upgradeButton\}/);
 assert.match(source,/<section class="shelf-ornament">[^\n]*\$\{button\}/);
 assert.match(css,/@media \(min-width: 768px\)[\s\S]*data-presentation="page"[\s\S]*height: min\(700px, 100%\)/);
});

test('Nari shelter next action precedes mission checklist and furniture rows share compact tokens',()=>{
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const content=source.slice(source.indexOf('function shelterTutorialCard('),source.indexOf('function greetReturningStar'));
 assert.match(content,/data-room-memory/);
 assert.match(content,/\$\{nextAction\}[\s\S]*data-room-memory[\s\S]*<details class="memory-guide"[\s\S]*<div class="memory-conditions"/);
 assert.match(content,/role="listitem"/);
 assert.match(content,/memory\.canRead/);
 const css=readFileSync(new URL('../web/galaxy-theme.css',import.meta.url),'utf8');
 assert.match(css,/\.furniture-quest-card \+ \.furniture-quest-card \{ border-block-start: 1px solid var\(--color-border-subtle\)/);
});

test('Nari furniture requirements are accessible without a persistent tab',()=>{
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.doesNotMatch(source,/class="collection-tabs nari-tabs"/);
 assert.match(source,/return openFurnitureQuest\(focusSection.split/);
 assert.match(source,/function openFurnitureMissions\(\)\{[\s\S]*?storyModal\('furniture-missions'/);
 const detail=source.slice(source.indexOf("function openFurnitureQuest("),source.indexOf("function furnitureMissionRow("));
 assert.match(detail,/furnitureQuest\(state,id\)/);
 assert.match(detail,/storyModal\(/);
 assert.match(detail,/ready\?[\s\S]*?data-claim-furniture/);
 assert.doesNotMatch(detail,/scrollIntoView|furnitureMissions\(/);
 assert.match(source,/class="text-button detail-link" data-quest-guide="furniture"/);
 assert.match(source,/function todayRewards[\s\S]*?data-claim-furniture/);
});

test('notification rows retain receipt and action markup with escaped metadata',async()=>{
 const {notificationRow}=await import('../web/story-timeline.mjs');
 const html=notificationRow({title:'A < B',time:'4:10',label:'offline & story',art:'<svg/>',body:'<p>Story</p>',receipt:'<small>+3</small>',actions:'<button>Read</button>'});
 assert.match(html,/A &lt; B/);
 assert.match(html,/offline &amp; story/);
 assert.match(html,/<p>Story<\/p>[\s\S]*?<small>\+3<\/small><button>Read<\/button>/);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(source,/recordGroup\(items.map\(renderEntry\),'life-timeline notification-group'\)/);
 assert.match(source,/notificationRow\(\{title:displayCopy\(skyName/);
});

test('offline notification fallback has a dedicated quiet Z icon, preserving character art and other book icons',async()=>{
 const {uiIcon}=await import('../web/ui-icons.mjs');
 assert.match(uiIcon('away'),/data-icon="away"/);
 assert.match(uiIcon('away'),/stroke="var\(--color-tertiary\)"/);
 assert.match(uiIcon('away'),/transform="translate\(5\.4 5\.4\) scale\(\.55\)"/);
 assert.doesNotMatch(uiIcon('away'),/data-motion|animate/);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(source,/routine\?lead\?speciesPortrait\(lead\.id\):uiIcon\('away'\):stars\.slice\(0,2\)/);
 const html=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
 assert.match(html,/data-life-book[^>]*>[\s\S]*?data-ui-icon="journal"/);
});

test('independent story steps automatically own common card surfaces without changing actions', async()=>{
 const {storyStep}=await import('../web/story-timeline.mjs');
 const locked=storyStep(false,{title:'아직 잠든 이야기',label:'Lv.2에 열려요',unread:true,action:'data-chapter="1:0"'});
 assert.match(locked,/<li class="growth-step is-locked"><div class="shared-record-row chapter-list-row is-locked" data-card-surface="muted"/);
 assert.match(locked,/data-icon="lock"/);
 assert.doesNotMatch(locked,/data-chapter=|is-unread|<button/);
 const open=storyStep(true,{title:'Story',label:'New',unread:true,action:'data-chapter="1:0"'});
 assert.match(open,/<li class="growth-step is-open"><button class="shared-record-row chapter-list-row is-unread" data-card-surface="card" type="button" data-chapter="1:0"/);
 assert.match(open,/data-icon="story"/);
 const read=storyStep(true,{title:'Read',label:'Read'});
 assert.match(read,/chapter-list-row" data-card-surface="card"/);
 assert.doesNotMatch(read,/is-unread/);
 const plain=storyRow({title:'Group row',available:false});
 assert.doesNotMatch(recordGroup([plain]),/data-card-surface=/);
 const compound=storyStep(true,'<details>'+storyRow({title:'Room',disclosure:true})+'</details>');
 assert.doesNotMatch(compound,/data-card-surface=/);
 assert.match(storyStep(false,{title:'Afterword'},'<button>Next</button>'),/<\/div><button>Next<\/button><\/li>/);
});
test('all ordinary timeline callers use structured chapter options; compound room and flat records stay separate',()=>{
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const sky=readFileSync(new URL('../web/monthly-sky-view.mjs',import.meta.url),'utf8');
 assert.doesNotMatch(source+sky,/storyStep\([^,\n]+,storyRow\(/);
 assert.match(source,/growthStep\(e.index,e.available,e.read,e.title,rowOptions\(e\).action\)/);
 assert.match(source,/function growthStep\([^)]*\)\{[^}]*return storyStep\(open,\{/);
 assert.match(source,/storyStep\(!!e,row,extra\)/);
 assert.match(source,/storyStep\(open,`<details/);
 assert.match(source,/recordGroup\(entries.map\(row\),\x27\x27,\x27divided\x27,\x27group\x27\)/);
 const css=readFileSync(new URL('../web/card-surfaces.css',import.meta.url),'utf8');
 assert.match(css,/box-shadow: inset 0 0 0 1px var\(--color-card-edge\)/);
 assert.match(css,/\[data-card-surface="muted"\][^{]*\{[^}]*background-color: var\(--color-surface-panel\);[^}]*border-radius: var\(--radius-card\)/);
 assert.match(css,/\[data-card-item\]\[data-card-surface="card"\]\.is-unread\s*\{\s*--card-surface-background: var\(--color-reward-surface\)/);
});

test('shared story sections use one group card with flat divided rows and omit empty groups',()=>{
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const section=source.slice(source.indexOf('function storyBookSection('),source.indexOf('function sharedStoryBook('));
 assert.match(section,/recordGroup\(entries.map\(row\),'','divided','group'\)/);
 assert.match(section,/recordGroup\(entries.filter\(e=>e.kind!==\x27growth\x27\).map\(row\),'','divided','group'\)/);
 assert.match(section,/entries.length\?content:/);
 const postcard=storyRow({title:'Postcard',icon:'mail',action:'data-shared-entry="1|postcard:1"'});
 const memory=storyRow({title:'Memory',unread:true,action:'data-shared-entry="1|memory:favorite"'});
 const html=recordGroup([postcard,memory],'','divided','group');
 assert.equal((html.match(/data-card-surface=/g)||[]).length,1);
 assert.match(html,/record-list-divided" data-card-surface="group"/);
 assert.match(html,/data-shared-entry="1\|postcard:1"/);
 assert.match(html,/data-shared-entry="1\|memory:favorite"/);
 assert.match(html,/is-unread/);
 assert.equal(recordGroup([],'','divided','group'),'');
});

test('populated shared story book renders real restored friend, postcard and place records without changing the save',async()=>{
 const {createState,restore}=await import('../web/dust-engine.mjs');
 const {sharedRecords,readableRecords}=await import('../web/star-records.mjs');
 const {keepPostcard}=await import('../web/dust-life.mjs');
 const {addAfterword,readAfterword}=await import('../web/story-aftermath.mjs');
 const {storyStep}=await import('../web/story-timeline.mjs');
 const now=Date.UTC(2026,11,11,0);
 const initial=createState(now);
 const d=initial.dusts[0];
 d.xp=4;d.readStories=[0];
 const other={uid:2,id:'soot',xp:2,stored:false,readStories:[]};
 initial.dusts.push(other);initial.nextUid=3;
 initial.life.pairs.push('1:2');
 initial.life.memories.push('1');
 addAfterword(initial,d,'friend',now,other);
 addAfterword(initial,d,'favorite',now);
 keepPostcard(initial,d,'bookshelf',now);
 const saved=restore(JSON.stringify(initial),now);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const body=source.slice(source.indexOf('function storyBookSection('),source.indexOf('function sharedStoryBook('));
 const render=new Function('storyRow','storyStep','recordGroup','tripCopy',body+';return storyBookSection')(storyRow,storyStep,recordGroup,k=>k);
 const star=saved.dusts[0],before=JSON.stringify(saved);
 const sections=sharedRecords(saved,star);
 const markup=Object.fromEntries(sections.map(s=>[s.id,render(s,star.uid,'Empty','friend hint')]));
 assert.doesNotMatch(markup.friends,/friend hint/);
 assert.match(render({id:'friends',title:'Friends',entries:[]},star.uid,{},'friend hint'),/friend hint/);
 assert.equal(JSON.stringify(saved),before);
 assert.equal((markup.growth.match(/data-card-surface="(?:card|muted)"/g)||[]).length,5);
 for(const id of ['postcards','place','friends']){
  if(id==='friends'||id==='place'){
   assert.match(markup[id],/record-list-cards/);
   assert.equal((markup[id].match(/data-card-surface="card"/g)||[]).length,2);
   assert.doesNotMatch(markup[id],/data-card-surface="group"/);
  }else{
   assert.equal((markup[id].match(/data-card-surface=/g)||[]).length,1);
   assert.match(markup[id],/data-card-surface="group"/);
  }
  for(const entry of sections.find(s=>s.id===id).entries){
   assert.ok(markup[id].includes('data-shared-entry="1|'+entry.key+'"'));
   assert.ok(readableRecords(saved,star).some(e=>e.key===entry.key));
  }
 }
 assert.match(markup.friends,/data-shared-entry="1\|afterword:friend"/);
 assert.match(markup.friends,/data-shared-entry="1\|friend:1:2"/);
 assert.match(markup.friends,/is-unread/);
 assert.equal(readAfterword(saved,1,'friend').firstRead,true);
 const reopened=restore(JSON.stringify(saved),now);
 const friends=sharedRecords(reopened,reopened.dusts[0]).find(s=>s.id==='friends');
 assert.equal(friends.entries.length,2);
 assert.doesNotMatch(render(friends,1,'Empty'),/is-unread/);
 assert.equal(reopened.gold,initial.gold);
 assert.equal(reopened.sparkles,initial.sparkles);
 const empty=createState(now);
 const emptyFriends=sharedRecords(empty,empty.dusts[0]).find(s=>s.id==='friends');
 assert.match(render(emptyFriends,1,'Empty'),/shared-record-empty/);
 assert.doesNotMatch(render(emptyFriends,1,'Empty'),/data-card-surface=/);
});

test('sky disclosures share card roles and inset feedback without inset nested toggles',()=>{
  const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
  const css=readFileSync(new URL('../web/collection-layout.css',import.meta.url),'utf8');
  for(const name of ['stored-sky-note','sky-missing']){
    assert.ok(source.includes('<details class="'+name+'" data-card-surface="row"'));
  }
  const group='#main #collectionPanel :is(.sky-notes-group, .sky-missing-group)';
  const rule=suffix=>css.split(group+suffix+' {')[1]?.split('}')[0]||'';
  assert.match(rule(''),/padding-block: var\(--space-related\)/);
  assert.match(rule(' > details[data-card-surface="row"]'),/border-block-start: 0/);
  assert.match(rule(' > details > summary.chapter-list-row'),/padding: var\(--space-action\) var\(--space-action-row-outset\)/);
});

test('collecting and completed sky buttons share notebook row insets',()=>{
  const css=readFileSync(new URL('../web/collection-layout.css',import.meta.url),'utf8');
  const archive='#main #collectionPanel .sky-archive-list';
  const notes='#main #collectionPanel :is(.sky-notes-group, .sky-missing-group)';
  assert.ok(css.includes(archive+',\n'+notes+' {'));
  assert.ok(css.includes(archive+' > button.chapter-list-row,\n'+notes+' > details > summary.chapter-list-row {'));
});
