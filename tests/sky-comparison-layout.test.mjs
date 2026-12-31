import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = name => readFileSync(new URL('../web/'+name,import.meta.url),'utf8');
test('daily Seoul and optional sky comparison use separate sections and preserve observation actions',()=>{
 const source=read('dust.mjs'),style=read('monthly-sky.css');
 assert.match(source,/<section class="sky-day-comparison"[^\n]*\n <div class="sky-day-summary" data-card-layout="action">/);
 assert.match(source,/<div class="sky-day-summary" id="otherSkyCard" data-card-layout="action">/);
 assert.match(source,/<details class="ui-disclosure sky-compare-toggle" data-story-section="sky-compare" data-disclosure="card" data-card-surface="card">[^]*?\$\{renderOtherSky\(day,now\)\}\n <\/details>/);
 assert.match(source,/data-other-sky="\$\{day\}"/);
 assert.doesNotMatch(style,/\.sky-compare-toggle\s*\{[^}]*border-block-start:/);
 assert.match(style,/\.sky-day-comparison\s*\{[^}]*background: var\(--color-surface-raised\)/s);
});
test('calendar distinguishes date-scoped actions from cross-date archive and refreshes after reading',()=>{
 const source=read('dust.mjs');
 assert.match(source,/day===now\?distantCalendarAction/);
 assert.match(source,/day===now\?calendarTripAction\(story,opened,complete\)/);
 assert.match(source,/data-month-read="\$\{story.id\}-\$\{next\}"/);
 assert.match(source,/art\(f,n,true\)/);
 assert.match(source,/sky-today-button" data-sky-day="\$\{now\}"/);
 assert.match(source,/collectionTab==='sky'\?skyCollection\(\)/);
 assert.match(source,/if\(skyView\)skyView\.outerHTML=renderSky\(\)/);
});

test('calendar displays a single date field and links to the collection',()=>{
 const source=read('dust.mjs'), calendar=source.slice(source.indexOf('function calendar(){'),source.indexOf('function skyPlanDateLabel('));
 assert.equal((calendar.match(/id="skyDate"/g)||[]).length,1);
 assert.doesNotMatch(calendar,/<details class="sky-date-picker"|monthly\.archive/);
 assert.match(calendar,/sky-day-summary[^]*sky-browse"[^]*id="skyDate"[^]*renderSkyPlanning\(\)[^]*skySelectedRecords[^]*data-sky-collection="stories"/);
 assert.doesNotMatch(source,/sky-plan-disclosure/);
 assert.match(source,/function skyShelfContent\(\)[\s\S]*?monthly\.archive\(state,today\(\),shelfPage\)/);
});

test('calendar detail links reuse one shared chevron and figure sizing excludes icons',()=>{
 const source=read('dust.mjs'), style=read('monthly-sky.css'), shared=read('galaxy-theme.css');
 const calendar=source.slice(source.indexOf('function skyProgress('),source.indexOf('function skyPlanDateLabel('));
 const links=[...calendar.matchAll(/<button class="text-button detail-link[^"]*"[^>]*>[\s\S]*?<\/button>/g)];
 assert.equal(links.length,2);
 assert.match(calendar,/card-footer-action" data-sky-collection/);
 for(const [link] of links)assert.doesNotMatch(link,/uiIcon\('next'\)|<svg/);
 assert.match(shared,/\.text-button\.detail-link::after/);
 assert.match(style,/\.sky-day-figure > svg\s*\{/);
 assert.doesNotMatch(style,/\.sky-day-figure svg\s*\{/);
 assert.match(style,/\.sky-day-figure \.detail-link\s*\{[^}]*word-break:keep-all/);
});

test('calendar uses shared reading notes and story counts retain accessible context',()=>{
 const source=read('dust.mjs');
 const calendar=source.slice(source.indexOf('function skyProgress('),source.indexOf('function skyPlanDateLabel('));
 assert.match(calendar,/observationNote\(otherSkyReason\(/);
 assert.match(calendar,/observationNote\(skyReason\(/);
 assert.doesNotMatch(calendar,/ui-disclosure sky-note/);
 assert.doesNotMatch(source,/skyPlanFilter|skyPlanWeekend/);
 assert.match(source,/skyPlan\(state,day,\{filter:'available'\}\)/);
 assert.match(calendar,/<details class="ui-disclosure sky-compare-toggle" data-story-section="sky-compare" data-disclosure="card" data-card-surface="card">/);
 assert.equal(calendar.slice(0,calendar.indexOf('function renderOtherSky')).match(/aria-label="\$\{label\}"/g).length,2);
 assert.match(calendar,/전체 이야기 진행 /);
});
test('explicit action size variants preserve shared colors and touch targets',()=>{
 const source=read('dust.mjs'), style=read('galaxy-theme.css'), tokens=read('color-tokens.css');
 assert.match(tokens,/--size-action-large: 3rem/);
 assert.match(style,/\.button\.action-large\s*\{[^}]*var\(--size-action-large\)/);
 assert.match(style,/\.button\.action-compact\s*\{[^}]*min-block-size: var\(--size-reading-target\)/);
 assert.match(source,/action-large" data-trip-start/);
 assert.match(source,/action-large" data-trip-collect/);
 assert.match(source,/action-compact" data-claim-wish/);
 assert.match(source,/function materialPurchase[^]*?action-compact" data-card-part="action" \$\{attr\}/);
 for(const hook of ['data-buy-material','data-trip-buy'])assert.ok(source.split('\n').some(line=>line.includes('materialPurchase(')&&line.includes(hook)));
 assert.match(source,/action-compact" data-take-out/);
});
test('repeated task and storage rows share surfaces with token spacing',()=>{
 const source=read('dust.mjs'), css=read('galaxy-theme.css');
 assert.match(source,/wishRow,taskRowGroup/);
 assert.match(source,/furnitureMissionRow,rows=>taskRowGroup\(rows,'group'\)/);
 assert.match(source,/taskRowGroup\(items\)/);
 assert.match(source,/storage-grid storage-row-group/);
 assert.match(css,/\.task-row-group\s*\{[^}]*gap: var\(--space-panel\)/);
 assert.match(css,/\.task-row-group > \.furniture-quest-card\.needs-review\s*\{[^}]*var\(--color-reward-surface\)/);
 assert.match(css,/\.storage-row-group > \.storage-card\s*\{[^}]*background: transparent/);
 assert.match(css,/\.shop-materials \.material-card\s*\{ row-gap: var\(--space-caption\)/);
});
test('comparison summary controls its own spacing and prioritizes action before notes and records',()=>{
 const source=read('dust.mjs'),css=read('monthly-sky.css');
 const calendar=source.slice(source.indexOf('function calendar(){'),source.indexOf('function skyPlanDateLabel('));
 assert.match(calendar,/\$\{action\}[^]*observationNote\(skyReason[^]*class="sky-day-record"/);
 assert.match(css,/\.sky-day-comparison > \.sky-day-summary\s*\{[^}]*gap: var\(--space-action\)/);
 assert.match(css,/\.sky-day-summary > :is\(h3,p,\.observation-note,\.button,\.text-button\)\s*\{\s*margin: 0/);
});

test("Records shows survey history and designs live in Collections",()=>{
 const source=read("dust.mjs");
 const discovery=source.slice(source.indexOf('  const rewards=(tripReady?body:'),source.indexOf(" modal('루미의 탐험 수첩'"));
 assert.match(discovery,/expeditionLog\(\)/);
 assert.doesNotMatch(discovery,/data-postcards|data-sky-collection|destinationCards|lumi-discovery-records|recordGroup\(history\)/);
 assert.match(source,/class="collection-designs"[\s\S]*?destinationCards\(journal\(state\)\)/);
});
