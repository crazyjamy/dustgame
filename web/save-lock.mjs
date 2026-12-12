// The comparison and the write must both run inside the same origin-wide lock.
// Callbacks are synchronous. Only the lock acquisition is asynchronous.
export function withSaveLock(key,commit,env=globalThis){
 if(env.navigator?.locks?.request)return env.navigator.locks.request(key,{mode:'exclusive'},commit);
 // Older webviews can serialize on an empty IndexedDB store. No game data is copied.
 return new Promise((resolve,reject)=>{
  const request=env.indexedDB.open(key+'-mutex',1);
  request.onupgradeneeded=()=>request.result.createObjectStore('writers');
  request.onerror=()=>reject(request.error);
  request.onsuccess=()=>{
   const db=request.result;
   try{
    const tx=db.transaction('writers','readwrite');
    const read=tx.objectStore('writers').get(key);
    read.onsuccess=()=>{try{resolve(commit());}catch(error){reject(error);}};
    tx.onabort=()=>reject(tx.error);
   }catch(error){reject(error);}
   finally{db.close();}
  };
 });
}
