import {panelFairy} from './fairy-moods.mjs?v=galaxy-stories-100-20261213';
import {hasHomeSpace} from './rooms.mjs?v=galaxy-stories-100-20261213';
import {dustName} from './dust-character.mjs?v=galaxy-stories-100-20261213';
import {motionMs} from './motion-time.mjs?v=galaxy-stories-100-20261213';
import {firstSteps} from './progression.mjs?v=galaxy-stories-100-20261213';
import {hasFurnitureSpace} from './furniture-space.mjs?v=galaxy-stories-100-20261213';
import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';
import {icon,furnitureArt} from './icons.mjs?v=galaxy-stories-100-20261213';

// Derive the introductory trail from the existing save. Never grant an item here.
export function firstJourney(s,goal,now=Date.now()){
 if(!s.dusts.length)return null;
 const [observed,read]=firstSteps(s);
 const trip=s.starTrips?.trip;
 const ends=s.adventures.map(a=>a.end);
 if(trip)ends.push(trip.end??0);
 const firstTrip=!s.adventureCount&&ends.length>0;
 if(firstTrip&&Math.min(...ends)<=now)return {kind:'trip',done:2};
 if(firstTrip)return {kind:'trip',done:1,end:Math.min(...ends)};
 if(goal.action==='storage'||goal.action==='adventure'&&!read.done)return null;
 if(!read.done){
  const done=s.dusts.some(d=>d.xp>=2)?3:goal.action==='merge'?2:observed.done?1:0;
  return {kind:'story',done};
 }
 if(goal.action==='rug'||(!s.adventureCount&&!s.ownedFurniture.includes('rug')&&goal.id==='adventure')){
  return {kind:'story',done:4};
 }
 if(!s.adventureCount&&goal.id==='adventure')return {kind:'trip',done:0};
 return null;
}

export function journeyCard(s,journey,goal,t,esc){
 const {done,kind}=journey,story=kind==='story',reading=story&&done===3,claim=story&&done===4;
 const steps=story
  ?[t('새 별 만나기','Meet a new star'),t('같은 종류의 별 두 마리 준비','Find a matching pair'),t('두 별 합치기','Merge the pair'),t('첫 이야기 읽기','Read the first story')]
  :[t('탐험 보내기','Send a star exploring'),t('별이 돌아오기','Wait for the return'),t('귀환 보상 받기','Collect the rewards')];
 const star=story&&done>=2&&s.dusts.find(d=>d.uid===goal.uid);
 const title=star?t(dustName(star)+'의 첫 이야기',dustName(star)+'’s first story'):story?t('별의 첫 이야기','A star’s first story'):t('루미와 첫 탐험','First expedition with Lumi');
 const pending=story&&s.pending&&['birth','duplicate'].includes(goal.action);
 const reward=claim?(hasFurnitureSpace(s)?t('받아서 놓기','Claim and place'):t('받아서 보관','Claim and store')):'';
 const full=story&&['duplicate','match-stored'].includes(goal.action)&&!hasHomeSpace(s);
 const cta=claim?reward:pending?t('탄생 기다리기','Waiting for a star'):full?t('별 자리 정하기','Make room for a star'):
  story&&done===2?t('합칠 두 별 확인하기','Review the pair'):reading?t('첫 이야기 읽기','Read the first story'):story?goal.cta:
  done===2?t('귀환 보상 보기','View return rewards'):done===1?t('탐험 소식 보기','Check expedition progress'):t('탐험 수첩 열기','Open expedition journal');
 const action=claim?'data-claim-furniture="rug"':story?'data-next-goal':'data-open-adventure';
 const hint=story?(pending?t('새 별이 모이고 있어요.','A star is forming.'):
  done===0?t('무료로 관측하면 무작위 별이 태어나요.','Observe for free to meet a random star.'):
  full?t('다른 별을 보관해 자리를 만들어요.','Store another star to free a spot.'):done===1?goal.title:done===2?t('합치기 전에 남길 별을 확인해요.','Choose which star to keep before merging.'):
  ''):
  done===2?t('별이 돌아왔어요. 선물을 확인해요!','Your star is back with gifts!'):done===1?t('창을 닫아도 탐험은 계속돼요.','The expedition continues even while the game is closed.'):
  t('수첩에서 탐험할 별을 골라요.','Choose a star in the journal.');
 const button=`<button class="button full action-large ${claim?'reward':'primary'}" data-card-part="action" ${action} ${pending?'disabled':''}>${esc(cta)}</button>`;
 const timer=journey.end?`<span data-return-time="${journey.end}">${timeLeft(journey.end,Date.now(),t)}</span> `:'';
 const later=!story&&done===1?`<button class="text-button detail-link journey-later" data-close-modal>${t('은하계로 돌아가기','Back to the galaxy')}</button>`:
  claim&&!s.adventureCount?`<button class="text-button detail-link journey-later" data-open-adventure>${t('먼저 탐험하기','Explore first')}</button>`:'';
 const list=(reading?steps.slice(0,done):steps).map((label,i)=>`<li ${i===done?'aria-current="step"':''} class="${i<done?'is-done':i===done?'is-next':''}"><span>${i<done?uiIcon('check'):i+1}</span>${label}${i===done?`<small>${t('지금','Now')}</small>`:''}</li>`).join('');
 return `<section data-card-surface="card" class="nari-track${claim?' is-earned':''}">
  <div class="guide-intro"><header><span class="guide-kicker">${claim?t('임무 완료','Complete'):t('지금 할 일','Next step')} · ${done}/${steps.length}</span>
  <h3 data-section-title class="goal-title" data-card-part="title">${esc(title)}</h3></header><span class="guide-fairy" aria-hidden="true">${icon('nari')}</span></div>
  <div class="track-meter" aria-hidden="true">${steps.map((_,i)=>`<i class="${i<done?'filled':''}"></i>`).join('')}</div>
  ${reading?button:''}
  ${claim||reading?`<details class="journey-history" data-story-section="guide-complete">
   <summary>${uiIcon('check')}${t('완료한 단계 보기','Review completed steps')}${uiIcon('next')}</summary>
   <ol>${list}</ol></details>`:
   `<p data-card-part="description">${timer}${esc(hint)}</p>${button}<ol>${list}</ol>`}

 </section>${story?`<section data-card-surface="card" class="nari-prize${claim?' is-earned':''}">
  <div>${furnitureArt('rug')}<div><small>${claim?t('받을 보상','Ready to claim'):reading?t('보상','Reward'):t('첫 이야기 보상','Story reward')}</small><b>${t('행성 고리','Planet Ring')}</b><small>${t('배치하면 합칠 때 반짝이 +1','Place for +1 sparkle per merge')}</small></div></div>
  ${claim?button+later:''}</section>`:later}`;
}

