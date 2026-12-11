import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {starEyes} from '../web/star-eyes.mjs';
import {dustArt} from '../web/gift-motion-art.mjs';
import {DUSTS} from '../web/dust-data.mjs';
test('star eyes use separate open, resting and smiling paths at fixed positions',()=>{
 for(const options of [{},{sleepy:true},{wink:true}]){
 const art=starEyes('#352743',options);
 assert.equal((art.match(/class="eye-open"/g)||[]).length,2);
 assert.equal((art.match(/class="eye-rest"/g)||[]).length,2);
 assert.equal((art.match(/class="eye-smile"/g)||[]).length,2);
 assert.equal((art.match(/is-closed/g)||[]).length,options.sleepy?2:options.wink?1:0);
 assert.doesNotMatch(art,/scale|transform/);
 }
 for(const d of DUSTS)for(const rank of [1,2,3,4,5]){
 const a=dustArt(d.id,rank===1?0:rank<4?1:2,'',rank);
 assert.equal((a.match(/class="eye-smile"/g)||[]).length,2);
 }
});
test('game and motion demo share eye shapes and do not flatten eye groups',()=>{
 const read=n=>readFileSync(new URL((n==='gift-motion-preview.html'?'./fixtures/':'../web/')+n,import.meta.url),'utf8');
 for(const n of ['dust.mjs','gift-motion-art.mjs'])assert.match(read(n),/starEyes\(face/);
 for(const n of ['index.html','gift-motion-preview.html'])assert.match(read(n),/star-eyes\.css/);
 for(const n of ['dust.css','galaxy-theme.css','gift-motion-preview.html'])assert.doesNotMatch(read(n),/\.dust-eyes[^{}]*\{[^{}]*(?:scaleY\(|scale:1 )/);
 assert.match(read('star-eyes.css'),/prefers-reduced-motion:no-preference/);
});
