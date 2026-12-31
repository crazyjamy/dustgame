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

test('엽서는 장소와 필터별로 12장씩 넘기고 마지막 장까지 보인다',()=>{
  const code=ui.slice(ui.indexOf('const shelfPages='),ui.indexOf("$('#main').addEventListener",ui.indexOf('const shelfPages=')));
  const render=ui.slice(ui.indexOf('function renderPostcardResults('),ui.indexOf('function openPostcard('));
  const DUSTS=Array.from({length:50},(_,i)=>({id:i}));
  const ctx={state:{},DUSTS,tripCopy:x=>x,uiIcon:x=>x,esc:x=>x,displayCopy:x=>x,
    postcardRoutes:()=>[{id:'a',name:'A'},{id:'b',name:'B'},{id:'c',name:'C'}],
    routeCollection:()=>({letters:[{dustId:0}],missing:DUSTS.slice(1)}),routeUnlocked:()=>true,
    getDust:i=>DUSTS[i],adventurePostcardThumb:()=>'(got)',missingPostcardTile:d=>'('+d.id+')'};
  const page=vm.runInNewContext(code+render+`let postcardRoute='all',postcardFilter;
    shelfPages.set('cards-all-all',4);
    shelfPages.set('cards-all-missing',12);
    filter=>{postcardFilter=filter;return renderPostcardResults()}`,ctx);
  assert.match(page('all'),/49–60 \/ 150/);
  assert.match(page('all'),/\(48\)\(49\)[^]*B <small[^]*\(got\)\(1\)/);
  assert.match(page('missing'),/\(47\)\(48\)\(49\)[^]*145–147 \/ 147/);
  assert.equal(page('got').match(/\(got\)/g).length,3);
  assert.doesNotMatch(page('got'),/data-shelf-page/);
});
