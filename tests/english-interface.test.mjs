import assert from 'node:assert/strict';
import test from 'node:test';
import {english} from '../web/english.mjs';
import {ROOM_CHAPTERS} from '../web/rooms.mjs';

test('English labels describe actions and completed states in the interface', () => {
  assert.equal(english('라이선스와 출처'), 'Licenses and credits');
  assert.equal(english('제작 완료'), 'Crafted');
  assert.equal(english('보관한 설치물 보기'), 'View stored furniture');
  assert.equal(english('이야기 다시 보기'), 'Read story again');
  assert.match(english('예: Lv.1 솔라 · 기본 20초마다 1 골드 → 최대 90회, 90 골드. 레벨·방·설치물에 따라 실제 수치가 달라져요. 기기 시간을 기준으로 계산해요.'), /1 gold every 20 seconds.+90 gold in 30 minutes/);
  for (const {reward} of ROOM_CHAPTERS) assert.doesNotMatch(english(reward), /[가-힣]/);
});

test('furniture effects name the trigger and use the right reward unit', () => {
  for (const count of [1, 2, 10]) {
    const unit = count === 1 ? 'sparkle' : 'sparkles';
    assert.equal(english('부탁 보상 반짝이 +' + count), '+' + count + ' ' + unit + ' for granting a wish');
    assert.equal(english('새 엽서 첫 수령 반짝이 +' + count), '+' + count + ' ' + unit + ' for a new postcard');
  }
});

test('a postcard retains a player nickname even if it is a word in the catalog', () => {
  assert.equal(english('반짝이에게서 온 엽서', ['반짝이']), 'A postcard from 반짝이');
  assert.equal(english('솔라에게서 온 엽서'), 'A postcard from Sola');
});

test('saved journal scenes and short companion statuses use their own sentence patterns', () => {
  assert.equal(english('유로파는 미세중력 온실 곁에서 새로 생긴 자리를 한참 살펴봤어요.'), 'Europa took a good look at the new spot beside the Microgravity Greenhouse.');
  assert.equal(english('솔라 곁에서 나란히 낮잠 중'), 'Napping beside Sola');
  assert.equal(english('서리 곁에서 그림자 놀이 중', ['서리']), 'Playing with shadows beside 서리');
  assert.notEqual(english('자리를 비운 동안'), english('네가 없는 동안에도'));
});

test('Moa solar flame origin and concise welcome guide are translated',()=>{
 for(const text of ['태양의 작은 불꽃에서 깨어난 요정이에요. 작은 상점에서 데려오면 골드를 한 번에 받아줘요.','는 바닥의 빛을 눌러 받아요. 별마다 하루에 기본 1개씩 생겨요.','태양의 작은 불꽃에서 깨어난 모아는 저마다 다른 때 도착한 빛을 따뜻하게 모아 한 장의 편지에 담았어요. “별들이 건넨 온기는 하나도 놓치지 않을게.”'])assert.doesNotMatch(english(text),/[가-힣]/);
});

test('gift memory titles, labels and bodies are translated in shared records',()=>{
 for(const text of ['처음 받은 선물','처음 나눈 작은 선물을 별이 간직하고 있어요.','좋아하는 재료를 발견한 날','별이 좋아하는 재료를 알게 된 작은 순간을 간직했어요.','선물의 추억'])assert.doesNotMatch(english(text),/[가-힣]/);
});
