import {growthProfiles,roomGain} from './room-star-growth.mjs?v=galaxy-stories-100-20261213';
// Selected Lv.3–6 room stars only. The existing gate owns playback, timing and cancellation.
import {blendGiftFace,updateMotionAttribute} from './gift-face-tween.mjs?v=galaxy-stories-100-20261213';

// Eye spacing, proportions and mouth width are relative to the shared expression.
// Positive timing bias leads the common beat. Both ends stay at 0 and 1.
const roomProfiles={...growthProfiles,
 crumb:{gap:9,eye:[1,1],mouth:1,bias:0,ink:'#352743',light:'#fffde0'},
 mint: {gap:10,eye:[1.08,1.08],mouth:.95,bias:.45,ink:'#223953',light:'#ecffff'},
 soot: {gap:8.8,eye:[.95,1.25],mouth:.77,bias:-.42,ink:'#fff6df',light:'#c398ff'},
 pink: {gap:9,eye:[.95,1],mouth:.8,bias:-.16,ink:'#642749',light:'#ff8eb9'},
 night:{gap:8.5,eye:[.95,.94],mouth:.72,bias:-.52,ink:'#e4faff',light:'#729aff'},
 dew:  {gap:10,eye:[1.23,1.08],mouth:.74,bias:.18,ink:'#273669',light:'#e3ffff'}
};
const faces={
 happy:    [[2.55,2.65,-.22],[50,56.5,5.05,1.05,3.3],.65,0,'#ffcf73'],
 angry:    [[2.65,2.45,0],[50,60,3.4,1,-1.9],.34,1,'#ff826d'],
 sad:      [[2.25,3,0],[50,60,3.5,.95,-1.9],.18,-.83,'#a6bfff'],
 surprise: [[2.95,4.45,0],[50,59,2.2,2.7,0],.2,0,'#fff1b6'],
 love:     [[2.45,3.25,0],[50,56.8,4.3,1.1,2.95],.87,0,'#ffa6c2']
};
export function usesRoomExpression(host,d,kind,emotion){
 return Object.hasOwn(roomProfiles,d.id)&&d.xp>=4&&d.xp<=10&&(kind==='idle'||kind==='return')&&
  Object.hasOwn(faces,emotion)&&host.matches?.('.room-dust.selected')===true&&
  host.dataset.dust===String(d.uid);
}

const ease=x=>{const u=Math.max(0,Math.min(1,x));return u*u*(3-2*u)};
function shift(t,bias){return t+bias*t*(1-t)}
export function sampleRoomExpression(base,emotion,time,id='crumb',rank=5){
 const profile=roomProfiles[id];
 const gain=roomGain(rank),t=shift(time,profile.bias-(rank===6?.12:0));
 const [eye,mouth,blush,brow]=faces[emotion];
 const pulse=(a,b,c,d)=>ease((t-a)/(b-a))-ease((t-c)/(d-c));
 const surprised=emotion==='surprise',sad=emotion==='sad';
 const gaze=pulse(0,.14,.28,.67),expression=pulse(.04,surprised ? .2:.37,.67,.98);
 const dx=(sad?-1.45:surprised ? .65:1)*gaze,dy=(sad?1.35:-.65)*gaze;
 const eyes=[-1,1].map(sign=>[50+sign*profile.gap,48,eye[0]*profile.eye[0],eye[1]*profile.eye[1],eye[2]]);
 const lips=mouth.slice();
 lips[2]*=profile.mouth;
 const warm=emotion==='happy'||emotion==='love';
 if((id==='mint'||profile.style==='wink')&&warm)eyes[1]=[50+profile.gap,48,3.55,1,-1.85];
 if(profile.style==='sleep'&&!surprised)for(const e of eyes)e.splice(2,3,3.2,1,warm?-1.3:1.3);
 if(id==='night'&&!surprised){
  eyes[1]=[58.5,48,3.3,1,warm?-1.45:1.45];
  if(!warm||emotion==='love')eyes[0]=[41.5,48,3.3,1,eyes[1][4]];
 }
 if(id==='dew'&&(surprised||sad))lips.splice(2,3,2,2.8,0);
 if(id==='pink'&&warm)lips[4]*=.72;
 const target={eyes,mouth:lips,blush:id==='pink'||profile.style==='blush'?Math.min(1,blush*1.4):blush,brow,shine:0,tear:0};
 const face=blendGiftFace(base,target,gain*expression);
 for(const e of face.eyes){e[0]+=gain*dx;e[1]+=gain*dy}
 face.mouth=blendGiftFace(base,target,gain*pulse(.11,surprised ? .26:.42,.72,1)).mouth;
 let core=0,rim=0,halo=0;
 switch(emotion){
  case 'happy':
   core=pulse(.13,.34,.4,.64);halo=pulse(.42,.58,.61,.94);break;
  case 'angry':
   rim=pulse(.32,.51,.67,.95);halo=.62*rim;break;
  case 'sad':
   core=.52*pulse(.23,.48,.64,.95);break;
  case 'surprise':
   core=pulse(.09,.21,.25,.49);halo=.6*core;break;
  case 'love':
   core=pulse(.12,.29,.32,.54)+.65*pulse(.5,.64,.68,.93);halo=core;break;
 }
 return {face,opacity:pulse(0,.035,.965,1),core:core*gain,rim:rim*gain,halo:rank===3?0:halo*gain,tint:expression*gain,phase:t};
}

