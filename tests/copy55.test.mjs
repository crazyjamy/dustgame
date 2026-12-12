import {test} from 'node:test';
import assert from 'node:assert/strict';
import {english} from '../web/english.mjs';

test('Nari, expansion and furniture use the correct sparkle count',()=>{
 for(const n of [0,1,2,10]){
  const unit=n===1?'sparkle':'sparkles';
  assert.equal(english(`반짝이 ${n}개를 더 모으면 돼요.`),`Collect ${n} more ${unit}.`);
  assert.equal(english(`반짝이 ${n}개 부족`),`Need ${n} more ${unit}`);
  for(const effect of ['별마다 하루 첫 교감','희귀 별마다 하루 첫 교감','은하계 생산 5분마다']){
   assert.ok(english(`${effect} 반짝이 +${n}`).split(' every')[0].endsWith(`+${n} ${unit}`));
  }
 }
});
test('guide distinguishes both launch actions and identifies the discounted material',()=>{
 const directions=english('‘랜덤 탐험’을 고른 뒤 ‘탐험 보내기’를 눌러요. 목적지를 직접 골랐다면 ‘탐험 시작’을 눌러요.');
 assert.match(directions,/Send .* exploring.*Set out for/);
 const costs=english('확정 조합은 그룹 1개 + 희귀도 1개 + 정수 3 / 5 / 8개를 사용해요. 전부 상점에서 산다면 반짝이 보통 25 · 특별 38 · 희귀 56개예요. 궤도 실험실을 놓으면 희귀도 재료 할인이 위 가격에 반영돼요. 모험으로도 재료를 모을 수 있고, 랜덤 탄생은 계속 무료예요.');
 assert.match(costs,/25.*38.*56.*Orbital Lab.*rarity materials/);
});
