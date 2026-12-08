import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = name => readFileSync(new URL('../web/'+name,import.meta.url),'utf8');
test('daily Seoul and other sky share one surface and preserve observation actions',()=>{
 const source=read('dust.mjs'),style=read('monthly-sky.css');
 assert.match(source,/<section class="sky-day-comparison"[^\n]*\n <div class="sky-day-summary">/);
 assert.match(source,/<div class="sky-day-summary" id="otherSkyCard">/);
 assert.match(source,/\$\{renderOtherSky\(day,now\)\}\n <\/section>\n<\/section>/);
 assert.match(source,/data-other-sky="\$\{day\}"/);
 assert.match(style,/\.sky-day-summary \+ \.sky-day-summary\s*\{\s*border-block-start: 1px solid var\(--color-border-subtle\)/);
 assert.match(style,/\.sky-day-comparison\s*\{[^}]*background: var\(--color-surface-raised\)/s);
});
