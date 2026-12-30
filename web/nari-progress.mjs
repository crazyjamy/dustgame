import {priceLabel} from './price-label.mjs?v=galaxy-stories-100-20261213';
import {GROUPS,RARITIES,ESSENCES} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {galaxyStoryRead} from './galaxy-stories.mjs?v=galaxy-stories-100-20261213';
import {ROOM_CHAPTERS,ROOMS,currentRoom} from './rooms.mjs?v=galaxy-stories-100-20261213';
import {icon} from './icons.mjs?v=galaxy-stories-100-20261213';
import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';

const ingredients={group:GROUPS,rarity:RARITIES,essence:ESSENCES};

// Named checkpoints are sequential. Ingredient availability is independent.
function checkpoints(labels,done,t,esc){
 const steps=labels.map((label,i)=>{
  const state=i<done?'done':i===done?'now':'later';
  const mark=i<done?uiIcon('check'):i+1;
  const status=i<done?t('완료','Done'):i===done?t('지금','Now'):t('다음','Later');
  return `<li class="step-${state}" ${i===done?'aria-current="step"':''} aria-label="${esc(label)} · ${status}"><span>${mark}</span>${esc(label)}</li>`;
 });
 return `<ol class="quest-path">${steps.join('')}</ol>`;
}

function supplies(needs,copy,esc,t){
 const items=needs.map(n=>{
  const name=copy(ingredients[n.key].find(item=>item.id===n.id).name);
  const count=Math.min(n.have,n.need)+'/'+n.need;
  const status=n.missing?t(n.missing+'개 부족',n.missing+' more'):count;
  return `<li class="${n.missing?'needs-item':'has-item'}">
   <span>${icon(n.id)}${n.missing?'':uiIcon('check')}</span>
   <b>${esc(name)}</b><small title="${count}">${status}</small></li>`;
 });
 return `<ul class="quest-supplies">${items.join('')}</ul>`;
}

function chapters(goal,t){
 const [read,total]=goal.progress;
 const caption=t('읽은 이야기','Chapters read');
 const dots=Array.from({length:total},(_,i)=>{
  const done=goal.readIndices?goal.readIndices.includes(i):i<read;
  const active=i===(goal.nextIndex??read);
  return `<span class="${done?'step-done':active?'step-now':''}">${done?uiIcon('check'):i+1}</span>`;
 });
 return `<div class="quest-chapters"><div>${caption} <b>${read}/${total}</b></div><div aria-hidden="true">${dots.join('<i></i>')}</div></div>`;
}

