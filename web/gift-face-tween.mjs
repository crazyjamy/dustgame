// Stable morph topology: two filled eye outlines, one mouth outline, accents.
// Each shape is [centerX, centerY, halfWidth, halfHeight, curvature].
const open=(x,y=48,rx=2.5,ry=3.6)=>[x,y,rx,ry,0];
const curve=(x,y=48,bend=-2.2,rx=3.5)=>[x,y,rx,.92,bend*.82];
const pair=fn=>[fn(41),fn(59)];
const mouth=(x=50,y=58,rx=3.8,ry=1.2,bend=1.5)=>[x,y,rx,ry,bend];
const face=(eyes,m=mouth(),blush=0,shine=0)=>({eyes,mouth:m,blush,shine});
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
 return {eyes:a.eyes.map((v,i)=>mixShape(v,b.eyes[i],t)),mouth:mixShape(a.mouth,b.mouth,t),blush:mix(a.blush,b.blush,t),shine:mix(a.shine,b.shine,t)};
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
export function mountGiftFace(gaze,base,rank){
 const ns='http://www.w3.org/2000/svg',original=[...gaze.children].filter(el=>!el.classList.contains('reaction-mouth'));
 const make=(tag,attrs,parent)=>{const node=gaze.ownerDocument.createElementNS(ns,tag);for(const [key,value] of Object.entries(attrs))node.setAttribute(key,value);parent.append(node);return node;};
 const layer=make('g',{class:'gift-expression',fill:'#352743',opacity:0},gaze);
 const rounded={stroke:'#352743','stroke-width':'.52','stroke-linejoin':'round','stroke-linecap':'round'};
 const left=make('path',rounded,layer),right=make('path',rounded,layer),mouthNode=make('path',rounded,layer);
 const blush=make('g',{fill:'#d88b99',opacity:0},layer),shine=make('g',{fill:'#fff',opacity:0},layer);
 for(const x of [33,67])make('ellipse',{cx:x,cy:55,rx:3.3,ry:1.7},blush);
 const glints=[40,58].map(x=>make('circle',{cx:x,cy:45.5,r:.9},shine));
 function draw(sample){
  const s=sample.face;
  left.setAttribute('d',giftShapePath(s.eyes[0]));right.setAttribute('d',giftShapePath(s.eyes[1]));
  mouthNode.setAttribute('d',rank===1?'':giftShapePath(s.mouth));
  blush.setAttribute('opacity',s.blush);shine.setAttribute('opacity',s.shine);
 for(let i=0;i<2;i++){const [x,y]=s.eyes[i];glints[i].setAttribute('cx',x-1);glints[i].setAttribute('cy',y-1.5);}
  layer.setAttribute('opacity',sample.opacity);for(const el of original)el.style.opacity=1-sample.opacity;
 }
 function reset(){layer.setAttribute('opacity',0);for(const el of original)el.style.opacity='';}
 draw({face:base,opacity:0});reset();
 return {draw,reset};
}

// Emotional staging only; sadness is never a gift outcome or a penalty.
export const emotionNames=Object.freeze({happy:'기쁨',surprise:'놀람',sad:'슬픔',shy:'수줍음',calm:'편안함'});
const temperament={
 '조용한 관찰자':{energy:.66,look:0},
 '느긋한 꿈꾸미':{energy:.52,look:0},
 '수줍은 다정함':{energy:.72,look:-1.8},
 '장난꾸러기':{energy:1.08,look:0},
 '호기심 수집가':{energy:.9,look:1.5}
};
export function emotionalFace(mood,emotion){
 const {energy:k,look:g}=temperament[mood]||temperament['조용한 관찰자'];
 switch(emotion){
 case 'happy':return face(pair(x=>curve(x,48.6,-2.9*k,3.4+.35*k)),mouth(50,58.6,3.4+1.8*k,1.0+1.8*k,1.8),g<0?.36:0);
 case 'surprise':return face(pair(x=>open(x+g*.4,47,2.5+.9*k,3.6+1.1*k)),mouth(50,59,1.6+1.4*k,1.9+1.6*k,0),0,k>.8?.7:.15);
 case 'sad':return face(pair(x=>[x+g*.35,49.3,2.4+.35*k,2.0+.4*k,1.1]),mouth(50,59,2.6+1.4*k,1.0,-1.6-1.4*k));
 case 'shy':return face([open(40+g*.5,49,2.1,2.4),curve(58+g*.5,49,-1.6*k,3.1)],mouth(50,58.5,2.7+.65*k,.89,1.2),.3+.26*k);
 case 'calm':return face(pair(x=>curve(x,48.2,1.65,3.2)),mouth(50,58.3,2.8+.4*k,.9,1.35));
 default:throw Error('unknown emotion');
 }
}
