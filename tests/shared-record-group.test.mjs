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
