import {activeLevel,windReduction} from './furniture.mjs?v=galaxy-stories-100-20261213';

export const tripSeconds=[20,45,90];
// Only new E departures use the shorter lunar route. In-flight trips own their end and duration.
export function tripDuration(s,i){
 const reduction=windReduction(activeLevel(s,'windchime'));
 if(s.tempo?.version===1&&i===2)return 70*(100-reduction)/100;
 return tripSeconds[i]*(1-reduction/100);
}

export const longMinutes=Object.freeze([30,120,480]);
export const canPlanLong=s=>s.tempo?.version===1&&s.adventureCount>0;
export const longMaterials=minutes=>[2,3,4][longMinutes.indexOf(minutes)];
export function tripMaterials(t){
 return t?.arrival&&t.chosen?(longMaterials(t.duration/60)??1):1;
}
