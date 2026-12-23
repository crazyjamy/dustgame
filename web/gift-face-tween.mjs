// Stable morph topology: two filled eye outlines, one mouth outline, accents.
// Each shape is [centerX, centerY, halfWidth, halfHeight, curvature].
const open=(x,y=48,rx=2.5,ry=3.6)=>[x,y,rx,ry,0];
const curve=(x,y=48,bend=-2.2,rx=3.5)=>[x,y,rx,.92,bend*.82];
const pair=fn=>[fn(41),fn(59)];
const mouth=(x=50,y=58,rx=3.8,ry=1.2,bend=1.5)=>[x,y,rx,ry,bend];
const face=(eyes,m=mouth(),blush=0,shine=0,brow=0,tear=0)=>({eyes,mouth:m,blush,shine,brow,tear});
const profiles={
 look:face([open(43),open(61)]),
 soft:face(pair(x=>open(x,48,2.5,2.6))),
 softSmile:face(pair(x=>curve(x,48.6,-1.7))),
 drowsy:face(pair(x=>[x,48.7,2.8,1.6,-.3])),
 rest:face(pair(x=>curve(x,48.2,1.6))),
 avert:face([open(39,49,2.2,3.3),open(57,49,2.2,3.3)]),
 shy:face([open(41,49,2.1,2.6),curve(59,48.6,-1.7)],mouth(),.55),
 bright:face(pair(x=>open(x,47,2.9,3.9)),mouth(50,58,5,1.3,2.1)),
 joy:face(pair(x=>curve(x,48.4,-2.8,3.9)),mouth(50,59.5,5,3.1,1.3)),
 wonder:face(pair(x=>open(x,47,3.3,4.4)),mouth(50,59,2.1,2.5,0),0,.85),
 wink:face([open(41),curve(59,48.6,-1.7)],mouth(50,58,5,1.3,2.1))
};
export function idleGiftFace(d,rank){
 const mature=rank>=4,closed=x=>curve(x,48,1.5,3.7);
 const eyes=mature&&d.expression==='sleepy'?pair(closed):mature&&d.expression==='wink'?[open(41),closed(59)]:pair(x=>open(x));
 const m=rank===3?mouth(50,58,3.8,1.3,1.5):mature&&d.expression==='surprised'?mouth(50,59,2.5,3.2,0):d.shape==='square'?mouth(50,58,4.8,1.3,-2.5):mouth(50,58,5.8,1.3,3);
 return face(eyes,m);
}
const clamp=t=>Math.max(0,Math.min(1,t));
const smooth=t=>{t=clamp(t);return t*t*(3-2*t);};
const mix=(a,b,t)=>a+(b-a)*t;
const mixShape=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
export function blendGiftFace(a,b,t){
 t=smooth(t);
 return {eyes:a.eyes.map((v,i)=>mixShape(v,b.eyes[i],t)),mouth:mixShape(a.mouth,b.mouth,t),blush:mix(a.blush,b.blush,t),shine:mix(a.shine,b.shine,t),brow:mix(a.brow||0,b.brow||0,t),tear:mix(a.tear||0,b.tear||0,t)};
}
export function sampleGiftFace(plan,base,elapsed){
 const target=plan.targetFace||profiles[plan.face];
 const normal=plan.targetFace?blendGiftFace(base,target,.45):profiles[plan.normalFace],look=plan.targetFace?blendGiftFace(base,target,.18):profiles.look;
 if(!plan.duration)return {face:target,opacity:1};
 const t=clamp(elapsed/plan.duration)*plan.duration,[a,b,c]=plan.boundaries;
 let f;
 if(t<a)f=blendGiftFace(base,look,t/a);
 else if(t<b){
  const p=(t-a)/(b-a);
  f=p<.45?blendGiftFace(look,normal,p/.45):blendGiftFace(normal,target,(p-.45)/.55);
 }else if(t<c)f=target;
 else f=blendGiftFace(target,base,(t-c)/(plan.duration-c));
 // Blend only at the original portrait seam; all other changes morph one outline.
 const opacity=Math.min(smooth(t/45),smooth((plan.duration-t)/45));
 return {face:f,opacity};
}
const f=n=>Number(n.toFixed(3));
// Four cubic segments with consistent point count; round ellipse to curved lid.
export function giftShapePath([x,y,w,h,b]){
 const k=.55228475, l=x-w,r=x+w, mid=y+b, tangent=b*.20;
 return `M${f(l)} ${f(y)} C${f(l)} ${f(y-k*h+tangent)} ${f(x-k*w)} ${f(mid-h)} ${f(x)} ${f(mid-h)} C${f(x+k*w)} ${f(mid-h)} ${f(r)} ${f(y-k*h+tangent)} ${f(r)} ${f(y)} C${f(r)} ${f(y+k*h+tangent)} ${f(x+k*w)} ${f(mid+h)} ${f(x)} ${f(mid+h)} C${f(x-k*w)} ${f(mid+h)} ${f(l)} ${f(y+k*h+tangent)} ${f(l)} ${f(y)} Z`;
}
// These SVG nodes belong to the temporary expression. Reading an attribute
// needs no computed style or geometry and keeps repeated poses write-free.
export function updateMotionAttribute(node,key,value){
 const text=String(value);
 if(node.getAttribute(key)!==text)node.setAttribute(key,text);
}

