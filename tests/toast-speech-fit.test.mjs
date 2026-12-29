import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../web/'+n,import.meta.url),'utf8');

test('토스트는 화면 폭과 관계없이 하단 메뉴 8px 위 가운데에 뜬다',()=>{
 const css=read('galaxy-theme.css');
 const base=css.match(/\n#toast \{\n([^}]*inset:[^}]*)\}/)[1];
 assert.match(base,/inset: auto 16px calc\(var\(--floating-nav-bottom,[^;]*\+ var\(--floating-nav-height, 56px\) \+ 8px\);/);
 assert.match(base,/margin-inline: auto;/);
});

test('말풍선 폭은 가장 긴 줄에 맞추고 기존 최대 폭을 넘지 않는다',()=>{
 assert.match(read('galaxy-theme.css'),/--speech-width: min\(var\(--speech-hug, 248px\), 248px, 72cqw\);/);
 const src=read('dust.mjs'),hug=src.slice(src.indexOf('function hugRoomSpeech'),src.indexOf('function speechBoxesOverlap'));
 assert.match(hug,/if\(hug<full\)el\.style\.setProperty\('--speech-hug',hug\+'px'\)/);
 // 글이 바뀌거나, 별을 바꾸거나, 글꼴이 늦게 도착해도 다시 잰다.
 assert.match(src,/bubble\.textContent=label;if\(el\.classList\.contains\('selected'\)\)hugRoomSpeech\(\);/);
 assert.match(src,/function watchRoomSpeech\(\)\{\s*speechObserver\?\.disconnect\(\);\s*hugRoomSpeech\(\);/);
 assert.match(hug,/addEventListener\?\.\('loadingdone'/);
 // 짧은 말풍선을 창가 옆 보정이 다시 넓히지 않는다.
 assert.match(src,/const SPEECH_MIN_WIDTH=Math\.min\(150,el\.offsetWidth\|\|150\);/);
});

test('토스트는 휴대폰에서 화면 폭을 쓰고, 넓은 화면에서만 글 길이에 맞춘다',()=>{
 const src=read('dust.mjs'),fit=src.slice(src.indexOf('function fitToast'),src.indexOf('function toast('));
 assert.match(src,/\$\('#toastMessage'\)\.textContent=message;\s*fitToast\(\);\s*toastCard\.classList\.add\('show'\);/);
 assert.match(fit,/if\(matchMedia\('\(max-width: 700px\)'\)\.matches\)return;/);
 assert.match(read('galaxy-theme.css'),/#toast \{\s*inset-inline: 12px;\s*inline-size: auto;\s*max-inline-size: min\(26rem, calc\(100% - 24px\)\);/);
 // 나리와 배치 버튼 사이로 좁히지 않고 그 줄 위에 띄운다.
 const home=read('dust-growth.css').match(/:has\(#roomQuestGuide\) #toast \{([^}]*)\}/)[1];
 assert.match(home,/margin-block-end: var\(--toast-room-lift\)/);
 assert.doesNotMatch(home,/max-inline-size/);
});

test('토스트가 덮는 동안 별 말풍선은 기다리고, 닫히면 돌아온다',()=>{
 const src=read('dust.mjs');
 assert.match(src,/toastCard\.classList\.add\('show'\);\s*holdSpeech\(\);/);
 assert.match(src,/toastCard\.classList\.remove\('show'\);\s*holdSpeech\(\);/);
 assert.match(read('dust-growth.css'),/body\.toast-over-speech \.room-dust\.selected \.life-bubble \{ visibility: hidden; \}/);
});

test('낮은 화면에서 별 아래 말풍선은 별 그림을 가리지 않는 만큼 올려 하단 메뉴를 피한다',()=>{
 const src=read('dust.mjs'),fit=src.slice(src.indexOf('function fitRoomSpeech'),src.indexOf('function lifeBubble'));
 assert.match(fit,/if\(below&&shift<=0&&nav\?\.height&&foot\)\{/);
 // 별 상자가 아니라 별 그림 아래의 빈자리까지 보고 아래에 둘지 정한다. 위로 튀어 재료 칸을 가리지 않게 한다.
 assert.match(fit,/const tucked=nav\?\.height&&foot&&nav\.top>rest\.bottom&&/);
 assert.match(src,/function speechFoot\(star\)\{[^}]*\.dust-lift[^}]*getComputedStyle\(body\)\.scale/);
 // 숨 쉬는 순간의 크기가 아니라 쉬는 크기로 여유를 잰다.
 assert.match(fit,/const lift=Math\.min\(over,Math\.floor\(el\.offsetTop-foot\)-2\);/);
});
