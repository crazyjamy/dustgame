// Shared SVG portrait and room gestures. Geometry and time curves from lmmwiki guide-gestures, light-1.
// All local coordinates are in the original 56 x 52 viewBox.
import {gestureDuration as moaDuration,gestureActions as moaActions,clamp,ramp,envelope,pulse,arc,mix,around,transform,armPose,tintBody,lightCue,glimmer,portrait,playGesture} from './fairy-motion.mjs?v=galaxy-stories-100-20261213';
export {moaDuration,moaActions};
function setPortrait(n,mood,blink){
 if(n.current!==mood){
  n.current=mood;
  const {eyes,features}=portrait('moa',mood);
  n['fairy-base'].style.display=['joy','calm'].includes(mood)?'inline':'none';
  n['fairy-eyes'].innerHTML=eyes;
  n['fairy-expression'].innerHTML=features;
 }
 transform(n['fairy-eyes'],`scale(1 ${blink})`);
}
const {sin,cos,PI}=Math;
function restArm(key,side,x,angle){
 const arm=armPose([x,38,angle],side,0);
 return `<g class="moa-${side<0?'left':'right'}"><path data-joint="arm${key}" d="${arm.outline}" transform="${arm.pose}"/></g>`;
}
const neutral=portrait('moa','calm');
const artwork=` <defs>
  <radialGradient id="fairy-fairy-1" cx="54%" cy="47%" r="57%">
   <stop stop-color="#956784"/><stop offset=".44" stop-color="#c37b89" class="moa-warm" style="--moa-base:#c37b89;--moa-gold:#ca704d"/><stop offset=".76" stop-color="#f6a084"/><stop offset=".92" stop-color="#ffc262"/><stop offset="1" stop-color="#fff1ac"/>
  </radialGradient>
  <radialGradient id="fairy-fairy-1-glow" cx="45%" cy="87%" r="72%">
   <stop stop-color="#fff5ad"/><stop offset=".38" stop-color="#ffbb6b"/><stop offset=".72" stop-color="#e99491" stop-opacity=".62"/><stop offset="1" stop-color="#f2799d" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="fairy-fairy-1-jelly" x2=".8" y2="1">
   <stop stop-color="#fff7c0"/><stop offset=".32" stop-color="#ffb755"/><stop offset=".67" stop-color="#f17375"/><stop offset="1" stop-color="#ffe59a"/>
  </linearGradient>
  <linearGradient id="fairy-fairy-1-plume" x2=".2" y2="1">
   <stop stop-color="#fff492"/><stop offset=".22" stop-color="#ff9760"/><stop offset=".51" stop-color="#c48192"/><stop offset=".77" stop-color="#956784"/><stop offset="1" stop-color="#ff9e69"/>
  </linearGradient>
  <radialGradient id="fairy-fairy-1-arm" cx="34%" cy="16%" r="94%">
   <stop stop-color="#ffefa9"/><stop offset=".29" stop-color="#ffbf60"/>
   <stop offset=".74" stop-color="#f87a69"/><stop offset="1" stop-color="#ffbb7b"/>
  </radialGradient>
 </defs>
 <g class="guide-lift"><g class="fairy-pose"><g class="fairy-attitude"><g class="moa-rest">
 <g data-joint="body">
  <g fill="url(#fairy-fairy-1-jelly)">
   <g data-joint="footL" transform="rotate(-15 20 44)"><ellipse cx="20" cy="46" rx="2.8" ry="4.1"/></g>
   <g data-joint="footR" transform="rotate(-22 28 44)"><ellipse cx="28" cy="45" rx="2.7" ry="3.9"/></g>
   <path data-joint="torso" d="M15 39Q15 33 22 32C31 32 36 44 26 46Q15 48 15 39Z" fill="url(#fairy-fairy-1)"/>
  </g>
  <g data-joint="head">
  <g class="moa-tail"><g class="guide-follow"><g data-joint="moa-tail" fill="url(#fairy-fairy-1-plume)">
   <path d="M21 14C24 10 34 13 29 8C26 4 32 2 38 4S49 8 50 3C52 13 41 10 39 13S35 22 29 24Z"/>
   <path d="M28 17C42 21 41 7 50 13Q52 15 51 17C47 12 46 20 41 22Q34 26 30 26Z"/>
   <path d="M26 13Q37 12 31 7Q34 4 42 7Q34 6 36 10Q37 14 26 16Z" fill="#ffc976" stroke="none"/>
  </g></g></g>
  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#fairy-fairy-1)"/>
  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#fairy-fairy-1-glow)" stroke="#fff3ae" stroke-opacity=".35" stroke-width=".25"/>
  <path d="M8 20Q14 10 28 12C20 13 22 18 12 19Q17 16 17 15Z" fill="#ffca69" opacity=".65"/>
  <ellipse cx="14" cy="13.4" rx="4.2" ry="1.2" transform="rotate(-26 14 13.4)" fill="#fff9d5"/>
  <ellipse class="fairy-sheen" cx="19" cy="12" rx="3.1" ry=".9" fill="#fff" opacity=".26"/>
  <g fill="#fffac1"><circle cx="8" cy="19" r=".8"/><circle cx="24" cy="14" r=".56"/><circle cx="34" cy="16" r=".5"/><path class="moa-glint" data-joint="twinkle" d="M30 14L30.6 16.4L33 17L30.6 17.5L30 20L29.4 17.5L27 17L29.4 16.4Z"/></g>
<g data-joint="face">
   <g transform="translate(20.25 25)"><g class="fairy-eyes" data-joint="fairy-eyes">${neutral.eyes}</g></g>
   <g data-joint="fairy-base"><path d="M18 28Q20 29 22.5 28C22.5 32 18 32 18 28" fill="#6b203e"/>
  <path d="M19 30.4Q20 29.4 21.6 30.4Q20 32 19 30.4" fill="#fa7085"/></g><g class="fairy-expression" data-joint="fairy-expression" transform="translate(20.25 25)">${neutral.features}</g>
</g></g>
  <g class="moa-star" data-joint="moa-star"><path d="M20.5 33L22 36L25 37.5L22 39L20.5 42L19 39L16 37.5L19 36Z" fill="#fffce0" stroke="#ffcc55" stroke-width=".45"/></g>
 <g fill="url(#fairy-fairy-1-arm)" stroke="none">
  ${restArm("L",-1,15,34)}${restArm("R",1,26.5,-34)}
 </g></g></g></g></g></g>
 <g data-joint="drifting-lights" opacity="0">
  <ellipse rx="1.45" ry="1.05" fill="url(#fairy-fairy-1-jelly)"/>
  <circle r="1" fill="#fff6ad"/>
 </g>`;

