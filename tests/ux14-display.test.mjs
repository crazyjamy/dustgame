import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const block=(from,to)=>src.slice(src.indexOf(from),src.indexOf(to,src.indexOf(from)));

test('QA-024 상단 골드·반짝이는 모두 walletCount로 자릿수 구분해 표시한다',()=>{
 assert.doesNotMatch(src,/\$\('#(gold|sparkles)'\)\.textContent=state\.(gold|sparkles)\b/);
 const uses=src.match(/\$\('#(gold|sparkles)'\)\.textContent=walletCount\(state\.(gold|sparkles)\)/g)||[];
 assert.ok(uses.length>=9,'갱신 위치 '+uses.length);
 const ctx={userPrefs:{language:'ko'}};
 vm.runInNewContext(block('function walletCount(','\n'),ctx);
 assert.equal(ctx.walletCount(200000),'200,000');
 ctx.userPrefs.language='en';
 assert.equal(ctx.walletCount(1234567),'1,234,567');
});

test('the profile keeps individual reading progress, newest species mail and memories separate',()=>{
 const star={id:'ice',uid:2,readStories:[0]},other={dustId:'moon',at:20},older={dustId:'ice',at:2},newer={dustId:'ice',at:10,unread:true};
 const state={life:{postcards:[older,other,newer]},readingDesk:{marks:{'star-ice':{chapter:4}}}};
 const ctx={state,STORIES:{ice:Array(5).fill({title:'chapter'})},unlockedStories:()=>2,dustName:()=>''};
 vm.runInNewContext(block('function personalRecords(','const completionLabel='),ctx);
 assert.equal(ctx.profileBook(star).start,1);
 assert.equal(ctx.profileBook(star).fresh,true);
 star.readStories.push(1);
 assert.equal(ctx.profileBook(star).fresh,false);
 assert.deepEqual(ctx.starLetters(star),[newer,older]);
 assert.deepEqual(state.life.postcards,[older,other,newer]);
 const afterword={kind:'afterword',available:true},friend={kind:'friend',available:true};
 const records=ctx.personalRecords([{entries:[{kind:'growth',available:true},{postcard:newer,available:true},afterword,friend]}]);
 assert.deepEqual(records[0].entries,[afterword,friend]);
});

test('UX 14-1 작은 상점 맨 위의 보유 재화 카드는 상단 바와 겹치므로 그리지 않는다',()=>{
 const shop=block('function renderShop(){','\nfunction ');
 assert.doesNotMatch(shop,/shop-balance|shop-currency/);
 assert.match(shop,/shopGalaxyCard\(room,next\)/);
});

