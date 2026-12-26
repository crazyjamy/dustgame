import {gestureActions,envelope,pulse,mix,around,transform,armPose,tintBody,lightCue,glimmer,portrait,playGesture} from './fairy-motion.mjs?v=galaxy-stories-100-20261213';
// Lumi and Nari share the same joints in the room, reward panels and help cards.
const {sin,cos,PI}=Math;
function guideMotion(t,k,moon){
 const a=envelope(t,.18,.82,2.29,3.02);
 const b=envelope(t,.31,.98,2.39,3.1);
 const wave=sin(t*PI/1.6),bob=sin(PI*(t-.76)*3)*a;
 const c=moon?23:28;
 let y=(cos(t*PI/1.6)-1)*(moon?1.25:.75),tilt=0,lean=0,press=0,kick=0;
 let open=0,fold=0,angle=2.8*wave,rise=0,look=0,lookY=0;
 const l=[c-6.8,38,32],r=[c+6.8,38,-32];
 function move(hand,x,y,rot,v=a){
  hand[0]=mix(hand[0],c+x,v);hand[1]=mix(hand[1],y,v);hand[2]=mix(hand[2],rot,v);
 }
 if(moon){
  switch(k){
   case 0:
    move(r,12+2*sin(3*PI*t),30+wave,32+24*wave);
    move(l,-4,37,30,b);lean=-4*a;tilt=-3*b;open=.35*b;kick=8*wave;look=.65*a;break;
   case 1:
    move(l,-2.7,35,24);move(r,2.7,35,-24,b);open=.9*a;
    y-=2.2*a;tilt=-5*b;kick=13*b;break;
   case 2:
    move(l,0,36,55);move(r,9,37,-20,b);
    tilt=6*b;open=.35*a;lookY=-.9*a;y-=.45*bob;break;
   case 3:{
    const recoil=pulse(t,.55,.42);
    move(l,-13,33,-53);move(r,13,32,53,b);
    open=a+.4*recoil;lean=6*recoil;tilt=4*a;y-=2.5*recoil;kick=-11*a;break;
   }
   case 4:
    move(l,-4,34.5,30);move(r,4,34.5,-30,b);
    fold=b;tilt=-7*a;press=.05*a;lookY=a;break;
   case 5:
    move(l,-9,32,30);move(r,-3.4,34,65,b);
    tilt=-17*b;lean=-5*b;press=.05*a;fold=.45*b;y+=a*2;kick=-10*b;break;
   case 6:
    move(l,-13,28,-25);move(r,13,27,25,b);
    open=a;lean=5*wave*a;press=-.045*a;lookY=-1.25*a;kick=17*b;break;
   case 7:
    move(l,-2.6,36,38);move(r,2.6,36,-38,b);
    tilt=-4*a;press=.065*pulse(t,1.46,.5);y+=press*23;open=.35*b;break;
  }
 }else{
  switch(k){
   case 0:{
    const bow=envelope(t,.32,1.12,1.44,2.34);
    move(l,-3,38,32);move(r,3,38,-32);
    y+=3.4*bow;press=.105*bow;tilt=3*bow;lookY=1.35*bow;angle+=9*bow;rise=1.5*bow;break;
   }
   case 1:{
    const clap=pulse(t,.94,.23)+pulse(t,1.59,.23);
    move(l,-9.6+6.75*clap,35,-8+34*clap);
    move(r,9.6-6.75*clap,35,8-34*clap);
    y-=1.5*clap;angle+=6*clap;tilt=4*b;kick=13*clap;break;
   }
   case 2:
    move(l,-2.8,35+.6*bob,28);move(r,2.8,35+.6*bob,-28);
    y-=1.7*bob;press=.035*bob;angle+=3.5*bob;kick=9*a;lookY=-.6*a;break;
   case 3:{
    const jolt=pulse(t,.46,.35);
    angle+=21*a+6*jolt;rise=1.2*a;tilt=-4*b;
    move(l,-11,30.3,12);move(r,11,33,-8,b);
    y-=2.2*jolt;lookY=.8*b;kick=12*jolt;break;
   }
   case 4:
    move(l,-4+1.1*bob,36+.85*bob,36);move(r,4-1.1*bob,36-.85*bob,-36);
    tilt=-6*a;rise=-3.8*b;angle+=5*b;lookY=.8*a;break;
   case 5:
    move(r,1.5,27,-16,b);move(l,-6,39,30);
    tilt=6*a;angle+=7*b;rise=1.7*b;press=.055*a;y+=1.6*a;break;
   case 6:
    move(r,12+2*wave,30+2*wave,16,b);
    move(l,-5,39,39);
    angle+=10*wave*a;look=1.1*wave;lookY=.8*a;tilt=4*wave;break;
   case 7:
    move(l,3.7,38,66);move(r,-3.7,36,-68,b);
    press=-.045*a;tilt=-5*b;angle+=7*b;y-=1.1*a;kick=8*b;break;
  }
 }
 return {a,c,l,r,y,lean,tilt,press,kick,open,fold,angle,rise,look,lookY};
}

