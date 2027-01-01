import {DUSTS} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {THEMES,suggestedStar} from './collection-book.mjs?v=galaxy-stories-100-20261213';
import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';
import {motionMs} from './motion-time.mjs?v=galaxy-stories-100-20261213';
import {roomResidents} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {currentZone,starZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {greetingFrames} from './star-greetings.mjs?v=galaxy-stories-100-20261213';
import {dustName} from './dust-character.mjs?v=galaxy-stories-100-20261213';
import {escapeText as esc} from './story-text.mjs?v=galaxy-stories-100-20261213';

// Use rendered positions. Never move a saved room slot or summon an absent star.
export function welcomeGuests(state,newborn,points,x,y){
 return roomResidents(state)
  .filter(d=>d.uid!==newborn.uid&&starZone(d)===currentZone(state)&&points.has(d.uid))
  .map(d=>{
   const actor=points.get(d.uid)
   return {...actor,d,distance:Math.hypot(actor.point[0]-x,actor.point[1]-y)}
  }).sort((a,b)=>a.distance-b.distance||a.d.uid-b.d.uid)
}

// Try the shortest approach first. Crowded edges may only fit one visitor.
export function meetingSpots(guests,[x,y],w,h,spacing,obstacles=[]){
 const occupied=[...obstacles,...guests.map(g=>g.point)]
 return guests.slice(0,2).map(({point,distance})=>{
  if(distance<=spacing*1.1)return point
  const bearing=Math.atan2(point[1]-y,point[0]-x)
  for(const turn of [0,1,-1,2,-2,3,-3,4,-4]){
   const angle=bearing+turn*Math.PI/8
   const a=x+Math.cos(angle)*spacing,b=y+Math.sin(angle)*spacing
   if(a<24||b<24||a>w-24||b>h-24)continue
   if(occupied.some(p=>p!==point&&Math.hypot(a-p[0],b-p[1])<spacing*.85))continue
   occupied.push([a,b])
   return [a,b]
  }
  return point
 })
}

export function repeatNote(state,dust,t,display){
 const count=state.dusts.filter(d=>d.id===dust.id).length
 const detail=count>1?t('같은 종 '+count+'마리',count+' of this kind'):t('다시 만난 별','Met again')
 return `<strong>${esc(display(dustName(dust)))} #${dust.uid}</strong><small>${detail}</small>`
}

// Called only on first discovery, after the species has been registered.
export function discoveryMilestones(state,id,t,display){
 const {discovered}=state.collectionBook
 const count=discovered.length,full=count===DUSTS.length
 const milestone=full?t('별 도감 완성','Star catalog complete'):
  count&&count%10===0?t(count+'종 발견!',count+' kinds discovered!'):''
 const themes=THEMES.filter(theme=>theme.members.includes(id)&&theme.members.every(member=>discovered.includes(member)))
 const names=themes.map(theme=>display(theme.name)).join(' · ')
 const theme=names?t('테마 완성 · ','Set complete · ')+names:''
 return {milestone,theme,full,rewardId:themes.find(item=>!state.collectionBook.claimed.includes(item.id))?.id}
}

function discoveryHonors(state,id,t,display){
 const {milestone,theme,full,rewardId}=discoveryMilestones(state,id,t,display)
 if(!milestone&&!theme)return ''
 const stars=full?5:1
 return `<span class="discovery-honors${full?' is-complete':''}">
  ${milestone?`<b><span class="discovery-stars" aria-hidden="true">${uiIcon('sparkle').repeat(stars)}</span>${esc(milestone)}</b>`:''}
  ${rewardId?`<button type="button" class="text-button detail-link" data-visit-theme="${rewardId}" aria-label="${esc(theme)} · ${t('장식 보기','View decoration')}">${esc(theme)}</button>`:theme?`<span>${esc(theme)}</span>`:''}
 </span>`
}

// Use the catalog identity, never the individual save ID, for a first encounter.
export function discoveryNote(state,dust,t,display){
 const star=DUSTS.find(item=>item.id===dust.id)
 const count=state.collectionBook.discovered.length,total=DUSTS.length
 const reached=state.collectionBook.target===star.id
 const next=reached?suggestedStar(state):null
 const intro=display(star.story).split(/(?<=[.!?])\s/)[0]
 return `<small class="discovery-label">${uiIcon(reached?'pin':'sparkle')}${reached?t('목표 달성','Goal reached')+' · #':t('첫 발견','First discovery')+' · No.'}${star.dexNo}</small>
  <strong>${esc(display(star.name))}</strong>
  <span class="discovery-intro">${esc(intro)}</span>
  <span class="discovery-meter" role="progressbar" aria-label="${t('별 도감','Stars')}" aria-valuenow="${count}" aria-valuemax="${total}">${t('별 도감','Stars')}
   <span class="discovery-track" aria-hidden="true"><span style="width:${count/total*100}%"></span></span>
   <b>${count} / ${total}</b>
  </span>${discoveryHonors(state,star.id,t,display)}${next?`<button type="button" class="text-button detail-link" data-visit-clue="${next.id}">${t('다음 별 단서','Next clue')} · #${next.dexNo}</button>`:''}`
}

// Stored newborns have no room slot. Find a clear patch near the birth glow.
function landing(w,h,occupied){
 let best=[w/2,h*.39],score=-Infinity
 for(const fy of [.4,.32,.48,.24,.58]){
  for(const fx of [.5,.36,.64,.23,.77]){
   const x=w*fx,y=h*fy
   const space=Math.min(78,...occupied.map(([a,b])=>Math.hypot(a-x,b-y)))
   const value=space-Math.hypot(x-w/2,y-h*.4)*.14
   if(value>score){score=value;best=[x,y]}
  }
 }
 return best
}

export function startWelcome({state,field,dust,first,story,storage,quiet,portrait,t,display,onMet,onEnd,onNext,onStored,onMeet,onMerge,onTheme,onClue}){
 const style=getComputedStyle(field)
 const beat=motionMs(style,'duration-extra-long2'),step=motionMs(style,'duration-medium2')
 const duration=5*beat+2*step
 const rect=field.getBoundingClientRect(),w=rect.width,h=rect.height
 const center=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2-rect.left,r.top+r.height/2-rect.top]}
 const actors=new Map()
 for(const host of field.querySelectorAll('.room-dust[data-dust]')){
  if(host.hasAttribute('data-beyond'))continue;
  actors.set(Number(host.dataset.dust),{host,point:center(host)})
 }
 const obstacles=[...field.querySelectorAll('button:not(.room-dust)')].filter(b=>b.offsetWidth).map(center)
 let child=actors.get(dust.uid)
 if(!child){
  const point=landing(w,h,[...obstacles,...Array.from(actors.values(),a=>a.point)])
  const host=document.createElement('span')
  host.className='room-dust visit-transient'
  host.setAttribute('aria-hidden','true')
  host.style.left=point[0]+'px'
  host.style.top=point[1]+'px'
  host.innerHTML='<span class="dust-lift">'+portrait(dust)+'</span>'
  field.append(host)
  child={host,point,temporary:true}
 }
 const [x,y]=child.point
 const guests=welcomeGuests(state,dust,actors,x,y)
 onMet?.(guests[0]?.d)
 const layer=document.createElement('section')
 layer.className=first?'sky-visit first-discovery':'sky-visit'
 const link=(id,label)=>`<button type="button" id="${id}" class="text-button detail-link">${esc(label)}</button>`
 const location=dust.stored?t('보관함 · 골드 생산 멈춤','Storage · Gold production paused'):''
 layer.innerHTML=`<div class="visit-words" role="status">
  ${first?discoveryNote(state,dust,t,display):repeatNote(state,dust,t,display)}
  ${location?'<small class="visit-location">'+esc(location)+'</small>':''}
  ${dust.stored?link('visitStored',t('보관함에서 보기','View in storage')):first?link('visitMeet',t('만나러 가기','Meet this star')):''}
  ${story?`<button type="button" id="visitNext" class="button secondary action-compact">${t('첫 이야기 준비하기','Prepare for the first chapter')}</button>`:onMerge?link('visitMerge',t('함께 자랄 별 보기','View matching stars')):''}
 </div>`
 field.append(layer)
 const words=layer.firstElementChild
 const meet=layer.querySelector('#visitMeet'),next=layer.querySelector('#visitNext')
 const stored=layer.querySelector('#visitStored'),merge=layer.querySelector('#visitMerge')
 // All actions are visible before measuring. Only shift a covered portrait during the greeting.
 const originalMargin=child.host.style.marginTop
 const panel=words.getBoundingClientRect()
 const clearY=Math.min(h-36,panel.bottom-rect.top+44)
 if(x>panel.left-rect.left-40&&x<panel.right-rect.left+40&&y<clearY){
  child.host.style.marginTop=(clearY-y)+'px'
  child.point=[x,clearY]
 }
 const spacing=field.closest('.dense-life')?36:53
 const spots=meetingSpots(guests,child.point,w,h,spacing,obstacles)
 const controller=new AbortController(),{signal}=controller
 let released=false
 const running=[]
 const animate=(el,frames,options)=>{
  if(!quiet)running.push(el.animate(frames,{easing:'ease-in-out',...options}))
 }
 if(first&&!quiet){
  const art=child.host.querySelector('.dust-art')
  if(art)animate(art,[
   {filter:'brightness(0.22) saturate(0)',scale:'.85'},
   {filter:'brightness(0.22) saturate(0)',scale:'1.25',offset:.24},
   {filter:'brightness(1.24) saturate(1)',scale:'1.55',offset:.66},
   {filter:'brightness(1) saturate(1)',scale:'1'}
  ],{duration:2*beat})
  const count=state.collectionBook.discovered.length
  const track=words.querySelector('.discovery-track span')
  animate(track,[{transform:'scaleX('+((count-1)/count)+')'},{transform:'scaleX(1)'}],{delay:beat,duration:beat,fill:'backwards'})
  const honors=words.querySelector('.discovery-honors')
  if(honors){
   animate(honors,[{opacity:0},{opacity:1}],{delay:beat*1.5,duration:step,fill:'backwards'})
   honors.querySelectorAll('.discovery-stars .ui-icon').forEach((star,i)=>{
    animate(star,[{scale:'.5'},{scale:'1.35'},{scale:'1'}],{delay:beat*1.5+i*step/3,duration:beat})
   })
  }
  const number=words.querySelector('.discovery-meter b')
  number.textContent=(count-1)+' / '+DUSTS.length
  const increment=setTimeout(()=>{number.textContent=count+' / '+DUSTS.length},beat*1.5)
  signal.addEventListener('abort',()=>clearTimeout(increment),{once:true})
  animate(number,[{scale:'1'},{scale:'1.14'},{scale:'1'}],{delay:beat,duration:beat})
 }
 const cast=[{...child,d:dust},...guests]
 const far=Math.max(1,guests.at(-1)?.distance||0)
 for(const [i,a] of cast.entries()){
  const {host,d,point}=a
  host.classList.add('greeting-smile')
  if(!i)host.classList.add('visit-newborn')
  const target=spots[i-1]
  if(!quiet&&target&&target!==point){
   host.classList.add('visit-approach')
   const shift='calc(-50% + '+(target[0]-point[0])+'px) calc(-50% + '+(target[1]-point[1])+'px)'
   animate(host,[{translate:'-50% -50%'},{translate:shift,offset:.29},{translate:shift,offset:.73},{translate:'-50% -50%'}],{delay:step,duration:duration-step})
  }
  const delay=i===0?3*beat:beat+2*step+beat*a.distance/far
  const face=host.querySelector('.dust-lift')
  if(face&&!quiet){
   animate(face,greetingFrames(d),{delay,duration:beat*1.4})
   // A tap also repeats this star's greeting without taking over normal room input.
   a.reply=running.at(-1)
  }
  if(!quiet){
   const mark=document.createElement('span')
   mark.className='visit-spark'
   mark.setAttribute('aria-hidden','true')
   mark.textContent=i<=2?'♡':'✦'
   host.append(mark)
   a.mark=mark
   animate(mark,[{opacity:0,translate:'0 4px'},{opacity:1,offset:.32},{opacity:0,translate:'0 -12px'}],{delay,duration:beat+step})
  }
 }
 if(child.temporary&&storage){
  const [a,b]=center(storage)
  animate(child.host,[{opacity:1,translate:'-50% -50%'},{opacity:0,translate:'calc(-50% + '+(a-x)+'px) calc(-50% + '+(b-child.point[1])+'px)'}],{delay:duration-beat,duration:beat,fill:'forwards'})
 }
 let timer
 function release(){
  if(released)return
  released=true
  for(const animation of running.splice(0))animation.cancel()
  for(const a of cast){
   a.host.classList.remove('visit-approach','visit-newborn','greeting-smile')
   a.mark?.remove()
  }
  child.host.style.marginTop=originalMargin
  if(child.temporary)child.host.remove()
 }
 function stop(){
  if(signal.aborted)return
  controller.abort()
  clearTimeout(timer)
  release()
  layer.remove()
  onEnd()
 }
 const clue=layer.querySelector('[data-visit-clue]')
 if(clue)clue.onclick=()=>{stop();onClue(clue.dataset.visitClue)}
 const reward=layer.querySelector('[data-visit-theme]')
 if(reward)reward.onclick=()=>{stop();onTheme(reward.dataset.visitTheme)}
 if(merge)merge.onclick=()=>{stop();onMerge()}
 if(meet)meet.onclick=()=>{stop();onMeet(dust.uid)}
 if(stored)stored.onclick=()=>{stop();onStored(dust.uid)}
 if(next)next.onclick=()=>{stop();onNext()}
 for(const ev of ['resize','pagehide'])window.addEventListener(ev,stop,{signal})
 document.addEventListener('visibilitychange',stop,{signal})
 document.addEventListener('pointerdown',e=>{
  if(layer.contains(e.target))return
  const actor=e.target.closest('.greeting-smile')
  if(!actor)return stop()
  const reply=cast.find(a=>a.host===actor)?.reply
  if(reply){
   reply.currentTime=reply.effect.getTiming().delay
   reply.play()
  }
 },{capture:true,signal})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()},{signal})
 timer=setTimeout(()=>{
  release()
  layer.classList.add('settled')
  if(!words.querySelector('button'))return stop()
  timer=setTimeout(stop,9*beat)
 },quiet&&!first?3*beat:duration)
 return stop
}
