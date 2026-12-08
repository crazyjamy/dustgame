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
test('calendar distinguishes date-scoped actions from cross-date archive and refreshes after reading',()=>{
 const source=read('dust.mjs');
 assert.match(source,/day===now\?distantCalendarAction/);
 assert.match(source,/day===now && .*calendarTripAction\(\)/);
 assert.match(source,/day!==now\?\x60<button[^>]*data-sky-day/);
 assert.match(source,/\$\{calendar\(\)\}\$\{calendarLead\(now\)\}[\s\S]*?monthly\.archive\(state,now\)/);
 assert.match(source,/if\(skyView\)skyView\.outerHTML=renderSky\(\)/);
});
