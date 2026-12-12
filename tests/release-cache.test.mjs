import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const web=new URL('../web/',import.meta.url);
const get=name=>readFileSync(new URL(name,web),'utf8');
test('public farewell modules reference one release cache key throughout dependency graph',()=>{
 const html=get('index.html'), version=html.match(/src="dust\.mjs\?v=([^"&]+)(?:&amp;ui=[^"]+)?"/)?.[1];
 assert.ok(version);
 const modules=new Map(readdirSync(web).filter(n=>n.endsWith('.mjs')).map(n=>[n,get(n)]));
 const critical=new Set(['daily-sparkles.mjs','dev-scenes.mjs','english.mjs','dust-engine.mjs','dust.mjs','furniture-quests.mjs','language.mjs','licenses.mjs','journal-components.mjs','progression.mjs','star-lifecycle.mjs','story-timeline.mjs','en-interface.mjs','final-postcards.mjs','save-files.mjs','story-text.mjs']);
 const refs=s=>[...s.matchAll(/['"]\.\/([\w-]+\.mjs)(?:\?v=([^'"]+))?['"]/g)];
 let n;do{n=critical.size;for(const [name,s] of modules)if(refs(s).some(m=>critical.has(m[1])))critical.add(name);}while(n!==critical.size);
 for(const [name,s] of modules)for(const m of refs(s))if(critical.has(m[1]))assert.equal(m[2],version,name+' → '+m[1]);
});

test('each browser entry and transitive module uses the same versioned URL',()=>{
 const entries=[...get('index.html').matchAll(/<script\b[^>]*\bsrc=["'](?:\.\/)?([\w.-]+\.mjs)([^'"]*)['"]/g)];
 // The root UI entry is not imported by other modules; only it may add a UI-only cache suffix.
 const root=entries.find(([,file])=>file==='dust.mjs')?.[2];
 assert.match(root,/^\?v=[\w.-]+(?:&amp;ui=[\w.-]+)?$/);
 const key=root.split('&amp;ui=')[0];
 assert.match(key,/^\?v=[\w.-]+$/);
 const pending=new Set();
 function check(source,[,file,query]){
  assert.equal(source==='index.html'&&file==='dust.mjs'?query.split('&amp;ui=')[0]:query,key,source+' → '+file);
  pending.add(file);
 }
 for(const entry of entries)check('index.html',entry);
 // Set iteration also visits newly discovered imports, even across cycles.
 for(const file of pending){
  for(const edge of get(file).matchAll(/(?:from\s*|import\s*\(\s*|import\s*)['"]\.\/([\w.-]+\.mjs)([^'"]*)['"]/g)){
   if(['native-share-save.mjs','native-merge-haptics.mjs'].includes(edge[1]))continue;
   check(file,edge);
  }
 }
 assert.ok(![...pending].some(file=>get(file).match(/['"]\.\/dust\.mjs(?:\?|['"])/)), 'UI root must not be imported with a different cache URL');
 for(const file of ['room-growth.mjs','dust-life.mjs','dev-scenes.mjs'])assert.ok(pending.has(file),file);
});
