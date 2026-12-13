import {propZone,currentZone,zoneCount,validName} from './galaxy-zones.mjs?v=public-511-1-nari-empty-20261213';
// Guest identities do not add a star to the catalog or take up a space.
export const guestLevel=30;
export const visitors=[
 ['crumb','leaf','rug','고리 길을 걷는 손님','The ring walker','“길을 조금 돌아왔어. 여기서 한 바퀴 더 돌고 가도 될까?”','“I took the long way here. May I go around once more?”'],
 ['pink','spark','bookshelf','지도를 그리는 손님','The mapmaker','“내 지도에 이곳을 그릴 자리를 비워 뒀어.”','“I left a little space on my map for this place.”'],
 ['violet','moon','lamp','밤길을 밝히는 손님','The lantern keeper','“멀리서도 이 빛은 알아볼 수 있었어.”','“I could pick out this light even from far away.”'],
 ['soot','dew','cushion','잠이 많은 손님','The sleepy traveler','“눈을 잠깐만 감을게. 별 하나가 지나갈 만큼만.”','“I’ll close my eyes just long enough for one star to pass.”'],
 ['puff','ember','windchime','바람을 듣는 손님','The wind listener','“쉿, 우리 은하계에서 불어온 바람 소리가 들려.”','“Listen. That wind came all the way from my galaxy.”']
].map(([id,essence,favorite,ko,en,line,english])=>({id,essence,favorite,ko,en,line,english}));
export const craftedStops=['woodStool','shellLamp','moonShelf'];
const encounters={
 sky:['손님은 은하계 가장자리에 걸터앉아 두 발 대신 작은 빛을 흔들었어요.','The visitor perched at the edge of the galaxy, swinging a little beam of light.'],
 rug:['고리를 따라 한 바퀴 돌자 출발점에 두 줄의 반짝이는 자국이 만났어요.','Two glimmering trails met as the visitor completed a lap around the ring.'],
 plant:['손님이 살짝 불어 올린 물방울을 어린잎 하나가 받아 냈어요.','A young leaf caught the droplet the visitor blew into the air.'],
 lamp:['비콘이 두 번 깜빡이자 손님도 두 번 반짝여 답했어요.','The beacon blinked twice. The visitor flashed twice in reply.'],
 cushion:['착륙 포드에 쏙 들어간 손님이 잠결에 작은 빛을 흘렸어요.','The visitor curled up in the lunar pod and glowed softly in a dream.'],
 bookshelf:['손님이 그린 귀갓길이 기록 장치에 작은 타원으로 남았어요.','The recorder traced the visitor’s route home as a tiny oval.'],
 teacup:['손님이 다가오자 모듈의 온도 눈금이 한 칸 올랐어요.','The temperature rose a notch as the visitor drifted closer.'],
 basket:['표본 안쪽의 반짝이는 점들을 이어 손님이 작은 별자리를 만들었어요.','The visitor joined the bright specks in a rock sample into a constellation.'],
 windchime:['태양풍이 감지기를 스칠 때마다 손님이 같은 박자로 몸을 기울였어요.','The visitor swayed each time the solar wind touched the sensor.'],
 hourglass:['시계가 다섯 번 뛰는 동안 손님은 빛을 모았다가 한꺼번에 내보냈어요.','The visitor held five beats of the clock in a single flash.'],
 musicbox:['수신기에서 흘러나온 짧은 신호에 손님이 마지막 한 음을 보탰어요.','The visitor added a final note to a signal from the receiver.'],
 starlamp:['집광기 끝에 맺힌 햇살을 손님이 이마에 살짝 얹었어요.','The visitor balanced a bead of sunlight from the collector on its brow.'],
 glassjar:['포집기 속 먼지가 손님을 따라 빙글빙글 돌았어요.','The dust in the collector spun in circles after the visitor.'],
 wishboard:['손님은 송신기에 고향으로 보낼 짧은 안부를 남겼어요.','The visitor sent a short greeting home through the transmitter.'],
 postbox:['손님이 캡슐에 대고 속삭이자 안쪽에서 작은 메아리가 돌아왔어요.','The capsule echoed a whisper back to the visitor.'],
 prism:['손님의 빛이 분광기를 지나 일곱 갈래로 펼쳐졌어요.','The visitor’s glow split into seven colors inside the spectroscope.'],
 starmobile:['쌍성의 움직임을 따라가던 손님이 살짝 어지러워 멈췄어요.','The visitor followed the binary stars until it felt a little dizzy.'],
 workbench:['손님이 그린 작은 원을 따라 실험실의 모형이 천천히 돌았어요.','A model in the lab traced the circle the visitor drew.'],
 candle:['태양 표면에서 작은 불꽃이 솟자 손님도 깜짝 놀라 반짝였어요.','A little flare rose from the Sun. The visitor flashed in surprise.'],
 blanket:['열 차폐판 그늘에 들어간 손님이 한숨 돌렸어요.','The visitor rested in the shade of the heat shield.'],
 terrarium:['얼음 시료에 비친 자기 모습을 보고 손님이 먼저 인사했어요.','The visitor greeted its own reflection in the comet ice.'],
 woodStool:['돌의자에 자리를 잡은 손님이 옆자리를 조금 비워 두었어요.','The visitor settled on the stone stool and made room for a friend.'],
 shellLamp:['등불의 초록빛이 손님의 볼에 한참 남았어요.','The lamp’s green glow lingered on the visitor’s cheeks.'],
 moonShelf:['손님이 선반에 내려놓은 달빛이 책갈피처럼 가늘게 접혔어요.','The visitor folded a ribbon of moonlight into a bookmark on the shelf.']
};
export function makeVisit(s,day){
 const stop=visitStop(s,day),i=craftedStops.indexOf(stop);
 const zone=stop==='sky'?currentZone(s):propZone(s,i<0?stop:'trip-'+i);
 const name=s.zones?.names?.[zone];
 return {day,stop,zone,...(name?{zoneName:name}:{})};
}
export function validateVisits(p,level){
 if(p.visits===undefined)return;
 const seen=new Set();
 if(!Array.isArray(p.visits)||p.visits.length>visitors.length*Object.keys(encounters).length)throw Error('invalid visits');
 let last=Infinity;
 for(const v of p.visits){
  if(!v||!Number.isSafeInteger(v.day)||v.day<0||v.day>p.guestDay||v.day>=last||typeof v.stop!=='string'||!Object.hasOwn(encounters,v.stop))throw Error('invalid visit');
  if(v.zone!==undefined&&(!Number.isInteger(v.zone)||v.zone<0||v.zone>=zoneCount(level)))throw Error('invalid visit zone');
  if(v.zoneName!==undefined&&(v.zone===undefined||!validName(v.zoneName)))throw Error('invalid visit name');
  const key=v.day%visitors.length+':'+v.stop;
  if(seen.has(key))throw Error('duplicate visit');
  seen.add(key);last=v.day;
 }
}
export function visitStop(s,day){
 const guest=visitors[day%visitors.length];
 const stops=[...(s.decorations||[]),...craftedStops.filter((_,i)=>s.starTrips?.placed?.[i])].filter(id=>Object.hasOwn(encounters,id));
 if(!stops.length)return 'sky';
 const seen=new Set((s.roomGrowth.visits||[]).filter(v=>v.day%visitors.length===day%visitors.length).map(v=>v.stop));
 const fresh=stops.filter(id=>!seen.has(id));
 const pool=fresh.length?fresh:stops;
 return pool.includes(guest.favorite)?guest.favorite:pool[Math.floor(day/visitors.length)%pool.length];
}
export function visitStory({day,stop},t){
 const guest=visitors[day%visitors.length];
 return {guest,title:t(guest.ko,guest.en),body:t(...encounters[stop])+' '+t(guest.line,guest.english)};
}
