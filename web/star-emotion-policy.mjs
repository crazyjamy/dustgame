import {personality,localDay} from './dust-life.mjs?v=public-511-1-nari-empty-20261213';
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

// Per-individual transient cursor: a global modulo can lock a star into one face.
export function createIdleRotation(){
 const cursors=new Map();let lastUid=null;
 return {
  choose(candidates){if(!candidates.length)return null;const i=candidates.findIndex(x=>x.d.uid===lastUid);return candidates[(i+1)%candidates.length];},
  next(d,context=null){
   const previous=cursors.get(d.uid)||{count:0,last:null,ambient:0,social:0};
   const useContext=!!context&&previous.count%2===0;
   let cursor=useContext?previous.social:previous.ambient;
   let emotion=useContext?context(cursor):emotionFor(d.id,'idle',cursor);
   if(emotion===previous.last){cursor++;emotion=useContext?context(cursor):emotionFor(d.id,'idle',cursor);}
   return {emotion,commit(){cursors.set(d.uid,{count:previous.count+1,last:emotion,ambient:useContext?previous.ambient:cursor+1,social:useContext?cursor+1:previous.social});lastUid=d.uid;}};
  },
  prune(uids){const active=new Set(uids);for(const uid of cursors.keys())if(!active.has(uid))cursors.delete(uid);}
 };
}

// Scrolling is passive reading; interrupt idle expressions, not explicit story/gift feedback.
export function quietInteraction(type,kind,now){
 return {until:now+12000,stop:type==='scroll'?kind==='idle':!!kind&&kind!=='gift'};
}
