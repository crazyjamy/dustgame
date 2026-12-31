import {clockAnchor} from './gold-clock.mjs?v=galaxy-stories-100-20261213';
import {lockProduction} from './economy.mjs?v=galaxy-stories-100-20261213';
import {syncReceiver} from './receiver.mjs?v=galaxy-stories-100-20261213';
import {appendExpeditionReturn} from './expedition-history.mjs?v=galaxy-stories-100-20261213';
import {growCompanion, petsPerXp} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import{level}from'./dust-engine.mjs?v=galaxy-stories-100-20261213';
import{routeUnlocked,routeUnlockLevel}from'./rooms.mjs?v=galaxy-stories-100-20261213';
import{initDesk}from'./desk-exploration.mjs?v=galaxy-stories-100-20261213';
import{pauseGoldClock}from'./gold-clock.mjs?v=galaxy-stories-100-20261213';
import{keepPostcard,recordAfterwordReturn}from'./dust-life.mjs?v=galaxy-stories-100-20261213';
import{activeLevel,third,windReduction,basketEssenceBonus,takeFirstExpeditionBonus}from'./furniture.mjs?v=galaxy-stories-100-20261213';
import{goldInterval}from'./gold-rates.mjs?v=galaxy-stories-100-20261213';
export const MAX_ADVENTURERS=3;
export const QUESTS=[
 {id:'bookshelf',name:'위성 온실',duration:20000,description:'위성 온실에서 보관 중인 혜성 얼음과 응결된 이슬을 모아요.',color:'#c3b4ec',rewards:[['group','daily',1],['rarity','common',1],['essence','leaf',2],['essence','dew',1]],sparkles:2},
 {id:'window',name:'태양풍 항로',duration:45000,description:'태양풍을 따라 햇살과 잔불 정수를 모아요.',color:'#efdc9e',rewards:[['group','pop',1],['rarity','rare',1],['essence','spark',3],['essence','ember',1]],sparkles:3},
 {id:'moonpath',name:'달 뒤편 성운',duration:90000,description:'달 그림자를 지나 희귀한 별가루를 찾아요.',color:'#d0c5e4',rewards:[['group','dream',1],['rarity','legend',1],['essence','moon',5],['essence','stardust',1]],sparkles:5}
];
export const isAway=(s,uid)=>(s.adventures?.some(q=>q.uid===uid)||s.deskRun?.uid===uid||s.starTrips?.trip?.uid===uid)||false;
export function initAdventures(s){
 if(s.adventures===undefined)s.adventures=[];
 if(s.keeperRoute===undefined)s.keeperRoute='bookshelf';if(!QUESTS.some(q=>q.id===s.keeperRoute))throw Error('invalid keeper route');
 if(s.adventureCount===undefined)s.adventureCount=0;
 if(!Number.isSafeInteger(s.adventureCount)||s.adventureCount<0||!Array.isArray(s.adventures)||new Set(s.adventures.map(q=>q.uid)).size!==s.adventures.length)throw Error('invalid adventures');
 for(const q of s.adventures){const route=QUESTS.find(x=>x.id===q.route),d=s.dusts.find(x=>x.uid===q.uid);if(!route||!d||d.stored||!Number.isFinite(q.start)||q.start<0||!Number.isFinite(q.duration??route.duration)||(q.duration??route.duration)<route.duration*.5||(q.duration??route.duration)>route.duration||q.end!==q.start+(q.duration??route.duration))throw Error('invalid quest');
  for(const [value,max] of [[q.partySize,MAX_ADVENTURERS],[q.starLevel,6]])if(value!==undefined&&(!Number.isInteger(value)||value<1||value>max))throw Error('invalid quest bonus');
 }
 return initDesk(s);
}
export function startAdventure(s,uid,routeId,now=Date.now()){
 return startAdventureParty(s,[uid],routeId,now);
}

