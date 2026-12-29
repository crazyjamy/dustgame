import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {returnFriends,returnFriend} from '../web/return-friend.mjs';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {restore} from '../web/dust-engine.mjs';

const start=()=>{const s=restore(JSON.stringify(sceneState(normalizeScene({mode:'returnFriend',star:'crumb',entry:'soot'}))),Date.now());s.starTrips.trip=null;return s;};
const ids=(s,d)=>returnFriends(s,d).map(x=>x.uid);

test('either star of a first greeting can welcome the other back',()=>{
 const s=start(),[a,b]=s.dusts,before=JSON.stringify(s);
 assert.deepEqual(ids(s,a),[b.uid]);assert.deepEqual(ids(s,b),[a.uid]);
 assert.equal(returnFriend(s,a).uid,b.uid);
 assert.equal(JSON.stringify(s),before,'아무것도 저장하지 않는다');
});
test('nobody is called from storage, a trip or a guess',()=>{
 const s=start(),[a,b]=s.dusts,met=a.metBy;
 b.stored=true;assert.equal(returnFriend(s,a),null);b.stored=false;
 s.starTrips.trip={uid:b.uid};assert.equal(returnFriend(s,a),null);s.starTrips.trip=null;
 a.metBy={...met,id:'pink'};assert.equal(returnFriend(s,a),null);
 a.metBy={...met,uid:999};assert.equal(returnFriend(s,a),null,'합쳐지거나 떠난 별');
 delete a.metBy;assert.equal(returnFriend(s,a),null);
 assert.equal(returnFriend(s,null),null);
});
test('friends take turns from trip to trip',()=>{
 const s=start(),[a,b]=s.dusts;
 const c={...b,uid:s.nextUid++,metBy:{uid:a.uid,id:a.id,nickname:''}};s.dusts.push(c);
 const seen=[1,2,3,4].map(n=>{s.adventureCount=n;return returnFriend(s,a).uid;});
 assert.equal(new Set(seen).size,2);assert.notEqual(seen[0],seen[1]);assert.equal(seen[0],seen[2]);
});
test('the reward buttons do not wait for the greeting',()=>{
 const code=readFileSync(new URL('../web/return-friend.mjs',import.meta.url),'utf8');
 assert.doesNotMatch(code,/disabled|inert|await/);
});
