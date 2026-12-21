export const favoriteLimit=3;
export function favorites(state){
 const owned=new Set(state.dusts.map(d=>d.uid));
 const ids=Array.isArray(state.favoriteUids)?state.favoriteUids:[];
 return [...new Set(ids.filter(id=>owned.has(id)))].slice(0,favoriteLimit);
}
export function toggleFavorite(state,uid){
 const ids=favorites(state);
 if(ids.includes(uid))state.favoriteUids=ids.filter(id=>id!==uid);
 else if(ids.length<favoriteLimit&&state.dusts.some(d=>d.uid===uid))state.favoriteUids=[...ids,uid];
 else return false;
 return true;
}
export function directoryStars(state,home){
 const ids=favorites(state);
 return [...ids.map(id=>state.dusts.find(d=>d.uid===id)),...home.filter(d=>!ids.includes(d.uid))];
}
