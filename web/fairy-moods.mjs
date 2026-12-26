import {gestureActions,gestureDuration,portrait} from './fairy-motion.mjs?v=galaxy-stories-100-20261213';
import {updateCompanion} from './companion-gestures.mjs?v=galaxy-stories-100-20261213';
import {updateMoa,moaPortrait,reachMoa} from './moa-gestures.mjs?v=galaxy-stories-100-20261213';
// Temporary expressions only. Reward availability stays on the existing buttons.
export const moods=['calm','joy','eager','surprise','shy','sleep','bored','proud'];
const reactions={
 welcome:{fairy:'eager',keeper:'joy',nari:'shy'},
 discovery:{fairy:'eager',keeper:'surprise',nari:'shy'},
 merge:{fairy:'surprise',keeper:'eager',nari:'proud'},
 gold:{fairy:'proud'},return:{keeper:'joy'},mission:{nari:'proud'}
};
const replyDelay=840;
// Allow two room ticks of jitter before dropping an offscreen follow-up.
const followGrace=600;
const discoverySmile={fairy:'joy',keeper:'eager',nari:'joy'};
const resultFaces={
 return:{find:'eager',complete:'proud'},
 mission:{wish:'shy',theme:'eager'}
};
const reward=e=>e==='gold'||e==='return'||e==='mission';
// Panels use the same faces without consuming a queued room reaction.
function reactionMood(event,id,result){
 return resultFaces[event]?.[result]??reactions[event][id];
}
export function panelFairy(svg,event,result,seen){
 const id=svg.dataset.fairy;
 showMood(svg,reactionMood(event,id,result));
 svg.dataset.panelFairy=seen?.has(id)?'rest':'intro';
 seen?.add(id);
}
const idle={
 fairy:['bored','shy','eager','sleep','surprise'],
 keeper:['eager','bored','surprise','sleep','shy'],
 nari:['shy','surprise','bored','eager','sleep']
};
// Every guide can perform the entire study without a partner or a purchase.
const solo={
 fairy:['bored','shy','joy','eager','sleep','proud','surprise','wave'],
 keeper:['eager','wave','bored','surprise','proud','sleep','joy','shy'],
 nari:['shy','surprise','proud','bored','wave','joy','eager','sleep']
};
const carePoses={pet:['joy','shy','eager','sleep'],gift:['proud','surprise','joy','eager']};
// Only the choice of pose uses local time. All intervals use elapsed time.
export function fairyRoutine(hour){
 if(hour>=6&&hour<10)return 'stretch';
 if(hour>=21||hour<6)return 'yawn';
}
export function fairyDirector(now,localHour,familiar=()=>false){
 const thanks={fairy:'joy',keeper:'proud',nari:'joy'};
 const careTurns={pet:{},gift:{}},waiting=new Set();
 let care,respondent=0;
 const ids=Object.keys(idle),pending=new Map(),active=new Map(),turns={fairy:0,keeper:0,nari:0};
 let next=now+8000,cursor=0,nextRoutine=0,nextGreeting=0,preferred='keeper';
 function touch(t){
  next=t+8000;
  let interrupted=false;
  for(const [id,item] of active)if(item.idle||item.event==='merge'||item.event==='discovery'){
   active.delete(id);
   interrupted=true;
  }
  return interrupted;
 }
 function signal(event,t,result){
  touch(t);
  if(event==='pet'||event==='gift'){
   // Multiple strokes in a single profile produce one response on closing it.
   care={event,expiry:t+30000};
   return;
  }
  care=undefined;
  for(const id of Object.keys(reactions[event])){
   const last=pending.get(id),mood=reactionMood(event,id,result);
   // Shared reactions yield to individual rewards.
   if(!reward(event)){
    const current=active.get(id);
    if(event==='welcome'&&last?.event==='discovery'&&last.expiry>=t)continue;
    if((reward(last?.event)&&last.expiry>=t)||(reward(current?.event)&&current.until>t))continue;
   }
   pending.set(id,{event,mood,expiry:t+120000});
  }
 }
 // DEV runs on the same room timeline without generating a reward event.
 function rehearse(action,t,id='fairy'){
  if(!ids.includes(id)||!gestureActions.includes(action))return;
  touch(t);
  active.set(id,{event:'rehearse',gesture:action,mood:action==='wave'?'calm':action,started:t,until:t+gestureDuration});
 }
 function frame(t,visible,ready,allowMotion=true,uncovered=()=>true){
  const available=id=>visible.has(id)&&!ready.has(id);
  for(const id of waiting)if(!visible.has(id)||!ready.has(id))waiting.delete(id);
  // A new badge or a missing partner cancels both halves of the same exchange.
  const partner=active.get('fairy')?.partner;
  if(partner&&(!allowMotion||!available('fairy')||!available(partner))){
   active.delete('fairy');
   active.delete(partner);
  }
  for(const [id,item] of active){
   const newBadge=ready.has(id)&&!item.withBadge;
   const carePose=item.event==='pet'||item.event==='gift';
   if(!visible.has(id)||(newBadge&&(item.idle||carePose))||
      (!allowMotion&&(item.optional||item.idle&&item.gesture))){
    active.delete(id);
    continue;
   }
   if(!allowMotion)item.follow=false;
   if(t<item.until)continue;
   active.delete(id);
   // Keep the dedicated hug, return or clap intact. Skip missed transitions.
   if(item.follow&&t-item.until<followGrace&&!pending.has(id)){
    const gesture=item.follow;
    const event=reward(item.event)?'thanks':item.event;
    active.set(id,{event,optional:true,gesture,mood:gesture==='wave'?'calm':gesture,started:t,until:t+gestureDuration});
   }
  }
  for(const [id,item] of pending){
   pending.delete(id);
   if(t>item.expiry||!visible.has(id))continue;
   const warm=item.event!=='merge'&&item.event!=='discovery'&&familiar(id);
   const {event,mood}=item;
   let gesture,follow;
   if(allowMotion){
    if(event==='welcome'){
     if(warm)follow='wave';
     else gesture='wave';
    }else if(event==='merge'&&id==='fairy')gesture='surprise';
    else if(event==='discovery')follow=mood;
    else if(warm&&reward(event))follow=thanks[id];
   }
   active.set(id,{event,mood,warm,follow,gesture,started:t,until:t+(gesture?gestureDuration:2700)});
   next=t+8000;
  }
  if(care){
   if(allowMotion&&t<=care.expiry&&!active.size){
    // Prefer a free guide, but do not lose the reaction if every visible
    // portrait carries a badge. The button and reward count stay intact.
    const order=ids.map((_,i)=>ids[(respondent+i)%ids.length]);
    const id=order.find(k=>available(k)&&uncovered(k))??
     order.find(k=>visible.has(k)&&ready.has(k)&&uncovered(k));
    if(id){
     respondent=(ids.indexOf(id)+1)%ids.length;
     const {event}=care,poses=carePoses[event];
     const turn=careTurns[event][id]??0;
     const gesture=poses[turn];
     careTurns[event][id]=(turn+1)%poses.length;
     active.set(id,{event,gesture,mood:gesture,withBadge:ready.has(id),optional:true,started:t,until:t+gestureDuration});
     next=t+8000;
    }
   }
   care=undefined;
  }
  if(t>=next&&!active.size){
   next=t+6500;
   for(let n=0;n<ids.length;n++){
    const id=ids[cursor++%ids.length];
    if(!visible.has(id))continue;
    // Give a new badge its first turn. A persistent badge stays clickable
    // during solo gestures and never takes part in a paired greeting.
    const withBadge=ready.has(id);
    if(withBadge&&(!allowMotion||!waiting.has(id))){
     waiting.add(id);
     continue;
    }
    if(!withBadge&&id==='fairy'&&allowMotion&&t>=nextGreeting){
     const partner=[preferred,preferred==='keeper'?'nari':'keeper'].find(available);
     if(partner){
      // Keep the 840 ms head start and reserve a full gesture for each participant.
      const timing={idle:true,started:t,until:t+replyDelay+gestureDuration};
      active.set(id,{...timing,event:'wave',gesture:'wave',mood:'eager',partner});
      active.set(partner,{...timing,event:'reply',gesture:'wave',mood:'calm'});
      preferred=partner==='keeper'?'nari':'keeper';
      nextGreeting=t+32000;
      break;
     }
    }
    if(!withBadge&&allowMotion&&localHour&&t>=nextRoutine){
     const event=fairyRoutine(localHour());
     if(event){
      active.set(id,{event,mood:event==='stretch'?'joy':'sleep',idle:true,started:t,until:t+3000});
      nextRoutine=t+45000;
      break;
     }
    }
    const poses=allowMotion?solo[id]:idle[id];
    const action=poses[turns[id]++%poses.length];
    const mood=action==='wave'?'calm':action;
    active.set(id,{mood,withBadge,started:t,gesture:allowMotion?action:undefined,until:t+3300,idle:true});
    break;
   }
  }
  return Object.fromEntries([...visible].map(id=>[id,active.get(id)?.mood||(ready.has(id)?'joy':'calm')]));
 }
 // A rebuilt room should resume the one-shot gesture rather than replay it.
 return {signal,touch,frame,rehearse,gesture:id=>active.get(id)?.gesture,warm:id=>active.get(id)?.warm,started:id=>active.get(id)?.started,event:id=>active.get(id)?.event};
}

