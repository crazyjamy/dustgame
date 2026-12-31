import test from 'node:test';
import assert from 'node:assert/strict';
import {resetDevStorage} from '../web/dev-save.mjs';
const key='playground:tiny-dust-club-v1';
function fixture(){
 const data=new Map();
 return {data,getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)};
}
test('only old playground game slots and their named backups are removed once',()=>{
 const storage=fixture();
 const old=[key,key+':E',key+':before-unify',key+':pre-one-sky',key+':E:pre-one-sky',
  'playground:tiny-dust-settings-v1','playground:tiny-dust-settings-v1:E',
  'playground:tiny-dust-before-import-v1','playground:tiny-dust-before-farewell-v2:E',
  'playground:meow-mix-v2','playground:dustgame-practice-mode',key+':speech:practice'];
 const keep=['tiny-dust-club-v1','tiny-dust-club-v1:E:launch','tiny-dust-settings-v1','playground:other',key+':unknown'];
 for(const k of [...old,...keep])storage.setItem(k,'original');
 resetDevStorage(storage,key);
 for(const k of old)assert.equal(storage.getItem(k),null,k);
 for(const k of keep)assert.equal(storage.getItem(k),'original',k);
 storage.setItem(key,'new');
 storage.setItem('playground:tiny-dust-before-import-v1','new backup');
 resetDevStorage(storage,key);
 assert.equal(storage.getItem(key),'new');
 assert.equal(storage.getItem('playground:tiny-dust-before-import-v1'),'new backup');
});
test('public and native save keys cannot trigger cleanup',()=>{
 const storage=fixture();
 for(const k of ['tiny-dust-club-v1','tiny-dust-club-v1:E:launch']){
  storage.setItem(k,'public');
  resetDevStorage(storage,k);
  assert.equal(storage.getItem(k),'public');
 }
 assert.equal(storage.data.size,2);
});
test('each tab drops its own old practice save independently of the shared reset',()=>{
 const shared=fixture();
 resetDevStorage(shared,key);
 shared.setItem(key,'new');
 for(const tab of [fixture(),fixture()]){
  tab.setItem(key,'old scene');
  resetDevStorage(tab,key);
  assert.equal(tab.getItem(key),null);
  tab.setItem(key,'new scene');
  resetDevStorage(tab,key);resetDevStorage(shared,key);
  assert.equal(tab.getItem(key),'new scene');
  assert.equal(shared.getItem(key),'new');
 }
});
