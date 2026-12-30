import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../web/'+n,import.meta.url),'utf8');
test('전체 화면 창은 이름과 상관없이 한 가지 바탕을 쓴다',()=>{
 const css=read('card-surfaces.css');
 assert.match(css,/#modal\[data-presentation="page"\] > \.modal-card \{ background: var\(--color-surface-panel\); \}/);
 assert.match(css,/\[data-section-title\] \{[^}]*font-weight: var\(--type-weight-bold\)/);
});
test('카드 아래 링크와 이동 링크는 같은 모양(detail-link)을 쓴다',()=>{
 const src=read('dust.mjs');
 for(const [,c] of src.matchAll(/class="([^"]*\b(?:card-footer-action|distant-more)\b[^"]*)"/g))assert.match(c,/\bdetail-link\b/,c);
 assert.doesNotMatch(read('star-detail.css'),/card-footer-action::after\s*\{\s*content:\s*none/);
});