// Each icon is complete before insertion, including guides that never run a room tick.
export function cometMoa(key,cls=''){
 return `<svg class="material-icon fairy-art comet-moa ${cls}" data-fairy="fairy" data-moa-rig="" viewBox="0 0 56 52" fill="none" stroke="none" aria-hidden="true">${artwork.replaceAll('fairy-fairy-1',key)}</svg>`;
}
function movement(t,k){
 const a=envelope(t,.23,.84,2.22,2.93),lead=envelope(t,.08,.48,2.34,3.03);
 const sway=sin(t*PI/1.6),float=-.75*(1-cos(t*PI/1.6));
 let y=float,lean=0,tilt=0,press=0,feet=0,gazeX=0,gazeY=0,starX=20.5,starY=37.5,starAngle=0,starSize=1-.33*a;
 const left=[15,38,34],right=[26.5,38,-34];
 function to(hand,x,y,angle,v=a){hand[0]=mix(hand[0],x,v);hand[1]=mix(hand[1],y,v);hand[2]=mix(hand[2],angle,v)}
 const jump=u=>5*arc(u,.57,1.27)+2.65*arc(u,1.48,2.02);
 switch(k){
  case 0:{
   const wave=u=>sin((u-.66)*PI*3.25);
   const w=wave(t),v=wave(t-.14);
   to(left,7+2.05*w,30+.8*w,22*w-17,envelope(t,.22,.73,2.20,2.81));
   to(right,35.8+2.25*v,29.4-.8*v,22*v+17,envelope(t,.34,.85,2.32,2.93));
   lean=4*a*sin(t*PI*1.5);tilt=-4*lead;feet=10*a*w;gazeX=-.65*lead;break;
  }
  case 1:{
   const h=jump(t);
   press=.11*pulse(t,.47,.28)+.095*pulse(t,1.36,.2)+.06*pulse(t,2.11,.2)-.011*h;
   y+=press*8-h;feet=h*4.2;tilt=2.6*h/5;
   const up=envelope(t,.44,.86,1.05,1.53)+.82*envelope(t,1.53,1.75,1.92,2.39);
   to(left,6.1,33-8*up,-46+21*up,envelope(t,.28,.64,2.05,2.66));
   to(right,37.9,33-8*up,46-21*up,envelope(t,.35,.71,2.12,2.73));
   starSize=1+.25*h/5;break;
  }
  case 2:{
   const bob=sin(t*PI*4)*a;
   to(left,11.5,30.6+.55*bob,14);to(right,30,30.6-.55*bob,-14,envelope(t,.31,.92,2.27,2.99));
   y-=a+.45*bob;feet=17*a+5*bob;tilt=3*lead;gazeY=-.75*lead;break;
  }
  case 3:{
   const recoil=pulse(t,.41,.31);
   lean=6*recoil;tilt=2*lead;press=-.05*recoil+.04*pulse(t,.8,.26);y-=2.2*recoil;
   to(left,17,30,18,envelope(t,.32,.69,1.85,2.78));to(right,23.5,30,-19,envelope(t,.38,.76,1.93,2.86));
   gazeY=-.7*lead;feet=-14*recoil;break;
  }
  case 4:{
   const peek=envelope(t,1.29,1.85,2.12,2.65);
   tilt=-5*a;lean=-3*a;y+=1.4*a;
   to(left,14,26.6,12);to(right,26.7+2*peek,25.5+6.5*peek,-13-25*peek,envelope(t,.33,.91,2.22,2.87));
   gazeX=peek;break;
  }
  case 5:{
   const rub=sin((t-.87)*PI*3.5)*envelope(t,.8,1,1.96,2.21);
   tilt=-8*lead;press=.055*a;y+=a*1.7;
   to(left,13+1.2*rub,26.5-.9*rub,39+14*rub);
   to(right,25,39,-45);starX+=1.8*a;gazeY=.4*a;break;
  }
  case 6:{
   const u=clamp((t-.8)/1.04),air=4*u*(1-u),load=pulse(t,.63,.26),catching=pulse(t,1.96,.23);
   const l=envelope(t,.15,.63,.86,1.5),r=envelope(t,1.21,1.79,2.04,2.87);
   starX=mix(20.5,7.5+27*u,envelope(t,.13,.65,2.04,2.83));
   starY=37.5-4.2*(l+r)-18*air+2*(load+catching);
   starAngle=180*u;starSize=1-.2*(l+r)-.15*air;
   to(left,7.5,38+2*load-2*pulse(t,.87,.18),-45,l);
   to(right,34.5,38+2*catching,45,r);
   gazeX=(starX-20.5)*.15;gazeY=1.35*lead-2.8*air;
   tilt=4*(r-l);press=.06*(load+catching);feet=9*air;break;
  }
  case 7:{
   to(left,14.7,40,32);to(right,30,40,-32);
   tilt=-5*a+7*pulse(t,1.77,.36);lean=3*a;press=-.042*a;gazeY=-.7*a;
   y-=a;starSize=1+.16*a;break;
  }
 }
 return {a,sway,left,right,y,lean,tilt,press,feet,gazeX,gazeY,starX,starY,starAngle,starSize};
}