// Each wing bends at its tip, with a delayed trailing edge.
function wings(n,t,v,beat){
 const {open,fold}=v;
 for(const dir of [-1,1]){
  const flutter=sin(t*PI*1.25+dir*.23)*(1-.68*fold);
  const width=13.5+open*2.2+flutter*1.1-3.4*fold;
  const height=11+open*4+flutter*2.3-12*fold;
  const x=dir<0?12:35;
  const wing=dir<0?n.wingL:n.wingR;
  wing.setAttribute('d',`M${x} 34 C${x-dir*3} 28 ${x+dir*(width-3)} ${29-height} ${x+dir*width} ${32-height}
    C${x+dir*(width+3)} ${35-height*.48} ${x+dir*(width*.52)} ${38+fold*3} ${x} 34Z`);
 }
 n.veil.setAttribute('opacity',fold*.92);
 for(const [i,side] of [-1,1].entries()){
  const x=23+side*(15-3*fold);
  const tip=x-side*13*fold;
  n.veil.children[i].setAttribute('d',`M${x} 31 Q${x+side*4} 45 ${tip} 43 Q${tip+side*3} 36 ${x} 31Z`);
 }
 glimmer(n['lumi-star'],37,13.5,beat,2.45);
}
function ring(n,t,k,v,beat){
 const lag=guideMotion((t+3.06)%3.2,k,false);
 const pose=`translate(0 ${mix(v.rise,lag.rise,.4)}) `+around(28,22,mix(v.angle,lag.angle,.45));
 transform(n.back,pose);transform(n.front,pose);
 const orbit=k===6?envelope(t,.42,1.83,2.07,2.99):0;
 const theta=PI*(.29+.41*orbit+.04*sin(t*PI/1.6));
 glimmer(n.gem,43,29,beat,.4,`translate(${28+25*cos(theta)-43} ${22+9*sin(theta)-29})`);
}
function lightTrail(n,t,k,moon){
 // Small lights drift off after the reaction, with a quiet pause between bursts.
 const amount=k===5 ? .28 : k===4 ? .6 : 1;
 const start=[.68,moon ? .82 : .94,.68,.37,1.46,.88,.94,1.24][k];
 const life=k===5 ? 1.96 : k===1 ? .99 : 1.27;
 for(const [i,spot] of [...n.glints.children].entries()){
  const delay=i*(k===1&&!moon ? .65 : .42);
  const u=(t-start-delay)/life;
  const opacity=envelope(u,0,.26,.55,1)*amount;
  spot.setAttribute('opacity',opacity);
  if(!opacity)continue;
  const side=i?-1:1;
  const x=moon?39+10*u+2*sin(PI*u):28+side*(19+6*u+2*sin(PI*u));
  const y=moon?14-11*u+i*2:22+(i?9:1)-12*u;
  transform(spot,`translate(${x} ${y}) scale(${.3+.75*opacity})`);
 }
}
function drawCompanion(n,t,k){
 const moon=n.moon;
 const v=guideMotion(t,k,moon);
 const cue=lightCue(t,k,moon?'lumi':'nari');
 const {c,lean,tilt,y,press,kick,look,lookY}=v;
 const arms=[armPose(v.l,-1,0,c),armPose(v.r,1,0,c)];
 transform(n.torso,`translate(0 ${y}) `+around(c,43,lean,1+.38*press,1-press));
 transform(n.head,around(c,32,tilt));
 transform(n.face,`translate(${c+look} ${(moon?25:19)+lookY})`);
 transform(n.footL,around(c-3,44,9+kick));
 transform(n.footR,around(c+4,44,-8-kick));
 tintBody(n,k,cue.amount);
 if(moon)wings(n,t,v,cue.beat);
 else{
  ring(n,t,k,v,cue.beat);
  glimmer(n.twinkle,35,11,lightCue(t-.11,k,'nari').beat*.86,1.8);
 }
 lightTrail(n,t,k,moon);
 arms.forEach(({outline,pose},j)=>{
  const arm=j?n.armR:n.armL;
  arm.setAttribute('d',outline);transform(arm,pose);
 });
 const mood=t>.16&&t<2.79&&k!==0?gestureActions[k]:'calm';
 if(n.current!==mood){
  n.current=mood;
  const {eyes,features}=portrait(moon?'lumi':'nari',mood);
  n.eyes.innerHTML=eyes;
  n.details.innerHTML=features;
  n.mouth.setAttribute('display',mood==='joy'||mood==='calm'?'inline':'none');
 }
 transform(n.eyes,`scale(1 ${1-.95*pulse(t,2.98,.085)})`);
}

const rigs=new WeakMap();
export function updateCompanion(svg,action,start,motion){
 if(!svg.dataset.companion)return;
 let rig=rigs.get(svg);
 if(!action&&!rig?.active)return;
 if(!rig){
  rig={layer:svg,moon:svg.dataset.fairy==='keeper'};
  for(const el of svg.querySelectorAll('[data-joint]'))rig[el.dataset.joint]=el;
  rig.rest=['torso','head','footL','footR','front','back','gem','wingL','wingR'].filter(name=>rig[name]).map(name=>{
   const node=rig[name],attr=name.startsWith('wing')?'d':'transform';
   const value=node.getAttribute(attr);
   return ()=>value===null?node.removeAttribute(attr):node.setAttribute(attr,value);
  });
  rigs.set(svg,rig);
 }
 const key=action+':'+start+':'+motion;
 if(rig.key===key)return;
 if(rig.frame)cancelAnimationFrame(rig.frame);
 rig.key=key;
 rig.active=!!action;
 if(action)playGesture(svg,rig,action,start,motion,drawCompanion);
 else{
  // Clear exactly the attributes owned by the timeline, including the
  // delayed orbit, before CSS takes over for the next reward or idle pose.
  drawCompanion(rig,0,0);
  for(const restore of rig.rest)restore();
  delete svg.dataset.gesture;
 }
}
