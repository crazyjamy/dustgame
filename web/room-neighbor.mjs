// Read the existing life scene. A visual reply never discovers a new pair.
import {lifeScene,friendDistance} from './dust-life.mjs?v=galaxy-stories-100-20261213';
import {starZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {eligibleEmotion} from './star-emotion-policy.mjs?v=galaxy-stories-100-20261213';
import {growthProfiles,roomGain} from './room-star-growth.mjs?v=galaxy-stories-100-20261213';
import {blendGiftFace} from './gift-face-tween.mjs?v=galaxy-stories-100-20261213';

export function nearestFriend(state,uid,available=()=>true){
 const known=state.life?.pairs;
 if(!known?.length||state.selectedUid!==uid)return null;
 const scene=lifeScene(state),source=scene.get(uid);
 if(!source)return null;
 let best=null,distance=Infinity;
 for(const entry of scene.values()){
  const {d,spot,near}=entry;
  if(d.uid===uid||!eligibleEmotion(d)||near||starZone(d)!==starZone(source.d))continue;
  const gap=friendDistance(source.world||source.spot,entry.world||spot);
  if(!Number.isFinite(gap)||gap>distance||(gap===distance&&d.uid>best.uid))continue;
  const key=uid<d.uid?uid+':'+d.uid:d.uid+':'+uid;
  if(!known.includes(key)||!available(d.uid))continue;
  best=d;distance=gap;
 }
 return best;
}

const gestures={
 mint:[130,7,0,1,'wink'],crumb:[230,1,-3,1.04,'joy'],dew:[310,6,-1,1.07,'spring'],
 pink:[410,5,-1,1,'peek'],soot:[560,-2,1,.9,'curl'],night:[720,3,0,.98,'sleep']
};
const shared={wink:gestures.mint,joy:gestures.crumb,blush:gestures.pink,sleep:gestures.night,content:[350,4,0,.97,'nod']};

export function neighborMotion(d,direction,dense){
 const rank=1+Math.floor(d.xp/2);
 const [delay,angle,lift,scale,style]=gestures[d.id]||shared[growthProfiles[d.id]?.style]||shared.content;
 const gain=roomGain(rank)*(dense?.65:1);
 const frame=(offset,n)=>({offset,transform:`translateY(${lift*gain*n}px) rotate(${angle*direction*gain*n}deg) scaleY(${1+(scale-1)*gain*n})`});
 const frames=[frame(0,0),frame(.16,0),frame(.47,1),frame(.72,style==='spring'?-.45:.5),frame(1,0)];
 function sample(base,t){
  const rise=Math.min(1,Math.max(0,t/.18),(1-t)/.32);
  const look=rise*rise*(3-2*rise);
  const smile=Math.max(0,Math.min(1,(t-.14)/.29,(1-t)/.38));
  const eyes=base.eyes.map(([x,y],i)=>{
   const facing=i===(direction>0?1:0);
   if(style==='sleep')return facing?[x,y,2.6,2.3,0]:[x,y,3,1,1.4];
   if(style==='curl'||(style==='wink'&&!facing))return [x,y,3.4,1,-1.6];
   return [x,y,2.6,style==='peek'?3.8:2.9,0];
  });
  const face=blendGiftFace(base,{...base,eyes,mouth:[50,57,4.6,1,3.6],blush:.58},smile*gain);
  for(const eye of face.eyes)eye[0]+=1.8*direction*look*gain;
  return {face,opacity:look};
 }
 return {delay,frames,sample,duration:960+delay*.6};
}