// Face coordinates are relative to the centre of the eyes.
function expression(id,mood){
 if(mood==='calm'||mood==='joy')return '';
 const lumi=id==='keeper',kind=lumi?'lumi':'nari';
 if(mood==='beaming'){
  const {eyes,features}=portrait(kind,lumi?'shy':'eager');
  return eyes+features;
 }
 // Reserve Nari's wink for the second clap. Her proud rehearsal has its own clock.
 const {eyes,features}=portrait(kind,mood);
 return (!lumi&&mood==='proud'?portrait(kind,'joy').eyes:eyes)+features;
}
export function showMood(svg,mood,beaming=false){
 const moa=svg.dataset.fairy==='fairy';
 if(moa&&svg.dataset.moaRig!==undefined)moaPortrait(svg,mood,beaming);
 if(svg.dataset.mood===mood&&('beaming' in svg.dataset)===beaming)return;
 if(beaming)svg.dataset.beaming='';
 else delete svg.dataset.beaming;
 if(!moa)svg.querySelector('.fairy-expression').innerHTML=expression(svg.dataset.fairy,beaming?'beaming':mood);
 svg.dataset.mood=mood;
}

// Keep shop expressions separate from collection and reward reactions.
export function shopMoaMood(elapsed,sinceHello,motion){
 if(!motion)return 'joy';
 if(sinceHello<1500)return 'shy';
 if(elapsed<1800)return 'eager';
 if(elapsed<3300)return 'joy';
 const phase=(elapsed-3300)%18000;
 if(phase>=4800&&phase<6600)return 'proud';
 if(phase>=12400&&phase<14000)return 'shy';
 return 'calm';
}

