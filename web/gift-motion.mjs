import {emotionalFace,emotionNames} from './gift-face-tween.mjs?v=galaxy-stories-100-20261213';
// Isolated gift reaction prototype. No player-state or reward dependency.
import {DUSTS} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {personality} from './dust-life.mjs?v=galaxy-stories-100-20261213';
import {expressionPair} from './gift-expressions.mjs?v=galaxy-stories-100-20261213';
import {characterProfile} from './dust-character.mjs?v=galaxy-stories-100-20261213';
const moods={'조용한 관찰자':'lean','느긋한 꿈꾸미':'rest','수줍은 다정함':'peek','장난꾸러기':'hop','호기심 수집가':'look'};
const unique={knead:'knead',roll:'roll',peek:'peek',dance:'sway',sleep:'rest'};
const poses={
 lean:[[-2,2,-5,1.02,.97],[3,2,5,1.02,.97]],
 rest:[[0,5,0,1.08,.86],[0,3,0,1.04,.94]],
 peek:[[0,4,0,.94,.94],[0,-5,-5,1.03,1.03]],
 hop:[[0,3,0,1.10,.88],[0,-12,0,.95,1.05]],
 look:[[-3,0,-7,1,1],[3,-3,6,1.03,1.03]],
 knead:[[-3,3,-5,1.12,.88],[3,3,5,1.12,.88]],
 roll:[[0,2,22,1,1],[0,0,360,1,1]],
 sway:[[0,-2,-12,1.04,1.04],[0,-2,12,1.04,1.04]],
 droop:[[0,3,0,1.04,.93],[0,6,-3,1.07,.86]],
 recoil:[[0,-3,-4,.95,1.04],[-4,3,5,.96,.94]],
 grumble:[[2,1,4,1.04,.96],[-2,1,-4,1.04,.96]],
 nod:[[0,3,0,1.03,.96],[0,0,0,1,1]],
 stretch:[[0,4,0,1.08,.9],[0,-3,0,.94,1.09]]
};
const transform=(p,k)=>'translate('+p[0]*k+'px,'+p[1]*k+'px) rotate('+p[2]*(p[2]===360?1:k)+'deg) scale('+(1+(p[3]-1)*k)+','+(1+(p[4]-1)*k)+')';
export function giftMotion(id,preferred=false,reduced=false){
 if(!DUSTS.some(d=>d.id===id))throw Error('unknown star');
 const special=characterProfile(id),motion=special?.giftMotion||unique[special?.motion]||moods[personality(id).mood.name];
 const duration=reduced?0:preferred?1450:1100;
 const intensity=preferred?1:.65;
 const [a,b]=poses[motion];
 const last=transform([0,0,motion==='roll'?360:0,1,1],1);
 const [normalFace,preferredFace]=expressionPair(id,personality(id).mood.name);
 const face=preferred?preferredFace:normalFace;
 const boundaries=preferred?[180,550,1050]:[150,400,800];
 return {motion,face,normalFace,boundaries,duration,frames:[{transform:transform([0,0,0,1,1],1),offset:0},{transform:transform(a,intensity),offset:.28},{transform:transform(b,intensity),offset:.68},{transform:last,offset:1}]};
}
export function emotionMotion(id,emotion,reduced=false,gain=1){
 if(!Object.hasOwn(emotionNames,emotion))throw Error('unknown emotion');
 const plan=giftMotion(id,true,reduced),mood=personality(id).mood.name;
 const motionByEmotion={surprise:'hop',sad:'rest',calm:'rest',shy:'peek',delight:'hop',amused:'sway',love:'lean',proud:'stretch',grateful:'nod',relief:'rest',curious:'look',awe:'stretch',confused:'look',focused:'lean',doubt:'look',anticipation:'hop',sleepy:'droop',tired:'droop',lazy:'rest',bored:' lean',yawn:'stretch',asleep:'rest',disappointed:'droop',lonely:'droop',worried:'peek',fear:'recoil',embarrassed:'peek',angry:'grumble',annoyed:'grumble',disgust:'recoil',cry:'droop'};
 const motion=emotion==='happy'?plan.motion:motionByEmotion[emotion].trim();
 const [a,b]=poses[motion];
 const energy={'조용한 관찰자':.66,'느긋한 꿈꾸미':.52,'수줍은 다정함':.72,'장난꾸러기':1.08,'호기심 수집가':.9}[mood]||.66;
 const intensity=gain*(['sad','calm','sleepy','tired','asleep','lazy'].includes(emotion)?.55:.82)*energy;
 return {...plan,motion,targetFace:emotionalFace(mood,emotion),frames:[{transform:transform([0,0,0,1,1],1),offset:0},{transform:transform(a,intensity),offset:.28},{transform:transform(b,intensity),offset:.68},{transform:transform([0,0,motion==='roll'?360:0,1,1],1),offset:1}]};
}
export function playGiftMotion(element,id,preferred=false,reduced=false,emotion=null){
 const plan=emotion?emotionMotion(id,emotion,reduced):giftMotion(id,preferred,reduced);
 const animation=plan.duration?element.animate(plan.frames.map(f=>({...f,easing:'cubic-bezier(.42,0,.58,1)'})),{duration:plan.duration,easing:'linear',fill:'none',iterations:1}):null;
 return {plan,animation};
}
