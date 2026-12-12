import test from 'node:test';
import assert from 'node:assert/strict';
import {sceneState,normalizeScene} from '../web/dev-scenes.mjs';
import {restore} from '../web/dust-engine.mjs';
import {validSky} from '../web/personal-sky.mjs';
const sample=()=>sceneState(normalizeScene({mode:'skyEnd',star:'lemon'}),0);
const reload=s=>restore(JSON.stringify(s),0);
const sky={ids:['crumb','puff','violet','soot','pink'],name:'별빛',shape:2};
test('personal sky opens at 90, legacy records require no sky',()=>{
 const s=sample();
 assert.equal(reload(s).personalSky,undefined);
 s.roomLevel=89;
 assert.equal(validSky(s,sky),false);
 s.roomLevel=90;
 assert.equal(validSky(s,sky),true);
});
test('sky survives reload without spending gold or claiming rewards',()=>{
 const s=reload(sample());
 const r=reload({...s,personalSky:sky});
 assert.deepEqual(r.personalSky,sky);
 for(const k of ['collectionBook','gold','sparkles','roomGrowth','dusts'])assert.deepEqual(r[k],s[k]);
});
test('reject duplicate, missing or undiscovered stars and malformed names or paths',()=>{
 for(const change of [{ids:sky.ids.slice(1)},{ids:Array(5).fill('pink')},{ids:['unknown',...sky.ids.slice(1)]},{shape:3},{shape:-1},{name:'A'.repeat(17)},{name:'a\nb'}])
 assert.throws(()=>reload({...sample(),personalSky:{...sky,...change}}),/invalid personal sky/);
});
