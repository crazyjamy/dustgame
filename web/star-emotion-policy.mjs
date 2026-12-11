import {personality,localDay} from './dust-life.mjs';
export const PRIORITY=Object.freeze({idle:1,return:2,story:3,pet:4,gift:5});
const idlePools={
 '조용한 관찰자':['calm','curious','focused','anticipation'],
 '느긋한 꿈꾸미':['sleepy','yawn','lazy','asleep','calm','tired'],
 '수줍은 다정함':['shy','calm','love','embarrassed'],
 '장난꾸러기':['happy','amused','delight','bored','anticipation'],
 '호기심 수집가':['curious','awe','focused','confused','surprise','doubt']
};
export function emotionFor(id,event,seed=0){
 const mood=personality(id).mood.name;
 const pool=event==='idle'?idlePools[mood]:event==='return'?['relief','tired','proud','happy']:event==='discovery'?['surprise','awe','curious']:event==='pet'?['love','happy','shy']:null;
 return pool?pool[Math.abs(Math.floor(seed))%pool.length]:null;
}
export const eligibleEmotion=d=>!!d&&!d.stored&&d.xp>=4;
export function motionGate(){let current=null;return {
 get current(){return current},
 begin(kind,cancel){if(current&&PRIORITY[current.kind]>=PRIORITY[kind])return null;current?.cancel();const token={kind,cancel};current=token;return token},
 end(token){if(current===token)current=null},
 stop(){const previous=current;current=null;previous?.cancel()}
};}
