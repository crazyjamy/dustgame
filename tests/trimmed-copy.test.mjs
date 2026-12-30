import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const body=(from,to)=>{const a=ui.indexOf(from),b=ui.indexOf(to,a+from.length);assert.ok(a>=0&&b>a,from);return ui.slice(a,b);};
test('설치물 이야기는 잠긴 이야기를 다음 한 편만 보여 준다',()=>{
 const book=body('function furnitureBook(','\n}');
 const count=lv=>{const total=10,shown=lv?Math.min(lv+1,total):0;return [shown,total-shown];};
 assert.ok(book.includes('const shown=lv?Math.min(lv+1,stories.length):0,later=stories.length-shown;'));
 assert.deepEqual([0,1,9,10].map(count),[[0,10],[2,8],[10,0],[10,0]]);
 assert.doesNotMatch(book,/잠긴 이야기'/);
});
test('재료가 없으면 선물 창은 0개 목록 대신 안내와 좋아하는 재료만 보여 준다',()=>{
 const gift=body('function openStarGift(','\n}');
 assert.match(gift,/\$\{empty\?'':`<p>/);assert.match(gift,/좋아하는 재료 · /);
});
test('조합 재료 탭은 분류 제목을 설명으로 되풀이하지 않는다',()=>assert.doesNotMatch(ui,/하나씩 골라 원하는 별의 조합/));
test('설정은 안내 네 개를 게임 안내 한 줄로 묶는다',()=>{
 const root=body('function settings(){','\n}'),guide=body('function openGameGuide(','\n}');
 assert.match(root,/id="gameGuide"/);
 for(const id of ['data-quick-start','id="guide"','data-economy','id="furnitureEffectsSettings"']){assert.ok(guide.includes(id),id);assert.ok(!root.includes(id),id);}
});
