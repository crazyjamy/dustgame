import{restore}from'./dust-engine.mjs?v=style47';
import{APP_VERSION,validatePreferences,PREFS_KEY,BACKUP_KEY}from'./player-settings.mjs?v=1.13.81-3f2b718b';
export const MIGRATION_BACKUP_KEY="tiny-dust-before-farewell-v2";
// Preserve the exact pre-migration record before any new-format write. Never replace the first snapshot.
export function preserveFarewellMigration(storage, raw){
 if(!raw||JSON.parse(raw).farewellVersion!==undefined)return false;
 if(storage.getItem(MIGRATION_BACKUP_KEY)!==null)return false;
 storage.setItem(MIGRATION_BACKUP_KEY,raw);
 if(storage.getItem(MIGRATION_BACKUP_KEY)!==raw)throw Error("migration backup not persisted");
 return true;
}
export const MAX_SAVE_BYTES=5*1024*1024;
export function encodeSave(state,preferences,now=Date.now()){return JSON.stringify({format:'tiny-dust-save',schemaVersion:3,appVersion:APP_VERSION,exportedAt:new Date(now).toISOString(),data:state,preferences:validatePreferences(preferences)},null,2);}
export function decodeSave(raw,now=Date.now()){
 if(typeof raw!=='string'||new TextEncoder().encode(raw).length>MAX_SAVE_BYTES)throw Error('5MB 이하의 게임 기록 파일을 골라주세요.');
 let value;try{value=JSON.parse(raw);}catch{throw Error('JSON 기록 파일을 읽을 수 없어요. 현재 기록은 바뀌지 않았어요.');}
 if(value?.format==='tiny-dust-save'){
  if(![2,3].includes(value.schemaVersion))throw Error('지원하지 않는 저장 버전이에요. 현재 기록은 유지돼요.');
  return {state:restore(JSON.stringify(value.data),now),preferences:validatePreferences(value.preferences)};
 }
 return {state:restore(raw,now),preferences:null};
}
export function saveSummary(s){return {dusts:s.dusts.length,types:s.collectionBook.discovered.length,gold:s.gold,room:s.roomLevel,furniture:s.ownedFurniture.length,stories:s.dusts.reduce((n,d)=>n+d.readStories.length,0),postcards:s.life.postcards.length+Object.keys(s.finalObservations||{}).length+(s.nariObservation?1:0)};}
// Commit both files together; keep the current game untouched when a write fails.
export function commitImport(storage,key,next,preferences,currentBackup){
 const oldGame=storage.getItem(key),oldPrefs=storage.getItem(PREFS_KEY),oldBackup=storage.getItem(BACKUP_KEY);
 try{storage.setItem(BACKUP_KEY,currentBackup);storage.setItem(key,JSON.stringify(next));storage.setItem(PREFS_KEY,JSON.stringify(preferences));}
 catch(error){for(const [k,v]of[[key,oldGame],[PREFS_KEY,oldPrefs],[BACKUP_KEY,oldBackup]])try{if(v===null)storage.removeItem(k);else storage.setItem(k,v);}catch{}throw error;}
}

// Existing protected progress groups must not be overwritten by a stale tab.
function generationIdentity(s){
 return [Object.entries(s?.finalObservations||{}).map(([id,r])=>[id,r.newUid,r.at,(r.companions||[]).map(a=>[a.oldUid,a.at])]).sort(),Object.keys(s?.departedStars||{}).sort()];
}
export function hasConcurrentProgress(other,previous,local){
 const json=JSON.stringify;
 const layout=s=>json([s?.zones?.names,s?.zones?.furniture,(s?.dusts||[]).filter(d=>d.zone).map(d=>[d.uid,d.zone])]);
 if(layout(other)!==layout(previous)&&layout(other)!==layout(local))return true;
 if(other.roomGrowth?.guestDay!==previous?.roomGrowth?.guestDay&&other.roomGrowth?.guestDay!==local.roomGrowth?.guestDay)return true;
 if(json(other.roomGrowth?.visits)!==json(previous?.roomGrowth?.visits)&&json(other.roomGrowth?.visits)!==json(local.roomGrowth?.visits))return true;
 if(['otherSkyNotes','nightSky','starGifts','starTrips','galaxyLooks'].some(key=>json(other[key])!==json(previous?.[key])&&json(other[key])!==json(local[key])))return true;
 const identity=json(generationIdentity(other));
 return identity!==json(generationIdentity(previous))&&identity!==json(generationIdentity(local));
}
