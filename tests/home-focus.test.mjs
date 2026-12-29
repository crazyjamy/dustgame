import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../web/'+f,import.meta.url),'utf8');
const app=read('dust.mjs'),dock=app.slice(app.indexOf('function careDock'),app.indexOf('function hideDustPopup'));
test('Nari shows a dot at home and keeps the count for screen readers',()=>{
 assert.doesNotMatch(app+read('galaxy-theme.css'),/quest-reward-count/);
 assert.equal(app.match(/<i class="quest-reward-dot" aria-hidden="true"><\/i>/g).length,2);
 assert.match(app,/나리 · 받을 보상 \$\{count\}개/);
 assert.match(app,/count!==Number\(nari\.dataset\.rewards\)/);
});
test('the star dock leaves storing to the star profile',()=>{
 assert.doesNotMatch(dock,/data-store/);
 assert.match(app,/copyAction\(star,'store','storage','보관하기'\)/);
 for(const old of ['별의 은하계에서 ‘보관하기’','은하계에서 별을 선택한 뒤 ‘보관하기’'])assert.ok(!app.includes(old));
 assert.match(read('english.mjs'),/별 상세에서 ‘보관하기’를 눌러보세요\.\|/);
 assert.match(read('en-interface.mjs'),/"별 상세에서 ‘보관하기’를 누르세요\."/);
});
test('merge is only emphasised when a matching star is ready',()=>{
 assert.match(dock,/active\.xp<10&&!mergeCandidates\(state,active\.uid\)\.length\?'text-button':'button primary'/);
});
test('home stars are drawn larger without changing their tap area or the close-up',()=>{
 const css=read('dust-growth.css');
 assert.match(css,/--home-star-scale: 1\.25/);
 assert.match(css,/\.room-dust \.dust-art > svg \{ scale: var\(--home-star-scale\); \}/);
 assert.match(css,/\.touch-focus \.room-dust\[data-touch-phase\] \.dust-art > svg \{ scale: 1; \}/);
});
test('the idle birth light has no visible words but keeps its name; other states still explain themselves',()=>{
 const glow=app.slice(app.indexOf('function glowButton'),app.indexOf('function glowButton')+2200);
 assert.match(glow,/\$\{needsStar&&!mixCount\(\)&&!first\?'':`<small>\$\{label\}<\/small>`\}<\/button>/);
 assert.match(glow,/id="glowTrigger" aria-label="\$\{hint\}" title="\$\{hint\}"/);
});
test('a newcomer is told to tap the light until the first star is met',()=>{
 assert.match(app,/function firstMeeting\(\)\{return !firstSteps\(state\)\[0\]\.done;\}/);
 assert.match(app,/firstMeeting\(\)\?tripCopy\('빛을 눌러 새 별 만나기','Tap the light to meet a star'\)/);
 assert.match(app,/은하계 가운데 빛을 누르면 새 별이 태어나요\./);assert.doesNotMatch(app,/새 별 만나기를 눌러요/);
 assert.match(read('collection-layout.css'),/needs-star:not\(\.is-ready,\.is-calling,\.is-first\) \.glow-aura/,'처음에는 빛을 약하게 하지 않는다');
});