export function mountGiftFace(gaze,base,rank){
 const ns='http://www.w3.org/2000/svg',original=[...gaze.children].filter(el=>!el.classList.contains('reaction-mouth'));
 const make=(tag,attrs,parent)=>{const node=gaze.ownerDocument.createElementNS(ns,tag);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);parent.append(node);return node;};
 const originalOpacity=original.map(el=>el.style.opacity);
 const layer=make('g',{class:'gift-expression',fill:'#352743',opacity:0},gaze);
 const rounded={stroke:'#352743','stroke-width':'.52','stroke-linejoin':'round','stroke-linecap':'round'};
 const left=make('path',rounded,layer),right=make('path',rounded,layer),mouthNode=make('path',rounded,layer);
 const blush=make('g',{fill:'#d88b99',opacity:0},layer),shine=make('g',{fill:'#fff',opacity:0},layer);
 for(const x of [33,67])make('ellipse',{cx:x,cy:55,rx:3.3,ry:1.7},blush);
 const brows=[41,59].map(x=>make('path',{fill:'none',stroke:'#352743','stroke-width':'1.1','stroke-linecap':'round',opacity:0},layer));
 const tear=make('path',{d:'M63 50 Q67 55 65 57 Q62 59 61 56 Q60 54 63 50Z',fill:'#78bce9',opacity:0},layer);
 const glints=[40,58].map(x=>make('circle',{cx:x,cy:45.5,r:.9},shine));
 let lastOpacity;
 function draw(sample){
  const s=sample.face,b=s.brow||0;
  for(let i=0;i<2;i++){
   const eye=s.eyes[i], [x,y]=eye, sign=i===0?1:-1;
   updateMotionAttribute(i===0?left:right,'d',giftShapePath(eye));
   if(s.shine){
    updateMotionAttribute(glints[i],'cx',x-1);
    updateMotionAttribute(glints[i],'cy',y-1.5);
   }
   if(b)updateMotionAttribute(brows[i],'d',`M${x-3} ${y-6-sign*b*2} L${x+3} ${y-6+sign*b*2}`);
   updateMotionAttribute(brows[i],'opacity',Math.min(1,Math.abs(b)));
  }
  updateMotionAttribute(mouthNode,'d',rank===1?'':giftShapePath(s.mouth));
  updateMotionAttribute(blush,'opacity',s.blush);
  updateMotionAttribute(shine,'opacity',s.shine);
  updateMotionAttribute(tear,'opacity',s.tear||0);
  if(lastOpacity!==sample.opacity){
   lastOpacity=sample.opacity;
   updateMotionAttribute(layer,'opacity',sample.opacity);
   for(let i=0;i<original.length;i++){
    const opacity=originalOpacity[i];
    original[i].style.opacity=(opacity===''?1:Number(opacity))*(1-sample.opacity);
   }
  }
 }
 function reset(){
  lastOpacity=undefined;
  updateMotionAttribute(layer,'opacity',0);
  for(let i=0;i<original.length;i++)original[i].style.opacity=originalOpacity[i];
 }
 draw({face:base,opacity:0});reset();
 return {draw,reset};
}

