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
