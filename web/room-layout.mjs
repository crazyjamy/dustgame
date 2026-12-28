import {validateZones,starZone,setStarZone,viewZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import{lifeScene,roomSpot,FURNITURE_SPOTS}from'./dust-life.mjs?v=galaxy-stories-100-20261213';
import {isAway} from './adventures.mjs?v=galaxy-stories-100-20261213';
export const DEFAULT_DECOR=FURNITURE_SPOTS;
export const insideKeeper=(box,x,y)=>x>=box.left-12&&x<=box.right+12&&y>=box.top-12&&y<=box.bottom+12;
// Keep the saved surface scale. Negative values extend it into the sky.
export const MIN_ROOM_Y=-75;
const MIN_SCREEN_Y=5;
const horizonAt=x=>52+24*((x-50)/50)**2;
export function toPlanetScreen({x,y}){
 const horizon=horizonAt(x);
 const screenY=y<0?horizon+(horizon-MIN_SCREEN_Y)*y/-MIN_ROOM_Y:horizon+(93-horizon)*y/100;
 return {x,y:screenY};
}
export function fromPlanetScreen({x,y}){
 const horizon=horizonAt(x);
 const offset=y-horizon;
 return {x,y:offset<0?-MIN_ROOM_Y*offset/(horizon-MIN_SCREEN_Y):100*offset/(93-horizon)};
}
function hasTripFurniture(s,id,field){
 const match=/^trip-([0-2])$/.exec(id);
 return Boolean(match && s.starTrips?.[field]?.[Number(match[1])]);
}
export function initRoomLayout(s){
 validateZones(s);
 if(s.roomPositions===undefined)s.roomPositions={dust:{},furniture:{}};
 for(const type of ['dust','furniture']){
  const map=s.roomPositions?.[type];if(!map||typeof map!=='object'||Array.isArray(map))throw Error('invalid room positions');
  for(const [id,p]of Object.entries(map)){
   const exists=type==='dust'?s.dusts.some(d=>String(d.uid)===id):((id==='homecoming-mobile'&&s.roomMemory?.claimed)||s.ownedFurniture.includes(id)||hasTripFurniture(s,id,'crafted'));
   if(!exists||!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<5||p.x>95||p.y<MIN_ROOM_Y||p.y>95)throw Error('invalid room position');
  }
 }
 return s;
}
// Auto-layout depends on the residents of the destination, including the arrival.
export function placeBeside(s,d,other){
 if(!d||!other||other.uid===d.uid||![d,other].every(x=>s.dusts.includes(x)&&!x.stored&&!isAway(s,x.uid)))return false;
 setStarZone(d,starZone(other));
 const at=roomSpot(s,other);
 if(s.oneSky)s.oneSky.dust[d.uid]=lifeScene(s).get(other.uid)?.page??1;
 return moveRoomItem(s,'dust',d.uid,at.x>82?at.x-9:at.x+9,at.y).ok&&viewZone(s,starZone(other));
}
export function moveRoomItem(s,type,id,x,y){
 if(!['dust','furniture'].includes(type)||!Number.isFinite(x)||!Number.isFinite(y))return {ok:false};
 const exists=type==='dust'?s.dusts.some(d=>d.uid===Number(id)&&!d.stored&&!isAway(s,d.uid)):((id==='homecoming-mobile'&&s.roomMemory?.placed)||s.decorations.includes(id)||hasTripFurniture(s,id,'placed'));
 if(!exists)return {ok:false};
 const p={x:Math.round(Math.max(5,Math.min(95,x))*10)/10,y:Math.round(Math.max(MIN_ROOM_Y,Math.min(95,y))*10)/10};
 s.roomPositions[type][id]=p;return {ok:true,position:p};
}
