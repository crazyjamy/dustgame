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
  assert.equal(english('솔라는 다른 솔라 곁에서 나란히 잠을 잤어요.'), 'Sola napped beside another Sola.');
  assert.notEqual(english('자리를 비운 동안'), english('네가 없는 동안에도'));
});

test('Moa solar flame origin and concise welcome guide are translated',()=>{
 for(const text of ['태양의 작은 불꽃에서 깨어난 요정이에요. 작은 상점에서 데려오면 골드를 한 번에 받아줘요.','는 바닥의 빛을 눌러 받아요. 별마다 하루에 기본 1개씩 생겨요.','태양의 작은 불꽃에서 깨어난 모아는 저마다 다른 때 도착한 빛을 따뜻하게 모아 한 장의 편지에 담았어요. “별들이 건넨 온기는 하나도 놓치지 않을게.”'])assert.doesNotMatch(english(text),/[가-힣]/);
});

test('gift memory titles, labels and bodies are translated in shared records',()=>{
 for(const text of ['처음 받은 선물','처음 나눈 작은 선물을 별이 간직하고 있어요.','좋아하는 재료를 발견한 날','별이 좋아하는 재료를 알게 된 작은 순간을 간직했어요.','선물의 추억'])assert.doesNotMatch(english(text),/[가-힣]/);
});

test('save protection and growth guide are complete sentences, not fragment translations',()=>{
 const copy=[
 ['업데이트 전 원본 기록 내보내기','Export pre-update save'],
 ['업데이트 전 기록은 별도로 한 번 보관했어요. 현재 기록은 기록 내보내기로 보관해 주세요.','Your pre-update save is preserved separately. Use Export save to keep your current progress.'],
 ['업데이트 전 백업을 저장하지 못해 자동 저장을 멈췄어요. 원본을 내보내고 저장 공간을 확인한 뒤 새로고침해 주세요.','The pre-update backup could not be saved. Auto-save is paused. Export the original, free storage space and reload.'],
 ['업데이트 전 백업을 저장하지 못했어요. 원본은 그대로 있어요. 원본을 내보내고 저장 공간을 확보한 뒤 새로고침해 주세요.','The pre-update backup could not be saved. Your original is intact. Export it, free storage space and reload.'],
 ['게임 사용법 · 처음 안내','Welcome guide'],
 ['Lv.2~6에서 이야기가 한 편씩 열려요.','One story chapter unlocks at each level from Lv.2 to Lv.6.'],
 ['성장 완료 관측 이후 남은 같은 종류의 별은 쓰다듬기나 탐험으로도 성장해요.','After a species completes its final observation, its remaining stars can grow through petting or expeditions.']
 ];
 for(const [ko,en] of copy)assert.equal(english(ko),en);
});

test('live language toggle restores the same Korean source, including an English-first settings render',async()=>{
 const {applyLanguage}=await import('../web/language.mjs');
 const ko='업데이트 전 원본 기록 내보내기',paragraph='업데이트 전 기록은 별도로 한 번 보관했어요. 현재 기록은 기록 내보내기로 보관해 주세요.';
 const text=data=>({nodeType:3,data});
 const a=text(ko),b=text(paragraph);
 const root={nodeType:1,lang:'ko',matches:()=>false,closest:()=>null,hasAttribute:()=>false,childNodes:[a,b]};
 const old={Node:globalThis.Node,document:globalThis.document,MutationObserver:globalThis.MutationObserver};
 let observe;
 globalThis.Node={TEXT_NODE:3,ELEMENT_NODE:1};
 globalThis.document={documentElement:root};
 globalThis.MutationObserver=class{constructor(fn){observe=fn;}observe(){}disconnect(){}};
 try{
  applyLanguage('en'); assert.equal(a.data,'Export pre-update save'); assert.match(b.data,/Your pre-update save/);
  const c=text(ko);c.parentElement={closest:()=>null};root.childNodes.push(c);
  observe([{target:root,type:'childList',addedNodes:[c]}]);
  assert.equal(c.data,'Export pre-update save');
  applyLanguage('ko');assert.equal(a.data,ko);assert.equal(b.data,paragraph);assert.equal(c.data,ko);
  applyLanguage('en');assert.equal(c.data,'Export pre-update save');applyLanguage('ko');
 }finally{Object.assign(globalThis,old);}
});

