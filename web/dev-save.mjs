// The preview build prefixes the game key. Never clear the shared origin or
// derive the reset marker from a build number: future releases keep progress.
export function resetDevStorage(storage,key){
 if(!key.startsWith('playground:'))return;
 const marker=key+':fresh-start-20261231';
 if(storage.getItem(marker)==='done')return;
 const scoped=name=>name.startsWith('playground:')?name:'playground:'+name;
 for(const suffix of ['',':E']){
  storage.removeItem(key+suffix);
  storage.removeItem(key+suffix+':pre-one-sky');
  for(const name of ['tiny-dust-settings-v1','tiny-dust-before-import-v1','tiny-dust-before-farewell-v2','meow-mix-v2']){
   storage.removeItem(scoped(name)+suffix);
  }
 }
 for(const suffix of [':before-unify',':speech:practice',':speech:game',':E:speech:game']){
  storage.removeItem(key+suffix);
 }
 storage.removeItem(scoped('dustgame-practice-mode'));
 storage.removeItem(scoped('dustgame-first-play-analytics'));
 storage.setItem(marker,'done');
}
