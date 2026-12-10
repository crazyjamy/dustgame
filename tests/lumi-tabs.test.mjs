import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const css=readFileSync(new URL('../web/galaxy-theme.css',import.meta.url),'utf8');
test('Lumi has two tabs, with calendar retained as an exploration subpage',()=>{
 const tabs=src.match(/const tabs=\[\['trip'[^\n]+/)[0];
 assert.match(tabs,/Discover & rewards/);
 assert.doesNotMatch(tabs,/\['sky',/);
 assert.match(src,/function lumiTodayCard\(\)[\s\S]*?data-trip-tab="sky"/);
 assert.match(css,/\.trip-book nav \{ display:grid; grid-template-columns:repeat\(2,/);
});
test('return rewards are routed to discovery and legacy records remain accessible',()=>{
 assert.match(src,/openAdventures\(\)\{openTrips\(pendingReturns\(state\)\?'discover'/);
 assert.match(src,/legacyTravelers\(state.adventures.filter\(q=>q.end<=now\)\)/);
 assert.match(src,/if\(tripReady\)body=.*data-trip-tab="discover"/);
 assert.match(src,/state.deskArchive.records.length\?[^\n]*data-desk-history/);
});
