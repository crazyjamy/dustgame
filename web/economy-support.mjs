import {checkMix,recipe} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {materialPrice} from './economy.mjs?v=galaxy-stories-100-20261213';
import {materialNeeds} from './collection-book.mjs?v=galaxy-stories-100-20261213';
import {giftStatus,preferredMaterial} from './star-gifts.mjs?v=galaxy-stories-100-20261213';

export function bundleQuote(s,v,now=Date.now()){
 if(!v||checkMix(s,v).reason!=='short')return null;
 const needs=materialNeeds(s,recipe(v).id).filter(n=>n.missing);
 const gross=needs.reduce((a,n)=>a+materialPrice(n.key,n.id,s)*n.missing,0);
 const day=Math.floor((now+32400000)/86400000);
 const discount=s.fairyOwned&&(s.moaDiscountDay??-1)<day?Math.min(20,gross):0;
 return {needs,gross,discount,total:gross-discount,day};
}
export function buyBundle(s,v,shown,now=Date.now()){
 const q=bundleQuote(s,v,now);
 if(!q||JSON.stringify(q)!==shown||s.sparkles<q.total)return false;
 for(const n of q.needs)s.materials[n.key][n.id]+=n.missing;
 s.sparkles-=q.total;
 if(q.discount)s.moaDiscountDay=q.day;
 return true;
}
export function giftFirst(s,option,now=Date.now()){
 if(!option||option.owned||option.stock!==option.cost||s.gold<option.gold)return;
 return s.dusts.find(star=>{
  const g=giftStatus(s,star.uid,now);
  return g.eligible&&!g.done&&g.known&&preferredMaterial(star.id)===option.material;
 });
}
export const distantSeconds=duration=>Math.max(90000,Math.round(1500*duration))/1000;
