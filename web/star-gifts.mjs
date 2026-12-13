import {personality,localDay} from './dust-life.mjs?v=public-511-1-nari-empty-20261213';
import {isAway} from './adventures.mjs?v=public-511-1-nari-empty-20261213';
import {DUSTS} from './dust-data.mjs?v=public-511-1-nari-empty-20261213';
const mapping={rug:0,cushion:0,plant:0,basket:0,bookshelf:1,lamp:1,musicbox:1,windchime:2,hourglass:2,teacup:2};
export const preferredMaterial=id=>mapping[personality(id).favorite.id];
export function initStarGifts(s){
 const g=s.starGifts??={version:1,preferences:{},individuals:{}};
 if(g.version!==1||!g.preferences||!g.individuals||Array.isArray(g.preferences)||Array.isArray(g.individuals))throw Error('invalid star gift data');
 for(const [id,v] of Object.entries(g.preferences))if(!DUSTS.some(d=>d.id===id)||v!==true)throw Error('invalid gift preference');
 for(const [uid,v] of Object.entries(g.individuals))if(!/^\d+$/.test(uid)||!Number.isSafeInteger(+uid)||+uid<1||!DUSTS.some(d=>d.id===v.id)||!Number.isSafeInteger(v.day)||v.day<0||!(v.firstAt===null||Number.isSafeInteger(v.firstAt)&&v.firstAt>=0)||!(v.favoriteAt===null||Number.isSafeInteger(v.favoriteAt)&&v.favoriteAt>=0))throw Error('invalid star gift history');
 return g;
}
export function giftStatus(s,uid,now=Date.now()){
 const d=s.dusts.find(x=>x.uid===uid),g=s.starGifts;
 return {eligible:!!d&&d.xp>=4&&!d.stored&&!isAway(s,uid),done:(g?.individuals?.[uid]?.day??-1)>=localDay(now),known:!!g?.preferences?.[d?.id]};
}
export function reserveWarning(s,i,cost){return !s.starTrips?.crafted?.[i]&&(s.starTrips?.stock?.[i]??0)-cost<3;}
export function giveStarGift(s,uid,i,now=Date.now()){
 const status=giftStatus(s,uid,now),stock=s.starTrips?.stock;
 if(!status.eligible||status.done||!Number.isInteger(i)||i<0||i>2||!Number.isSafeInteger(stock?.[i])||stock[i]<1)return {ok:false};
 const d=s.dusts.find(x=>x.uid===uid),g=initStarGifts(s),preferred=preferredMaterial(d.id)===i,old=g.individuals[uid];
 const first=old?.firstAt==null,discovered=preferred&&!g.preferences[d.id];
 stock[i]--;g.individuals[uid]={id:d.id,day:localDay(now),firstAt:old?.firstAt??now,favoriteAt:old?.favoriteAt??(preferred?now:null)};
 if(preferred)g.preferences[d.id]=true;
 return {ok:true,preferred,first,discovered};
}
export function mergeGiftHistory(s,uid,otherUid){
 const a=s.starGifts?.individuals;if(!a?.[otherUid])return;
 const x=a[uid],y=a[otherUid];
 a[uid]=x?{id:x.id,day:Math.max(x.day,y.day),firstAt:x.firstAt===null?y.firstAt:y.firstAt===null?x.firstAt:Math.min(x.firstAt,y.firstAt),favoriteAt:x.favoriteAt===null?y.favoriteAt:y.favoriteAt===null?x.favoriteAt:Math.min(x.favoriteAt,y.favoriteAt)}:{...y};delete a[otherUid];
}
export function inheritGiftDay(s,oldUid,newUid){const a=s.starGifts?.individuals;if(a?.[oldUid])a[newUid]={...a[oldUid],firstAt:null,favoriteAt:null};}
