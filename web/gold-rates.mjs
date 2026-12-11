import{DUSTS}from'./dust-data.mjs?v=1.13.81-3f2b718b';
import{lampFactor}from'./furniture.mjs?final-observation-ui-1';
export function baseGoldInterval(d){
 const i=DUSTS.findIndex(x=>x.id===d.id);
 return ({common:20,rare:30,legend:40}[DUSTS[i].rarity]+i%3*3)*1000;
}
export const goldInterval=(s,d)=>Math.round(baseGoldInterval(d)*lampFactor(s));