// Bind the absolute SVG control points once. The root stays attached to the head.
// Highlights follow the same strand, while the smaller lock has its own timing.
const locks=Array.from(artwork.split('data-joint="moa-tail"')[1].split('</g>')[0].matchAll(/<path d="([^"]+)"/g),
 m=>m[1].split(/(\d+ \d+)/).map((v,i)=>i%2?v.split(' ').map(Number):v));
function hairAt(t,k,state){
 const period=moaDuration/1000;
 // Sample head movement on the same timeline as the hands, including when scrubbing.
 const samples=[state];
 for(let i=1;i<=8;i++)samples.push(movement((t+period-i*.04)%period,k));
 const headY=s=>s.y+31*s.press+.28*(s.lean+s.tilt);
 const headX=s=>.53*s.lean+.34*s.tilt;
 const amp=k===5 ? .53 : 1;
 function point(x,y,short=false){
  const u=clamp((x-28)/23);
  if(!u)return [x,y];
  const lag=u*(short?5.6:7.6),i=Math.floor(lag);
  const delta=fn=>mix(fn(samples[i]),fn(samples[i+1]),lag-i)-fn(state);
  const phase=2*PI*t/period-(short?1.05:0);
  const ripple=amp*(2.25*sin(phase-2.65*u)+.64*sin(2*phase-3.9*u));
  const dy=u*(ripple+2.4*Math.tanh(delta(headY)*.15));
  const dx=u*(.72*amp*sin(phase-2*u+.6)+.42*delta(headX));
  return [x+dx,y+dy];
 }
 const paths=locks.map((parts,i)=>parts.map(v=>{
  if(typeof v==='string')return v;
  return point(v[0],v[1],i===1).map(c=>c.toFixed(3)).join(' ');
 }).join(''));
 return {paths,roots:[point(43,7),point(51,17,true)]};
}
// Keep a released light in the SVG coordinate system so it can drift
// independently of the next head movement. All times are local to the loop.