export function timeLeft(end,now,t){
 const seconds=Math.max(0,Math.ceil((end-now)/1000));
 const clock=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
 return t('귀환까지 '+clock,clock+' until return');
}

// Called only after the existing reward transaction has committed.
export function celebrateQuest(art,label,title,detail,sparkles=0,mission){
 document.querySelector('.quest-receipt')?.remove();
 const layer=document.createElement('div');
 layer.className='quest-receipt';
 layer.setAttribute('role','status');
 layer.innerHTML=`<div class="quest-medal" aria-hidden="true">${art}</div><div class="quest-caption">${uiIcon('check')}<span></span></div><strong></strong><div class="quest-result"></div>`;
 layer.querySelector('.quest-caption span').textContent=label;
 layer.querySelector('strong').textContent=title;
 layer.querySelector('.quest-result').textContent=detail;
 if(mission){
  const guide=document.createElement('div');
  guide.className='receipt-guide';
  guide.innerHTML=icon('nari');
  panelFairy(guide.firstElementChild,'mission',mission);
  layer.querySelector('.quest-medal').append(guide);
 }
 document.body.append(layer);
 const remove=()=>layer.remove();
 // Dismissing the receipt should not blur the next action behind it.
 layer.addEventListener('pointerdown',event=>{
  if(document.activeElement?.closest('#goalPanel'))event.preventDefault();
 });
 layer.addEventListener('click',remove,{once:true});
 const timing=getComputedStyle(layer);
 const hold=motionMs(timing,'duration-extra-long4')+motionMs(timing,'duration-long2');
 const leave=motionMs(timing,'duration-long1');
 setTimeout(remove,hold+leave);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.matches('.reduce-motion, .simple-effects'))return;
 const medal=layer.querySelector('.quest-medal');
 const duration=motionMs(timing,'duration-long4');
 medal.animate([{transform:'scale(.38)',opacity:0},{transform:'scale(1.1)',opacity:1,offset:.6},{transform:'none'}],duration);
 for(let j=0;j<16;j++){
  const particle=document.createElement('i');
  medal.append(particle);
  const theta=j*Math.PI/8,dist=78+j%3*16,x=Math.cos(theta)*dist,y=Math.sin(theta)*dist;
  particle.animate([{opacity:0,transform:'scale(0)'},{opacity:1,transform:`translate(${x*.79}px,${y*.79}px)`,offset:.4},
   {opacity:0,transform:`translate(${x}px,${y}px) scale(.2) rotate(60deg)`}],
   {duration:motionMs(timing,'duration-extra-long4'),delay:j%4*motionMs(timing,'duration-short2')});
 }
 if(sparkles){
  const source=medal.getBoundingClientRect(),target=layer.querySelector('.quest-result').getBoundingClientRect();
  for(let i=0;i<Math.min(sparkles,3);i++){
   const mote=document.createElement('span');
   mote.innerHTML=uiIcon('sparkle');medal.append(mote);
   const distance=target.top+target.height/2-source.top-source.height/2;
   mote.animate([{opacity:0},{opacity:1,transform:`translate(${(i-1)*45}px,${distance*.42}px)`},{opacity:0,transform:`translateY(${distance}px)`}],
    {duration,delay:duration+i*motionMs(timing,'duration-short2')});
  }
 }
 layer.animate([{opacity:1},{opacity:0}],{delay:hold,duration:leave,fill:'forwards'});
}