test('catalog card counts use singular for one star and plural for other counts', () => {
  assert.equal(english('0마리'), '0 stars');
  assert.equal(english('1마리'), '1 star');
  assert.equal(english('2마리'), '2 stars');
  assert.equal(english('11마리'), '11 stars');
  assert.equal(english('/ 1마리'), '/ 1 star');
});

test('quoted star speech is translated as the whole line, not word by word',async()=>{
 const {firstGreeting}=await import('../web/dust-character.mjs');
 const {DUSTS}=await import('../web/dust-data.mjs');
 for(const star of DUSTS){
  const line=firstGreeting(star),translated=english(line);
  assert.equal(english('“'+line+'”'),'“'+translated.replace(/^“|”$/g,'')+'”',star.id);
  assert.doesNotMatch(english('“'+line+'”'),/[가-힣]/,star.id);
 }
 assert.equal(english('“안녕! 창 너머 볼 거면 이쪽으로 와. 방금 닦았어.”'),'“Hello! Come over here to look out the window. I just polished it.”');
 assert.equal(english('“안녕, 나 솔라야. 네 옆에 앉아도 돼?”'),'“Hi, I’m Sola. Can I sit next to you?”');
});

test('storage tab, growth goal and gold guide copy read from the current source translate fully',async()=>{
 const {readFileSync}=await import('node:fs');
 const game=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const goals=readFileSync(new URL('../web/progression.mjs',import.meta.url),'utf8');
 const collect=game.match(/<b>받는 방법<\/b>([^<]+)/)[1];
 const expand=game.match(/한 단계씩 확장해요[^<]+/)[0];
 const growth=goals.slice(goals.indexOf("let description='기록한"),goals.lastIndexOf("title:species.name+' · 성장 이어가기'"));
 const lines=[...growth.matchAll(/'([^']*[가-힣][^']*)'/g)].map(m=>m[1]).filter(text=>!text.startsWith(' · '));
 assert.ok(lines.length>=10);
 for(const text of ['쉬고 있는 별','솔라 · 성장 이어가기',collect,expand,...lines])assert.doesNotMatch(english(text),/[가-힣]/,text);
 assert.equal(english('쉬고 있는 별'),'Resting stars');
 assert.equal(english('솔라 · 성장 이어가기'),'Sola · Keep growing');
 assert.match(english(collect),/scheduled return time.+25% more until galaxy Lv\.99.+up to 20 sparkles/);
});

test('English text beside a bold word keeps a space where Korean attaches a particle',async()=>{
 const {applyLanguage}=await import('../web/language.mjs');
 const text=data=>({nodeType:3,data});
 const element=(textContent,child)=>({nodeType:1,textContent,matches:()=>false,closest:()=>null,hasAttribute:()=>false,childNodes:[child]});
 const lead=text('별별 30분에 해당하는 '),boldText=text('완성된 생산 횟수'),bold=element('완성된 생산 횟수',boldText),tail=text('까지만 쌓이며, 한도에 도달하면 받을 때까지 쉬어요. 한도에 못 찼다면 받기 전의 미완성 시간은 이어져요.');
 const nodes=[lead,bold,tail];
 nodes.forEach((node,i)=>{node.previousSibling=nodes[i-1]||null;node.nextSibling=nodes[i+1]||null;});
 const paragraph={nodeType:1,matches:()=>false,closest:()=>null,hasAttribute:()=>false,childNodes:nodes};
 const root={nodeType:1,matches:()=>false,closest:()=>null,hasAttribute:()=>false,childNodes:[paragraph]};
 const old={Node:globalThis.Node,document:globalThis.document,MutationObserver:globalThis.MutationObserver};
 globalThis.Node={TEXT_NODE:3,ELEMENT_NODE:1};
 globalThis.document={documentElement:root};
 globalThis.MutationObserver=class{observe(){}disconnect(){}};
 try{
  // The bold element reports its translated text once its child is visited.
  Object.defineProperty(bold,'textContent',{get:()=>boldText.data});
  applyLanguage('en');
  assert.equal(boldText.data,'completed production cycles');
  assert.match(tail.data,/^ before resting\./);
  assert.doesNotMatch(lead.data+boldText.data+tail.data,/cyclesbefore/);
  applyLanguage('ko');
  assert.equal(tail.data,'까지만 쌓이며, 한도에 도달하면 받을 때까지 쉬어요. 한도에 못 찼다면 받기 전의 미완성 시간은 이어져요.');
 }finally{Object.assign(globalThis,old);}
});

test('starlit window name is fully English (QA-020)', () => {
  assert.equal(english('별빛 창가'), 'Starlit window');
});