// All transforms share the existing Web Animations easing and 1.45 s duration.
export function roomFrames(emotion,original,id='crumb',rank=5){
 const bias=roomProfiles[id].bias-(rank===6?.12:0),gain=roomGain(rank);
 // Inverse of shift(), so the face and body reach each keyframe together.
 const beat=t=>bias===0||t===0||t===1?t:2*t/(1+bias+Math.sqrt((1+bias)**2-4*bias*t));
 if(emotion!=='happy'||Object.hasOwn(roomProfiles[id],'style'))return original.map(f=>({...f,offset:beat(f.offset)}));
 const moves={
  crumb:[[.16,0,2,0,.93],[.34,0,-6,0,1.04],[.57,0,2,0,.92],[.75,0,-1,0,1.02]],
  mint:[[.14,-1,1,3,.94],[.34,3,-5,-10,1.06],[.57,2,1,5,.93],[.77,0,-1,-2,1.02]],
  soot:[[.21,0,1,0,.9],[.39,0,-2,4,1.04],[.62,0,1,-3,.96]],
  pink:[[.18,-1,2,-3,.95],[.4,3,-3,7,1.03],[.66,2,0,3,1]],
  night:[[.2,1,0,2,.98],[.43,2,-2,8,1.01],[.71,1,0,4,1]],
  dew:[[.15,0,2,0,.93],[.34,0,-5,5,1.09],[.55,0,2,-3,.9],[.71,0,-2,2,1.04],[.84,0,1,0,.97]]
 };
 return [[0,0,0,0,1],...moves[id],[1,0,0,0,1]].map(([t,x,y,r,sy])=>({
  offset:beat(t),transform:`translate(${x*gain}px,${y*gain}px) rotate(${r*gain}deg) scale(${1+(1-sy)*.75*gain},${1+(sy-1)*gain})`
 }));
}

// The temporary expression is removed by the live motion gate.
export function styleRoomFace(gaze,id,small,lit){
 const layer=gaze.querySelector('.gift-expression');
 const dark=id==='mist'||id==='soot'||id==='night';
 const ink=dark&&!lit?'#251938':roomProfiles[id].ink;
 layer.setAttribute('fill',ink);
 for(const path of layer.querySelectorAll('path[stroke]')){
  path.setAttribute('stroke',ink);
  if(small)path.setAttribute('stroke-width',path.getAttribute('fill')==='none'?1.55:1.12);
 }
 if(id==='night'){
  // Tuck both cheeks inside the crescent, including at the compact scale.
  for(const [i,cheek] of layer.querySelectorAll('ellipse').entries()){
   cheek.setAttribute('cx',i?60:39);
   cheek.setAttribute('cy',54);
   cheek.setAttribute('rx',2.6);
  }
 }
 if(small)layer.setAttribute('transform','translate(50 51) scale(1.16) translate(-50 -51)');
}

