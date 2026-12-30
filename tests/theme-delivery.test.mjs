import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../web/'+n,import.meta.url),'utf8');
test('theme delivery splits the canonical stylesheet without changing cascade or losing any rules',()=>{
 const html=read('index.html');
 const names=[...html.matchAll(/href="(galaxy-theme-\d+\.css)\?v=shared56-final(?:-story-hover-20261212|-card-scale-20261213|-mature-note-20261218)?-weight-20261218(?:-sky70)?-nav72(?:-qa029|-nari78)?(?:-w700p88)?(?:-room61)?(?:-qa103)?(?:-toast111)?(?:-focus131)?(?:-ios133)?(?:-p\d+)?"/g)].map(x=>x[1]);
 assert.match(html,/galaxy-theme-3\.css\?v=[^"]+-sky70-nav72-w700p88(?:-focus131)?(?:-ios133)?"/);
 assert.ok(names.length>=3);
 const parts=names.map(read);
 assert.equal(parts.join(''),read('galaxy-theme.css'));
 assert.ok(parts.every(p=>Buffer.byteLength(p)<100000));
 assert.ok(names.every((n,i)=>n==='galaxy-theme-'+(i+1)+'.css'));
 assert.ok(html.indexOf(names[0])>html.indexOf('dust-growth.css'));
 assert.ok(html.indexOf(names.at(-1))<html.indexOf('monthly-sky.css'));
 assert.doesNotMatch(html,/href="galaxy-theme\.css\?/);
 assert.match(parts.join(''),/\.shared-record-row > \.ui-icon \{[^}]*width: 16px; height: 16px/);
});

test('collection layout does not invalidate the whole room when fairy SVG children change',()=>{
 // Chrome can share :has() invalidation sets across unrelated rules. A universal
 // child or unqualified :first-child below these selectors includes every star.
 const theme=read('galaxy-theme.css');
 assert.doesNotMatch(theme,/\.collection-target:not\(:has\([^{}]*?\)\)\s*>\s*\*/);
 assert.doesNotMatch(theme,/#main:has\(\.collection-clue,[^{}]*?\)\s*>\s*:first-child/);
 assert.match(theme,/\.collection-clue \.target-actions \{ grid-column: 1 \/ -1; \}/);
 assert.match(read('index.html'),/galaxy-theme-1\.css\?v=[^"]+-room61(?:-toast111)?(?:-focus131)?(?:-ios133)?"/);
});
