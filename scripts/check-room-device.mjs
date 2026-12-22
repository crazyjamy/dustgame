// npm dependencies required. Run from the repo root. Defaults to local loopback.
// node scripts/check-room-device.mjs [--effects | --repeat | --save] [--volatile] [--host=private-device-facing-IP]
import {createServer} from 'node:http';
import {randomUUID} from 'node:crypto';
import {mkdtempSync,readFileSync,writeFileSync,rmSync,mkdirSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve,join,sep,extname} from 'node:path';
import {execFileSync} from 'node:child_process';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';

const host=process.argv.find(s=>s.startsWith('--host='))?.slice(7)||'127.0.0.1';
if(!/^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|fd[0-9a-f]{2}:)/i.test(host))throw Error('Use a local address');
const effects=process.argv.includes('--effects'),repeat=process.argv.includes('--repeat');
const save=process.argv.includes('--save');
if(save&&process.argv.includes('--volatile'))throw Error('Reload test requires browser storage');
if([save,effects,repeat].filter(Boolean).length>1)throw Error('Pick one run type');
const dir=mkdtempSync(join(tmpdir(),'room-probe-'));
process.once('exit',()=>rmSync(dir,{recursive:true,force:true}));
const prefix='/'+randomUUID()+'/';
const builds=new Map();
for(const group of effects?['new','noGlow']:['old','new']){
 const root=join(dir,group);
 mkdirSync(root);
 const archive=execFileSync('git',['archive',group==='old'?'0067849':'HEAD','web'],{maxBuffer:64*1024*1024});
 execFileSync('tar',['x','-C',root],{input:archive});
 if(group==='noGlow'){
  const file=join(root,'web/live-star-motion.mjs');
  const src=readFileSync(file,'utf8');
  const changed=src.replace('if(!neighbor&&!reduced&&pose.animate)light=','if(false)light=');
  if(src===changed)throw Error('Review the light control before testing');
  writeFileSync(file,changed);
 }
 execFileSync(process.execPath,[join(root,'web/build.cjs')],{env:{...process.env,PATH:resolve('node_modules/.bin')+':'+process.env.PATH},stdio:'inherit'});
 builds.set(group,join(root,'web/dist'));
}
const s=sceneState(normalizeScene({mode:'denseRewards'}),Date.now());
s.dailySparkles.drops=s.dailySparkles.drops.slice(0,1);
s.roomPositions.dust[1]={x:50,y:-30};s.roomPositions.dust[2]={x:37,y:-30};s.life.pairs=['1:2'];
const sequence=save?[['new',50,'save']]:repeat?[['new',50]]:effects?[['new',50],['new',50,'noBlur'],['noGlow',50,'noGlow'],['noGlow',50,'noGlow'],['new',50,'noBlur'],['new',50]]:null;
const probe='<script>window.__roundCount='+(repeat?18:1)+';window.__volatileQA='+process.argv.includes('--volatile')+';window.__roomFixture='+JSON.stringify(s).replaceAll('<','\\u003c')+';window.__roomSequence='+JSON.stringify(sequence)+';\n'+readFileSync('scripts/room-device-probe.js','utf8')+'</script>';
const types={'.mjs':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.json':'application/json','.png':'image/png','.woff2':'font/woff2'};
const server=createServer(async(req,res)=>{
 const send=(code,body,type='text/plain')=>{
  res.writeHead(code,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer'});
  res.end(body);
 };
 try{
  const path=req.url.split('?')[0];
  if(!path.startsWith(prefix))return send(404,'');
  const item=path.slice(prefix.length);
  if(item==='report'&&req.method==='POST'){
   let raw='';
   for await(const chunk of req){raw+=chunk;if(raw.length>10000)return send(413,'')}
   console.log(JSON.stringify(JSON.parse(raw)));
   return send(200,'ok');
  }
  if(item==='done')return send(200,'별 모션 검사 완료. 이 탭을 닫아도 됩니다.');
  const [group,...rest]=item.split('/');
  const root=builds.get(group);
  if(!root)return send(404,'');
  const file=resolve(root,...rest);
  if(!file.startsWith(root+sep))return send(404,'');
  let body=readFileSync(file);
  if(file===join(root,'index.html'))body=body.toString().replace('<head>','<head><meta charset="utf-8">'+probe);
  send(200,body,types[extname(file)]||'application/octet-stream');
 }catch{send(404,'')}
});
server.listen(0,host,()=>console.log('http://'+(host.includes(':')?'['+host+']':host)+':'+server.address().port+prefix+(effects||repeat||save?'new':'old')+'/index.html?i=0'));
function stop(){server.close();server.closeAllConnections()}
process.once('SIGINT',stop);
process.once('SIGTERM',stop);
setTimeout(stop,10*60*1000).unref();
