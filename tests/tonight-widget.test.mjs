import test from 'node:test';
import assert from 'node:assert/strict';
import {tonightWidgetPayload,koreanDay} from '../mobile/tonight-widget-payload.mjs';
import {sky} from '../web/constellation.mjs';
import {activeStory} from '../web/monthly-sky.mjs';
const at=Date.parse;
test('widget timeline follows actual daily figures for 31 days',()=>{
 const payload=tonightWidgetPayload({}, {language:'ko'},at('2026-12-02T03:00:00Z'));
 assert.equal(payload.v,1);assert.equal(payload.monthly.length,31);
 for(const m of payload.monthly)assert.equal(m.name,sky(m.from)[0]);
 assert.equal(payload.night.figure,payload.monthly[0].name);
});
test('Korean midnight boundary',()=>{
 assert.equal(koreanDay(at('2026-11-30T14:59:59Z')),'2026-11-30');
 assert.equal(koreanDay(at('2026-11-30T15:00:00Z')),'2026-12-01');
});
test('widget retains actual figure light and story credits',()=>{
 const day='2026-12-10',story=activeStory({},day);
 const state={nightSky:{counts:{[story.name]:3,잘못된:'x'},days:{}},monthlySky:{entries:{[story.id]:{travelers:['a','b']}}}};
 const payload=tonightWidgetPayload(state,{language:'en'},at(day+'T00:00:00Z'));
 assert.deepEqual(payload.night.counts,{[story.name]:3});assert.equal(payload.language,'en');assert.equal(payload.monthly[0].credits,2);
});
test('empty save still gives daily forecast',()=>{
 const payload=tonightWidgetPayload(null,null,at('2026-12-02T00:00:00Z'));
 assert.equal(payload.language,'ko');assert.deepEqual(payload.night.counts,{});assert.equal(payload.monthly.length,31);
});
