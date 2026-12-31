import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read = name => readFileSync(new URL('../web/'+name,import.meta.url),'utf8');
test('shared stories clip scroll paint inside the common body and keep group headers in normal flow',()=>{
 const css=read('notebook-layout.css'), source=read('dust.mjs');
 assert.match(css, /:is\(\.shared-story-dialog, \.shared-record-reader\) > \.modal-body \{[^}]*position: relative;[^}]*contain: paint;[^}]*overflow-y: auto;[^}]*min-block-size: 0;/s);
 assert.match(css, /:is\(\.shared-book-profile, \.shared-record-section > header\) \{[^}]*position: static;[^}]*z-index: auto;/s);
 assert.match(css,/\.shared-record-sections\.section-enter \{\s*animation: none;/);
 assert.match(source,/function travelBook\(i\)[\s\S]*?classList\.add\('shared-story-dialog'\)/);
 assert.match(source,/function travelEntry\(i,key\)[\s\S]*?classList\.add\('shared-record-reader'\)/);
});
test('shared story profile furniture and star art use the same responsive footprint',()=>{
 const css=read('notebook-layout.css');
 assert.match(css, /\.shared-book-profile > :is\(\.dust-art, \.furniture-art\) \{[^}]*width: 64px;[^}]*height: 64px;/s);
 assert.match(css, /@media \(max-width: 600px\) \{\s*#modal \.shared-story-dialog \.shared-book-profile > :is\(\.dust-art, \.furniture-art\) \{[^}]*width: 52px;[^}]*height: 52px;/s);
 assert.match(read('index.html'), /notebook-layout\.css\?v=shared-story-scroll-1/);
});

test('story list headings use the section role and empty hints share the first row inset',()=>{
 const source=read('dust.mjs'), css=read('notebook-layout.css');
 const personal=source.slice(source.indexOf('function sharedStoryBook('),source.indexOf('function readGrowthStory('));
 assert.doesNotMatch(personal,/sharedRecordSummary|first-meeting|growth-timeline/);
 assert.match(personal,/displayCopy\(star.story\)/);
 assert.match(source,/data-section-title id="record-heading-\$\{id\}"/);
 assert.match(css,/\.shared-record-section > header \{[^}]*flex-wrap: wrap;[^}]*margin-block-end: var\(--space-related\)/);
 assert.match(css,/\.shared-record-section > :is\(\.shared-record-empty, \.help-text\) \{\s*margin: 0;\s*padding: 0;/);
});