function lightOrigin(s,[x,y]){
 const rotate=(x,y,a)=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)];
 const [u,v]=rotate(x-22,y-32,s.tilt*PI/180);
 const [dx,dy]=rotate(u*(1+.5*s.press),(v-11)*(1-s.press),s.lean*PI/180);
 return {x:22+dx,y:43+s.y+dy};
}
const lights=moaActions.map((_,k)=>[
 [[2.94,1.39],[1.38,1.25]],[[.58,1.36]]
 ].map((bursts,strand)=>bursts.map(([start,life])=>{
 const state=movement(start,k);
 return {start,life,origin:lightOrigin(state,hairAt(start,k,state).roots[strand])};
})));
function drift(t,k,state=movement(t,k),roots=hairAt(t,k,state).roots){
 const period=moaDuration/1000;
 return lights[k].map((bursts,i)=>{
  for(const {start,life,origin} of bursts){
   const u=((t-start+period)%period)/life;
   if(u>=1)continue;
   const fade=envelope(u,0,.24,.55,1);
   const lift=sin(u*PI);
   const tip=lightOrigin(state,roots[i]);
   const release=ramp(u,.08,.75);
   const x=mix(tip.x,origin.x,release)+(i?5.6:9.6)*u+(i?1.45:-1.3)*lift;
   const y=mix(tip.y,origin.y,release)-(i?8:9.2)*u-(i ? .45 : 2.8)*lift;
   const size=(.38+.72*fade)*(1-.24*u);
   return {x,y,size,opacity:fade};
  }
  return null;
 });
}
function drawArms(n,left,right,hips=0){
 for(const [joint,pose] of [[n.armL,armPose(left,-1,hips)],[n.armR,armPose(right,1,hips)]]){
  joint.setAttribute('d',pose.outline);
  transform(joint,pose.pose);
 }
}

