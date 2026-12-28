import test from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, copyFileSync, readFileSync, readdirSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';

const web = new URL('../web/',import.meta.url);
test('hosted build ships one content-addressed entry and keeps the source page intact', t => {
  const dir = mkdtempSync(join(tmpdir(),'dust-web-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  for (const file of readdirSync(web).filter(f=>f.endsWith('.mjs') || ['index.html','VERSION.json','build.cjs'].includes(f))) {
    copyFileSync(new URL(file,web),join(dir,file));
  }
  execFileSync(process.execPath,[join(dir,'build.cjs')]);
  const html = readFileSync(join(dir,'dist/index.html'),'utf8');
  assert.equal(html.match(/<script type="module"/g).length,1);
  const [,file] = html.match(/src="(game-[a-f0-9]+\.mjs)"/);
  const bundle = readFileSync(join(dir,'dist',file),'utf8');
  assert.equal(file,'game-'+createHash('sha256').update(bundle).digest('hex').slice(0,16)+'.mjs');
  assert.doesNotMatch(bundle,/from\s*["']\.\/[^"']+\.mjs\?v=/);
  assert.match(readFileSync(join(dir,'index.html'),'utf8'),/src="dust.mjs\?v=/);
  assert.deepEqual(readFileSync(join(dir,'dist/VERSION.json')),readFileSync(join(dir,'VERSION.json')));
});

test('a slow startup offers manual retry without exposing the uninitialized game',()=>{
  const html = readFileSync(new URL('index.html',web),'utf8');
  const script = html.split('id="startup"')[1].split('<script>')[1].split('</script>')[0];
  const retry={hidden:true}, hint={hidden:true}, startup={querySelector:s=>({button:retry,small:hint,span:{}}[s])};
  let timeout, reloads=0;
  runInNewContext(script,{
    document:{getElementById:()=>startup,documentElement:{classList:{contains:()=>true}}},
    navigator:{language:'en'}, location:{reload:()=>reloads++},
    setTimeout(fn,ms){assert.equal(ms,10000);timeout=fn;}
  });
  assert.equal(retry.hidden,true);
  timeout();
  assert.equal(retry.hidden,false);
  assert.equal(hint.hidden,false);
  assert.match(hint.textContent,/connection/);
  assert.equal(reloads,0);
  retry.onclick();
  assert.equal(reloads,1);
  assert.doesNotMatch(html,/classList.remove\("booting"\)/);
});

test('startup follows the saved language, isolates the status and keeps retry hidden after success',()=>{
  const html = readFileSync(new URL('index.html',web),'utf8');
  const script = html.split('id="startup"')[1].split('<script>')[1].split('</script>')[0];
  assert.match(html,/role="status" aria-atomic="true".*<\/div>\s*<button class="button primary" hidden/);
  assert.match(html,/#startup \.button \{[^}]*var\(--size-primary-touch-target\)/);
  assert.match(html,/\.booting \.app-shell \{ visibility: hidden/);
  const parts={span:{},small:{hidden:true},button:{hidden:true}};
  const startup={querySelector:s=>parts[s]};
  runInNewContext(script,{
    document:{getElementById:()=>startup,documentElement:{classList:{contains:()=>false}}},
    navigator:{language:'ko-KR'}, sessionStorage:{getItem:()=>null},
    localStorage:{getItem:key=>key==='tiny-dust-settings-v1'?'{"language":"en"}':null},
    setTimeout:fn=>fn()
  });
  assert.equal(startup.lang,'en');
  assert.equal(parts.span.textContent,'Loading your galaxy…');
  assert.equal(parts.small.hidden,true);
  assert.equal(parts.button.hidden,true);
});

test('a missing game file reloads once after the current file is ready, never in a loop',async()=>{
  const html = readFileSync(new URL('index.html',web),'utf8');
  const script = html.split('id="startup"')[1].split('<script>')[2].split('</script>')[0];
  const run = async ({saved=null,ready=()=>true,failed=true}) => {
    let reloads=0, retries=0, checks=0; const store=new Map(saved===null?[]:[['dustgame-entry-reload',saved]]), waits=[];
    runInNewContext(script,{
      document:{getElementById:()=>({showRetry:()=>retries++})}, window:{entryFailed:failed}, addEventListener(){},
      sessionStorage:{getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)}, Date, location:{href:'/',reload:()=>reloads++},
      setTimeout:(fn,ms)=>{waits.push(ms);queueMicrotask(fn);},
      fetch:async (path,options)=>{assert.equal(options.cache,'reload');
        if(path==='/')return {text:async()=>'<script type="module" src="game-new.mjs"></script>'};
        assert.equal(path,'game-new.mjs');return {ok:ready(checks++),headers:{get:()=>'text/javascript'}};}
    });
    await new Promise(done=>setTimeout(done,20));
    return {reloads,retries,checks,stored:store.has('dustgame-entry-reload')};
  };
  assert.deepEqual(await run({failed:false}),{reloads:0,retries:0,checks:0,stored:false});
  assert.deepEqual(await run({}),{reloads:1,retries:0,checks:1,stored:true});
  assert.deepEqual(await run({ready:n=>n>2}),{reloads:1,retries:0,checks:4,stored:true});
  assert.deepEqual(await run({ready:()=>false}),{reloads:0,retries:1,checks:10,stored:false});
  assert.deepEqual(await run({saved:Date.now()-1000}),{reloads:0,retries:1,checks:0,stored:true});
  assert.match(html.split('</script>')[0],/addEventListener\("error"/);
});
