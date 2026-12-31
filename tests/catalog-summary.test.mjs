import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const ui = readFileSync(new URL('../web/dust.mjs', import.meta.url), 'utf8');

test('도감 위에는 필요한 필터만 보여 준다', () => {
  const block = ui.slice(ui.indexOf('function renderDustCollection('), ui.indexOf('function renderDustFilterResults('));
  const run = (found, grown, dustFilter = 'all') => {
    const ctx = {DUSTS: Array.from({length: 50}, (_, i) => ({id: i})), state: {}, dustFilter, counts: () => ({types: found}),
      completedSpecies: (_, id) => id < grown, tripCopy: ko => ko, renderDustFilterResults: () => '',
      choiceFilters: o => o.choices.map(c => c[1] + c[2]).join('/') + '|' + o.selected};
    return vm.runInNewContext(block + ';renderDustCollection()', ctx);
  };
  assert.match(run(11, 0), /^전체50\/발견11\/미발견39\|all/, '만난 수는 필터의 수와 겹쳐 따로 쓰지 않는다');
  assert.doesNotMatch(run(11, 0), /data-quest-guide/, '나리의 추천은 나리 팝업에서 본다');
  assert.match(run(11, 2), /전체50\/발견11\/미발견39\/성장 완료2/);
  assert.match(run(50, 3), /전체50\/성장 완료3/);
  assert.doesNotMatch(run(50, 0), /전체50/, '고를 것이 하나뿐이면 필터를 숨긴다');
  assert.match(run(50, 3, 'missing'), /\|all/, '사라진 필터에 머물지 않는다');
  assert.doesNotMatch(ui, /data-memory-album|data-collection-recipes/);
  assert.ok(ui.includes('known.map(d=>recipeRow(d))'));
  assert.ok(ui.includes('if(remainingSpecies(state).length)return'));
  assert.ok(ui.includes('${recipeRecord(d,false)}'));
});

test('collection headings and counts use shared section and metadata roles', () => {
  for (const label of ['테마 수집','별자리 관측 기록','남은 별자리','나리의 관측']) {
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
 const render=ui.slice(ui.indexOf('function adventurePostcardList('),ui.indexOf('function openPostcard('));
 const DUSTS=Array.from({length:50},(_,i)=>({id:String(i+1),name:'star-'+(i+1),color:'#abc'}));
 const ctx={state:{life:{postcards}},DUSTS,tripCopy:x=>x,esc:String,displayCopy:x=>x,
   QUESTS:[{id:'a',name:'A'},{id:'b',name:'B'},{id:'c',name:'C'}],
   knownDust:(_,id)=>id==='31',dexNumber:d=>d.id.padStart(2,'0'),routeUnlocked:(_,id)=>id==='a',
   routeUnlockLevel:id=>id==='b'?20:70,speciesPortrait:id=>'art-'+id};
 return vm.runInNewContext(render+';adventurePostcardList()',ctx);
}

test('모험 엽서 150칸은 별 번호와 항로 순서로 고정하고 미발견 별은 숨긴다',()=>{
 const all=postcardAlbum();
 assert.doesNotMatch(all,/data-shelf-page|sky-pages|<nav|<select|<button|star-30/);
 assert.equal(all.match(/class="mini-postcard is-missing"/g).length,150);
 assert.equal(all.match(/scope="row"/g).length,50);
 assert.match(all,/0\/150/);
 assert.match(all,/Lv\.20[^]*Lv\.70/);
 assert.match(all,/31 · star-31 · A · 미수집 엽서[^]*31 · star-31 · B[^]*31 · star-31 · C/);
});

test('받은 엽서만 같은 칸에서 열리고 최근 엽서는 별도 집계하지 않는다',()=>{
 const html=postcardAlbum([{id:'new',dustId:'31',route:'c',title:'Moon'},{id:'old',dustId:'31',route:'a',title:'Sun'}]);
 assert.match(html,/2\/150[^]*data-postcard="new">최근 엽서/);
 const table=html.slice(html.indexOf('<table'));
 assert.equal(table.match(/is-missing/g).length,148);
 assert.equal(table.match(/<button/g).length,2);
 assert.match(table,/data-postcard="old"[^]*31 · star-31 · B · 미수집 엽서[^]*data-postcard="new"/);
});

test('전 항로를 채운 뒤에도 모험 엽서 수와 별 번호는 유지된다',()=>{
 const cards=Array.from({length:50},(_,i)=>['a','b','c'].map(route=>({id:i+route,dustId:String(i+1),route,title:'Letter'}))).flat();
 const html=postcardAlbum(cards);
 assert.match(html,/150\/150/);
 assert.equal(html.match(/class="mini-postcard"/g).length,150);
 assert.doesNotMatch(html,/is-missing/);
});
