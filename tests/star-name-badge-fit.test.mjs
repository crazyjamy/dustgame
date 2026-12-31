import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../web/'+n,import.meta.url),'utf8');

test('QA-016·055 별 이름과 성장 배지가 한 줄에 들어가지 않으면 배지를 다음 줄로 보낸다',()=>{
 const css=read('star-detail.css');
 const row=':is(#modal .star-detail, #dustPopup) .star-identity .compact-name';
 assert.ok(css.includes(row+' { flex-wrap: wrap; }'));
 assert.ok(css.includes(row+' > b { max-inline-size: 100%; white-space: normal; }'));
 // star-detail.css는 배지를 줄지 않게 하던 galaxy-theme 규칙보다 뒤에 불러야 한다.
 const html=read('index.html');
 assert.ok(html.indexOf('star-detail.css?v=')>html.indexOf('galaxy-theme-4.css'));
 assert.match(html,/star-detail\.css\?v=[^"]*qa016-name/);
});

test('QA-015 재개: 창가 바로 옆의 별 말풍선은 방 가장자리 쪽으로 밀어 창가 앞에서 끝낸다',()=>{
 const src=read('dust.mjs');
 const fit=src.slice(src.indexOf('function fitRoomSpeech'),src.indexOf('function lifeBubble'));
 assert.match(fit,/if\(fit-span>=SPEECH_MIN_WIDTH\)\{width=\(fit-span\)\+'px';/);
 assert.match(fit,/const space=Math\.floor\(toLeft\?portal\.left-SPEECH_GAP-\(room\.left\+edge\):room\.right-edge-portal\.right-SPEECH_GAP\);/);
 assert.match(fit,/if\(slid-span>=SPEECH_MIN_WIDTH\)\{const start=toLeft\?portal\.left-SPEECH_GAP-slid:portal\.right\+SPEECH_GAP;/);
});

test('QA-015 동작 켬: 말풍선 위치는 별이 쉬는 자리에서 재고, 떠다니는 폭 전체를 피한다',()=>{
 const src=read('dust.mjs');
 const fit=src.slice(src.indexOf('function speechDrift'),src.indexOf('function lifeBubble'));
 // 지금 떠 있는 만큼(transform)을 빼고, 0~--drift와 위아래 8px를 더한 범위로 잰다.
 assert.match(fit,/if\(style\.animationName==='none'\)return \{dx:0,dy:0,lo:0,hi:0,v:0\};/);
 assert.match(fit,/lo:Math\.min\(0,drift\),hi:Math\.max\(0,drift\),v:SPEECH_DRIFT_Y/);
 assert.match(fit,/left:r\.left-d\.dx\+d\.lo,right:r\.right-d\.dx\+d\.hi/);
 assert.match(fit,/const box=driftPath\(el\.getBoundingClientRect\(\),drift\)/);
 assert.match(fit,/const rect=driftPath\(el\.getBoundingClientRect\(\),drift\);/);
 // 범위 전체를 피할 수 없으면 최소 폭 말풍선을 방 가장자리에 둔다(말풍선이 커지지는 않는다).
 assert.match(fit,/const narrow=Math\.min\(SPEECH_MIN_WIDTH,Math\.floor\(box\.width-span\)\);/);
 // 그래도 남는 겹침은 창가 옆에서 말하는 동안 그 별의 흔들림 폭을 남는 공간만큼 줄여 없앤다(금화 자리도 함께).
 assert.match(fit,/const sway=Math\.max\(0,Math\.min\(span,space-narrow\)\)/);
 assert.match(fit,/if\(star\.dataset\.speechDrift\)\{for\(const n of \[star,slot\]\)n\?\.style\.setProperty\('--drift',star\.dataset\.speechDrift\)/);
 // 움직임 끝에서도 말풍선이 화면(방) 밖으로 나가지 않는다.
 assert.match(fit,/const over=now\.right-\(room\.right-SPEECH_GAP\),under=room\.left\+SPEECH_GAP-now\.left;/);
 // 가장자리 쪽으로 옮기면 창가를 가릴 때는 옮기지 않고 그쪽 흔들림만 줄인다.
 assert.match(fit,/if\(portal&&speechBoxesOverlap\(moved,portal\)&&side>=Math\.abs\(move\)\)\{/);
 // 숨은 말풍선(폭 0)은 움직임 폭을 더하지 않아 폭 0으로 접히지 않는다.
 assert.match(fit,/function driftPath\(r,d\)\{[^}]*if\(!r\.width\)return r;/);
 assert.match(fit,/if\(span&&narrow>0&&space>=narrow\)/);
 // 첫 화면보다 늦게 초기화되는 최상위 상수를 쓰지 않는다.
 assert.doesNotMatch(src,/^const SPEECH_DRIFT_Y/m);
});
