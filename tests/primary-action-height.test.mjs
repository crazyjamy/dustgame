import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// QA-013: 화면의 주요 행동인 두 버튼은 큰 행동 크기(48px)를 쓴다.
test('stored-star return and final observation buttons use the large action size',()=>{
  const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
  assert.match(source,/<button class="button primary action-large" data-open-storage>\$\{uiIcon\('storage'\)\}보관함에서 꺼내기/);
  assert.match(source,/<button class="button primary full action-large" \$\{completed\?'data-farewell-confirm':'data-final-confirm'\}/);
  const tokens=readFileSync(new URL('../web/color-tokens.css',import.meta.url),'utf8');
  assert.match(tokens,/--size-action-large:\s*3rem/);
  const theme=readFileSync(new URL('../web/galaxy-theme.css',import.meta.url),'utf8');
  assert.match(theme,/:is\(#main,#modal,#skyMerge\) \.button\.action-large \{\s*min-block-size: var\(--size-action-large\)/);
});