export function growthView(state,goal,t,copy,esc,art){
 const view={};
 if(['read','galaxy-story','room-chapter','memory'].includes(goal.action)){
  view.buttonIcon='story';
  view.cta=t('읽기','Read');
 }
 if(goal.observations)view.kicker=t('마지막 관측','Final observations');
 if(goal.action==='galaxy-complete'){
  view.kicker=t('은하계 Lv.'+state.roomLevel+' · 성장 완료','Galaxy Lv.'+state.roomLevel+' · Complete');
  view.buttonIcon='story';
 }
 if(goal.action==='discover')view.kicker=t('추천하는 별','Suggested star');
 const prize=(image,label,name)=>`<div class="quest-preview"><span aria-hidden="true">${image}</span><div><small>${label}</small><b>${esc(name)}</b></div></div>`;
 if(goal.needs){
  view.path=supplies(goal.needs,copy,esc,t);
  // Keep capacity warnings, but don't repeat a shortage already shown on each item.
  if(goal.materialHint){
   view.hint=goal.storeNew?goal.description+' '+goal.materialHint:goal.materialHint;
  }else if(!goal.full&&!goal.storeNew&&(goal.action==='clue'||goal.needs.some(n=>n.missing)))view.hint='';
  if(goal.finishes){
   const theme=goal.finishes;
   view.prize=prize(art.theme(theme.id),esc(copy(theme.name))+t(' 완성 보상',' · Theme reward'),copy(theme.reward));
  }
 }else if(goal.action==='galaxy-story'){
  view.kicker=t('은하계 성장 이야기','Galaxy story');
  view.hint='';
 }else if(goal.action==='room-chapter'){
  const chapter=ROOM_CHAPTERS.find(c=>c.level===goal.chapter);
  const ready=galaxyStoryRead(state,chapter.level);
  view.title=copy(chapter.title);
  view.kicker=ready?t('이야기 완료','Story complete'):t('은하계 성장 이야기','Galaxy story');
  view.path=checkpoints(['Lv.'+chapter.level,t('읽기','Read'),t('수령','Claim')],ready?2:1,t,esc);
  view.hint='';
  view.prize=prize(art.ornament(chapter.level),ready?t('받을 보상','Ready to claim'):t('이야기 보상','Story reward'),copy(chapter.reward));
 }else if(goal.action==='placement'){
  view.kicker=t('설치물 자리','Furniture slots');
 }else if(goal.action==='furniture-goal'){
  view.kicker=t('다음 설치물','Next furnishing');
 }else if(goal.action==='upgrade'){
  view.hint='';
  view.prize=prize(art.furniture(goal.item,goal.lv+1),t('강화 비용 ','Upgrade cost ')+priceLabel('gold',goal.price,t),goal.benefit);
 }else if(goal.action==='memory'||goal.action==='read'){
  view.path=chapters(goal,t);
  view.hideMeter=true;
  if(goal.action==='memory'){
   view.prize=prize(art.mobile(),t('다섯 편을 읽으면','After all five chapters'),t('귀가의 별모빌','Homecoming Star Mobile'));
   if(goal.progress[0]===4)view.cta=t('마지막 이야기 읽기','Read final chapter');
  }
 }else if(goal.theme){
  const ready=goal.action==='theme-ready';
  view.prize=prize(art.theme(goal.theme.id),ready?t('받을 보상','Ready to claim'):t('테마 완성 보상','Theme reward'),copy(goal.theme.reward));
  if(ready){
   view.kicker=t('모두 발견했어요','All stars found');
   view.hint='';
   view.cta=t('도감에서 보상 보기','View reward in catalog');
  }
 }else if(goal.action==='room'&&goal.currency==='choice'){
  const next=ROOMS[state.roomLevel];
  view.title=goal.title;
  const cost=(symbol,have,need)=>{
   const ready=have>=need;
   const gap=(need-have).toLocaleString('en-US');
   const status=ready?t('확장 가능','Ready'):t(gap+' 부족','Need '+gap+' more');
   return `<div class="quest-cost${ready?' funded':''}"><b>${priceLabel(symbol,need,t)}</b>
    <small>${ready?uiIcon('check'):''}${status}</small></div>`;
  };
  view.path=`<div class="quest-payment" role="group" aria-label="${t('확장 비용 · 골드 또는 반짝이','Expansion cost in gold or sparkles')}">
   ${cost('gold',state.gold,next.goldCost)}${cost('sparkle',state.sparkles,next.cost)}</div>`;
  view.hideMeter=true;
  const spaces=currentRoom({...state,roomLevel:next.level}).capacity-currentRoom(state).capacity;
  const reward=ROOM_CHAPTERS.find(c=>c.level===next.level);
  const benefit=spaces>0?t('별 자리 +'+spaces+' · ','Star spaces +'+spaces+' · '):'';
  view.hint=benefit+(reward?t('이야기 보상 · ','Story reward · ')+copy(reward.reward):t('새 이야기 1편','1 new story'));
  view.cta=t('은하계 확장 보기','View expansion');
 }else if(goal.action==='trip-plan'||goal.action==='trip-craft'){
  view.kicker=t('루미의 탐험 도안','Lumi’s expedition designs');
 }else if(goal.action==='return'||goal.action==='away'){
  view.path=checkpoints([t('출발','Sent'),t('귀환','Return'),t('보상 받기','Claim')],goal.action==='return'?2:1,t,esc);
  view.hint=goal.description||'';
 }else if(goal.action==='pair'){
  view.path=checkpoints([t('짝 찾기','Pair found'),t('두 별 확인','Review'),t('합치기','Merge')],1,t,esc);
 }
 return view;
}