// Reach from the same shoulders as the wave. Follow the latest pointer rather
// than queuing a separate transition for every move event.
export function reachMoa(svg,x=0,y=0){
 if(svg.dataset.moaRig===undefined||svg.dataset.gesture)return;
 const rig=joints(svg);
 rig.target=[x,y];
 if(rig.reaching)return;
 rig.reaching=true;
 let last=performance.now();
 function follow(now){
  if(!svg.isConnected||!rig.reaching)return;
  const [tx,ty]=rig.target;
  const blend=1-Math.exp(-(now-last)/60);
  last=now;
  const dx=mix(rig.dx||0,tx,blend),dy=mix(rig.dy||0,ty,blend);
  rig.reaching=Math.hypot(dx-tx,dy-ty)>.015;
  rig.dx=rig.reaching?dx:tx;
  rig.dy=rig.reaching?dy:ty;
  const hand=(side,base)=>{
   const toward=Math.max(0,side*rig.dx);
   return [base+rig.dx*1.2+side*toward*2.3,38+rig.dy*3-toward*2.5,-side*34];
  };
  drawArms(rig,hand(-1,15),hand(1,26.5));
  if(rig.reaching)rig.reachFrame=requestAnimationFrame(follow);
 }
 rig.reachFrame=requestAnimationFrame(follow);
}

function drawMoa(n,t,k){
 const state=movement(t,k);
 const {a,sway,left,right,y,lean,tilt,press,feet,gazeX,gazeY,starX,starY,starAngle,starSize}=state;
 const hair=hairAt(t,k,state),drops=drift(t,k,state,hair.roots);
 const blink=1-.95*pulse(t,2.98,.085);
 const expressive=t>.16&&t<2.79;
 const hips=k===7?a:0;
 drawArms(n,left,right,hips);
 const cue=lightCue(t,k);
 tintBody(n,k,cue.amount);
 glimmer(n.twinkle,30,17,cue.beat,1.65);
 transform(n.body,`translate(0 ${y}) `+around(22,43,lean,1+.5*press,1-press));
 transform(n.head,around(22,32,tilt));
 const tail=n['moa-tail'].children;
 hair.paths.forEach((d,i)=>tail[i].setAttribute('d',d));
 drops.forEach((drop,i)=>{
  const light=n['drifting-lights'].children[i];
  light.setAttribute('opacity',drop?.opacity??0);
  if(drop)transform(light,`translate(${drop.x} ${drop.y}) rotate(-28) scale(${drop.size})`);
  else light.removeAttribute('transform');
 });
 transform(n.face,`translate(${gazeX} ${gazeY})`);
 transform(n.footL,around(20,44,-15+feet+4*sway));transform(n.footR,around(28,44,-22-feet-4*sway));
 glimmer(n['moa-star'],20.5,37.5,cue.beat*(k===6 ? .78 : .48),0,`translate(${starX-20.5} ${starY-37.5}) `+around(20.5,37.5,starAngle,starSize,starSize));
 let mood=expressive&&k!==0?moaActions[k]:'calm';
 if(k===4&&t>1.58&&t<2.32)mood='peek';
 setPortrait(n,mood,blink);

}

// Every surface uses the same joints. CSS animates the reaction wrappers between gestures.
const rigs=new WeakMap();
function joints(svg){
 let rig=rigs.get(svg);
 if(!rig){
  rig={layer:svg};
  for(const el of svg.querySelectorAll('[data-joint]'))rig[el.dataset.joint]=el;
  rigs.set(svg,rig);
 }
 return rig;
}
export function moaPortrait(svg,mood,beaming){
 if(svg.dataset.gesture)return;
 const rig=joints(svg),face=beaming?'joy':mood;
 if(rig.current!==face)setPortrait(rig,face,1);
}
export function updateMoa(svg,action,start,motion){
 if(svg.dataset.moaRig===undefined)return;
 const rig=joints(svg);
 const k=moaActions.indexOf(action),key=action+':'+start+':'+motion;
 if(rig.key===key)return;
 if(rig.reaching)cancelAnimationFrame(rig.reachFrame);
 rig.reaching=false;
 rig.dx=rig.dy=0;
 if(rig.frame)cancelAnimationFrame(rig.frame);
 rig.key=key;
 rig['drifting-lights'].setAttribute('opacity',k<0?0:1);
 if(k<0){
  delete svg.dataset.gesture;
  drawMoa(rig,0,0);
  if(action==='ready')setPortrait(rig,'joy',1);
  return;
 }
 playGesture(svg,rig,action,start,motion,drawMoa);
}
