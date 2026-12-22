import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const block=(from,to)=>src.slice(src.indexOf(from),src.indexOf(to,src.indexOf(from)));

test('QA-024 상단 골드·반짝이는 모두 walletCount로 자릿수 구분해 표시한다',()=>{
 assert.doesNotMatch(src,/\$\('#(gold|sparkles)'\)\.textContent=state\.(gold|sparkles)\b/);
 const uses=src.match(/\$\('#(gold|sparkles)'\)\.textContent=walletCount\(state\.(gold|sparkles)\)/g)||[];
 assert.ok(uses.length>=9,'갱신 위치 '+uses.length);
 const ctx={userPrefs:{language:'ko'}};
 vm.runInNewContext(block('function walletCount(','\n'),ctx);
 assert.equal(ctx.walletCount(200000),'200,000');
 ctx.userPrefs.language='en';
 assert.equal(ctx.walletCount(1234567),'1,234,567');
});

test('QA-023 안내 말풍선은 커서가 실제로 움직일 때만 띄워 창을 닫은 직후 저절로 뜨지 않는다',()=>{
 assert.match(src,/addEventListener\('pointermove',e=>\{\n const target=e\.target\.closest\?\.\('\[data-tooltip\]'\);/);
 assert.doesNotMatch(src,/addEventListener\('pointerover',e=>\{\n const target=e\.target\.closest\?\.\('\[data-tooltip\]'\)/);
});
