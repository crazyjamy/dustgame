import {test} from 'node:test';
import assert from 'node:assert/strict';
import {memoryAlbum} from '../web/memory-album.mjs';
import {createState,restore} from '../web/dust-engine.mjs';
import {sceneState,normalizeScene} from '../web/dev-scenes.mjs';
import {completeObservation,completeCompanionFarewell,inviteStar} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';
import {english} from '../web/english.mjs';
const album=s=>memoryAlbum(s,(k,e)=>e,english);
const scene=()=>sceneState(normalizeScene({mode:'album',star:'crumb'}),0);
test('empty album has no sample entries or unseen chapter titles',()=>{
 assert.deepEqual(album(createState(0)),{cards:[],friends:[],growth:[]});
 const s=scene();s.dusts[0].readStories=[0];
 assert.deepEqual(album(s).growth.map(e=>e.index),[0]);
});
test('stored stars, shared postcards, and pair order survive restore without writes',()=>{
 const s=restore(JSON.stringify(scene()),0);
 s.dusts[0].stored=true;
 const before=JSON.stringify(s),a=album(s);
 assert.equal(JSON.stringify(s),before);
 assert.equal(a.cards.length,1);
 assert.equal(a.friends.length,1);
 assert.equal(a.growth.length,2);
 assert.doesNotMatch(a.friends[0].title+a.friends[0].body+a.growth[0].title+a.cards[0].title,/[가-힣]/);
 s.life.pairs.push('2:1');
 s.dusts.push({...s.dusts[0],uid:3});
 assert.deepEqual(album(s),a);
});
test('archived memories stay available once after observation, departure, reload and reinvitation',()=>{
 const s=scene(),d=s.dusts[0];d.xp=10;d.readStories=[0,1,2,3,4];
 assert.ok(completeObservation(s,d.uid,readableRecords(s,d),0));
 assert.ok(completeCompanionFarewell(s,d.uid,readableRecords(s,d),0));
 const saved=restore(JSON.stringify(s),0),before=JSON.stringify(saved),a=album(saved);
 assert.equal(JSON.stringify(saved),before);
 assert.equal(a.growth.length,5);assert.equal(a.friends.length,1);assert.equal(a.cards.length,1);
 assert.ok(inviteStar(saved,d.uid,0).ok);
 assert.deepEqual(album(saved),a);
});

test('album categories share one panel and reading leaves the source list mounted',async()=>{
 const {readFile}=await import('node:fs/promises');
 const ui=await readFile(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.ok(ui.includes("if(state.roomLevel>=guestLevel)kinds.push(['visits'"));
 assert.ok(ui.includes("postcardBook('visits')"));
 assert.ok(ui.includes("postcardKind==='adventure'?adventurePostcardList():albumRecords(postcardKind)"));
 assert.ok(ui.includes('postcardKind === tab.dataset.postcardKind) return;'));
 assert.ok(ui.includes("storyModal('album-reader'"));
 assert.ok(!ui.includes("storyModal('album',"));
});

test('story postcards show one empty hint or only the sections with records',async()=>{
 const {readFile}=await import('node:fs/promises');
 const ui=await readFile(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const source=ui.slice(ui.indexOf('function storyPostcardList('),ui.indexOf('const homecomingTitle'));
 const render=new Function('tripCopy','postcardEmptyNote','postcardThumb','furnitureArt','prologueText',
  'archivedPostcards','finalTitle','homecomingSection','state',source+';return storyPostcardList;')(
  ko=>ko,()=>'<p>hint</p>',card=>card.title,id=>id,[1,2],()=>'<button>final</button>',()=>'마지막 관측',()=>'',{nariObservation:1});
 assert.equal(render([],[],[]),'<p>hint</p>');
 const nari=render([['첫 별','First star'],['두 별','Two stars']],[],[]);
 assert.equal(nari.match(/나리의 관측/g).length,1);
 assert.doesNotMatch(nari,/hint|마지막 관측|별자리/);
 assert.match(render([],[],[['crumb',{}]]),/마지막 관측.*final/);
});

test('모험 엽서는 도감처럼 수집과 미수집을 번호순 칸에 섞고 필터로 거른다',async()=>{
 const {readFile}=await import('node:fs/promises');
 const ui=await readFile(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const source=ui.slice(ui.indexOf('function renderPostcardFilters('),ui.indexOf('function routeLockHint('))+ui.slice(ui.indexOf('function renderPostcardResults('),ui.indexOf('function openPostcard('));
 const DUSTS=['a','b','c'].map(id=>({id})),QUESTS=[{id:'x',name:'곳'},{id:'y',name:'먼 곳'}];
 const run=(ids,filter='all',route='x')=>new Function('DUSTS','ids','postcardFilter','postcardRoute','QUESTS',`
  const state={},tripCopy=x=>x,displayCopy=x=>x,getDust=id=>DUSTS.find(d=>d.id===id),postcardEmptyNote=x=>x,routeLockHint=()=>'잠김',routeUnlocked=(_,id)=>id==='x';
  const postcardRoutes=()=>postcardRoute==='all'?QUESTS:QUESTS.filter(q=>q.id===postcardRoute);
  const routeCollection=(_,r)=>({letters:r==='x'?ids.map(dustId=>({dustId})):[],missing:DUSTS.filter(d=>r!=='x'||!ids.includes(d.id))});
  const adventurePostcardThumb=p=>'['+p.dustId+']',missingPostcardTile=d=>'('+d.id+')',choiceFilters=o=>o.choices.map(c=>c[1]).join('/')+'|'+o.selected+'|';
  ${source};return renderPostcardFilters()+renderPostcardResults();`)(DUSTS,ids,filter,route,QUESTS);
 const tiles=html=>(html.match(/\[\w\]|\(\w\)/g)||[]).join('');
 assert.match(run(['b']),/^전체\/수집\/미수집\|all\|/);
 assert.equal(tiles(run(['b'])),'(a)[b](c)');
 assert.equal(tiles(run(['c','b'],'got')),'[b][c]');
 assert.equal(tiles(run(['b'],'missing')),'(a)(c)');
 assert.doesNotMatch(run(['b']),/랜덤 탐험/);
 const none=run([],'got');
 assert.doesNotMatch(none,/수집|\|got/);assert.equal(tiles(none),'(a)(b)(c)');assert.match(none,/랜덤 탐험/);
 assert.match(run([],'all','y'),/잠김/);
 assert.equal(tiles(run(['a','b','c'],'missing')),'[a][b][c]','다 모으면 필터를 숨기고 전체를 보인다');
 assert.equal(tiles(run(['b'],'got','all')),'[b]');
});

test('못 모은 엽서는 누를 수 없는 빈 엽서로만 보인다',async()=>{
 const {readFile}=await import('node:fs/promises');
 const ui=await readFile(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const source=ui.slice(ui.indexOf('function missingPostcardTile('),ui.indexOf('function renderPostcards('));
 const tile=known=>new Function('knownDust','state','dexNumber','esc','displayCopy','tripCopy',source+';return missingPostcardTile({id:"a",name:"솔라"});')(()=>known,{},()=>'01',x=>x,x=>x,x=>x);
 assert.doesNotMatch(tile(true),/<button|data-detail/);assert.match(tile(true),/솔라/);
 assert.doesNotMatch(tile(false),/솔라/,'미발견 별의 이름은 드러내지 않는다');
});