// The exchange clock starts with Moa. Only her partner waits before moving.
export function resumeCompanion(svg,director,motion){
 const id=svg.dataset.fairy;
 const delay=director.event(id)==='reply'?replyDelay:0;
 updateCompanion(svg,director.gesture?.(id),(director.started(id)??0)+delay,motion);
}
export function updateFairies(root,director,t,allowMotion=true){
 const icons=['fairyCollect','adventureDoor','roomQuestGuide'].map(id=>root.getElementById(id)?.querySelector('svg[data-fairy]')).filter(Boolean);
 const ready=new Set(),visible=new Set();
 for(const svg of icons){
  const button=svg.closest('button');
  visible.add(svg.dataset.fairy);
  if(button?.dataset.badge||button?.classList.contains('has-reward'))ready.add(svg.dataset.fairy);
 }
 // Only hit-test when dispatching care. The star dock can cover Moa on phones.
 const frame=director.frame(t,visible,ready,allowMotion,id=>{
  const svg=icons.find(icon=>icon.dataset.fairy===id);
  const box=svg.getBoundingClientRect();
  return svg.closest('button').contains(root.elementFromPoint(box.left+box.width/2,box.top+box.height/2));
 });
 for(const svg of icons){
  const id=svg.dataset.fairy,mood=frame[id];
  const event=director.event(id);
  if(event==='merge'&&allowMotion){
   const start=director.started(id);
   if(svg.dataset.growth!==String(start)){
    svg.style.setProperty('--growth-elapsed',(start-t)+'ms');
    svg.dataset.growth=String(start);
   }
  }else if(svg.dataset.growth!==undefined)delete svg.dataset.growth;
  if(event==='stretch'||event==='yawn'){
   if(svg.dataset.routine!==event){
    svg.style.setProperty('--routine-elapsed',(director.started(id)-t)+'ms');
    svg.dataset.routine=event;
   }
  }else if(svg.dataset.routine!==undefined)delete svg.dataset.routine;
  if(event==='wave'||event==='reply'){
   if(svg.dataset.greeting!==event){
    svg.style.setProperty('--greeting-elapsed',(director.started(id)-t)+'ms');
    svg.dataset.greeting=event;
   }
  }else if(svg.dataset.greeting!==undefined)delete svg.dataset.greeting;
  if(id==='fairy'&&mood==='proud'&&svg.dataset.mood!==mood){
   svg.style.setProperty('--moa-elapsed',(director.started(id)-t)+'ms');
  }
  if(id==='keeper'){
   // A badge and a welcome also use joy, but only returns get this gesture.
   const start=director.event(id)==='return'?director.started(id):undefined;
   if(start===undefined){
    if(svg.dataset.homecoming!==undefined)delete svg.dataset.homecoming;
   }else if(svg.dataset.homecoming!==String(start)){
    svg.style.setProperty('--lumi-elapsed',(start-t)+'ms');
    svg.dataset.homecoming=String(start);
   }
  }
  if(id==='nari'){
   // Merge and mission share the proud face. Only a saved mission gets applause.
   const start=director.event(id)==='mission'?director.started(id):undefined;
   if(start===undefined){
    if(svg.dataset.celebrating!==undefined)delete svg.dataset.celebrating;
   }else if(svg.dataset.celebrating!==String(start)){
    svg.style.setProperty('--nari-elapsed',(start-t)+'ms');
    svg.dataset.celebrating=String(start);
   }
  }
  // Joy can be a persistent badge or a one-shot return. Only the former can idle.
  const resting=!director.event(id)&&!director.gesture?.(id)&&(mood==='calm'||mood==='joy');
  if(resting&&svg.dataset.resting===undefined)svg.dataset.resting='';
  if(!resting&&svg.dataset.resting!==undefined)delete svg.dataset.resting;
  // Keep the existing reward timing, especially Nari's second clap and wink.
  const warm=allowMotion&&director.warm(id);
  const elapsed=warm?t-director.started(id):0;
  if(warm&&svg.dataset.familiar!==event){
   svg.style.setProperty('--familiar-elapsed',-elapsed+'ms');
   svg.dataset.familiar=event;
  }else if(!warm&&svg.dataset.familiar!==undefined)delete svg.dataset.familiar;
  const beaming=event==='mission'?elapsed>=2230:elapsed>=640&&elapsed<2300;
  // Keep the initial face for static effects. Use the same clock after a redraw.
  const settled=event==='discovery'&&!director.gesture?.(id)&&allowMotion&&t-director.started(id)>=1050;
  if(id==='fairy'){
   const action=director.gesture?.(id)??(resting?(mood==='joy'?'ready':'rest'):undefined);
   updateMoa(svg,action,director.started(id),allowMotion);
  }else resumeCompanion(svg,director,allowMotion);
  showMood(svg,settled?discoverySmile[id]:mood,beaming);
 }
}

