import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {audit,compare} from '../scripts/design-audit.mjs';

const baseline = readFileSync(new URL('./fixtures/design-baseline.txt',import.meta.url),'utf8').trimEnd().split('\n');
test('디자인 가이드 등록, 토큰 정의와 신규 고정값 검사',()=>{
  const result=audit('.');
  const errors=compare(result,baseline);
  assert.equal(errors.length,0,errors.slice(0,30).join('\n'));
});
test('기존 선언을 다른 위치에 복제하거나 같은 곳에 추가해도 감지한다',()=>{
  const findings=['a','a','b'].map(key=>({key,loc:'test.css:1',rule:'색상'}));
  assert.equal(compare({findings,errors:[]},['a']).length,2);
});
