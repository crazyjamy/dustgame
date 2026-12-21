import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../web/'+n,import.meta.url),'utf8');

test('QA-016 별 이름은 배지에 밀려 사라지지 않고, 배지는 줄의 절반까지만 차지한다',()=>{
 const css=read('star-detail.css');
 assert.match(css,/:is\(#modal \.star-detail, #dustPopup\) \.star-identity \.compact-name > b \{ max-inline-size: 50%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; \}/);
 // star-detail.css는 배지를 줄지 않게 하던 galaxy-theme 규칙보다 뒤에 불러야 한다.
 const html=read('index.html');
 assert.ok(html.indexOf('star-detail.css?v=')>html.indexOf('galaxy-theme-4.css'));
 assert.match(html,/star-detail\.css\?v=[^"]*qa016-name/);
});

test('QA-015 재개: 창가 바로 옆의 별 말풍선은 방 가장자리 쪽으로 밀어 창가 앞에서 끝낸다',()=>{
 const src=read('dust.mjs');
 const fit=src.slice(src.indexOf('function fitRoomSpeech'),src.indexOf('function lifeBubble'));
 assert.match(fit,/if\(fit>=SPEECH_MIN_WIDTH\)\{width=fit\+'px';/);
 assert.match(fit,/const space=Math\.floor\(toLeft\?portal\.left-SPEECH_GAP-\(room\.left\+edge\):room\.right-edge-portal\.right-SPEECH_GAP\);/);
 assert.match(fit,/if\(slid>=SPEECH_MIN_WIDTH\)\{const start=toLeft\?portal\.left-SPEECH_GAP-slid:portal\.right\+SPEECH_GAP;/);
});
