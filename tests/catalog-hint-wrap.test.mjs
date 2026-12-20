import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// QA-012: 미발견 카드 단서가 한국어 어절 중간에서 줄바꿈되지 않아야 한다.
test('undiscovered catalog hints wrap between Korean words only',()=>{
  const css=readFileSync(new URL('../web/collection-layout.css',import.meta.url),'utf8');
  const rule=css.match(/#dustFilterResults \.dust-card\.undiscovered p \{([^}]*)\}/);
  assert.ok(rule,'미발견 카드 단서 규칙이 있어야 한다');
  assert.match(rule[1],/word-break:\s*keep-all/);
  assert.match(rule[1],/overflow-wrap:\s*break-word/);
  const html=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
  assert.match(html,/collection-layout\.css\?v=collection-spacing-10-hint-keepall-20261220/);
});
