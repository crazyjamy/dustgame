import test from 'node:test';
import assert from 'node:assert/strict';
import {FURNITURE_SPOTS} from '../web/dust-life.mjs';
import {toPlanetScreen} from '../web/room-layout.mjs';

// QA-014: 태양풍 감지기 기본 자리는 화면 가운데 '새 별 만나기'와 겹치지 않도록 그 위 하늘에 둔다.
test('solar wind detector default spot sits in the sky above the new-star glow',()=>{
  assert.deepEqual(FURNITURE_SPOTS.windchime,{x:44,y:-24});
  const screen=toPlanetScreen(FURNITURE_SPOTS.windchime);
  assert.ok(screen.y<40,`화면 높이 ${screen.y}%는 지평선 위여야 한다`);
  for(const [id,spot] of Object.entries(FURNITURE_SPOTS)){
    if(id==='windchime')continue;
    const other=toPlanetScreen(spot);
    assert.ok(Math.abs(other.x-screen.x)>=10||Math.abs(other.y-screen.y)>=12,`${id} 기본 자리와 겹치지 않아야 한다`);
  }
});
