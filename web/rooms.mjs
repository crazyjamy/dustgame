import {skyLimits} from './one-sky.mjs?v=galaxy-stories-100-20261213';
import {guestLevel,visitors,makeVisit,validateVisits} from './guest-memories.mjs?v=galaxy-stories-100-20261213';
export const LEGACY_ROOMS=[
 {name:'첫빛 성단',cost:0,bonus:0,color:'#f2f2e9',capacity:6,storage:20,storyTitle:'처음 펼친 성단 지도',story:'루미가 펼친 사진에는 별이 여럿 함께 빛났어요. 이런 별들이 중력으로 묶인 집단을 성단이라고 해요. 솔라는 사진 옆에 앞으로 만날 친구들의 자리를 남겨 두었어요.'},
 {name:'햇무리 성운',cost:80,bonus:10,color:'#f7f0dc',capacity:9,storage:40,storyTitle:'문틈으로 온 아침',story:'닫힌 줄 알았던 문틈으로 아침 햇살이 들어왔어요. 별들은 빛이 닿는 곳을 조금씩 넓혀가며 앉았어요. 혼자만 따뜻한 자리에 있지 않아도 된다는 걸 알게 된 날, 이 은하계에는 창문이 생겼어요.'},
 {name:'초록빛 소용돌이',cost:220,bonus:20,color:'#eaf0df',capacity:12,storage:70,storyTitle:'잎사귀가 들려준 주소',story:'모험을 다녀온 별이 작은 잎사귀를 문 옆에 놓았어요. 뒤따라온 친구들은 그 잎을 이정표 삼아 은하계를 찾았어요. 새로 온 친구에게 자리를 내줄 때마다 벽에 초록빛이 한 겹씩 더해졌어요.'},
 {name:'새벽의 별자리',cost:480,bonus:35,color:'#ebe8f4',capacity:18,storage:120,storyTitle:'낮은 천장의 별자리',story:'다락방 천장에 반짝이가 하나 붙었어요. 별들이 저마다 소중한 기억을 얹어놓자 빛들은 별자리처럼 이어졌어요. 길고 멀었던 모험도 이 천장 아래에서는 조용히 쉬어가는 이야기가 되었어요.'},
 {name:'바람결 성운',cost:900,bonus:50,color:'#e3eee6',capacity:24,storage:180,storyTitle:'멀리 가지 않는 바람',story:'한때 별을 멀리 데려가던 바람이 이번에는 창가에서 멈췄어요. 밖을 궁금해하는 친구에게는 길을, 돌아오는 친구에게는 향기를 전해주고 싶었대요. 열린 창이 있어도 아무도 외롭지 않은 온실이 되었어요.'},
 {name:'달구름 은하',cost:1500,bonus:70,color:'#e7e5f1',capacity:30,storage:250,storyTitle:'돌아올 자리가 있는 우주',story:'별들은 달구름 위에 집을 세웠어요. 더 멀리 보려는 집이 아니라 더 많은 친구의 귀가를 기다리는 집이었어요. 오늘도 문 앞의 루미는 작은 지도를 펴고, 모아는 돌아온 반짝임을 세어요. 누구에게나 돌아올 자리가 있는 우주예요.'}
];