export function mountRoomLight(gaze,emotion,star='crumb'){
 const body=gaze.closest('.dust-body'),shape=body?.querySelector('path');
 if(!shape)return null;
 const baseGradient=body.ownerSVGElement?.querySelector('linearGradient');
 if(!baseGradient)return null;
 const color=faces[emotion][4],id='room-light-'+baseGradient.id;
 const {light}=roomProfiles[star];
 const {type}=growthProfiles[star];
 const dark=star==='mist'||star==='night'||star==='soot';
 const node=(tag,attrs)=>{
  const el=gaze.ownerDocument.createElementNS('http://www.w3.org/2000/svg',tag);
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  return el;
 };
 const d=shape.getAttribute('d');
 const defs=node('defs',{}),surface=node('g',{'pointer-events':'none'});
 function paint(key,stops){
  const gradient=node('radialGradient',{id:id+key});
  for(const [offset,c,alpha] of stops)gradient.append(node('stop',{offset,'stop-color':c,'stop-opacity':alpha}));
  defs.append(gradient);
  return 'url(#'+id+key+')';
 }
 const glow=paint('-glow',[[0,light,1],[.52,star==='crumb'?color:light,.72],[1,color,0]]);
 const halo=node('circle',{cx:50,cy:50,r:60,fill:glow,opacity:0,'pointer-events':'none'});
 const wash=node('path',{d,fill:color,stroke:type==='윤곽'?light:color,'stroke-width':1.3});
 surface.append(wash);
 if(dark){
  const shade=paint('-shade',[[0,'#21173e',.95],[.45,'#302453',.84],[.78,'#473879',.58],[1,'#514784',.28]]);
  surface.append(node('path',{d,fill:shade}));
 }
 // Clip light to the original silhouette. No second outline around the drop.
 const clip=node('clipPath',{id:id+'-clip'});
 clip.append(node('path',{d}));defs.append(clip);
 const spots=node('g',{'clip-path':'url(#'+id+'-clip)'});
 surface.append(spots);
 const positions={
  crumb:[[50,50,40,40]],mint:[[47,31,45,14]],soot:[[50,78,45,21]],
  pink:[[32,55,21,18],[68,55,21,18]],night:[[38,80,45,14]],dew:[[50,22,20,27]]
 };
 for(const [cx,cy,rx,ry] of positions[star]||{
  확산:[[50,50,40,40]],맥동:[[50,56,29,29]],집중:[[50,32,17,22]],
  윤곽:[[50,74,38,16]],물결:[[38,72,42,16]],반짝임:[[32,34,14,15],[67,62,10,12]]
 }[type])spots.append(node('ellipse',{cx,cy,rx,ry,fill:glow}));
 body.before(defs,halo);shape.after(surface);
 return {
  draw(s){
   updateMotionAttribute(surface,'opacity',s.opacity);
   updateMotionAttribute(wash,'fill-opacity',s.tint*(emotion==='sad' ? .32:.22));
   updateMotionAttribute(wash,'stroke-opacity',star==='dew'?0:type==='윤곽'?s.tint*.58+s.rim*.32:s.rim*.46);
   const accent=Math.max(s.core,s.rim*.65);
   updateMotionAttribute(spots,'opacity',accent*(dark||star==='pink' ? .52:.78));
   if(type==='맥동'&&star!=='pink')updateMotionAttribute(spots.firstChild,'rx',23+12*accent);
   if(type==='물결')updateMotionAttribute(spots.firstChild,'cx',32+24*s.phase);
   if(star==='mint')updateMotionAttribute(spots.firstChild,'cy',22+24*s.phase);
   updateMotionAttribute(halo,'opacity',s.halo*.65);
   updateMotionAttribute(halo,'r',54+14*s.halo);
  },
  remove(){for(const el of [halo,defs,surface])el.remove()}
 };
}
