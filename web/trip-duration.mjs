import {activeLevel,windReduction} from './furniture.mjs?v=public-growth35-20261215';

export const tripSeconds=[20,45,90];
// Only new E departures use the shorter lunar route. In-flight trips own their end and duration.
export function tripDuration(s,i){
 const reduction=windReduction(activeLevel(s,'windchime'));
 if(s.tempo?.version===1&&i===2)return 70*(100-reduction)/100;
 return tripSeconds[i]*(1-reduction/100);
}