export const MAX_ROOM_LEVEL=100;
export const ROOM_TIERS=[
 {name:'첫빛 성단',color:'#f2f2e9',accent:'#cfd3bd',storyTitle:'바닥의 작은 동그라미',story:'처음에는 아무것도 없는 바닥이었어요. 별 하나가 앉고, 다른 별이 그 옆에 몸을 누였어요. 둘 사이에 생긴 작은 빈틈을 두고 누군가 집이라고 불렀어요. 가장 작은 쉼터의 이야기는 그렇게 시작되었어요.'},
 {name:'햇무리 성운',color:'#f7f0dc',accent:'#ecd9a0',storyTitle:'문틈으로 온 아침',story:'닫힌 줄 알았던 문틈으로 아침 햇살이 들어왔어요. 별들은 빛이 닿는 곳을 조금씩 넓혀가며 앉았어요. 혼자만 따뜻한 자리에 있지 않아도 된다는 걸 알게 된 날, 이 은하계에는 창문이 생겼어요.'},
 {name:'초록빛 소용돌이',color:'#eaf0df',accent:'#b9d09a',storyTitle:'잎사귀가 들려준 주소',story:'모험을 다녀온 별이 작은 잎사귀를 문 옆에 놓았어요. 뒤따라온 친구들은 그 잎을 이정표 삼아 은하계를 찾았어요. 새로 온 친구에게 자리를 내줄 때마다 벽에 초록빛이 한 겹씩 더해졌어요.'},
 {name:'새벽의 별자리',color:'#ebe8f4',accent:'#c4b9e0',storyTitle:'낮은 천장의 별자리',story:'다락방 천장에 반짝이가 하나 붙었어요. 별들이 저마다 소중한 기억을 얹어놓자 빛들은 별자리처럼 이어졌어요. 길고 멀었던 모험도 이 천장 아래에서는 조용히 쉬어가는 이야기가 되었어요.'},
 {name:'바람결 성운',color:'#e3eee6',accent:'#a8d2bd',storyTitle:'멀리 가지 않는 바람',story:'한때 별을 멀리 데려가던 바람이 이번에는 창가에서 멈췄어요. 밖을 궁금해하는 친구에게는 길을, 돌아오는 친구에게는 향기를 전해주고 싶었대요. 열린 창이 있어도 아무도 외롭지 않은 온실이 되었어요.'},
 {name:'달구름 은하',color:'#e7e5f1',accent:'#bdb6e0',storyTitle:'돌아올 자리가 있는 우주',story:'별들은 달구름 위에 집을 세웠어요. 더 멀리 보려는 집이 아니라 더 많은 친구의 귀가를 기다리는 집이었어요. 오늘도 문 앞의 루미는 작은 지도를 펴고, 모아는 돌아온 반짝임을 세어요. 누구에게나 돌아올 자리가 있는 우주예요.'},
 {name:'꿈결 성운',color:'#f1e6ee',accent:'#e3b8cf',storyTitle:'밤에만 피는 꽃밭',story:'낮에는 보이지 않던 꽃밭이 밤마다 방 한쪽에서 피어났어요. 별들은 꿈에서 가져온 씨앗을 조심스럽게 심었어요. 아침이 와도 시들지 않는 꽃은, 함께 잠든 친구들의 숨결을 먹고 자랐대요.'},
 {name:'푸른 지평선',color:'#e0edf3',accent:'#9fcbe0',storyTitle:'구름 위의 난간',story:'방이 점점 높아져 어느새 구름과 같은 높이가 되었어요. 별들은 난간에 나란히 기대어 아래의 작은 불빛들을 내려다보았어요. 멀리 보아도 돌아갈 곳이 보이는 건, 이 방이 가장 밝게 빛나기 때문이에요.'},
 {name:'보랏빛 별무리',color:'#e9e6f0',accent:'#aaa6d6',storyTitle:'별이 쌓인 책장',story:'지난 이야기들이 책이 되어 서재의 벽을 채웠어요. 별들은 읽은 이야기마다 작은 별을 꽂아 두었죠. 어느 날 가장 높은 칸의 책이 스스로 펼쳐지며 말했어요. “아직 쓰지 않은 페이지가 남았어.”'},
 {name:'귀환의 은하계',color:'#f4efdd',accent:'#e6cd85',storyTitle:'모두가 돌아오는 저녁',story:'은하계는 이제 방이 아니라 마을이 되었어요. 골목마다 작은 불이 켜지고, 모험에서 돌아온 별들이 서로의 이름을 불러요. 가장 처음 이곳에 앉았던 솔라가 창가에서 속삭였어요. “여기가 우리가 돌아오는 곳이야.”'}
];

