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

test('토스트 폭도 글 길이에 맞추고 모바일에서 화면 폭으로 늘리지 않는다',()=>{
 assert.match(read('dust.mjs'),/\$\('#toastMessage'\)\.textContent=message;\s*fitToast\(\);\s*toastCard\.classList\.add\('show'\);/);
 assert.doesNotMatch(read('galaxy-theme.css'),/#toast \{\s*inset-inline: 12px;[^}]*inline-size: auto/);
});
