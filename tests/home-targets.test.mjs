import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = file => readFileSync(new URL('../web/'+file,import.meta.url),'utf8');
const css = read('dust-growth.css');
const html = read('index.html');

test('desktop home controls meet the common target and use only one currency label',()=>{
  const desktop=css.slice(css.lastIndexOf('@media (min-width: 701px)'));
  assert.match(desktop,/\.topbar :is\(\.brand, \.wallet > button\) \{[^}]*min-inline-size: var\(--size-reading-target\);[^}]*min-block-size: var\(--size-reading-target\)/);
  assert.match(desktop,/small\[data-short\]::after \{ content: none/);
  assert.match(html,/id="settings" aria-label="작은 기록과 설정"/);
});
test('journal and sparkle controls expose current values and the unread dot requires unread text',()=>{
  for(const [action,id] of [['data-life-book','lifeUnread'],['data-shop-materials','sparkles']]){
    const button=html.match(new RegExp('<button[^>]*'+action+'[^>]*>[\\s\\S]*?</button>'))[0];
    assert.ok(button.includes('aria-describedby="'+id+'"'));
    assert.ok(button.includes('id="'+id+'"'));
  }
  assert.match(css,/#lifeUnread:not\(:empty\) \{ display: block/);
  assert.match(css,/#lifeUnread:not\(:empty\) \{[^}]*background: var\(--color-reward\)/);
});
test('furniture expands only its hit area around the existing center',()=>{
  const hit=css.match(/button\.decor\[data-room-item\]::after \{([^}]+)\}/)[1];
  assert.match(hit,/translate: -50% -50%/);
  for(const axis of ['width','height'])assert.ok(hit.includes(axis+': max(100%, var(--size-reading-target))'));
});
test('on mobile the return toast clears the full Nari target and spacing while the room is open',()=>{
  const mobile=css.slice(css.indexOf('@media (max-width: 700px)'));
  assert.match(mobile,/:root\.room-open,\s*\.room-playfield\s*\{[^}]*--quest-guide-height:/);
  // 좌우를 같은 폭으로 비워 가운데를 지키고, 긴 글은 버튼 줄 위로 올린다.
  assert.match(mobile,/:has\(#roomQuestGuide\) #toast\s*\{\s*max-inline-size: calc\(100% - 2 \* \(var\(--quest-guide-inset\) \+ var\(--quest-guide-height\) \+ var\(--space-related\)\)\)/);
  assert.match(mobile,/#toast\.long-message\s*\{[^}]*margin-block-end: var\(--toast-room-lift\)/);
  // 배치 중에는 짧은 글도 완료·미리보기 버튼 위에 둔다.
  assert.match(css,/:has\(\.placement-mode\):has\(#main\) #toast\s*\{[^}]*margin-block-end: var\(--toast-room-lift\)/);
});