export function startAdventureParty(s,uids,routeId,now=Date.now()){
 const route=QUESTS.find(x=>x.id===routeId),party=uids.map(uid=>s.dusts.find(x=>x.uid===uid));
 if(!route||!party.length||new Set(uids).size!==party.length||party.some(d=>!d||d.stored||isAway(s,d.uid)))return {ok:false,message:'은하계에서 쉬고 있는 별을 골라 주세요.'};
 if(party.length+s.adventures.length>MAX_ADVENTURERS)return {ok:false,message:'탐험에는 한 번에 최대 3마리까지 갈 수 있어요.'};
 if(!routeUnlocked(s,routeId))return {ok:false,message:'은하계 Lv.'+routeUnlockLevel(routeId)+'에서 열리는 길이에요.'};
 const duration=Math.round(route.duration*(1-windReduction(activeLevel(s,'windchime'))/100));
 const quests=party.map(d=>({uid:d.uid,route:route.id,start:now,end:now+duration,duration,partySize:party.length,starLevel:level(d.xp)}));
 syncReceiver(s,now);
 for(const d of party)pauseGoldClock(d,goldInterval(s,d),now);
 s.adventures.push(...quests);
 if(uids.includes(s.selectedUid))s.selectedUid=roomResidents(s)[0]?.uid??null;
 return {ok:true,quest:quests[0],quests};
}

export function adventureRewards(s,route,partySize=1,starLevel=1){
 const bonus=partySize+starLevel-2;
 const firstEssence=route.rewards.findIndex(([key])=>key==='essence');
 const basket=basketEssenceBonus(activeLevel(s,'basket'));
 return {
  materials:route.rewards.map(([key,id,amount],index)=>[key,id,amount+(index===firstEssence?basket:0)]),
  sparkles:route.sparkles+third(activeLevel(s,'blanket'))+bonus
 };
}
// Resolve selection only after removing the trip from the away list.
export function keepViewedStar(s,traveler){
 const home=roomResidents(s);
 if(home.some(d=>d.uid===s.selectedUid))return;
 s.selectedUid=(home.find(d=>d.uid===traveler?.uid)||home[0])?.uid??null;
}
export function claimAdventure(s,uid,now=Date.now()){
 const q=s.adventures.find(x=>x.uid===uid);if(!q||now<q.end)return {ok:false,message:'아직 모험 중이에요. 조금만 기다려 주세요.'};
 const d=s.dusts.find(x=>x.uid===uid),route=QUESTS.find(x=>x.id===q.route);
 const rewards=adventureRewards(s,route,q.partySize,q.starLevel);
 rewards.sparkles+=takeFirstExpeditionBonus(s,now);
 for(const [key,id,amount]of rewards.materials)s.materials[key][id]+=amount;
 syncReceiver(s,now);lockProduction(s,d,now);
 s.sparkles+=rewards.sparkles;s.adventureCount++;s.adventures=s.adventures.filter(x=>x.uid!==uid);d.goldAt=clockAnchor(d,now)+d.goldRemaining;
 keepViewedStar(s,d);
 const letter=keepPostcard(s,d,route.id,now);
 const afterword=recordAfterwordReturn(s,d,route.id,now);
 if(letter.isNew){const bonus=activeLevel(s,'postbox');s.sparkles+=bonus;rewards.sparkles+=bonus;}
 growCompanion(s,d,petsPerXp);
 appendExpeditionReturn(s,{at:now,dust:d,kind:'legacy',destination:route.name,result:route.description,loot:[...rewards.materials.map(([key,id,amount])=>({key,id,amount})),{label:'반짝이',amount:rewards.sparkles}]});
 return {ok:true,dust:d,route,rewards,...letter,afterword};
}

// A click changes the selection, never the individual, its species or its position.
export function selectDust(s,uid){const d=s.dusts.find(x=>x.uid===uid&&!x.stored&&!isAway(s,uid));if(!d)return false;s.selectedUid=uid;return true;}
export function roomResidents(s){return s.dusts.filter(d=>!d.stored&&!isAway(s,d.uid));}

export function chooseKeeperRoute(s,route){if(!QUESTS.some(q=>q.id===route)||!routeUnlocked(s,route))return {ok:false};s.keeperRoute=route;return {ok:true};}
