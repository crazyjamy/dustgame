import {activeLevel} from './furniture.mjs?v=public-511-1-nari-empty-20261213';
// One galaxy clock. Settle before changing residents or the receiver.
// Carry partial 5-minute windows and their level-weighted credit across saves.
const unit=300000,cap=6*unit;
export function checkReceiver(s){
 const r=s.receiver;
 if(r===undefined)return;
 if(!r||!Number.isSafeInteger(r.at)||r.at<0||!Number.isSafeInteger(r.elapsed)||r.elapsed<0||r.elapsed>cap||
    !Number.isSafeInteger(r.credit)||r.credit<0||r.credit>10*r.elapsed+unit||
    !Number.isSafeInteger(r.ready)||r.ready<0||r.ready>60)throw Error('invalid receiver');
}
export function syncReceiver(s,now,claim=false){
 if(!s.decorations)return 0;
 const level=activeLevel(s,'musicbox');
 if(!level&&!s.receiver)return 0;
 const r=s.receiver??={at:now,elapsed:0,credit:0,ready:0};
 const producing=level&&s.dusts.some(d=>!d.stored&&s.starTrips?.trip?.uid!==d.uid&&s.deskRun?.uid!==d.uid&&!s.adventures?.some(q=>q.uid===d.uid));
 let ms=producing?Math.min(cap-r.elapsed,Math.max(0,now-r.at)):0;
 r.at=Math.max(now,r.at);
 while(ms>0){
  const part=Math.min(ms,unit-r.elapsed%unit);
  r.credit+=part*level;r.elapsed+=part;ms-=part;
  if(r.elapsed%unit===0){r.ready+=Math.floor(r.credit/unit);r.credit%=unit;}
 }
 if(!claim)return 0;
 const payout=r.ready;r.ready=0;r.elapsed%=unit;
 return payout;
}
