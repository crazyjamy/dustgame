// 2026-12-28 design QA: QA-032 (reopened, nickname submit had no size role), QA-037 (English pickup
// owner labels were Korean because ::after reads data-owner untranslated), QA-038 (furniture card
// split words at 320px and truncated its name), QA-039 (nickname text action 26px), QA-040 (furniture
// story icon 40px wide).
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../web/'+f,import.meta.url),'utf8');
test('QA-032: the nickname submit button uses the large action role',()=>{
 assert.match(read('dust.mjs'),/<button class="button primary full action-large" type="submit">이 이름으로 부르기<\/button>/);
});
test('QA-037: pickup owners remain accessible without visible name tags',()=>{
 const src=read('dust.mjs');
 assert.doesNotMatch(src,/dataset\.owner/);
 assert.doesNotMatch(read('live-star-motion.css'),/attr\(data-owner\)/);
 assert.ok(src.includes("dustName(d)+' · Collect '+amount+' gold'"));
 assert.ok(src.includes("name+' · Collect sparkles +'"));
});
test('QA-038: furniture card names wrap and action labels never split a word',()=>{
 const css=read('galaxy-theme-4.css');
 assert.match(css,/#main #furnitureActions \.compact-name h2 \{max-width:none;white-space:normal;[^}]*word-break:keep-all\}/);
 assert.match(css,/#main #furnitureActions \.furniture-upgrade-row > \.button \{overflow-wrap:normal;word-break:keep-all\}/);
 assert.match(css,/@media \(max-width: 359px\) \{\s*#main #furnitureActions \.furniture-upgrade-row \{grid-template-columns:minmax\(0,1fr\)\}/);
});
test('QA-039: the nickname reset text action keeps a 44px row and a related gap',()=>{
 assert.match(read('dust-growth.css'),/#modal #clearNickname\{min-height:var\(--size-reading-target\);margin-top:var\(--space-related\)\}/);
});
test('QA-040: icon actions in the popup card are at least 44px wide',()=>{
 assert.match(read('galaxy-theme-4.css'),/#main #dustPopup \.compact-actions button \{min-width:var\(--size-reading-target\)\}/);
});
