import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore,checkMix,mix,mixPool,finishMix} from '../web/dust-engine.mjs';
import {bundleQuote,buyBundle} from '../web/economy-support.mjs';
import {DUSTS,GROUPS,RARITIES,ESSENCES} from '../web/dust-data.mjs';
const now=Date.UTC(2026,11,28),none={group:'',rarity:'',essence:''};
const rich=()=>{const s=createState(now);for(const list of Object.values(s.materials))for(const k of Object.keys(list))list[k]=20;s.roomLevel=10;return s;};

test('재료를 일부만 놓으면 그 재료를 가진 별만 고르게 태어나고, 놓은 재료만 쓴다',()=>{
 for(const g of ['',...GROUPS.map(x=>x.id)])for(const r of ['',...RARITIES.map(x=>x.id)])for(const e of ['',...ESSENCES.map(x=>x.id)]){
  const v={group:g,rarity:r,essence:e},count=[g,r,e].filter(Boolean).length;
  if(count===3)continue;
  const want=DUSTS.filter(d=>(!g||d.group===g)&&(!r||d.rarity===r)&&(!e||d.essence===e));
  assert.deepEqual(mixPool(rich(),v),want);assert.ok(want.length);
  if(r==='legend'&&!e){const s=rich(),was=JSON.stringify(s);assert.equal(checkMix(s,v).reason,'essence');assert.equal(mix(s,v,now).ok,false);assert.equal(bundleQuote(s,v,now),null);assert.equal(JSON.stringify(s),was,'재료를 쓰지 않는다');continue;}
  const born=want.map((_,i)=>{const s=rich(),m=structuredClone(s.materials);assert.ok(mix(s,v,now,()=>(i+.5)/want.length).ok);
   const cost=RARITIES.find(x=>x.id===r)?.cost??3;
   if(g)m.group[g]--;if(r)m.rarity[r]--;if(e)m.essence[e]-=cost;assert.deepEqual(s.materials,m);
   const saved=restore(JSON.stringify(s),now);return finishMix(saved,now+1400).dust.id;});
  assert.deepEqual(born,want.map(d=>d.id));
 }
});
test('세 재료를 맞추면 정해진 별, 비우면 재료 없이 모든 별 가운데 하나다',()=>{
 for(const d of DUSTS){const s=rich();assert.ok(mix(s,d,now,()=>.99).ok);assert.equal(s.pending.id,d.id);}
 const s=rich(),m=structuredClone(s.materials);assert.equal(mixPool(s,none).length,50);assert.ok(mix(s,none,now,()=>0).ok);assert.deepEqual(s.materials,m);
});
test('일부만 놓아도 모자란 재료를 사고, 성장을 마친 별은 나오지 않는다',()=>{
 const s=rich(),v={...none,rarity:'rare',essence:'leaf'};s.materials.essence.leaf=1;s.sparkles=500;
 assert.equal(checkMix(s,v).reason,'short');
 const q=bundleQuote(s,v,now);assert.deepEqual(q.needs.map(n=>[n.key,n.id,n.missing]),[['essence','leaf',4]]);
 assert.ok(buyBundle(s,v,JSON.stringify(q),now));assert.ok(checkMix(s,v).ok);
 const pool=mixPool(s,v);s.finalObservations=Object.fromEntries(pool.slice(1).map(d=>[d.id,{}]));
 assert.deepEqual(mixPool(s,v).map(d=>d.id),[pool[0].id]);
 s.finalObservations[pool[0].id]={};assert.equal(checkMix(s,v).reason,'complete');assert.equal(mix(s,v,now).ok,false);
});
