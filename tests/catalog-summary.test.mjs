import {DUSTS} from '../web/dust-data.mjs';
import {QUESTS} from '../web/adventures.mjs';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const ui = readFileSync(new URL('../web/dust.mjs', import.meta.url), 'utf8');

test('별 도감은 필터 없이 발견 수와 성장 완료 수를 한 줄로 보여 준다',()=>{
  const block=ui.slice(ui.indexOf('function renderDustCollection('),ui.indexOf('function renderDustGrid('));
  const run=(found,grown)=>vm.runInNewContext(block+';renderDustCollection()',{
    DUSTS:Array.from({length:50},(_,id)=>({id})),state:{},counts:()=>({types:found}),
    completedSpecies:(_,id)=>id<grown,tripCopy:ko=>ko,renderDustGrid:()=>'grid'
  });
  assert.match(run(2,0),/>발견 2\/50<\/p>/);
  assert.match(run(50,4),/catalog-complete">도감 완성 50\/50 · 성장 완료 4<\/p>/);
  assert.doesNotMatch(run(11,2),/button|aria-pressed|data-quest-guide/);
  assert.doesNotMatch(ui, /data-memory-album|data-collection-recipes/);
  assert.ok(ui.includes('known.map(d=>recipeRow(d))'));
  assert.ok(ui.includes('if(remainingSpecies(state).length)return'));
  assert.ok(ui.includes('${recipeRecord(d,false)}'));
});

test('collection headings and counts use shared section and metadata roles', () => {
  for (const label of ['테마 수집','별자리 관측 기록','남은 별자리']) {
    const heading = ui.split('\n').find(line => line.includes("<h2 data-section-title>${tripCopy('"+label+"'"));
    assert.ok(heading, label);
    assert.match(heading, /<small data-card-part="meta">/);
  }
});

test('별자리 목록은 각자 페이지를 기억하고 마지막 페이지에 남은 항목만 표시한다',()=>{
  const code=ui.slice(ui.indexOf('const shelfPages='),ui.indexOf("$('#main').addEventListener",ui.indexOf('const shelfPages=')));
  const page=vm.runInNewContext(code+`;(key,count,n)=>{
    if(n!=null)shelfPages.set(key,n);
    return shelfPage(key,Array.from({length:count},(_,i)=>i+1),items=>items.join(','));
  }`,{uiIcon:x=>x,tripCopy:x=>x});
  assert.equal(page('notes',2),'1,2');
  assert.match(page('seoul',50,1),/>9,10,11,12,13,14,15,16<nav/);
  assert.match(page('other',38,4),/33–38 \/ 38[^]*data-shelf-page="5"[^>]*disabled/);
  assert.match(page('seoul',50),/9–16 \/ 50/);
  assert.match(page('other',10),/9–10 \/ 10/);
});

function postcardAlbum(postcards=[]){
 const render=ui.slice(ui.indexOf('function postcardThumb('),ui.indexOf('function renderPostcards('))+ui.slice(ui.indexOf('function postcardNumber('),ui.indexOf('function postcardPaper('))+ui.slice(ui.indexOf('function adventurePostcardList('),ui.indexOf('function openPostcard('));
 const ctx={state:{life:{postcards}},DUSTS,QUESTS,tripCopy:x=>x,esc:String,displayCopy:x=>x,
   knownDust:(_,id)=>id==='lemon',speciesPortrait:(id,known)=>known?'portrait':'silhouette'};
 return vm.runInNewContext(render+";adventurePostcardList(new Map(state.life.postcards.map(p=>[p.dustId+':'+p.route,p])))",ctx);
}

test('모험 엽서 150칸은 별 번호와 항로 순서로 고정하고 미발견 별은 숨긴다',()=>{
 const all=postcardAlbum();
 assert.doesNotMatch(all,/data-shelf-page|sky-pages|<nav|<select|<button|코코아|Lv\.|<table/);
 assert.equal(all.match(/class="mini-postcard is-missing"/g).length,150);
 assert.deepEqual(DUSTS.map(d=>d.dexNo),Array.from({length:50},(_,i)=>String(i+1).padStart(2,'0')));
 assert.equal(DUSTS[0].id,'crumb');
 assert.equal(all.match(/silhouette/g).length,150);
 assert.deepEqual([...all.matchAll(/>#(\d+)<\/small>/g)].map(m=>Number(m[1])),Array.from({length:150},(_,i)=>i+1));

 assert.match(all,/#001 · 별 01 · 위성 온실 · 미수집 엽서/);
 assert.match(all,/#091 · 별 31 · 헬리아 · 위성 온실[^]*#092 · 별 31 · 헬리아 · 태양풍 항로[^]*#093 · 별 31 · 헬리아 · 달 뒤편 성운/);
});

test('받은 엽서만 같은 칸에서 열리고 최근 엽서는 별도 집계하지 않는다',()=>{
 const html=postcardAlbum([{id:'new',dustId:'lemon',route:'moonpath',title:'Moon'},{id:'old',dustId:'lemon',route:'bookshelf',title:'Sun'}]);
 assert.doesNotMatch(html,/최근 엽서|detail-link/);
 const table=html;
 assert.equal(table.match(/is-missing/g).length,148);
 assert.equal(table.match(/<button/g).length,2);
 assert.match(table,/data-postcard="old"[^]*#092 · 별 31 · 헬리아 · 태양풍 항로 · 미수집 엽서[^]*data-postcard="new"/);
});

test('전 항로를 채운 뒤에도 모험 엽서 수와 별 번호는 유지된다',()=>{
 const cards=DUSTS.flatMap(d=>QUESTS.map(({id:route})=>({id:d.id+route,dustId:d.id,route,title:'Letter'})));
 const html=postcardAlbum(cards);

 assert.equal(html.match(/class="mini-postcard"/g).length,150);
 assert.doesNotMatch(html,/is-missing/);
});