// Snapshot the three portraits once per drag. Keep selection independent of the
// animated face, and require a clear distance advantage before switching.
export function startFairyGaze(root){
 const guides=[];
 for(const id of ['fairyCollect','adventureDoor','roomQuestGuide']){
  const svg=root.getElementById(id)?.querySelector('svg[data-resting]');
  if(!svg)continue;
  const {left,top,width,height}=svg.getBoundingClientRect();
  if(!width||!height)continue;
  const kind=svg.dataset.fairy;
  guides.push({svg,kind,x:left+width/2,y:top+height/2,
   range:width*(kind==='nari'?2.15:3),near:width*1.35,margin:width*.32});
 }
 let current;
 function clear(){
  if(!current)return;
  const {svg}=current;
  if(current.kind==='fairy')reachMoa(svg);
  delete svg.dataset.watching;
  delete svg.dataset.nearStar;
  for(const key of ['--look-x','--look-y','--look-tilt'])svg.style.removeProperty(key);
  current=null;
 }
 function follow(x,y){
  let target=null,best=Infinity;
  for(const g of guides){
   const distance=Math.hypot(x-g.x,y-g.y);
   const bias=g===current?g.margin:0;
   if(distance>g.range+bias||distance-bias>=best)continue;
   best=distance-bias;
   target=g;
  }
  if(target!==current){
   clear();
   if(!target)return;
   current=target;
   current.svg.dataset.watching='';
  }
  if(!current)return;
  const {svg,kind}=current,dx=x-current.x,dy=y-current.y;
  const distance=Math.hypot(dx,dy);
  // A wider exit radius prevents jitter at the edge of the greeting.
  if(svg.dataset.nearStar===undefined){
   if(distance<=current.near)svg.dataset.nearStar='';
  }else if(distance>current.near+current.margin)delete svg.dataset.nearStar;
  const length=Math.max(24,distance);
  if(kind==='fairy'){
   if(svg.dataset.nearStar!==undefined)reachMoa(svg,dx/length,dy/length);
   else reachMoa(svg);
  }
  const reach=kind==='fairy'?2:1.5;
  svg.style.setProperty('--look-x',(reach*dx/length).toFixed(2)+'px');
  svg.style.setProperty('--look-y',(1.15*dy/length).toFixed(2)+'px');
  svg.style.setProperty('--look-tilt',((kind==='keeper'?6:3.5)*dx/length).toFixed(2)+'deg');
 }
 return {follow,clear};
}
