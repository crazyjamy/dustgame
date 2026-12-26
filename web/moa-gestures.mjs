// Shared SVG portrait and room gestures. Geometry and time curves from lmmwiki guide-gestures, light-1.
// All local coordinates are in the original 56 x 52 viewBox.
export const moaDuration=3200;
export const moaActions=['wave','joy','eager','surprise','shy','sleep','bored','proud'];
function portrait(mood){
  const ink='#431937', bright=['shy','peek','joy','eager','proud'].includes(mood);
  const path=(d,w=1.55)=>`<path d="${d}" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const pair=make=>[-1,1].map(side=>`<g transform="scale(${side} 1)">${make(side)}</g>`).join('');
  const cheeks=pair(()=>`<circle cx="10" cy="4" r="2.35" fill="#ff657f" opacity="${bright ? .64 : .42}"/><g fill="#fff2b2"><circle cx="8.8" cy="3.8" r=".55"/><circle cx="11" cy="4.7" r=".58"/><circle cx="11.5" cy="2.85" r=".42"/></g>`);
  const smile=path('M-2 3Q0 5.6 2 3',1.25);
  const mouth={eager:`<path d="M-2.1 3Q0 4 2.1 3Q0 8 -2.1 3" fill="${ink}"/>`,
   surprise:`<ellipse cy="4" rx="1.4" ry="1.7" fill="${ink}"/>`,shy:smile,peek:path('M-1.7 3q1.7 2 3.4 0',1.2),
   sleep:`<ellipse cy="4" rx="1.1" ry=".85" fill="${ink}"/>`,bored:path('M-1.2 3.6h2.4',1.2),proud:smile}[mood]||'';
  const eyes=pair(side=>{
   if(mood==='joy')return path('M3 0Q6 -6 9 0',2);
   if(mood==='sleep'||mood==='shy')return path('M3.8 0Q6 3.6 8.2 0');
   if(mood==='proud')return path('M3 0Q6 -4 9 0',1.9);
   const eager=mood==='eager',wide=mood==='surprise',small=mood==='bored'||mood==='peek';
   const light=eager?'<path d="M0 -2.4L.5 -.55 2 0 .5 .55 0 2.2 -.5 .55 -2 0 -.5 -.55Z" fill="#fffac2"/>':'<circle cx="-.85" cy="-1" r="1.12" fill="white"/><circle cx="1.2" cy="1" r=".5" fill="#ffdf94"/>';
   return `<g fill="${ink}" transform="translate(${6-(small?side*1.6:0)} 0) scale(${wide?1.14:small ? .82:1} ${wide?1.35:eager?1.12:small ? .68:1})"><circle r="3.1"/>${light}</g>`;
  });
  return {eyes,features:cheeks+mouth};
}
function setPortrait(n,mood,blink){
 if(n.current!==mood){
  n.current=mood;
  const {eyes,features}=portrait(mood);
  n['fairy-base'].style.display=['joy','calm'].includes(mood)?'inline':'none';
  n['fairy-eyes'].innerHTML=eyes;
  n['fairy-expression'].innerHTML=features;
 }
 transform(n['fairy-eyes'],`scale(1 ${blink})`);
}
const {sin,cos,PI}=Math,clamp=x=>Math.max(0,Math.min(1,x));
function ease(x){x=clamp(x);return x*x*(3-2*x)}
const ramp=(t,a,b)=>ease((t-a)/(b-a));
const envelope=(t,a,b,c,d)=>ramp(t,a,b)*(1-ramp(t,c,d));
const pulse=(t,center,r)=>envelope(t,center-r,center,center,center+r);
const arc=(t,a,b)=>{const u=clamp((t-a)/(b-a));return 4*u*(1-u)};
const mix=(a,b,t)=>a+(b-a)*t;
const around=(x,y,a,sx=1,sy=1)=>`translate(${x} ${y}) rotate(${a}) scale(${sx} ${sy}) translate(${-x} ${-y})`;
const transform=(el,v)=>el.setAttribute('transform',v);
// One closed contour per arm. Local +Y points from the palm to the shoulder.
// When folded, follow the hand angle so crossing the shoulder cannot flip the arm.
function armPose([x,y,angle],side,hips,center=22){
 const dx=center+6*side-x,dy=39-y;
 const length=Math.hypot(dx,dy),reach=ramp(length,2,7);
 const extended=Math.atan2(-dx,dy)*180/PI;
 const rotation=mix(angle,extended,reach);
 const end=mix(1.55,length-.85*reach,reach),width=mix(2.66,1.85,reach);
 const bow=side*(reach*Math.min(4.7,length*.34)+hips*.24);
 const h=2.92,base=width*1.34;
 const offset=bow*.32,curve=bow*.86;
 // Match the tangent at both ends of the rounded shoulder.
 const capX=offset-(curve-offset)*base/(end*.32);
 const outline=`M${-h} 0
  C${-h} -5.06 ${h} -5.06 ${h} 0
  C${h} ${end*.4} ${curve+width} ${end*.68} ${offset+width} ${end}
  C${capX+width} ${end+base} ${capX-width} ${end+base} ${offset-width} ${end}
  C${curve-width} ${end*.68} ${-h} ${end*.4} ${-h} 0Z`;
 return {outline,pose:`translate(${x} ${y}) rotate(${rotation})`};
}
function restArm(key,side,x,angle){
 const arm=armPose([x,38,angle],side,0);
 return `<g class="moa-${side<0?'left':'right'}"><path data-joint="arm${key}" d="${arm.outline}" transform="${arm.pose}"/></g>`;
}
const neutral=portrait('calm');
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
// Keep the original gradient stops so seeking never accumulates tint.
const tones=[
 ['#ffe4ac',.14],['#fff29a',.39],['#ff91b8',.42],['#fffbe5',.4],
 ['#ffa6a6',.39],['#9982d5',.42],['#8ce6de',.26],['#ffb547',.36]
];
const channels=hex=>hex.slice(1).match(/../g).map(v=>parseInt(v,16));
const colors=tones.map(([hex])=>channels(hex));
function tintBody(n,k,amount){
 if(!n.paint){

  n.paint=Array.from(n.layer.querySelectorAll('defs stop'))
   .map(stop=>{
    const hex=stop.getAttribute('stop-color');
    const rgb=channels(hex);
    // Preserve the white edge and the shadows beneath it.
    const weight=Math.max(...rgb)-Math.min(...rgb)<48 ? .3 : Math.max(...rgb)<180 ? .63 : 1;
    return {stop,hex,rgb,weight};
   });
 }
 const strength=Math.round(amount*tones[k][1]*100);
 if(n.tint===strength&&n.tone===k)return;
 n.tint=strength;n.tone=k;
 for(const {stop,hex,rgb,weight} of n.paint){
  const color=strength?'#'+rgb.map((v,i)=>{
   const target=colors[k][i];
   return Math.round(mix(v,target,weight*strength/100)).toString(16).padStart(2,'0');
  }).join(''):hex;
  stop.setAttribute('stop-color',color);
 }
}
function lightCue(t,k){

 const active=envelope(t,.15,k===3 ? .48 : .86,2.04,3.06);
 let beat=0;
 switch(k){
  case 0:beat=.55*pulse(t,1.1,.51);break;
  case 1:beat=pulse(t,.99,.32)+.8*pulse(t,1.8,.31);break;
  case 2:beat=.72*pulse(t,.83,.39)+pulse(t,1.45,.47);break;
  case 3:beat=pulse(t,.53,.34)+.28*pulse(t,.99,.24);break;
  case 4:beat=.35*pulse(t,1.94,.53);break;
  case 5:beat=-.46*active;break;
  case 6:beat=.67*pulse(t,1.35,.52);break;
  case 7:beat=.85*pulse(t,1.56,.58);break;
 }
 return {amount:active*(.8+.2*Math.max(0,beat)),beat};
}
function glimmer(star,x,y,beat,lift,base=''){
 const scale=1+.32*beat;
 const turn=beat*(lift>1?18:-15);
 const pose=beat?`translate(${beat*lift*.43} ${-beat*lift}) `+around(x,y,turn,scale,scale+.16*beat):'';
 if(base||pose)transform(star,(base+' '+pose).trim());
 else star.removeAttribute('transform');
 star.setAttribute('opacity',1+Math.min(0,beat));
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
 svg.dataset.gesture=action;
 if(!motion){
  drawMoa(rig,[1.14,.94,1.4,1,1.88,1.48,1.15,1.47][k],k);
  return;
 }
 let last=-Infinity;
 function animate(now){
  if(!svg.isConnected||rig.key!==key)return;
  const elapsed=Math.max(0,now-start);
  if(now-last>=30||elapsed>=moaDuration){
   drawMoa(rig,Math.min(elapsed,moaDuration)/1000,k);
   last=now;
  }
  if(elapsed<moaDuration)rig.frame=requestAnimationFrame(animate);
 }
 animate(performance.now());
}
