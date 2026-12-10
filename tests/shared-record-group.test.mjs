import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {recordGroup,storyRow} from '../web/story-timeline.mjs';

test('record groups omit empty wrappers and preserve row actions and disclosure',()=>{
  assert.equal(recordGroup(['','']), '');
  const item=storyRow({title:'A < B',label:'3/5',action:'data-story="pisces"'});
  const disclosure=storyRow({title:'Note',label:'2026-12-09',disclosure:true,icon:'next'});
  const html=recordGroup([item,disclosure],'sky-archive-list');
  assert.match(html,/class="sky-archive-list record-list-group record-list-divided"/);
  assert.match(html,/A &lt; B/);
  assert.match(html,/data-story="pisces"/);
  assert.match(html,/<summary class="shared-record-row chapter-list-row/);
  assert.match(html,/data-icon="next"/);
  assert.match(recordGroup([item],'task-row-group','spaced'),/record-list-spaced/);
});
test('shared groups use flat row tokens and retain notebook interaction selectors',()=>{
  const css=readFileSync(new URL('../web/galaxy-theme.css',import.meta.url),'utf8');
  const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
  const sky=readFileSync(new URL('../web/monthly-sky-view.mjs',import.meta.url),'utf8');
  assert.match(css,/\.record-list-divided > \.chapter-list-row,\s*[^{}]+\{[^}]+border-radius: var\(--radius-flat\)/);
  assert.match(css,/\.record-list-divided > \* \+ \* \{ border-block-start: 1px solid var\(--color-border-subtle\)/);
  assert.match(source,/data-note-name=/);
  assert.match(source,/data-missing="seoul"/);
  assert.match(source,/recordGroup\(rows,'sky-notes-group'\)/);
  assert.match(sky,/recordGroup\(all.map\(row\),'sky-archive-list'\)/);
});

test('QA disclosure and priority flows retain actions and limit initial missing list',async()=>{
 const {disclosureSummary}=await import('../web/story-timeline.mjs');
 assert.match(disclosureSummary('A < B','3/5'), /<summary class="ui-disclosure-summary">.*A &lt; B.*3\/5.*data-icon="next"/);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const css=readFileSync(new URL('../web/mobile-dialog.css',import.meta.url),'utf8');
 assert.match(source,/renderObservingNotebook\(\)\}\$\{monthly.archive\(state,today\(\)\)\}\$\{renderMissingSky\(\)/);
 assert.match(source,/rows.slice\(0,5\)/);
 assert.match(source,/rows.slice\(5\)/);
 assert.match(source,/name="sky-missing-region"/);
 const departure=source.slice(source.indexOf('function departureOptions'),source.indexOf('function openTrips'));
 assert.ok(departure.indexOf('trip-destination-summary')<departure.indexOf('data-trip-start'));
 assert.ok(departure.indexOf('data-trip-plan="random"')<departure.indexOf('data-trip-start'));
 assert.match(source,/<section class="shelf-growth">[^\n]*\$\{upgradeButton\}/);
 assert.match(source,/<section class="shelf-ornament">[^\n]*\$\{button\}/);
 assert.match(css,/@media \(min-width: 768px\)[\s\S]*data-presentation="page"[\s\S]*height: min\(700px, 100%\)/);
});

test('Nari shelter next action precedes mission checklist and furniture rows share compact tokens',()=>{
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const content=source.slice(source.indexOf('function missionProgress()'),source.indexOf('function greetReturningStar'));
 assert.match(content,/data-room-memory/);
 assert.match(content,/<\/button>\$\{nextAction\}\s*<div class="memory-conditions"/);
 assert.match(content,/role="listitem"/);
 assert.match(content,/memory\.canRead/);
 const css=readFileSync(new URL('../web/galaxy-theme.css',import.meta.url),'utf8');
 assert.match(css,/\.furniture-quest-card \+ \.furniture-quest-card \{ border-block-start: 1px solid var\(--color-border-subtle\)/);
});

test('Nari furniture requirements are accessible without a persistent tab',()=>{
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(source,/const keys=\['today','growth','progress'\]/);
 assert.match(source,/return openFurnitureQuest\(focusSection.split/);
 assert.match(source,/function openFurnitureMissions[\s\S]*?data-quest-guide="today"/);
 const detail=source.slice(source.indexOf("function openFurnitureQuest("),source.indexOf("function furnitureMissionRow("));
 assert.match(detail,/furnitureQuest\(state,id\)/);
 assert.match(detail,/storyModal\(/);
 assert.match(detail,/ready\?[\s\S]*?data-claim-furniture/);
 assert.doesNotMatch(detail,/scrollIntoView|furnitureMissions\(/);
 assert.match(source,/nari-furniture-link[\s\S]*?data-quest-guide="furniture"/);
 assert.match(source,/function todayRewards[\s\S]*?data-claim-furniture/);
});

test('notification rows retain receipt and action markup with escaped metadata',async()=>{
 const {notificationRow}=await import('../web/story-timeline.mjs');
 const html=notificationRow({title:'A < B',time:'4:10',label:'offline & story',art:'<svg/>',body:'<p>Story</p>',receipt:'<small>+3</small>',actions:'<button>Read</button>'});
 assert.match(html,/A &lt; B/);
 assert.match(html,/offline &amp; story/);
 assert.match(html,/<p>Story<\/p>[\s\S]*?<small>\+3<\/small><button>Read<\/button>/);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(source,/recordGroup\(items.map\(journalEntry\),'life-timeline notification-group'\)/);
 assert.match(source,/notificationRow\(\{title,time:/);
});

test('offline notification fallback has a dedicated quiet Z icon, preserving character art and other book icons',async()=>{
 const {uiIcon}=await import('../web/ui-icons.mjs');
 assert.match(uiIcon('away'),/data-icon="away"/);
 assert.match(uiIcon('away'),/stroke="var\(--color-tertiary\)"/);
 assert.match(uiIcon('away'),/transform="translate\(5\.4 5\.4\) scale\(\.55\)"/);
 assert.doesNotMatch(uiIcon('away'),/data-motion|animate/);
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(source,/stars\.slice\(0,3\)\.map\(d=>speciesPortrait\(d\.id\)\)\.join\(''\)\|\|uiIcon\(entry\.kind==='offline'\?'away':'story'\)/);
 const html=readFileSync(new URL('../web/index.html',import.meta.url),'utf8');
 assert.match(html,/data-life-book[^>]*>[\s\S]*?data-ui-icon="journal"/);
});
