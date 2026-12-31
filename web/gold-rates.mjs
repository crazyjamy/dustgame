import {tempo} from './star-tempo.mjs?v=galaxy-stories-100-20261213';
import{DUSTS}from'./dust-data.mjs?v=galaxy-stories-100-20261213';
import{lampFactor}from'./furniture.mjs?v=galaxy-stories-100-20261213';
export function baseGoldInterval(d,s){
 if(s?.tempo)return tempo[d.id].cycle;
 const i=DUSTS.findIndex(x=>x.id===d.id);
 return ({common:20,rare:30,legend:40}[DUSTS[i].rarity]+i%3*3)*1000;
}
export const goldInterval=(s,d)=>Math.round(baseGoldInterval(d,s)*lampFactor(s));