// Emotional staging only; sadness is never a gift outcome or a penalty.
export const emotionGroups=Object.freeze({
 '긍정 · 애착':{happy:'기쁨',delight:'환희',amused:'웃김',love:'애정',proud:'뿌듯함',grateful:'고마움',relief:'안도',calm:'편안함'},
 '호기심 · 사고':{surprise:'놀람',curious:'호기심',awe:'경이로움',confused:'혼란',focused:'집중',doubt:'의심',anticipation:'기대'},
 '낮은 에너지 · 컨디션':{sleepy:'졸림',tired:'피곤함',lazy:'늘어짐',bored:'지루함',yawn:'하품',asleep:'잠듦'},
 '불편 · 슬픔':{sad:'슬픔',disappointed:'실망',lonely:'외로움',worried:'걱정',fear:'두려움',embarrassed:'민망함',shy:'수줍음',angry:'화남',annoyed:'짜증',disgust:'싫음',cry:'울먹임'}
});
export const emotionNames=Object.freeze(Object.assign({},...Object.values(emotionGroups)));
const temperament={
 '조용한 관찰자':{energy:.66,look:0},
 '느긋한 꿈꾸미':{energy:.52,look:0},
 '수줍은 다정함':{energy:.72,look:-1.8},
 '장난꾸러기':{energy:1.08,look:0},
 '호기심 수집가':{energy:.9,look:1.5}
};
export function emotionalFace(mood,emotion){
 const {energy:k,look:g}=temperament[mood]||temperament['조용한 관찰자'];
 const result=(()=>{switch(emotion){
 case 'happy':return face(pair(x=>curve(x,48.6,-2.9*k,3.4+.35*k)),mouth(50,58.6,3.4+1.8*k,1.0+1.8*k,1.8),g<0?.36:0);
 case 'surprise':return face(pair(x=>open(x+g*.4,47,2.5+.9*k,3.6+1.1*k)),mouth(50,59,1.6+1.4*k,1.9+1.6*k,0),0,k>.8?.7:.15);
 case 'sad':return face(pair(x=>[x+g*.35,49.3,2.4+.35*k,2.0+.4*k,1.1]),mouth(50,59,2.6+1.4*k,1.0,-1.6-1.4*k));
 case 'shy':return face([open(40+g*.5,49,2.1,2.4),curve(58+g*.5,49,-1.6*k,3.1)],mouth(50,58.5,2.7+.65*k,.89,1.2),.3+.26*k);
 case 'calm':return face(pair(x=>curve(x,48.2,1.65,3.2)),mouth(50,58.3,2.8+.4*k,.9,1.35));
 case 'delight':return face(pair(x=>curve(x,47.5,-3.5*k,4.2)),mouth(50,59,5.8,3.5+1.2*k,1.3),.45,.1);
 case 'amused':return face([curve(41,48,-2.7*k,3.6),curve(59,49,-2*k,3.7)],mouth(51,59,5.4,2.6+k,2.4),.2);
 case 'love':return face(pair(x=>open(x,48,3.1,4)),mouth(50,58,3.9,1.35,2.6),.85,.85);
 case 'proud':return face([open(41,47,2.4,2.7),open(59,47,2.4,2.7)],mouth(51,57,4.3,1.1,2.1),.1,0,.2);
 case 'grateful':return face(pair(x=>curve(x,49,-1.9*k,3.1)),mouth(50,58.5,3.7,1.3,1.7),.5,.25);
 case 'relief':return face(pair(x=>curve(x,49,1.15,3.5)),mouth(50,59,3.4,1.8,.5),0);
 case 'curious':return face([open(42+g,47.5,2.8,4.2),open(60+g,48.5,2.4,3.1)],mouth(51,58,2.4,1.5,0),0,.35,-.3);
 case 'awe':return face(pair(x=>open(x,46,3.2,5.2)),mouth(50,60,3.4,2.4,0),0,1);
 case 'confused':return face([open(40,48,2.7,3.4),open(59,49,2.8,1.5)],mouth(49,59,2.7,.8,-.65),0,0,-.5);
 case 'focused':return face(pair(x=>open(x+g*.4,49,2.9,1.8)),mouth(50,57,2.8,.75,0),0,0,.55);
 case 'doubt':return face([open(39,48,2.5,1.6),open(57,47,2.4,3.2)],mouth(48,58.5,3.5,.75,-.5),0,0,.28);
 case 'anticipation':return face(pair(x=>open(x,47,2.8,3.9)),mouth(50,58,3.8,1.6,1.6),.25,.7);
 case 'sleepy':return face(pair(x=>[x,49.5,3.2,1.05,.7]),mouth(50,59,1.9,1.45,0));
 case 'tired':return face(pair(x=>[x,50,3.1,1.3,.15]),mouth(50,60,3.4,.9,-.7),0,0,-.45);
 case 'lazy':return face([curve(41,50,1.1,3.5),open(59,50,2.8,1.1)],mouth(48,59,3.5,.95,1.2));
 case 'bored':return face(pair(x=>[x-1.5,49,3.2,1.4,0]),mouth(48,58.5,3.8,.7,0));
 case 'yawn':return face(pair(x=>curve(x,49,1.3,3.5)),mouth(50,60,3.8,4.9,0));
 case 'asleep':return face(pair(x=>curve(x,50,1.85,3.6)),mouth(50,60,1.3,.8,0));
 case 'disappointed':return face(pair(x=>[x,49.5,2.9,1.6,.5]),mouth(50,59,4.1,.85,-1.2),0,0,-.35);
 case 'lonely':return face(pair(x=>open(x-1.2,50,2.3,3.1)),mouth(49,59,2.7,.85,-1.5),0,.35,-.6);
 case 'worried':return face(pair(x=>open(x,48.7,2.55,3.2)),mouth(50,59,3.1,1.1,-1.25),0,0,-.9);
 case 'fear':return face(pair(x=>open(x,47.5,3.1,4.6)),mouth(50,59,4,1.65,-1.1),0,.1,-.9);
 case 'embarrassed':return face([open(39,49,2.15,2.5),open(57,50,2.6,1.3)],mouth(48,59,2.1,1.35,-.25),.85,0,-.25);
 case 'angry':return face(pair(x=>[x,49,3.3,1.8,0]),mouth(50,59,4.1,1.4,-2.2*k),.28,0,1);
 case 'annoyed':return face([open(40,49,2.8,1.2),open(58,49.5,2.8,1.35)],mouth(49,58,3.4,.85,-.6),0,0,.72);
 case 'disgust':return face([curve(41,49,.7,3.1),open(60,48,2.4,1.8)],mouth(48.5,58.5,3.2,1.6,-1.8),0,0,.4);
 case 'cry':return face(pair(x=>curve(x,49,-1.3,3.5)),mouth(50,60,3.1,2.3,-1.8),0,0,-1,.9);
 default:throw Error('unknown emotion');
 }})();
 // Each temperament has a subtle different expressive amplitude and gaze.
 if(!['happy','surprise','sad','shy','calm'].includes(emotion)){
  result.eyes=result.eyes.map(([x,y,w,h,b])=>[x+g*.4,y,w*(.91+.12*k),h*(.88+.16*k),b*(.85+.2*k)]);
  result.mouth=result.mouth.map((v,i)=>i===2||i===3?v*(.86+.18*k):v);
 }
 return result;
}
