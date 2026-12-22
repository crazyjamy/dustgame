import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pickupSpot,PICKUP_SPOTS} from '../web/star-directory.mjs';

// QA-022: 밀집 공간의 공유 골드·반짝이 수령 버튼이 태양풍 감지기 기본 자리를 덮어,
// 감지기 가운데를 누르면 골드를 받았다. 수령 자리는 다른 조작 대상과 겹치지 않는 후보로 옮긴다.
const room={left:0,top:0,right:320,bottom:500,width:320,height:500};
const rect=(left,top,w,h)=>({left,top,right:left+w,bottom:top+h,width:w,height:h});
const targets=([x,y],size=48,step=32,gap=6)=>{
  const cx=room.left+room.width*x/100,cy=room.top+room.height*y/100,half=size/2;
  return [-step,step].map(dx=>rect(cx+dx-half-gap,cy-half-gap,size+gap*2,size+gap*2));
};
const hits=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;

test('with nothing in the way the pickups keep the original spot',()=>{
  assert.deepEqual(pickupSpot(room,[]),PICKUP_SPOTS[0]);
  assert.deepEqual(PICKUP_SPOTS[0],[50,38]);
});

test('the solar wind detector at its default sky spot no longer sits under the gold pickup',()=>{
  // 320×568 측정값과 같은 관계: 감지기(39×62)가 금색 버튼 자리(50% − 32px, 38%) 바로 위에 있다.
  const detector=rect(121,190-31+10,39,62);
  assert.ok(targets(PICKUP_SPOTS[0]).some(t=>hits(t,detector)),'수정 전 자리는 감지기와 겹친다');
  const spot=pickupSpot(room,[detector]);
  assert.notDeepEqual(spot,PICKUP_SPOTS[0]);
  for(const t of targets(spot))assert.ok(!hits(t,detector),`${spot} 자리는 감지기와 떨어져야 한다`);
});

test('every other blocker is avoided too, and the least-overlap spot is used when none is clear',()=>{
  const window=rect(232,186,61,59),glow=rect(130,240,60,60);
  const spot=pickupSpot(room,[window,glow]);
  for(const t of targets(spot))for(const b of [window,glow])assert.ok(!hits(t,b));
  const everywhere=rect(0,0,320,500),small=rect(150,180,20,20);
  assert.deepEqual(pickupSpot(room,[everywhere]),PICKUP_SPOTS[0]);
  const least=pickupSpot(room,[small,rect(0,0,320,90)]);
  for(const t of targets(least))assert.ok(!hits(t,small));
});

test('a spot whose targets would leave the room is never chosen',()=>{
  const narrow={left:0,top:0,right:120,bottom:500,width:120,height:500};
  const [x]=pickupSpot(narrow,[rect(0,0,120,300)]);
  const cx=narrow.width*x/100;
  assert.ok(cx-32-24>=0&&cx+32+24<=narrow.width);
});

test('the room places both pickups from the chosen spot after each render',()=>{
  const css=readFileSync(new URL('../web/live-star-motion.css',import.meta.url),'utf8');
  assert.match(css,/#dailySparkleDrops > button \{[^}]*top:var\(--pickup-y,38%\)/);
  assert.match(css,/#dailySparkleDrops > \.gold-bubble \{ left:calc\(var\(--pickup-x,50%\) - 32px\); \}/);
  assert.match(css,/#dailySparkleDrops > \.daily-sparkle \{ left:calc\(var\(--pickup-x,50%\) \+ 32px\); \}/);
  const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
  assert.match(src,/function placeRoomPickups\(\)/);
  assert.equal(src.match(/watchRoomSpeech\(\);placeRoomPickups\(\);/g).length,2);
  const body=src.slice(src.indexOf('function placeRoomPickups()'),src.indexOf('// Observe just the current speaker.'));
  assert.match(body,/dust-hit-area/);
  assert.match(body,/button,\[role="button"\],a\[href\]/);
});

test('QA-027 · individual gold and its star pause together on press, touch and hover',()=>{
  const css=readFileSync(new URL('../web/live-star-motion.css',import.meta.url),'utf8');
  const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
  assert.ok(src.includes('</button><span class="gold-slot '),'individual slot directly follows its star');
  assert.match(css,/\.room-dust:is\(\[data-touch-phase\],\.press-pending,\.rubbing,:hover\) \+ \.gold-slot,\s*\.room-dust:has\(\+ \.gold-slot:hover\)\s*\{\s*animation-play-state:paused!important;/);
});
