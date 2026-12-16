import {today,seoulSkyOptions,seoulObservationEvents} from './constellation.mjs?v=galaxy-stories-100-20261213';
import {editions,seoulNeeds,creditSeoulReturn} from './monthly-sky.mjs?v=galaxy-stories-100-20261213';
import {dustName} from './dust-character.mjs?v=galaxy-stories-100-20261213';
import {isAway} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {setPropZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {lockProduction} from './economy.mjs?v=galaxy-stories-100-20261213';
import {syncReceiver} from './receiver.mjs?v=galaxy-stories-100-20261213';
import {hasFurnitureSpace} from './furniture-space.mjs?v=galaxy-stories-100-20261213';
import {pauseGoldClock} from './gold-clock.mjs?v=galaxy-stories-100-20261213';
import {goldInterval} from './gold-rates.mjs?v=galaxy-stories-100-20261213';
import {appendExpeditionReturn} from './expedition-history.mjs?v=galaxy-stories-100-20261213';
import {growCompanion, petsPerXp} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import {QUESTS} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {routeUnlocked} from './rooms.mjs?v=galaxy-stories-100-20261213';
import {keepPostcard,recordAfterwordReturn} from './dust-life.mjs?v=galaxy-stories-100-20261213';
import {designs,designCost,ornamentGoldCost} from './furniture-designs.mjs?v=galaxy-stories-100-20261213';
import {furnitureLevel,activeLevel,canUpgrade,third,basketEssenceBonus,takeFirstExpeditionBonus} from './furniture.mjs?v=galaxy-stories-100-20261213';

function postcardStop(s,pet,random){
 const stops=QUESTS.filter(q=>routeUnlocked(s,q.id)&&!s.life.postcards.some(p=>p.dustId===pet.id&&p.route===q.id));
 if(!stops.length||random()>=0.3)return null;
 return stops[Math.floor(random()*stops.length)].id;
}
export const destinations=[
 {name:'작은 소행성',symbol:'leaf',rewardEssence:'leaf',level:1,material:'소행성 암석 조각',furniture:'작은 돌의자',art:'woodStool',materialArt:'twig',color:'골드',price:6,gold:5,places:['분화구 가장자리','바위 그늘','먼지 능선'],quests:['분화구의 암석 조각 모으기','바위 틈의 암석 조각 찾기']},
 {name:'감람석 능선',symbol:'dew',rewardEssence:'dew',level:3,essence:'dew',material:'감람석 결정',furniture:'감람석 등불',art:'shellLamp',materialArt:'glowShell',color:'반짝이',price:2,gold:8,places:['바위 비탈','갈라진 바위','능선 아래'],quests:['바위 틈의 감람석 찾기','비탈에서 결정 줍기']},
 {name:'달의 바다',symbol:'moon',rewardEssence:'moon',level:5,material:'달 현무암',furniture:'달빛 선반',art:'moonShelf',materialArt:'moonstone',color:'반짝이',price:3,gold:10,places:['달그늘','분화구','현무암 평원'],quests:['평원의 검은 돌 찾기','분화구의 현무암 모으기']}
];
export const recipeQuantity=3;
import {tripDuration} from './trip-duration.mjs?v=galaxy-stories-100-20261213';
export {tripSeconds} from './trip-duration.mjs?v=galaxy-stories-100-20261213';
export function journal(s){
 const j=s.starTrips??={stock:[0,0,0],counts:[0,0,0,0,0,0],crafted:[false,false,false],placed:[false,false,false],trip:null};
 // Earlier saves awarded the design for either quest at a destination.
 j.blueprints??=destinations.map((_,i)=>Boolean(j.crafted[i]||j.counts[2*i]||j.counts[2*i+1]));
 j.levels??=j.crafted.map(owned=>owned?1:0);
 if(!j.returnsCounted){
  s.adventureCount=(s.adventureCount||0)+j.counts.reduce((total,count)=>total+count,0);
  j.returnsCounted=true;
 }
 return j;
}
export function canVisit(d,lv,essence){return lv>=d.level&&(!d.essence||d.essence===essence);}
// target이 숫자면 지정 탐험: 목적지를 고르고 임무는 기존 가중치로 뽑는다. 엽서와 월간 별빛은 랜덤 탐험에만 남긴다.
export function depart(s,pet,lv,essence,random=Math.random,now=Date.now(),target=null){
 const j=journal(s);
 if(j.trip||!pet)return false;
 const weighted=items=>items[Math.floor(random()*items.length)];
 const weights=q=>j.counts[q]?1:2;
 const pool=[];
 destinations.forEach((d,i)=>{
  if(canVisit(d,lv,essence))pool.push(i);
 });
 if(!pool.length)return false;
 const chosen=Number.isInteger(target);
 if(chosen&&!pool.includes(target))return false;
 const i=chosen?target:weighted(pool),q=weighted([0,1].flatMap(n=>Array(weights(i*2+n)).fill(i*2+n)));
 const duration=tripDuration(s,i);
 syncReceiver(s,now);
 if(Number.isFinite(pet.goldAt)) pauseGoldClock(pet,goldInterval(s,pet),now);
 j.trip={q,uid:pet.uid,goldPaused:true,end:now+Math.round(duration*1000),duration,postcardStop:chosen?null:postcardStop(s,pet,random)};
 if(chosen)j.trip.chosen=true;
 return true;
}
// A selected observation is planned for the Korean departure date; the active representative is untouched.
export function departSeoul(s,pet,lv,essence,storyId,day,hour,random=Math.random,now=Date.now()){
 const story=editions.find(x=>x.id===storyId),needs=seoulNeeds(s,story,day);
 if(day!==today(now)||!pet||pet.stored||isAway(s,pet.uid)||!needs?.remaining)return false;
 const option=seoulSkyOptions(day).find(o=>o.name===story.name&&o.hours.includes(hour));
 if(!option)return false;
 const id='seoul:'+now+':'+pet.uid;
 if(seoulObservationEvents(s).some(e=>e.id===id))return false;
 if(!depart(s,pet,lv,essence,random,now))return false;
 const trip=journal(s).trip;
 trip.seoulObservation={id,name:story.name,day,hour};
 trip.skyTarget=story.id;trip.chosen=true;trip.postcardStop=null;
 return true;
}
export function pendingReturns(state, now=Date.now()) {
 const trip=state.starTrips?.trip;
 return state.adventures.filter(q=>q.end<=now).length + Number(Boolean(trip && (trip.end??0)<=now));
}
export function tripGold(s,i){
 const j=journal(s);
 return destinations[i].gold+(j.placed[i]?Math.max(0,j.levels[i]-1):0);
}
export function tripUpgradePrice(level){return level*20;}
export function collectTrip(s,now=Date.now(),random=Math.random){
 const j=journal(s),t=j.trip;
 if(!t||now<(t.end??0))return false;
 if(t.seoulObservation&&seoulObservationEvents(s).some(e=>e.id===t.seoulObservation.id))return false;
 syncReceiver(s,now);
 const pet=s.dusts.find(d=>d.uid===t.uid);
 const before={gold:s.gold,sparkles:s.sparkles};
 if(pet){
  if(Number.isFinite(pet.goldAt)){
   // Older trips did not snapshot production. Recover only the time before departure.
   if(!t.goldPaused && Number.isFinite(t.end) && Number.isFinite(t.duration) && t.duration>0){
    const departure=t.end-Math.round(t.duration*1000);
    if(departure>=0) pauseGoldClock(pet,goldInterval(s,pet),departure);
   }
   pet.goldAt=now+pet.goldRemaining;
  }
  const stop=t.postcardStop===undefined?postcardStop(s,pet,random):t.postcardStop;
  if(stop&&QUESTS.some(q=>q.id===stop)&&keepPostcard(s,pet,stop,now).isNew)s.sparkles+=activeLevel(s,'postbox');
  const unlocked=QUESTS.filter(q=>routeUnlocked(s,q.id));
  const visited=unlocked.find(q=>q.id===stop)||unlocked[Math.floor(random()*unlocked.length)];
  if(Number.isFinite(pet.goldAt))lockProduction(s,pet,now);
  growCompanion(s,pet,petsPerXp);
  if(visited)recordAfterwordReturn(s,pet,visited.id,now);
 }
 const i=Math.floor(t.q/2);s.adventureCount++;if(t.q%2===0)j.blueprints[i]=true;
 const essence=destinations[i].rewardEssence;
 const beforeEssence=s.materials.essence[essence];
 s.materials.essence[essence]+=basketEssenceBonus(activeLevel(s,'basket'));
 s.sparkles+=third(activeLevel(s,'blanket'))+takeFirstExpeditionBonus(s,now);
 j.counts[t.q]++;j.stock[i]++;s.gold+=tripGold(s,i);j.trip=null;
 appendExpeditionReturn(s,{at:now,dust:pet,kind:t.seoulObservation?'seoul':t.skyTarget?'distant':t.chosen?'chosen':'random',destination:destinations[i].name,skyTarget:t.skyTarget,result:destinations[i].quests[t.q%2],loot:[{label:'골드',amount:s.gold-before.gold},{label:destinations[i].material,amount:1},{label:'반짝이',amount:s.sparkles-before.sparkles},{key:'essence',id:essence,amount:s.materials.essence[essence]-beforeEssence}]});
 if(t.seoulObservation)return {seoulObservation:creditSeoulReturn(s,t,pet?dustName(pet):'별',today(now),pet?.id)};
 return true;
}
export function workshop(s,action,i){
 const d=destinations[i],j=journal(s);
 if(!d)return false;
 if(action==='buy'){const wallet=i?'sparkles':'gold';if(s[wallet]<d.price)return false;s[wallet]-=d.price;j.stock[i]++;}
 else if(action==='craft'){if(!j.blueprints[i]||j.stock[i]<recipeQuantity||j.crafted[i])return false;j.stock[i]-=recipeQuantity;j.crafted[i]=true;j.levels[i]=1;j.placed[i]=hasFurnitureSpace(s);if(j.placed[i])setPropZone(s,'trip-'+i);}
 else if(action==='upgrade'&&j.crafted[i]){
  const lv=j.levels[i],price=tripUpgradePrice(lv);
  if(!canUpgrade(s,lv)||s.gold<price)return false;
  s.gold-=price;j.levels[i]++;
 }
 else if(action==='place'&&j.crafted[i]){if(!j.placed[i]&&!hasFurnitureSpace(s))return false;j.placed[i]=!j.placed[i];if(j.placed[i])setPropZone(s,'trip-'+i);}
 else return false;
 return true;
}

export function designLevel(s,id){
 if(!Object.hasOwn(designs,id))return 0;
 const i=destinations.findIndex(d=>d.art===id);
 if(i<0)return furnitureLevel(s,id);
 const j=journal(s);
 return j.crafted[i]?j.levels[i]:0;
}

export function applyFurnitureDesign(s,id,equip){
 if(designLevel(s,id)<2)return false;
 const j=journal(s),design=designs[id];
 const owned=j.ornaments?.[id];
 if(!owned){
  const cost=designCost(design);
  const gold=ornamentGoldCost('old');
  if(!equip||j.stock[design.material]<cost||s.gold<gold)return false;
  j.stock[design.material]-=cost;s.gold-=gold;
 }
 j.ornaments??={};
 j.ornaments[id]=equip?'equipped':'stored';
 return true;
}
