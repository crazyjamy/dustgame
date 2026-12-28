import test from 'node:test';
import assert from 'node:assert/strict';
import {lightPairs} from '../web/light-exchange.mjs';
import {playDirector} from '../web/furniture-play.mjs';
import {lifeScene} from '../web/dust-life.mjs';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {restore} from '../web/dust-engine.mjs';

test('a pair is a single option in viewing range, not a new saved relationship',()=>{
 const s=restore(JSON.stringify(sceneState(normalizeScene({mode:'lightPlay'}))),Date.now());
 const [a,b]=s.dusts;
 const pairs=()=>lightPairs(lifeScene(s),0);
 const before=JSON.stringify(s);
 assert.equal(pairs().length,1);
 assert.equal(JSON.stringify(s),before);
 assert.equal(lightPairs(lifeScene(s),1).length,0);
 b.id=a.id;
 assert.equal(pairs().length,1);
 b.stored=true;assert.equal(pairs().length,0);
 b.stored=false;b.zone=1;assert.equal(pairs().length,0);
 b.zone=0;s.roomPositions.dust[b.uid].x=57;
 assert.equal(pairs().length,0);
});
test('light and furniture share the same quiet time and remember both partners',()=>{
 const clock=playDirector(),a={uid:1},b={uid:2},c={uid:3},d={uid:4};
 const first={id:'light',d:a,other:b,distance:0};
 const next={id:'light',d:c,other:d,distance:0};
 assert.equal(clock.lightTurn(),false);
 clock.played(0,{id:'rug',d:a});
 assert.equal(clock.lightTurn(),true);
 assert.equal(clock.ready(119999),false);
 assert.equal(clock.ready(120000),true);
 clock.played(120000,first);
 assert.equal(clock.lightTurn(),false);
 assert.equal(clock.ready(239999),false);
 assert.equal(clock.choose([first,{...first,d:b,other:c},next]),next);
 assert.equal(clock.choose([{id:'rug',d:b,distance:5},{id:'rug',d:c,distance:14}]).d,c);
});
test('a full zone reuses one neighbour per star and leaves no self-pairs',()=>{
 const scene=new Map();
 for(let uid=1;uid<=50;uid++)scene.set(uid,{d:{uid}});
 for(const [uid,v] of scene)v.pair={other:scene.get(uid===1?2:1).d};
 const pairs=lightPairs(scene,0);
 assert.equal(pairs.length,49);
 assert.ok(pairs.every(v=>v.d.uid!==v.other.uid));
});