test('QA-023 안내 말풍선은 커서가 실제로 움직일 때만 띄워 창을 닫은 직후 저절로 뜨지 않는다',()=>{
 assert.match(src,/addEventListener\('pointermove',e=>\{\n const target=e\.target\.closest\?\.\('\[data-tooltip\]'\);/);
 assert.doesNotMatch(src,/addEventListener\('pointerover',e=>\{\n const target=e\.target\.closest\?\.\('\[data-tooltip\]'\)/);
});

test('UX 14-3 은하계 확장 카드는 한 줄 요약으로 접히고 펼친 상태는 다시 그려도 유지된다',()=>{
 const card=block('function shopGalaxyCard(','\nfunction studioCover');
 assert.match(card,/<details class="shop-galaxy-disclosure" data-disclosure="card" \$\{shopGalaxyOpen\?'open':''\}>/);
 assert.match(card,/<summary class="shop-galaxy-line">/);
 assert.ok(card.indexOf('expansionCard(room,next,growthSteps())')>card.indexOf('</summary>'),'결제 버튼은 펼친 영역 안');
 assert.match(src,/let shopGalaxyOpen=false;/);
 assert.match(src,/matches\?\.\('\.shop-galaxy-disclosure'\)\)\{shopGalaxyOpen=e\.target\.open;syncShopTabs\(\)/);
});

test('UX 14-3 모아 카드는 설명 문장 없이 이름·효과·영입 버튼만 둔다',()=>{
 const card=block('function fairyShopCard(','\n}');
 assert.doesNotMatch(card,/data-card-part="description"/);
 assert.match(card,/id="buyFairy"/);
});

test('UX 14-3 상점 분류 탭은 스크롤해도 위에 고정되고 새 스타일은 페이지에 연결된다',()=>{
 const css=readFileSync(new URL('../web/shop-compact.css',import.meta.url),'utf8');
 assert.match(css,/#main \.shop-tabs \{[^}]*position: sticky;[^}]*top: env\(safe-area-inset-top, 0px\);/s);
 assert.match(css,/#main \.shop-tabs\.is-pinned \{[^}]*box-shadow: 0 calc\(-1 \* env\(safe-area-inset-top, 0px\)\) 0 0 var\(--color-glass-overlay\);/s,'앱 상태 표시줄 영역도 고정 탭 배경으로 덮는다');
 assert.match(css,/#main \.shop-tabs \{[^}]*background: transparent;/);
 assert.match(css,/#main \.shop-tabs\.is-pinned \{[^}]*background: var\(--color-glass-overlay\)/);
 const pinned=[];
 let top=320;
 let stickyTop='0px';
 const ctx={page:'shop',getComputedStyle:()=>({top:stickyTop}),$:()=>({getBoundingClientRect:()=>({top}),classList:{toggle:(name,value)=>pinned.push([name,value])}})};
 vm.runInNewContext(block('function syncShopTabs()', 'window.addEventListener'),ctx);
 for(top of [320,0,0,18])ctx.syncShopTabs();
 stickyTop='47px';
 for(top of [120,47,48])ctx.syncShopTabs();
 ctx.page='room';ctx.syncShopTabs();
 assert.deepEqual(pinned,[false,true,true,false,false,true,false].map(value=>['is-pinned',value]),'앱에서는 상태 표시줄 높이만큼 내려간 자리를 고정 위치로 본다');
 assert.match(readFileSync(new URL('../web/index.html',import.meta.url),'utf8'),/<link rel="stylesheet" href="shop-compact\.css\?v=/);
});

test('T-23 별 도감은 만난 별과 미발견 별을 같은 칸에 번호순으로 섞고, 휴대폰에서 네 칸으로 보여 준다',()=>{
 const ctx={
  freshSpecies:new Set(),DUSTS:[1,2,3,4].map(n=>({id:'s'+n,name:'별'+n,dexNo:'0'+n})),state:{collectionBook:{target:'s1'},dusts:[{id:'s2',xp:3},{id:'s2',xp:1},{id:'s4',xp:0}]},
  knownDust:(_,id)=>id==='s2'||id==='s4',completedSpecies:(_,id)=>id==='s4',stage:x=>x,level:x=>x,
  dustArt:(id,_,cls)=>`[${id}${cls}]`,uiIcon:n=>`<${n}>`,completionLabel:()=>'성장 완료',displayCopy:x=>x,tripCopy:x=>x,departedSpecies:()=>new Set(['s4'])
 };
 vm.runInNewContext(block('function renderDustGrid(','\nfunction renderStorage'),ctx);
 const ids=()=>[...ctx.renderDustGrid().matchAll(/data-(?:detail|species)="(\w+)"/g)].map(m=>m[1]);
 const html=ctx.renderDustGrid();
 assert.deepEqual(ids(),['s1','s2','s3','s4']);
 assert.equal(html.match(/class="dust-grid"/g).length,1);
 assert.match(html,/is-goal"[^>]*data-detail="s1"[^>]*다음 수집 목표[^]*<pin>/);
 assert.equal(html.match(/<pin>/g).length,1);
 assert.match(html,/aria-label="02 · 별2 · 2마리"/);
 assert.match(html,/aria-label="04 · 별4 · 1마리 · 성장 완료 · 배웅"[^]*<story>/);
 assert.doesNotMatch(html,/별1|별3/,'미발견 별의 이름은 드러내지 않는다');
 assert.match(html,/data-species="s2"/);assert.match(html,/data-detail="s1"/);
 assert.doesNotMatch(html,/is-fresh/);
 ctx.freshSpecies.add('s2');
 assert.match(ctx.renderDustGrid(),/is-fresh"[^>]*data-species="s2"[^>]*새로 발견[^]*<sparkle>/);
 assert.deepEqual(ids(),['s1','s2','s3','s4']);
 assert.doesNotMatch(src,/data-dust-filter/);
 const css=readFileSync(new URL('../web/collection-layout.css',import.meta.url),'utf8');
 assert.match(css,/#main #dustFilterResults \.dust-grid \{grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
});

test('UX 14-2 재방문 때 생활 수첩을 자동으로 열지 않고 토스트로 알리며 모인 반짝이를 함께 알린다',()=>{
 const fn=block('function maybeShowReturnBook(','\n}');
 assert.doesNotMatch(fn,/lifeBook\(\)/,'전체 화면 수첩을 열지 않는다');
 assert.match(fn,/toast\(amount\?tripCopy\(`자리를 비운 동안 반짝이 \$\{amount\}개가 모였어요\. 생활 수첩에서 받아요\.`/);
 assert.match(fn,/tripCopy\('생활 수첩에 새 소식이 있어요\.','New entries in your journal\.'\)/,'작은 화면에서 별을 가리지 않게 한 줄로 알린다');
 assert.match(fn,/renderHeader\(\)/,'수첩 아이콘의 읽지 않음 표시를 갱신한다');
 assert.match(fn,/state\.life\.welcome=null;\n save\(\);/,'같은 복귀 알림을 다시 띄우지 않는다');
 assert.match(block('function lifeBook(','\n const unread'),/const gifts=returnGifts\(offline\);/,'수첩 안 수령 대상 계산은 그대로 공유한다');
});

test('UX 14-5 길 찾기: 모바일 하단 메뉴는 아이콘만, 별 선택 창 아이콘 이름, 모은 별 보상 점, 좋아하는 설치물 줄 안의 획득 퀘스트',()=>{
 const css=readFileSync(new URL('../web/wayfinding.css',import.meta.url),'utf8');
 assert.doesNotMatch(css,/nav-label/,'모바일 하단 메뉴는 아이콘만 쓴다(담당자 결정)');
 assert.match(readFileSync(new URL('../web/index.html',import.meta.url),'utf8'),/wayfinding\.css\?v=ux14-5c/);
 assert.match(css,/@media \(max-width: 640px\)\s*\{\s*#dustPopup \.compact-actions \.dock-caption \{ display: none;/);
 const dock=block('function careDock(','\n}');
 for(const c of ["tripCopy('상세','Profile')","tripCopy('합치기','Merge')"])assert.ok(dock.includes(c),c);
 assert.ok(!dock.includes('data-store'),'보관은 별 상세에만 둔다(2026-12-29 담당자 결정)');
 const header=block('function renderHeader(','\n}');
 assert.match(header,/nav\.classList\.toggle\('has-reward',ready>0\)/);
 assert.match(src,/class="text-button detail-link favorite-inline-action" data-card-part="action" data-cozy-place/);
 assert.doesNotMatch(src,/card-footer-action" data-card-part="footer" data-cozy-place/);
});
