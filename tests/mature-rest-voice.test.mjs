import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {growthBond,matureRestVoice} from '../web/growth-bond.mjs';
import {dailyBond} from '../web/daily-bond.mjs';

const ids=[...readFileSync(new URL('../web/growth-bond.mjs',import.meta.url),'utf8').matchAll(/^ ([a-z]+):\[/gm)].map(m=>m[1]);
const quiet={selected:true,placement:false,near:false,pair:null,storyText:''};

// 2026-12-20 프로젝트 담당자 결정: 선택한 Lv.5 이상 별은 4일 순환의 기본 성장 날에도 성장 원본 대사를 한다.
test('selected mature stars speak on every day of the four-day cycle, including base days',()=>{
  assert.equal(ids.length,50);
  const now=Date.parse('2026-12-20T03:00:00Z');
  for(const id of ids)for(const rank of [5,6])for(let phase=0;phase<4;phase++){
    const bond=dailyBond({starGifts:{individuals:{}}},{id,uid:1},rank,now,phase);
    assert.ok(matureRestVoice({rank,...quiet,bond}),`${id} Lv.${rank} phase ${phase}`);
    if(phase===0){assert.equal(bond.kind,'baseline');assert.equal(bond.text,growthBond(id,rank).text);}
  }
});

test('the quiet line still yields to placement, favorite furniture, friends, afterwords and lower stages',()=>{
  const bond=growthBond('ripple',6);
  assert.equal(matureRestVoice({rank:6,...quiet,bond}),true);
  for(const change of [{selected:false},{placement:true},{near:true},{pair:{kind:'nap'}},{storyText:'후일담'},{rank:4},{bond:null}])
    assert.equal(matureRestVoice({rank:6,...quiet,bond,...change}),false,JSON.stringify(change));
});
