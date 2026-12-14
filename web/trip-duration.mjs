import {activeLevel,windReduction} from './furniture.mjs?v=public-511-1-nari-empty-20261213';

export const tripSeconds=[20,45,90];
export function tripDuration(s,i){return tripSeconds[i]*(1-windReduction(activeLevel(s,'windchime'))/100);}
