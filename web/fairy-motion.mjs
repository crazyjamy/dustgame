// Shared curves and portrait details from the light-1 gesture study (56 × 52).
export const gestureDuration=3200;
export const gestureActions=['wave','joy','eager','surprise','shy','sleep','bored','proud'];
const clamp=x=>Math.max(0,Math.min(1,x));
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
 const extended=Math.atan2(-dx,dy)*180/Math.PI;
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
   const target=n.moon&&k!==5&&i===2?Math.max(v,colors[k][i]):colors[k][i];
   return Math.round(mix(v,target,weight*strength/100)).toString(16).padStart(2,'0');
  }).join(''):hex;
  stop.setAttribute('stop-color',color);
 }
}
function lightCue(t,k,id){
 const moon=id==='lumi',planet=id==='nari';
 const active=envelope(t,.15,k===3 ? .48 : .86,2.04,3.06);
 let beat=0;
 switch(k){
  case 0:beat=.55*pulse(t,planet?1.38:1.1,.51);break;
  case 1:beat=moon?pulse(t,1.04,.66):pulse(t,.99,.32)+.8*pulse(t,planet?1.65:1.8,.31);break;
  case 2:beat=.72*pulse(t,.83,.39)+pulse(t,1.45,.47);break;
  case 3:beat=pulse(t,moon ? .61 : .53,.34)+.28*pulse(t,.99,.24);break;
  case 4:beat=.35*pulse(t,1.94,.53);break;
  case 5:beat=-.46*active;break;
  case 6:beat=.67*pulse(t,moon?1.19:planet?1.84:1.35,.52);break;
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

function portrait(id,mood){
 const moa=id==='moa',lumi=id==='lumi',ink=moa?'#431937':'#301d4d';
 const shy=mood==='shy'||mood==='peek', bright=shy||['joy','eager','proud'].includes(mood);
 const path=(d,w=1.55)=>`<path d="${d}" stroke="${ink}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 const pair=make=>[-1,1].map(side=>`<g transform="scale(${side} 1)">${make(side)}</g>`).join('');
 const cheeks=pair(()=>lumi?
  `<g fill="#ff87ac" opacity="${shy ? .9 : bright ? .7 : .54}"><ellipse cx="9.65" cy="3.7" rx="3.05" ry="1.45" opacity=".55"/><ellipse cx="9.65" cy="3.7" rx="2.45" ry="1.05" opacity=".65"/></g>`:
  moa?`<circle cx="10" cy="4" r="2.35" fill="#ff657f" opacity="${bright ? .64 : .42}"/><g fill="#fff2b2"><circle cx="8.8" cy="3.8" r=".55"/><circle cx="11" cy="4.7" r=".58"/><circle cx="11.5" cy="2.85" r=".42"/></g>`:
  `<path d="M7.4 4.8l1.4 -2.2M10.2 4.8l1.4 -2.2${bright?'M13 4.8l1.4 -2.2':''}" stroke="#f04377" opacity="${bright ? .95 : .76}" stroke-width="1.32" stroke-linecap="round"/>`);
 const smile=path('M-2 3Q0 5.6 2 3',1.25);
 const mouth={
  eager:`<path d="M-2.1 3Q0 4 2.1 3Q0 8 -2.1 3" fill="${ink}"/>`,
  surprise:`<ellipse cy="4" rx="1.4" ry="1.7" fill="${ink}"/>`,
  shy:smile,peek:path('M-1.7 3q1.7 2 3.4 0',1.2),
  sleep:`<ellipse cy="4" rx="1.1" ry=".85" fill="${ink}"/>`,
  bored:path('M-1.2 3.6h2.4',1.2),
  proud:lumi||moa?smile:path('M-2.7 3Q0 6.2 2.7 2.5',1.4)
 }[mood]||'';
 const eyes=pair(side=>{
  if(mood==='joy')return lumi?path('M3.7 .25Q6 -4.2 8.3 .25',1.65):moa?path('M3 0Q6 -6 9 0',2):path('M8.6 -2.3L3.8 0 8.6 1.7',1.85);
  if(mood==='sleep'||mood==='shy')return lumi?path(mood==='sleep'?'M3.8 0Q6 1.8 8.3 0':'M3.9 -.35Q6 2.9 8.1 -.35',1.4):moa?path('M3.8 0Q6 3.6 8.2 0'):path(mood==='sleep'?'M3.7 .2Q6 1.5 9 -.6':'M8 -1.9L3.7 .1 8 1.4');
  if(mood==='proud'){
   if(lumi)return path('M3.5 .25Q6 -2.8 8.5 .25',1.55);
   if(moa)return path('M3 0Q6 -4 9 0',1.9);
   if(side===1)return path('M8 -2L3.5 0 8.6 1',1.9);
  }
  const eager=mood==='eager',wide=mood==='surprise',small=mood==='bored'||mood==='peek';
  const shape=lumi?'<ellipse rx="2.08" ry="3.15"/><ellipse cy="1.63" rx="1.28" ry=".83" fill="#7773c9" opacity=".72"/>':
   moa?'<circle r="3.1"/>':'<path d="M-2.75 0C-2.6 -2.9 .9 -2.35 3.15 -2.95C3.35 .3 2.05 2.85 -.45 2.7Q-2.85 2.5 -2.75 0Z"/>';
  const shine=lumi?`<circle cx="${-.52*side}" cy="-1.16" r=".89" fill="#fff"/>`:
   moa?'<circle cx="-.85" cy="-1" r="1.12" fill="white"/><circle cx="1.2" cy="1" r=".5" fill="#ffdf94"/>':
   '<circle cx="-.25" cy="-.65" r=".97" fill="white"/>';
  const star='<path d="M0 -2.4L.5 -.55 2 0 .5 .55 0 2.2 -.5 .55 -2 0 -.5 -.55Z" fill="#fffac2"/>';
  if(lumi){
   const x=5.65+(small ? side*.7 : 0);
   const sx=wide ? 1.26 : eager ? 1.15 : small ? .92 : 1;
   const sy=wide ? 1.13 : small ? .76 : 1;
   return `<g fill="${ink}" transform="translate(${x} ${small ? -.45 : 0}) scale(${sx} ${sy})">${shape}${eager?star:shine}</g>`;
  }
  const x=6+(small?side*(moa?-1.6:1.4):0);
  return `<g fill="${ink}" transform="translate(${x} 0) scale(${wide?1.14:small ? .82:1} ${wide?1.35:eager?1.12:small ? .68:1})">${shape}${eager?star:shine}</g>`;
 });
 return {eyes,features:cheeks+mouth};
}

export {clamp,ramp,envelope,pulse,arc,mix,around,transform,armPose,tintBody,lightCue,glimmer,portrait};

// The director owns time, so a replaced SVG resumes at the same point.
export function playGesture(svg,rig,action,start,motion,draw){
 const k=gestureActions.indexOf(action),key=rig.key;
 svg.dataset.gesture=action;
 if(!motion){
  draw(rig,[1.14,.94,1.4,1,1.88,1.48,1.15,1.47][k],k);
  return;
 }
 let last=-Infinity;
 function animate(now){
  if(!svg.isConnected||rig.key!==key)return;
  const elapsed=Math.max(0,now-start);
  if(now-last>=30||elapsed>=gestureDuration){
   draw(rig,Math.min(elapsed,gestureDuration)/1000,k);
   last=now;
  }
  if(elapsed<gestureDuration)rig.frame=requestAnimationFrame(animate);
 }
 animate(performance.now());
}
