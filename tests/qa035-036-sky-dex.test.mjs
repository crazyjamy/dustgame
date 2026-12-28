// QA-035 / QA-036 (2026-12-26): the sky plan "more" buttons had no size role (43px tall), and the
// second dex heading lost its section gap to the shared collection title margin.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=f=>readFileSync(new URL('../web/'+f,import.meta.url),'utf8');
test('QA-035: the sky plan "more" buttons use the large action role',()=>{
 const tags=[...read('dust.mjs').matchAll(/<button[^>]*data-sky-more=[^>]*>/g)].map(m=>m[0]);
 assert.ok(tags.length);
 for(const t of tags)assert.match(t,/class="button secondary full action-large"/);
});
test('QA-036: 도감은 구역 제목 없이 한 격자만 써서 제목 간격 문제가 생기지 않는다(T-23)',()=>{
 assert.doesNotMatch(read('dust.mjs')+read('collection-layout.css'),/dust-grid-heading|dust-tile-grid/);
});
