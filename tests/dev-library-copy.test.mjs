import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

// QA-004: 월간 순차 해금은 12-08에 폐지됐다. 화면에 나오는 문구(tripCopy)에 '월간'과 'monthly'가 남지 않아야 한다.
test('visible copy no longer mentions the retired monthly schedule',()=>{
  const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
  const copies=[...source.matchAll(/tripCopy\('([^']*)','([^']*)'\)/g)];
  assert.ok(copies.length>100);
  const stale=copies.filter(([,ko,en])=>ko.includes('월간')||/monthly/i.test(en)).map(([text])=>text);
  assert.deepEqual(stale,[]);
  assert.match(source,/tripCopy\('별자리 원고 읽기','Read constellation story'\)/);
});
