import {firstSola,restore} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {goldInterval,lockProduction} from './economy.mjs?v=galaxy-stories-100-20261213';
import {PREFS_KEY} from './player-settings.mjs?v=galaxy-stories-100-20261213';

// Settle the old clock without claiming rewards. Keep fractional currency separate
// from unfinished time, including paused stars and trips that have already arrived.
export function upgradeDevSave(s,now=Date.now()){
 if(s.tempo)return s;
 const oldIntervals=s.dusts.map(d=>goldInterval(s,d));
 for(const d of s.dusts)lockProduction(s,d,now);
 s.tempo={version:1,fromDev:true,freeUsed:s.nextUid>2||!!s.pending,
  pairUsed:!firstSola(s)||s.pending?.id==='crumb'||s.dusts.some(d=>d.id==='crumb'&&d.uid!==1)};
 s.goldClockVersion=3;
 for(const [i,d] of s.dusts.entries()){
  const interval=goldInterval(s,d);
  d.goldRemaining=Math.max(1,Math.round(interval*Math.min(1,d.goldRemaining/oldIntervals[i])));
  d.goldAt=now+d.goldRemaining;
  const earned=Math.floor(d.pricedUnits/100);
  if(earned)d.previousGold=earned;
  else delete d.previousGold;
  d.carry=d.pricedUnits%100;
  d.pricedUnits=d.carry;
  d.lots=[];
  d.pricedCycles=d.goldBanked=0;
 }
 if(s.pending){
  s.pending.kind='legacy';
  s.pending.start=s.pending.end-1400;
 }
 return restore(JSON.stringify(s),now);
}

// Run under the normal save lock. Keep both originals available if the browser
// had two games. Only the unsuffixed slot receives subsequent writes.
export function unifyDevStorage(storage,key,now=Date.now()){
 const original=storage.getItem(key);
 const raw=original??storage.getItem(key+':E');
 if(raw===null)return;
 if(original!==null&&JSON.parse(original).tempo)return;
 const next=upgradeDevSave(restore(raw,now),now);
 if(original!==null){
  const backup=key+':before-unify';
  if(storage.getItem(backup)===null)storage.setItem(backup,original);
  if(storage.getItem(backup)!==original)throw Error('dev backup mismatch');
 }else{
  const prefs=storage.getItem(PREFS_KEY+':E');
  if(prefs!==null&&storage.getItem(PREFS_KEY)===null)storage.setItem(PREFS_KEY,prefs);
 }
 storage.setItem(key,JSON.stringify(next));
}