export const ROOM_CHAPTERS=[
 {level:10,name:'햇무리 성운',color:'#f7f0dc',title:'태양 둘레의 왕관',body:'루미가 태양을 가린 달의 사진을 보여줬어요. 개기일식 때 달이 밝은 태양 원반을 가리면 바깥 대기인 코로나가 짧게 드러나요. 새 관측창에는 하얀 왕관이 걸렸어요.',reward:'햇살 정수 3개 · 열린 창 장식',essence:'spark',decor:'window'},
 {level:20,name:'초록빛 소용돌이',color:'#eaf0df',title:'태양풍이 가리킨 길',body:'태양은 전하를 띤 입자를 우주로 내보내요. 루미가 그 흐름을 새 항로에 그리고, 돌아올 친구를 위해 출발점에 작은 점을 찍었어요.',reward:'잎사귀 표식 장식',decor:'leaf'},
 {level:30,name:'바람이 머무는 방',color:'#e4eee8',title:'고리 곁의 방문자',body:'루미의 지도에는 얼음을 내뿜는 토성의 위성 엔셀라두스가 있었어요. 솔라는 머나먼 위성에서 온 방문객을 상상하며 쉬어갈 자리를 내어주었어요.',reward:'손님 맞이 장식',decor:'welcome'},
 {level:40,name:'꽃그늘 쉼터',color:'#f2e8e9',title:'오리온이 품은 요람',body:'오리온자리 허리띠 아래에는 가스와 먼지에서 새 별이 태어나는 오리온성운이 있어요. 솔라는 희미한 빛을 빈 벽에 그려 걸었어요.',reward:'꽃그늘 액자 장식',decor:'flower'},
 {level:50,name:'새벽의 별자리',color:'#ebe8f4',title:'거문고에서 시작하는 삼각형',body:'베가와 데네브, 알타이르는 서로 다른 별자리에 있어요. 고개를 들어 셋을 이어 본 루미와 솔라는 전망대 지도에 커다란 삼각형을 그렸어요.',reward:'다락 별자리 장식',decor:'stars'},
 {level:60,name:'등불의 서재',color:'#efe5d9',title:'오래 걸려 도착하는 빛',body:'먼 별을 볼 때 우리는 별이 예전에 내보낸 빛을 봐요. 솔라는 늦게 온 빛도 기록할 수 있게 관측 노트에 빈자리를 남겼어요.',reward:'귀가의 등불 장식',decor:'lantern'},
 {level:70,name:'바람결 성운',color:'#e3eee6',title:'달 뒤편의 밤',body:'달의 같은 면이 대체로 지구를 향하는 것은 자전 주기와 공전 주기가 같기 때문이에요. 반대편에도 낮과 밤이 찾아와요. 루미는 지구에서 보이지 않는 쪽에 다음 항로를 그렸어요.',reward:'온실 리스 장식',decor:'wreath'},
 {level:80,name:'노을 우체국',color:'#f4e5d9',title:'빛과 함께 보내는 엽서',body:'탐사선은 먼 곳에서 전파로 관측 자료를 보내요. 전파도 먼 거리를 오는 데 시간이 걸려요. 솔라는 그날 늦게 도착한 엽서부터 읽었어요.',reward:'안부 엽서 줄 장식',decor:'letters'},
 {level:90,name:'달구름 은하',color:'#e7e5f1',title:'은하수 안의 우리 자리',body:'밤하늘의 은하수는 우리 은하를 안쪽에서 보는 모습이에요. 태양계도 이 은하에 속해요. 솔라는 은하 지도 한쪽에 돌아올 자리를 표시했어요.',reward:'달구름 문패 장식',decor:'moon'},
 {level:100,name:'우리들의 작은 우주',color:'#e6e8f3',title:'다음 별을 만드는 재료',body:'어떤 별은 초신성으로 폭발하며 원소를 우주로 흩뿌려요. 그 물질은 다음 별과 행성의 재료가 될 수 있어요. 솔라는 마지막 장 뒤에 새 친구를 위한 종이를 끼워 뒀어요.',reward:'귀가의 은하수 특별 장식',decor:'galaxy'}
];
const earlyGoldCosts = {2: 240, 3: 660};
const sparkleExpansionCost=level=>level<=6?LEGACY_ROOMS[level-1].cost:Math.round(1500*(1+(level-6)*.15));
// Target minutes for a full galaxy of Lv.1 Sola without furniture.
// Interpolate the cost per occupied star, keeping the published Lv.25 price.
const goldTargets=[[4,2400],[5,3600],[6,4800],[10,9720],[25,30980]];
export function goldExpansionCost(level){
 if(!Number.isInteger(level)||level<2||level>MAX_ROOM_LEVEL)return undefined;
 if(level<=3)return earlyGoldCosts[level];
 if(level>=25)return Math.round((5*sparkleExpansionCost(level)+100*(level-4))/10)*10;
 const i=goldTargets.findIndex(([end])=>end>level);
 const [lo,low]=goldTargets[i-1], [hi,high]=goldTargets[i];
 const t=(level-lo)/(hi-lo);
 const perStar=(1-t)*low/((lo-1)*2)+t*high/((hi-1)*2);
 return Math.round(perStar*(level-1)*2/10)*10;
}
export const ROOMS=Array.from({length:100},(_,i)=>{const level=i+1,t=Math.min(9,Math.floor(level/10)),tier=ROOM_TIERS[t],step=level%10;return {level,name:tier.name,goldCost:goldExpansionCost(level),cost:sparkleExpansionCost(level),bonus:level<=6?LEGACY_ROOMS[level-1].bonus:Math.round(70+(level-6)*.5),color:tier.color,accent:tier.accent,capacity:level*2,storage:level<=6?LEGACY_ROOMS[level-1].storage:250+(level-6)*10,theme:t,tier:t+1,step,detail:step,storyTitle:tier.storyTitle,story:tier.story};});
for(const c of ROOM_CHAPTERS){const r=ROOMS[c.level-1];c.name=r.name;c.color=r.color;}
export function initRoomGrowth(s){
 if(s.roomGrowth===undefined){
  const priorLevel=s.roomLevel,legacy=LEGACY_ROOMS[(priorLevel||1)-1];
  if(priorLevel!==undefined&&(!Number.isInteger(priorLevel)||priorLevel<1||priorLevel>100))throw Error('invalid prior room');
  s.roomLevel=priorLevel||1;
  s.roomGrowth={version:1,legacyTheme:priorLevel!==undefined&&legacy?LEGACY_ROOMS.indexOf(legacy):-1,legacyBonus:priorLevel!==undefined&&legacy?legacy.bonus:0,legacyStorage:priorLevel!==undefined&&legacy?legacy.storage:0,legacyRoutes:priorLevel!==undefined,read:[],claimed:[],decor:0,guestDay:-1};
 }
 const p=s.roomGrowth;
 if(!p||p.version!==1||!Number.isInteger(s.roomLevel)||s.roomLevel<1||s.roomLevel>100||!Number.isInteger(p.legacyTheme)||p.legacyTheme< -1||p.legacyTheme>5||!Number.isInteger(p.legacyBonus)||p.legacyBonus<0||p.legacyBonus>70||!Number.isInteger(p.legacyStorage)||p.legacyStorage<0||p.legacyStorage>250||typeof p.legacyRoutes!=='boolean'||!Number.isSafeInteger(p.guestDay)||p.guestDay< -1)throw Error('invalid room growth');
 validateVisits(p,s.roomLevel);
 for(const k of ['read','claimed'])if(!Array.isArray(p[k])||new Set(p[k]).size!==p[k].length||!p[k].every(n=>ROOM_CHAPTERS.some(c=>c.level===n)&&n<=s.roomLevel))throw Error('invalid room rewards');
 if(p.storyRead===undefined)p.storyRead=[];
 if(!Array.isArray(p.storyRead)||new Set(p.storyRead).size!==p.storyRead.length||!p.storyRead.every(n=>Number.isInteger(n)&&n>=1&&n<=s.roomLevel&&n%10!==0))throw Error('invalid galaxy story reads');
 if(!Number.isInteger(p.decor)||p.decor!==0&&!p.claimed.includes(p.decor)||p.claimed.some(n=>!p.read.includes(n)))throw Error('invalid room decor');
 return s;
}
export function currentRoom(s){const base=ROOMS[s.roomLevel-1],p=s.roomGrowth,legacy=LEGACY_ROOMS[p?.legacyTheme],preserve=legacy&&base.theme<p.legacyTheme;return {...base,name:preserve?legacy.name:base.name,color:preserve?legacy.color:base.color,bonus:Math.max(base.bonus,p?.legacyBonus||0),storage:Math.max(base.storage,p?.legacyStorage||0),...(s.oneSky?skyLimits(s):{})};}
export const roomCapacity=s=>s.oneSky?skyLimits(s).capacity:ROOMS[s.roomLevel-1].capacity;
export const storageCapacity=s=>currentRoom(s).storage;
export const homeCount=s=>s.dusts.filter(d=>!d.stored).length;
export const storedCount=s=>s.dusts.filter(d=>d.stored).length;
export const hasHomeSpace=s=>homeCount(s)<roomCapacity(s);
export const hasStorageSpace=s=>storedCount(s)<storageCapacity(s);
export const routeUnlockLevel=id=>({bookshelf:1,window:20,moonpath:70}[id]||1);
export const routeUnlocked=(s,id)=>!!s.roomGrowth?.legacyRoutes||s.roomLevel>=routeUnlockLevel(id);
export function readRoomChapter(s,n){if(!ROOM_CHAPTERS.some(c=>c.level===n)||s.roomLevel<n)return false;if(!s.roomGrowth.read.includes(n))s.roomGrowth.read.push(n);return true;}
export function claimRoomChapter(s,n){const c=ROOM_CHAPTERS.find(c=>c.level===n);if(!c||s.roomLevel<n||!s.roomGrowth.read.includes(n)||s.roomGrowth.claimed.includes(n))return {ok:false};if(c.essence)s.materials.essence[c.essence]+=3;s.roomGrowth.claimed.push(n);s.roomGrowth.decor=n;return {ok:true,chapter:c};}
export function equipRoomDecor(s,n){if(n!==0&&!s.roomGrowth.claimed.includes(n))return false;s.roomGrowth.decor=n;return true;}
export function roomGuest(s,now=Date.now()){
 if(s.roomLevel<guestLevel)return null;
 const day=Math.floor((now+9*3600000)/86400000);
 return {day,index:day%visitors.length,ready:s.roomGrowth.guestDay<day};
}
export function claimRoomGuest(s,now=Date.now()){
 const v=roomGuest(s,now);
 if(!v?.ready)return {ok:false};
 const essence=visitors[v.index].essence;
 const visit=makeVisit(s,v.day);
 const visits=s.roomGrowth.visits??=[];
 const isNew=!visits.some(e=>e.day%visitors.length===v.index&&e.stop===visit.stop);
 if(isNew)visits.unshift(visit);
 s.materials.essence[essence]++;
 s.roomGrowth.guestDay=v.day;
 return {ok:true,essence,visit,isNew};
}
