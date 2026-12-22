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

test('UX 14-1 별 기록 요약은 0인 항목을 숨기고 성장 진행은 항상 보여 준다',()=>{
 const code=block('function sharedRecordSummary(','\nfunction sharedStoryEntrance');
 const run=(lang,read,[post,places,friends])=>{
  const ctx={state:{},tripCopy:(ko,en)=>lang==='en'?en:ko,
   sharedRecords:()=>[{entries:[]},{entries:[...Array(post)].map(()=>({kind:'postcard'})).concat([{kind:'memory'}])},{entries:Array(places).fill({})},{entries:Array(friends).fill({})}]};
  vm.runInNewContext(code,ctx);
  return ctx.sharedRecordSummary({readStories:Array(read).fill('x')});
 };
 assert.equal(run('ko',0,[0,0,0]),'성장 0/5');
 assert.equal(run('ko',2,[1,0,3]),'성장 2/5 · 엽서 1 · 친구 3');
 assert.equal(run('en',5,[0,4,0]),'Growth: 5/5 · Places: 4');
});

test('UX 14-1 작은 상점 맨 위의 보유 재화 카드는 상단 바와 겹치므로 그리지 않는다',()=>{
 const shop=block('function renderShop(){','\nfunction ');
 assert.doesNotMatch(shop,/shop-balance|shop-currency/);
 assert.match(shop,/shopGalaxyCard\(room,next\)/);
});

test('QA-023 안내 말풍선은 커서가 실제로 움직일 때만 띄워 창을 닫은 직후 저절로 뜨지 않는다',()=>{
 assert.match(src,/addEventListener\('pointermove',e=>\{\n const target=e\.target\.closest\?\.\('\[data-tooltip\]'\);/);
 assert.doesNotMatch(src,/addEventListener\('pointerover',e=>\{\n const target=e\.target\.closest\?\.\('\[data-tooltip\]'\)/);
});
