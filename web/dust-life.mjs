import {hasFurnitureSpace} from './furniture-space.mjs?v=galaxy-stories-100-20261213';
import {skyPage,propPage,worldPoint,shownStars} from './one-sky.mjs?v=galaxy-stories-100-20261213';
import {starZone,propZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import{wishReward}from'./furniture.mjs?v=galaxy-stories-100-20261213';
import{personalPostcard}from'./postcard-voices.mjs?v=galaxy-stories-100-20261213';
import {POSTCARD_TITLES} from './postcard-titles.mjs?v=galaxy-stories-100-20261213';
import{characterProfile,petReaction}from'./dust-character.mjs?v=galaxy-stories-100-20261213';
import{afterwordKey,journeyComplete}from'./story-journey.mjs?v=galaxy-stories-100-20261213';
import{initAfterwords,addAfterword,afterwordScene,aftermathFor}from'./story-aftermath.mjs?v=galaxy-stories-100-20261213';
import {DUSTS} from './dust-data.mjs?v=galaxy-stories-100-20261213';

export const FAVORITES=[
 {id:'rug',name:'행성 고리',action:'러그 위에서 몸을 동그랗게 말아요.',words:'폭신한 곳에 있으면 마음도 느긋해져.',memory:'처음에는 가장자리만 밟았어요. 오래된 러그의 자수가 늘어날수록 조금씩 가운데로 들어왔고, 이제는 옆자리를 친구에게 내어줘요.'},
 {id:'bookshelf',name:'궤도 기록 장치',action:'책장 앞에서 종이 넘기는 소리를 들어요.',words:'읽지 못하는 글자도 좋은 이야기가 될까?',memory:'책장에 책이 쌓일 때마다 빈칸 하나를 남겼어요. 오늘은 그 빈칸에 자기 이름을 적은 종이를 꽂았어요. 이 방의 이야기에 처음으로 자기 자리가 생겼어요.'},
 {id:'plant',name:'미세중력 온실',action:'잎사귀가 흔들리는 쪽으로 고개를 기울여요.',words:'오늘은 새잎이 조금 더 커졌어.',memory:'화분이 자라는 동안 매일 잎사귀 하나와 인사했어요. 어느 날 새잎 뒤에 숨은 작은 물방울에서 자기 얼굴을 보았어요. 함께 자라고 있었다는 걸 그제야 알았어요.'},
 {id:'cushion',name:'달 착륙 포드',action:'쿠션에 기대어 조용히 낮잠을 자요.',words:'구름을 만지면 이런 느낌일까.',memory:'쿠션의 무늬가 늘어날수록 꿈도 길어졌어요. 혼자 날던 꿈에 친구들이 하나씩 나타났고, 잠에서 깨어도 그 온기는 옆에 남아 있었어요.'},
 {id:'lamp',name:'항법 비콘',action:'조명 아래에서 자기 그림자를 따라가요.',words:'어두운 날에도 내 그림자는 여기 있네.',memory:'처음 켜진 불빛 앞에서는 그림자가 무서웠어요. 조명이 조금씩 달라지는 동안 그림자와 인사하는 법을 배웠어요. 이제는 어두워지는 저녁을 먼저 기다려요.'},
 {id:'teacup',name:'열 제어 모듈',action:'찻잔 옆에서 따뜻한 김을 쬐어요.',words:'아무 말 없이 따뜻해도 괜찮아.',memory:'찻잔에 새 무늬가 생긴 날, 오래 품고 있던 말을 하나 꺼냈어요. 아주 작은 목소리였지만 아무도 재촉하지 않았어요. 김이 사라진 뒤에도 그 말은 은하계에 남았어요.'},
 {id:'basket',name:'운석 표본 캡슐',action:'바구니 속 작은 물건을 하나씩 살펴봐요.',words:'다음 모험에는 무엇을 담아올까?',memory:'빈 바구니에서 시작한 작은 수집은 길 위의 잎, 돌, 편지로 늘어났어요. 가장 깊은 곳에는 아무것도 담지 않았어요. 다음에 함께 갈 친구의 자리를 남겨둔 거예요.'},
 {id:'windchime',name:'태양풍 감지기',action:'종소리에 맞춰 몸을 살짝 흔들어요.',words:'바람이 우리 이름을 부르고 있어.',memory:'처음에는 바람이 불 때만 종을 바라봤어요. 장식이 늘어난 뒤에는 바람이 없는 날에도 그 아래에 앉았어요. 다시 들릴 소리를 기다리는 시간도 좋아졌어요.'},
 {id:'hourglass',name:'펄서 시계',action:'떨어지는 모래를 하나씩 세어봐요.',words:'천천히 지나가는 시간도 좋아.',memory:'처음에는 모래가 다 떨어질까 봐 마음을 졸였어요. 시계가 자랄수록 기다림 사이의 작은 일들을 보게 됐어요. 모래가 멈춘 뒤에도 함께할 시간은 남아 있었어요.'},
 {id:'musicbox',name:'우주 전파 수신기',action:'오르골 가락에 맞춰 작게 춤을 춰요.',words:'다음 소절은 네가 불러줄래?',memory:'처음에는 혼자 흥얼거렸어요. 오르골의 장식이 늘 때마다 음 하나에 친구의 이름을 붙였어요. 이제 끝나지 않는 노래에는 이 방의 친구들이 모두 들어 있어요.'}
];
const MOODS=[
 {name:'조용한 관찰자',idle:'창문을 따라 움직이는 빛을 한참 바라봤어요.'},
 {name:'수줍은 다정함',idle:'친구에게 건넬 작은 인사를 연습했어요.'},
 {name:'호기심 수집가',idle:'바닥 틈에서 처음 보는 무늬를 발견했어요.'},
 {name:'느긋한 꿈꾸미',idle:'동그란 그림자 안에서 짧은 낮잠을 잤어요.'},
 {name:'장난꾸러기',idle:'자기 그림자와 누가 더 멀리 뛰나 시합했어요.'}
];
const favoriteOrder=[0,3,1,7,4,8,5,5,2,2,3,1,6,9,2,4,6,5,8,9];
export function personality(id){const i=DUSTS.findIndex(d=>d.id===id);if(i<0)throw Error('unknown dust');const favorite=FAVORITES[favoriteOrder[i]??((i*7+3)%10)],mood=MOODS[(i*3)%5];const c=characterProfile(id);
 // Keep the established favorite assignment and behavioral mood category.
 // Existing memory text stays intact; a profile may add a present-day reflection.
 return {favorite:c?{...favorite,action:c.action,words:c.words,memory:c.reflection?favorite.memory+'\n\n'+c.reflection:favorite.memory}:favorite,mood:c?.idle?{...mood,idle:c.idle}:mood,index:i};}
export const DEFAULT_SPOTS=[[45,40],[22,52],[66,54],[36,62],[58,23],[15,26],[76,29],[49,65],[72,68]];
export const FURNITURE_SPOTS={rug:{x:50,y:66},plant:{x:9,y:52},lamp:{x:89,y:45},cushion:{x:80,y:84},bookshelf:{x:20,y:27},teacup:{x:28,y:78},basket:{x:84,y:60},windchime:{x:44,y:-24},hourglass:{x:76,y:40},musicbox:{x:65,y:86}};
const residents=s=>s.dusts.filter(d=>!d.stored&&!s.adventures.some(q=>q.uid===d.uid)&&s.deskRun?.uid!==d.uid&&s.starTrips?.trip?.uid!==d.uid);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
export const friendDistance=(a,b)=>{const gap=dist(a,b);return gap<=14?gap:Infinity};
const lookup=id=>DUSTS.find(d=>d.id===id);
const topic=id=>{const name=lookup(id).name;return name+((name.charCodeAt(name.length-1)-44032)%28?'은':'는');};
const neighbors=(s,d)=>residents(s).filter(x=>starZone(x)===starZone(d));
// Reserve explicit positions first. Automatic spots use a stable, collision-aware
// search, keeping the old starting point whenever there is enough clearance.
function zoneSpots(s,group){
 if(s.oneSky&&group.some(e=>e.page===undefined)){
  const pages=[[],[],[]];
  group.forEach((e,i)=>{e.page=skyPage(s,e.d,i);pages[e.page].push(e)});
  return new Map(pages.flatMap(entries=>entries.length?[...zoneSpots(s,entries)]:[]))
 }
 const spots=new Map(),occupied=[];
 for(const {d} of group){const p=s.roomPositions.dust[d.uid];if(p){spots.set(d.uid,p);occupied.push(p);}}
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const clearance=p=>occupied.length?Math.min(...occupied.map(q=>Math.hypot(p.x-q.x,(p.y-q.y)*.65))):Infinity;
 group.forEach(({d,profile,page},i)=>{
  if(spots.has(d.uid))return;
  const like=profile.favorite.id,base=layoutSpot(s,d,group.length,i,like,page);
  let p=base;
  // Preserve old dense grid, except where user-fixed spots overlap exactly.
  if(clearance(base)<(group.length>9?1:9)){
   const favorite=group.length<=9&&propZone(s,like)===starZone(d)&&s.decorations.includes(like)?s.roomPositions.furniture[like]||FURNITURE_SPOTS[like]:null;
   const anchor=favorite||base,candidates=[];
   for(let dx=-18;dx<=18;dx+=3)for(let dy=-18;dy<=18;dy+=3){
    const q={x:clamp(anchor.x+dx,8,92),y:clamp(anchor.y+dy,-75,90)};
    if(!favorite||dist(q,favorite)<=18)candidates.push(q);
   }
   candidates.sort((a,b)=>dist(a,base)-dist(b,base)||a.x-b.x||a.y-b.y);
   p=candidates.find(q=>clearance(q)>=9)||candidates.reduce((best,q)=>clearance(q)>clearance(best)?q:best,base);
   if(clearance(p)<.001){
    for(let x=8;x<=92;x+=4)for(let y=-65;y<=90;y+=5){const q={x,y};if(clearance(q)>clearance(p))p=q;}
   }
  }
  spots.set(d.uid,p);occupied.push(p);
 });
 return spots;
}
export function roomSpot(s,d,index){
 const saved=s.roomPositions.dust[d.uid];if(saved)return saved;
 const home=neighbors(s,d);index??=home.findIndex(x=>x.uid===d.uid);
 return zoneSpots(s,home.map(d=>({d,profile:personality(d.id)}))).get(d.uid)||layoutSpot(s,d,home.length,index,personality(d.id).favorite.id);
}
function layoutSpot(s,d,count,index,like,page=1){
 if(s.oneSky&&count>9){
  // Spread automatic anchors over the sky as well as the planet. Leave
  // the centre and the right window clear for the birth and window actions.
  // Lumi occupies the upper right when all three regions are visible.
  const order=page===2?[6,8,16,18,1,2,7,10,14,11,13,15,17,19,5,0,12,9,3,4]:
   [6,8,16,18,1,2,3,10,14,11,13,15,17,19,5,0,4,7,9,12];
  const slot=order[index%20];
  const x=10+20*(slot%5),screen=20+19*Math.floor(slot/5)+((slot*7+page*3)%9-4);
  const horizon=52+24*((x-50)/50)**2;
  const y=screen<horizon?75*(screen-horizon)/(horizon-5):100*(screen-horizon)/(93-horizon);
  return {x,y};
 }
 if(count<=9&&(!s.oneSky||propPage(s,like)===skyPage(s,d,residents(s).indexOf(d)))&&propZone(s,like)===starZone(d)&&s.decorations.includes(like)){const p=s.roomPositions.furniture[like]||FURNITURE_SPOTS[like];return {x:Math.max(8,Math.min(92,p.x+(d.uid%2?8:-8))),y:Math.min(90,p.y+7)};}
 // Leave space for the first greeting between the starter and the birth site.
 if(s.oneSky&&s.dusts.length===1&&count===1)return {x:45,y:68};
 const cols=Math.ceil(Math.sqrt(count*1.25)),rows=Math.ceil(count/cols),p=count>9?[9+(index%cols)*80/Math.max(1,cols-1),24+Math.floor(index/cols)*65/Math.max(1,rows-1)]:DEFAULT_SPOTS[index]||[50,50];return {x:p[0],y:p[1]};
}
export function nearFavorite(s,d){return lifeScene(s).get(d.uid)?.near||false;}
export function companionship(s,d){return lifeScene(s).get(d.uid)?.pair||null;}
export function storyCompanion(s,d){return lifeScene(s).get(d.uid)?.storyOther||null;}
export function personalCareMoment({near,pair,selected,stage,elapsed}){
 return !!near&&(!pair||(selected&&stage>=5&&Math.floor(Math.max(0,elapsed)/8000)%2===0));
}
// A short-lived scene snapshot, never written to saves. Preserve resident order,
// zone isolation and the existing first eligible neighbor (not nearest neighbor).
export function lifeScene(s){
 const groups=new Map(),byUid=new Map(),rememberedFriends=new Map((s.life?.afterwords||[]).filter(e=>e.kind==='friend'&&e.read).map(e=>[e.uid,e]));
 for(const d of shownStars(s,residents(s))){
  const zone=starZone(d);if(!groups.has(zone))groups.set(zone,[]);
  const entry={d,profile:personality(d.id)};groups.get(zone).push(entry);byUid.set(d.uid,entry);
 }
 for(const group of groups.values()){
  const spots=zoneSpots(s,group);
  group.forEach((v,i)=>{
   const {d,profile}=v,id=profile.favorite.id;
   v.spot=spots.get(d.uid);
   v.world=worldPoint(v.spot,v.page??1);
   v.near=propZone(s,id)===starZone(d)&&s.decorations.includes(id)&&dist(v.world,worldPoint(s.roomPositions.furniture[id]||FURNITURE_SPOTS[id],propPage(s,id)))<=18;
  });
  for(const v of group){
   const close=group.filter(x=>x!==v&&Number.isFinite(friendDistance(v.world,x.world))),other=close[0];
   v.storyOther=close.find(x=>x.d.id!==v.d.id)?.d||null;
   const remembered=rememberedFriends.get(v.d.uid);
   v.rememberedStoryOther=remembered?.read?close.find(x=>x.d.uid===remembered.otherUid&&x.d.id===remembered.otherId)?.d||null:null;
   v.pair=null;
   if(other){
    const nap=v.profile.favorite.id===other.profile.favorite.id||[v,other].some(x=>x.profile.mood.name==='느긋한 꿈꾸미');
    v.pair={other:other.d,kind:nap?'nap':'play',label:nap?'나란히 낮잠 중':'그림자 놀이 중'};
   }
  }
 }
 return byUid;
}
export function recipeHint(id, {preview = false} = {}) {
 const d = lookup(id);
 const essence = {leaf:'혜성 얼음이 남은 자리', spark:'따뜻한 햇살 한 조각', moon:'조용한 달빛 아래', dew:'새벽 이슬이 맺힌 자리', ember:'꺼지지 않은 작은 온기', stardust:'밤하늘에서 떨어진 별가루'}[d.essence];
 const group = {daily:'포근한', pop:'몽글한', dream:'반짝이는'}[d.group];
 const clue = `${essence}에서 ${group} 기운을 모아보세요.`;
 if (preview) return clue;
 const rarity = {common:'평범한 순간', rare:'조금 특별한 순간', legend:'아주 드문 순간'}[d.rarity];
 return `${clue} ${rarity}을 기다리는 친구예요.`;
}
export function initLife(s,now=Date.now()){
 if(s.life===undefined)s.life={version:1,lastSeen:now,nextId:1,journal:[],postcards:[],memories:[],pairs:[],requests:{},welcome:null};
 const l=s.life;
 if(l.petReactions===undefined)l.petReactions=[];
 if(!Array.isArray(l.petReactions)||new Set(l.petReactions).size!==l.petReactions.length||l.petReactions.some(id=>typeof id!=='string'||!petReaction(id)))throw Error('invalid pet reactions');
 if(l.storyMoments===undefined)l.storyMoments=[];
 if(!Array.isArray(l.storyMoments)||l.storyMoments.length>10000||new Set(l.storyMoments).size!==l.storyMoments.length||l.storyMoments.some(x=>typeof x!=='string'||!/^sola-ring:[1-9]\d*$/.test(x)||!Number.isSafeInteger(Number(x.slice(10)))))throw Error('invalid story moments');
 if(l.version!==1||!Number.isFinite(l.lastSeen)||l.lastSeen<0||!Number.isSafeInteger(l.nextId)||l.nextId<1)throw Error('invalid life');
 for(const key of ['journal','postcards','memories','pairs'])if(!Array.isArray(l[key])||l[key].length>(key==='journal'?120:key==='postcards'?200:10000))throw Error('invalid life list');
 for(const e of l.journal)if(!Number.isSafeInteger(e.id)||e.id<1||e.id>=l.nextId||!Number.isFinite(e.at)||typeof e.seen!=='boolean'||!['offline','favorite','friend','wish','postcard','story'].includes(e.kind)||typeof e.title!=='string'||e.title.length>200||typeof e.text!=='string'||e.text.length>2000)throw Error('invalid life entry');
 for(const e of l.journal)if(e.earnedSparkles!==undefined&&(!Number.isSafeInteger(e.earnedSparkles)||e.earnedSparkles<0))throw Error('invalid journal reward');
 for(const e of l.journal)if(e.storyUid!==undefined&&(!Number.isSafeInteger(e.storyUid)||e.storyUid<1||!['favorite','route','friend','complete'].includes(e.afterwordKind)))throw Error('invalid story link');
 for(const p of l.postcards)if(!lookup(p.dustId)||!['bookshelf','window','moonpath'].includes(p.route)||p.id!==p.dustId+':'+p.route||typeof p.title!=='string'||p.title.length>200||typeof p.text!=='string'||p.text.length>2000||!Number.isFinite(p.at))throw Error('invalid postcard');
 for(const key of ['memories','pairs'])if(l[key].some(x=>typeof x!=='string'||x.length>100)||new Set(l[key]).size!==l[key].length)throw Error('invalid discoveries');
 if(new Set(l.postcards.map(x=>x.id)).size!==l.postcards.length||new Set(l.journal.map(x=>x.id)).size!==l.journal.length||!l.requests||typeof l.requests!=='object'||Array.isArray(l.requests)||Object.entries(l.requests).some(([k,v])=>!/^\d+$/.test(k)||!Number.isSafeInteger(v)||v<0))throw Error('invalid life claims');
 const plan=l.wishPlan;
 if(plan!==undefined&&(!plan||!Number.isSafeInteger(plan.day)||plan.day<0||!plan.stars||typeof plan.stars!=='object'||Array.isArray(plan.stars)||
    Object.entries(plan.stars).some(([uid,w])=>!/^[1-9]\d*$/.test(uid)||!w||![0,1,2].includes(w.kind)||typeof w.played!=='boolean')))throw Error('invalid daily wishes');
 if(l.welcome!==null&&(!Number.isSafeInteger(l.welcome)||!l.journal.some(x=>x.id===l.welcome)))l.welcome=null;
 initAfterwords(s);return s;
}
const withAnd=name=>name+((name.charCodeAt(name.length-1)-44032)%28?'과':'와');
function record(s,kind,title,text,now){const e={id:s.life.nextId++,kind,title,text,at:now,seen:false};s.life.journal.unshift(e);s.life.journal=s.life.journal.slice(0,120);return e;}
function discoverAfterword(s,d,kind,now,other){
 const entry=addAfterword(s,d,kind,now,other);if(!entry)return null;
 if(d.id==='crumb'&&kind==='favorite'&&!s.life.storyMoments.includes(afterwordKey(d.uid)))s.life.storyMoments.push(afterwordKey(d.uid));
 const scene=afterwordScene(d,entry,personality(d.id).favorite);
 const event=record(s,kind==='favorite'?'favorite':kind==='friend'?'friend':kind==='route'?'postcard':'story',lookup(d.id).name+'의 후일담 · '+scene.title,scene.title+' 장면이 남았어요. '+scene.change,now);
 if(kind==='friend')event.pairKey=[d.uid,other.uid].sort((a,b)=>a-b).join(':');
 Object.assign(event,{storyUid:d.uid,afterwordKind:kind});return event;
}
export function recordAfterwordReturn(s,d,route,now=Date.now()){
 initLife(s,now);
 if(!d.readStories.includes(0)||aftermathFor(d).route!==route)return null;
 return discoverAfterword(s,d,'route',now);
}
export function observeLife(s,now=Date.now(),scene=null){
 initLife(s,now);const events=[];
 for(const d of s.dusts)if(journeyComplete(d)){const e=discoverAfterword(s,d,'complete',now);if(e)events.push(e);}
 for(const {d,profile:p,near,storyOther,pair} of (scene??lifeScene(s)).values()){
  const key=String(d.uid);
  if(d.readStories.includes(0)){
   if(near){const e=discoverAfterword(s,d,'favorite',now);if(e)events.push(e);}
   if(storyOther){const e=discoverAfterword(s,d,'friend',now,storyOther);if(e)events.push(e);}
  }
  if(near&&(s.furnitureLevels[p.favorite.id]||1)>=3&&!s.life.memories.includes(key)){s.life.memories.push(key);events.push(record(s,'favorite',lookup(d.id).name+'의 오래된 자리',p.favorite.memory,now));}
  if(pair){const key=[d.uid,pair.other.uid].sort((a,b)=>a-b).join(':');if(!s.life.pairs.includes(key)){s.life.pairs.push(key);const meeting=record(s,'friend','둘이 함께한 첫 순간',`${withAnd(lookup(d.id).name)} ${lookup(pair.other.id).name}, ${pair.kind==='nap'?'서로의 온기에 기대어 나란히 잠들었어요.':'서로의 그림자를 따라 빙글빙글 놀았어요.'}`,now);meeting.pairKey=key;events.push(meeting);}}
 }
 return events;
}
export const localDay=now=>Math.floor((now+9*3600000)/86400000);
// Only opening Nari fixes the day's requests. Badge and scene reads stay pure.
function suggestWish(s,d,scene){
 const id=personality(d.id).favorite.id;
 if(s.decorations.includes(id)||(s.ownedFurniture.includes(id)&&hasFurnitureSpace(s)))return 0;
 return scene.size>1&&!scene.get(d.uid)?.pair?2:1;
}
export function planWishes(s,now=Date.now(),scene=lifeScene(s)){
 const day=localDay(now);
 let changed=false;
 if(s.life.wishPlan?.day!==day){
  s.life.wishPlan={day,stars:{}};
  changed=true;
 }
 const stars=s.life.wishPlan.stars;
 for(const {d} of scene.values()){
  if(stars[d.uid])continue;
  stars[d.uid]={kind:suggestWish(s,d,scene),played:false};
  changed=true;
 }
 return changed;
}
export function finishWishPlay(s,d,id,day,now=Date.now()){
 const plan=s.life.wishPlan,w=plan?.stars[d.uid];
 if(day!==localDay(now)||plan?.day!==day||w?.kind!==0||w.played||s.life.requests[d.uid]===day||
    personality(d.id).favorite.id!==id||!nearFavorite(s,d))return false;
 w.played=true;
 return true;
}
export function smallWish(s,d,now=Date.now(),scene=null){
 const day=localDay(now),p=personality(d.id),plan=s.life.wishPlan;
 const current=scene??lifeScene(s),entry=current.get(d.uid);
 const wish=plan?.day===day?plan.stars[d.uid]:null;
 const kind=wish?.kind??suggestWish(s,d,current);
 const text=kind===0?`${p.favorite.name}에서 놀고 싶어.`:kind===1?'오늘은 햇살이 드는 창가에 있고 싶어.':'다른 친구와 가까이 있고 싶어.';
 const ready=kind===0?!!wish?.played:kind===1?!!entry&&dist(entry.spot,{x:68,y:22})<=14:!!entry?.pair;
 return {day,kind,text,near:!!entry?.near,ready,done:s.life.requests[d.uid]===day,reward:wishReward(s)};
}
export function claimWish(s,uid,now=Date.now()){
 initLife(s,now);const d=residents(s).find(x=>x.uid===uid);if(!d)return {ok:false,message:'은하계에서 함께하는 별의 부탁을 들어주세요.'};const w=smallWish(s,d,now);if(w.done||!w.ready)return {ok:false,message:w.done?'오늘의 고마움은 이미 받았어요.':'원하는 자리로 옮겨주면 고마움을 전할 거예요.'};
 s.life.requests[uid]=w.day;s.sparkles+=w.reward;record(s,'wish',lookup(d.id).name+'의 작은 고마움','“'+w.text+'” 그 작은 마음을 알아주었어요. 반짝이 '+w.reward+'개를 나누었어요.',now).earnedSparkles=w.reward;return {ok:true,amount:w.reward};
}
const LETTERS={
 bookshelf:[['잎맥 사이의 길','풀잎의 줄을 따라 한참 걸었어요. 길의 끝보다 길 위에서 들리던 사각거림이 오래 기억날 것 같아요.'],['먼저 건넨 인사','잎 아래 숨어 있던 친구에게 조심스럽게 인사했어요. 대답 대신 작은 풀잎을 건네받았어요. 말이 없어도 반가운 마음은 전해졌어요.'],['주머니 속 지도','잎 뒷면에 길을 그려왔어요. 모퉁이마다 다른 무늬가 있었어요. 다음번에는 아직 그리지 못한 빈칸도 찾아보고 싶어요.'],['숲의 베개','나뭇잎 위에 누웠더니 바람이 천천히 흔들어줬어요. 짧게 잤는데도 아주 긴 여행을 다녀온 기분이에요.'],['풀잎과 숨바꼭질','잎 뒤에 숨었다가 내 그림자에게 먼저 들켰어요. 숲이 사각사각 웃는 것 같아서 나도 소리 없이 웃었어요.']],
 window:[['빛이 지나간 자리','창틀을 따라 움직이는 빛을 기다렸어요. 아무 일도 없는 줄 알았는데 돌아볼 때마다 바닥의 색이 달라져 있었어요.'],['유리 너머의 안부','유리에 비친 나에게 먼저 손을 흔들었어요. 바깥의 새도 고개를 기울였어요. 집에 오면 너에게도 먼저 인사하고 싶었어요.'],['바람을 담는 방법','바람을 주머니에 담아오려 했어요. 아무것도 남지 않았지만, 대신 창가 냄새를 오래 기억하고 있어요.'],['오후의 눈꺼풀','햇살이 눈꺼풀을 덮어줬어요. 밖으로 가지 않아도 멀리 다녀온 꿈을 꿀 수 있다는 걸 알았어요.'],['햇살 꼬리잡기','창틀 위 햇살을 쫓았어요. 잡을 때마다 한 칸 옆으로 도망갔지만 집으로 가는 길까지 밝게 비춰줬어요.']],
 moonpath:[['조용한 별의 대답','작은 별을 보며 한참 서 있었어요. 아무 말도 듣지 못했는데 묻고 싶던 마음이 조금 가벼워졌어요.'],['밤에 보내는 편지','달에게 너의 안부를 전했어요. 달이 조금 밝아진 것 같았어요. 혹시 창문으로 대답이 오면 알려줘요.'],['이름 없는 별자리','아직 이름 없는 별들을 이어봤어요. 우리 은하계 모양과 닮아서 혼자만 아는 귀갓길 지도를 만들었어요.'],['달구름의 담요','달구름 위에서 잠깐 쉬었어요. 손에 잡히지 않는 담요였지만 집의 쿠션처럼 포근했어요. 다음에는 함께 쉬고 싶어요.'],['별과 작은 시합','별과 누가 먼저 눈을 깜박이나 시합했어요. 내가 졌지만 별이 반짝이를 조금 나눠줬어요. 다음엔 꼭 이겨볼 거예요.']]
};
// Old receipts stored the sender and the old title, without a postcard ID.
export function updatePostcardTitles(life) {
 for (const card of life.postcards) {
  const title = POSTCARD_TITLES[card.dustId]?.[card.route]?.[0];
  if (!title || card.title === title || !LETTERS[card.route].some(([oldTitle]) => oldTitle === card.title)) continue;
  const sender = lookup(card.dustId).name + '에게서 온 엽서';
  for (const entry of life.journal) {
   if (entry.kind === 'postcard' && entry.at === card.at && entry.title === sender && entry.text === card.title) {
    entry.text = title;
   }
  }
  card.title = title;
 }
}

export function keepPostcard(s,d,route,now=Date.now()){
 initLife(s,now);const id=d.id+':'+route;if(s.life.postcards.some(p=>p.id===id))return {postcard:s.life.postcards.find(p=>p.id===id),isNew:false};
 const p=personality(d.id),[oldTitle,text]=LETTERS[route][(p.index*3)%5];
 const title = POSTCARD_TITLES[d.id]?.[route]?.[0] ?? oldTitle;
 const memory=s.life.memories.includes(String(d.uid))?` 돌아오면 ${p.favorite.name} 곁에서 이 이야기를 들려줄게요.`:'';
 const postcard={id,unread:true,dustId:d.id,route,title,text:personalPostcard(d.id,route,text)+memory,at:now,sender:{uid:d.uid,nickname:d.nickname||''}};s.life.postcards.unshift(postcard);record(s,'postcard',lookup(d.id).name+'에게서 온 엽서',title,now);return {postcard,isNew:true};
}
export function resumeLife(s,now=Date.now()){
 initLife(s,now);const gap=now-s.life.lastSeen;s.life.lastSeen=now;if(gap<60000)return null;
 const home=residents(s),placed=s.decorations||[];
 const known=Array.isArray(s.life.notedDecorations)?s.life.notedDecorations:[];
 const fresh=FAVORITES.find(f=>placed.includes(f.id)&&!known.includes(f.id));
 // Keep the prior snapshot when no star is home to experience the new object.
 if(home.length)s.life.notedDecorations=[...new Set([...known,...placed])];
 const visitor=fresh&&(home.find(d=>personality(d.id).favorite.id===fresh.id)||home[0]);
 const friends=visitor?[visitor]:home.slice(0,3);
 const parts=friends.map(d=>{
  if(fresh?.id==='rug'&&d.id==='crumb')return '솔라가 행성 고리에 앉아 루미가 두고 간 성운 사진을 펼쳐 봤어요.';
  if(fresh)return topic(d.id)+' '+fresh.name+' 곁에서 새로 생긴 자리를 한참 살펴봤어요.';
  const p=personality(d.id),pair=companionship(s,d);
  return topic(d.id)+(pair?` ${pair.other.id===d.id?'다른 ':''}${lookup(pair.other.id).name} 곁에서 ${pair.kind==='nap'?'나란히 잠을 잤어요.':'그림자 놀이를 했어요.'}`:nearFavorite(s,d)?` ${p.favorite.action}`:` ${p.mood.idle}`);
 });
 if(!parts.length)parts.push(s.adventures.length||s.starTrips?.trip?'루미가 작은 지도를 펴고 모험을 떠난 친구들의 귀갓길을 살폈어요.':'보관함의 친구들이 각자의 꿈을 꾸며 다음 만남을 기다렸어요.');
 const entry=record(s,'offline','네가 없는 동안에도',parts.join('\n'),now);
 entry.giftStarUids=home.map(d=>d.uid);
 entry.starUids=friends.map(d=>d.uid);
 if(visitor)entry.newDecoration=true;
 s.life.welcome=entry.id;
 return entry;
}
// Saved meetings keep their text; only the particle after the first name is corrected on display.
function tidyMeeting(e){
 if(e.kind!=='friend'||e.storyUid)return e;
 const text=e.text.replace(/^(.+)[과와] (?=[^,]+, 서로의 )/,(_,name)=>withAnd(name)+' ');
 return text===e.text?e:{...e,text};
}
export function journalCards(entries){
 const meetings=entries.filter(e=>e.kind==='friend'&&!e.storyUid);
 const linked=new Map(),hidden=new Set();
 for(const story of entries){
  if(story.afterwordKind!=='friend')continue;
  const matches=meetings.filter(meeting=>{
   if(meeting.at!==story.at||meeting.seen!==story.seen)return false;
   if(meeting.pairKey&&story.pairKey)return meeting.pairKey===story.pairKey;
   // Older records identify the participants in the first clause of the encounter.
   const names=meeting.text.split(',')[0].split(/[과와] /);
   const title=story.title.split(' · ')[1];
   return names.length===2&&names.some((name,i)=>['과','와'].some(p=>title===name+p+' '+names[1-i]));
  });
  if(matches.length!==1)continue;
  const meeting=matches[0];
  if(!linked.has(meeting))linked.set(meeting,[]);
  linked.get(meeting).push(story);
  hidden.add(story);
 }
 return entries.filter(e=>!hidden.has(e)).map(e=>tidyMeeting(linked.has(e)?{...e,linkedStories:linked.get(e)}:e));
}
export function groupJournalHistory(entries,visibleStories=[]){
 // Return stories render unique lines, including for saves without participant IDs.
 const lines=entry=>[...new Set(entry.text.split('\n').map(line=>line.trim()).filter(Boolean))];
 const visibleLines=new Set(visibleStories.flatMap(lines));
 const key=entry=>entry.kind==='offline'&&!entry.newDecoration&&!entry.earnedSparkles&&!entry.linkedStories?.length&&!entry.storyUid
  ?JSON.stringify([entry.title,lines(entry)]):null;
 const latest=new Map(),rows=[];
 for(const entry of entries){
  const identity=key(entry);
  if(identity&&visibleLines.size&&lines(entry).every(line=>visibleLines.has(line)))continue;
  const prior=identity&&latest.get(identity);
  if(prior){prior.repeats=(prior.repeats||1)+1;continue;}
  const row={...entry};
  rows.push(row);
  if(identity)latest.set(identity,row);
 }
 return rows;
}
export function readLife(s,ids){
 for(const e of s.life.journal)if(!ids||ids.includes(e.id))e.seen=true;
 if(!ids||ids.includes(s.life.welcome))s.life.welcome=null;
}

Object.assign(FURNITURE_SPOTS,{starlamp:{x:20,y:18},glassjar:{x:78,y:76},wishboard:{x:38,y:18},postbox:{x:10,y:61},prism:{x:80,y:44},starmobile:{x:48,y:15},workbench:{x:72,y:60},candle:{x:34,y:73},blanket:{x:58,y:70},terrarium:{x:18,y:79}});
