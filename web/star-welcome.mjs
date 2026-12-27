import {motionMs} from './motion-time.mjs?v=galaxy-stories-100-20261213';
import {roomResidents} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {currentZone,starZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {personality} from './dust-life.mjs?v=galaxy-stories-100-20261213';
import {dustName} from './dust-character.mjs?v=galaxy-stories-100-20261213';
import {escapeText as esc} from './story-text.mjs?v=galaxy-stories-100-20261213';

export function nearestGuest(state, newborn, points, x, y) {
  let closest=null, distance=Infinity;
  for(const d of roomResidents(state)){
    if(d.uid===newborn.uid||starZone(d)!==currentZone(state))continue;
    const actor=points.get(d.uid);
    if(!actor)continue;
    const delta=Math.hypot(actor.point[0]-x, actor.point[1]-y);
    if(delta<distance){closest={...actor,d}; distance=delta;}
  }
  return closest;
}

export function welcomeMove(star) {
  const place = personality(star.id).favorite.id;
  if (['rug','musicbox','windchime'].includes(place)) return 'spin';
  return ['lamp','basket','hourglass'].includes(place) ? 'hop' : 'sway';
}

export function welcomeText(state,dust,first,t){
 const count=state.dusts.filter(d=>d.id===dust.id).length;
 const detail=first?t('첫 발견','First discovery'):count>1?t('같은 종 '+count+'마리',count+' of this kind'):t('다시 만난 별','Met again');
 const found=state.collectionBook.discovered.length;
 return {
  progress:detail+' · '+t('도감 ','Collection ')+found+'/50',
  location:dust.stored?t('인사 후 보관함으로 · 골드 생산 멈춤','Heading to storage · Gold production paused'):''
 };
}

// Only the temporary portraits move. No room placement or collection data is written.
export function startWelcome({state,field,dust,first,story,storage,quiet,portrait,t,display,quote,onEnd,onNext}){
 const timing=getComputedStyle(field)
 const beat=motionMs(timing,'duration-extra-long2')
 const pause=motionMs(timing,'duration-long2')
 const step=motionMs(timing,'duration-medium2')
 const approach=beat+pause, retreat=beat+step
 const rect=field.getBoundingClientRect(),w=rect.width,h=rect.height
 const center=el=>{const r=el.getBoundingClientRect();return [r.left+r.width/2-rect.left,r.top+r.height/2-rect.top]}
 const actors=new Map()
 for(const host of field.querySelectorAll('.room-dust[data-dust]')){
  actors.set(Number(host.dataset.dust),{host,point:center(host)})
 }
 const child=actors.get(dust.uid)
 const y=h*.42,gap=Math.min(w*.135,60)
 const mate=nearestGuest(state,dust,actors,w/2,y)
 const sign=mate&&mate.point[0]>w/2?1:-1
 const end=child?.point||(storage?center(storage):[w*.75,h])
 const layer=document.createElement('section')
 layer.className='sky-visit'
 layer.setAttribute('aria-label',t('새 친구와 첫 만남','Welcome a new star'))
 layer.classList.toggle('quiet',quiet)
 const {progress,location}=welcomeText(state,dust,first,t)
 const name=d=>d.nickname||display(dustName(d))
 const names=d=>'#'+d.uid+' '+name(d)
 const title=first?t('안녕, ','Hello, '):t('반가워, ','Welcome back, ')
 const action=story?t('첫 이야기 준비하기','Prepare for the first chapter'):t('보관함에서 만나기','Visit storage')
 layer.style.setProperty('--meeting',y+'px')
 layer.innerHTML=`<div class="visit-light"></div>
  <div class="visit-words" role="status"><small>${esc(progress)}</small>
  <strong>${esc(title+name(dust))}!</strong>
  <span data-star-speech>“${esc(quote)}”</span></div>
  <div class="visit-next">${location?'<small>'+esc(location)+'</small>':''}
  ${story||dust.stored?'<button type="button" id="visitNext" class="button secondary">'+esc(action)+'　›</button>':''}</div>`
 field.append(layer)
 const controller=new AbortController(),signal=controller.signal
 const from=[w/2,h*.30],to=[w/2-(mate?sign*gap:0),y]
 const near=[w/2+sign*gap,y]
 function trail(a,b,bend,delay,duration){
  if(quiet)return
  for(let i=1;i<13;i++){
   const t=i/13
   const particle=document.createElement('i')
   particle.setAttribute('aria-hidden','true')
   particle.className='visit-dust'
   particle.textContent=i%3?'·':'✦'
   const x=a[0]+(b[0]-a[0])*t+bend*Math.sin(t*Math.PI)+Math.cos(i*8)*6
   const y=a[1]+(b[1]-a[1])*t-14*Math.sin(t*Math.PI)+Math.sin(i*4)*5
   particle.style.cssText='left:'+x+'px;top:'+y+'px'
   layer.prepend(particle)
   particle.animate([{opacity:0,scale:.25},{opacity:1,scale:1,offset:.3},{opacity:0,scale:.2,translate:'0 -8px'}],{delay:delay+t*duration,duration:beat,fill:'both'})
  }
 }
 const cast=[]
 function actor(d,host,point,target,guest){
  const el=document.createElement('button')
  el.type='button'
  el.className='visit-actor'+(guest?' guest':' newborn')
  el.setAttribute('aria-label',t(names(d)+' 인사','Greet '+names(d)))
  el.innerHTML='<span class="visit-face">'+portrait(d)+'</span><span class="visit-name">'+esc(names(d))+'</span>'
  layer.append(el)
  if(host)host.classList.add('visiting')
  el.style.left=target[0]+'px';el.style.top=target[1]+'px'
  const face=el.querySelector('.visit-face')
  const start=guest?point:from
  const dx=start[0]-target[0],dy=start[1]-target[1]
  if(!quiet)el.animate([
   {transform:'translate('+dx+'px,'+dy+'px) scale('+(guest ? .43 : .08)+')',opacity:guest?1:0},
   {transform:'translate('+(dx*.46+(guest?sign*24:0))+'px,'+(dy*.38-10)+'px) scale('+(guest ? .8 : 1.12)+')',opacity:1,offset:.57},
   {transform:'none',opacity:1}
  ],{delay:guest?pause:0,duration:guest?approach:beat,easing:'ease-in-out',fill:'backwards'})
  cast.push({el,face,d,host,point,guest,target})
  el.onclick=()=>greet(d)
 }
 actor(dust,child?.host,end,to,false)
 if(mate){actor(mate.d,mate.host,mate.point,near,true);trail(mate.point,near,sign*24,pause,approach)}
 const words=layer.querySelector('.visit-words')
 const next=layer.querySelector('#visitNext')
 if(next)next.onclick=()=>{stop();onNext()}
 let leaveTimer,removeTimer,helloTimer,cleanTimer
 function stop(){
  if(signal.aborted)return
  controller.abort()
  for(const id of [leaveTimer,removeTimer,helloTimer,cleanTimer])clearTimeout(id)
  for(const a of cast)a.host?.classList.remove('visiting')
  layer.remove()
  onEnd()
 }
 for(const ev of ['resize','pagehide'])window.addEventListener(ev,stop,{signal})
 document.addEventListener('visibilitychange',stop,{signal})
 document.addEventListener('pointerdown',e=>{if(!layer.contains(e.target))stop()},{capture:true,signal})
 document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()},{signal})
 function leave(){
  layer.classList.add('departing')
  if(dust.stored)trail(to,end,0,0,beat)
  for(const a of cast){
   a.el.disabled=true
   const dx=a.point[0]-a.target[0],dy=a.point[1]-a.target[1]
   if(!quiet)a.el.animate([{transform:'none',opacity:1},{transform:'translate('+dx*.53+'px,'+(dy*.4-22)+'px) scale(.8)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) scale(.4)',opacity:a.host?1:0}],{duration:retreat,easing:'ease-in-out',fill:'forwards'})
  }
  removeTimer=setTimeout(()=>{
   for(const a of cast){a.host?.classList.remove('visiting');a.el.remove()}
   layer.classList.add('settled')
   if(dust.stored)layer.querySelector('.visit-next small').textContent=names(dust)+t(' · 보관함에서 쉬는 중',' · Resting in storage')
   cleanTimer=setTimeout(stop,next?15*pause:approach+step)
  },quiet?0:retreat)
 }
 function greet(leader){
  clearTimeout(helloTimer);clearTimeout(leaveTimer)
  const move=welcomeMove(leader)
  const action={spin:t('빙글','Spin'),hop:t('폴짝','Hop'),sway:t('살랑','Sway')}[move]
  if(mate){
   const answer=leader===dust?mate.d:dust
   words.querySelector('span').textContent=mate.d.id===dust.id?
    t('닮은 두 친구가 나란히 '+action+'!',action+' together!'):
    t(name(leader)+' '+action+'!  '+name(answer)+'도 '+action+'!',name(leader)+' & '+name(answer)+' · '+action+'!')
  }
  for(const a of cast){
   a.el.classList.add('greeting-smile')
   a.face.getAnimations().forEach(animation=>animation.cancel())
   if(quiet)continue
   const dir=a.guest?-sign:sign
   const lean='translate('+dir*9+'px, 4px) rotate('+dir*14+'deg)'
   const pose={hop:'translateY(-22px)',spin:'rotate('+dir*180+'deg)',sway:'translateX('+dir*12+'px) rotate('+dir*24+'deg)'}[move]
   a.face.animate(['none',lean,'none',pose,move==='spin'?'rotate('+dir*360+'deg)':'none'].map(transform=>({transform})),{delay:a.d===leader?0:beat,duration:retreat,easing:'ease-in-out'})
  }
  leaveTimer=setTimeout(leave,4*beat)
 }
 helloTimer=setTimeout(()=>greet(mate?.d||dust),quiet?approach:pause+approach+step/2)
 return stop
}
