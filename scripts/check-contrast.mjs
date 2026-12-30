// 글자와 아이콘을 투명하게 만든 캡처에서 뒤 배경을 읽어 실제 합성 대비를 잰다. 글자 4.5:1, 큰 글자와 아이콘 3:1.
// node scripts/check-contrast.mjs <주소>   CAPTURE_DIR·CONTRAST_JSON을 주면 화면과 측정값을 남긴다.
import {chromium} from 'playwright-core';import {writeFileSync} from 'node:fs';import assert from 'node:assert/strict';
import {sceneState} from '../web/dev-scenes.mjs';import {restore,createState} from '../web/dust-engine.mjs';import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';import {looks} from '../web/galaxy-looks.mjs';
const url=process.argv[2]||'http://127.0.0.1:8391/',KEY='tiny-dust-club-v1',now=Date.now();
const mk=(o,f)=>{const s=sceneState({star:'lemon',rank:3,entry:'greeting',...o},now);f?.(s);return JSON.stringify(restore(JSON.stringify(s),now));};
const wear=w=>s=>{s.galaxyLooks={owned:looks.map(x=>x.id),wear:w};};
const base=mk({mode:'zones'},s=>{s.adventureCount=3;}),poor=mk({mode:'zones'},s=>{s.adventureCount=3;s.gold=0;s.sparkles=0;}),late=mk({mode:'skyEnd'},s=>{s.adventureCount=3;}),album=mk({mode:'album'}),orn=mk({mode:'ornaments'}),fresh=JSON.stringify(createState(now));
const star=['.room-dust','#dustPopup [data-detail]'],shop='nav [data-page=shop]',book='nav [data-page=collection]',store='nav [data-page=storage]',guide=['#settings','#gameGuide'];
const PAGES={shop:[shop],materials:[shop,'[data-shop-tab=materials]'],tripMaterials:[shop,'[data-shop-tab=trip]'],studio:[shop,'.gl-cover'],furnitureStory:[shop,'[data-furniture-story]'],dex:[book],species:[book,'.dust-card'],themes:[book,'[data-collection-tab=themes]'],storage:[store],storedFurniture:[store,'[data-storage-tab=furniture]'],nari:['[data-quest-guide]'],trip:['.app-shell [data-badge]'],sky:['.app-shell [data-badge]','#modal [data-trip-tab=sky]'],log:['.app-shell [data-badge]','#modal [data-trip-tab=discover]'],settings:['#settings'],guide,quickStart:[...guide,'#modal [data-quick-start]'],help:[...guide,'#guide'],economy:[...guide,'[data-economy]'],effects:[...guide,'#furnitureEffectsSettings'],sound:['#settings','#soundSettings'],licenses:['#settings','#licenses'],growthMap:['#settings','[data-open-rooms]'],popup:['.room-dust'],star,growth:[...star,'#modal [data-star-growth]'],gift:[...star,'#modal [data-star-gift]'],story:[...star,'#modal [data-shared-entry]'],window:['[data-starlight-window]'],journal:['[data-life-book]'],dexSky:[book,'[data-collection-tab=sky]'],album:[book,'[data-collection-tab=postcards]']};
const jobs=[];const add=(id,save,steps=[],o={})=>jobs.push({id,save,steps,w:390,...o});
for(const [n,s] of Object.entries(PAGES))add('base/'+n,base,s,{press:1});
for(const n of ['shop','materials','tripMaterials','studio','nari','trip','sky','star','growthMap','gift'])add('poor/'+n,poor,PAGES[n]);
for(const n of ['shop','studio','nari','trip','sky','growthMap','dex','window','journal','dexSky'])add('late/'+n,late,PAGES[n]);
for(const n of ['album','star','journal','dex'])add('album/'+n,album,PAGES[n]);
for(const n of ['shop','storedFurniture'])add('ornaments/'+n,orn,PAGES[n]);
add('fresh/start',fresh,[],{nostart:1});add('fresh/home',fresh);for(const n of ['shop','dex','nari','trip'])add('fresh/'+n,fresh,PAGES[n]);
for(const n of ['shop','nari','window','economy','star'])add('pc/'+n,base,PAGES[n],{w:1280});
for(const lv of [1,10,20,30,40,50,60,70,80,90,100])add('home/lv'+lv,mk({mode:'zones'},s=>{s.roomLevel=lv;if(lv<10)s.dusts=s.dusts.slice(0,2);}),[],{toast:1});
for(const k of ['lilac','tide','eclipse','dawn'])for(const lv of [20,100])for(const l of ['honey','ice'])add(`home/${k}-${l}-lv${lv}`,mk({mode:'zones'},s=>{s.roomLevel=lv;wear({sky:k,light:l,motion:'fireflies',edge:'lace'})(s);}),[],{toast:1});
for(const k of ['lilac','dawn'])add('pc-home/'+k,mk({mode:'zones'},wear({sky:k})),[],{toast:1,w:1280});
const b=await chromium.launch({channel:'chrome'}),rows=[],errs=[],shots=new Set();
function collect(){
 const out=[],W=innerWidth,H=innerHeight,name=e=>{let s=e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+[...e.classList].slice(0,3).map(c=>'.'+c).join('');return s};
 const path=e=>{const a=[];for(let i=0;e&&i<4&&e!==document.body;i++,e=e.parentElement)a.unshift(name(e));return a.join(' > ')};
 const op=e=>{let o=1;for(;e;e=e.parentElement)o*=+getComputedStyle(e).opacity;return o};
 const top=(e,r)=>{const x=Math.min(W-1,Math.max(0,r.x+r.width/2)),y=Math.min(H-1,Math.max(0,r.y+r.height/2)),h=document.elementFromPoint(x,y);return h&&(h===e||e.contains(h)||h.contains(e))};
 const push=(e,r,kind,text,col)=>{r={x:r.x,y:r.y,width:r.width,height:r.height};if(r.width<2||r.height<2||r.x<0||r.y<0||r.x+r.width>W||r.y+r.height>H||!top(e,r))return;const c=getComputedStyle(e);out.push({kind,text:text.slice(0,40),col,op:op(e),size:parseFloat(c.fontSize),weight:+c.fontWeight,clip:c.webkitBackgroundClip==='text'||c.backgroundClip==='text',dis:!!e.closest(':disabled,[aria-disabled=true]'),deco:!!e.closest('[aria-hidden=true]'),btn:!!e.closest('button,a,summary,[role=button]'),sel:path(e),r})};
 const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
 while(n=w.nextNode()){const t=n.data.trim(),e=n.parentElement;if(!t||/^(SCRIPT|STYLE|OPTION)$/.test(e.tagName)||!e.checkVisibility({visibilityProperty:true,opacityProperty:true}))continue;const g=document.createRange();g.selectNodeContents(n);const c=getComputedStyle(e);for(const r of [...g.getClientRects()].slice(0,2))push(e,r,'text',t,e.closest('svg')?c.fill:c.webkitTextFillColor)}
 for(const e of document.querySelectorAll('input,select'))if(e.checkVisibility()&&!/checkbox|radio|range|hidden/.test(e.type))push(e,e.getBoundingClientRect(),'field',e.value||e.placeholder||'',getComputedStyle(e,e.value?null:'::placeholder').color);
 for(const e of document.querySelectorAll('svg.ui-icon,[data-ui-icon] svg'))if(e.checkVisibility({visibilityProperty:true,opacityProperty:true}))push(e,e.getBoundingClientRect(),'icon',(e.closest('button,a')?.getAttribute('aria-label')||e.closest('button,a')?.innerText||'').replace(/\s+/g,' '),getComputedStyle(e).color);
 return out;
}
const HIDE='*,*::before,*::after,*::placeholder{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important}svg text{visibility:hidden!important}svg.ui-icon *,[data-ui-icon] svg *{stroke:transparent!important;fill:transparent!important}';
async function run(j,helper){
 const c=await b.newContext({viewport:{width:j.w,height:844},reducedMotion:'reduce'}),p=await c.newPage();p.setDefaultTimeout(8000);
 try{
  await p.addInitScript(([K,s,P,f])=>{if(!sessionStorage.seeded){sessionStorage.seeded=1;localStorage.clear();localStorage.setItem(K,s);localStorage.setItem(P,JSON.stringify(f));}},[KEY,j.save,PREFS_KEY,{...defaultPreferences(),language:'ko'}]);
  await p.goto(url);if(!j.nostart){if(await p.locator('#beginPlaying:visible').count())await p.click('#beginPlaying');await p.waitForSelector('.room-dust')}await p.waitForTimeout(700);
  for(const s of j.steps){await p.evaluate(s=>{const l=[...document.querySelectorAll(s)],e=l.find(x=>x.checkVisibility())||l[0];if(!e)throw Error('없음 '+s);e.click()},s);await p.waitForTimeout(450)}
  await p.addStyleTag({content:'*,*::before,*::after{transition:none!important;animation-play-state:paused!important;caret-color:transparent!important}'});
  if(j.toast)await p.evaluate(()=>{document.querySelector('#toastMessage').textContent='반짝이 12개를 받았어요. 은하계가 조금 더 밝아졌어요.';const t=document.querySelector('#toast');t.classList.add('show');t.dataset.kind='sparkle'});
  await p.waitForTimeout(200);
  const meas=async(state,i)=>{
   const it=await p.evaluate(collect);if(!it.length)return;
   if(i===0&&state==='rest'&&process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+j.id.replace('/','_')+'.png'});
   const h=await p.addStyleTag({content:HIDE});const png=(await p.screenshot()).toString('base64');await h.evaluate(e=>e.remove());
   const res=await helper.evaluate(async([png,it])=>{const im=new Image();im.src='data:image/png;base64,'+png;await im.decode();const k=document.createElement('canvas');k.width=im.width;k.height=im.height;const x=k.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);
    const L=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4},Y=c=>.2126*L(c[0])+.7152*L(c[1])+.0722*L(c[2]);
    const q=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
    return it.map(o=>{q.clearRect(0,0,1,1);q.fillStyle='#000';q.fillStyle=o.col;q.fillRect(0,0,1,1);const f=q.getImageData(0,0,1,1).data,a=f[3]/255*o.op,r=o.r,d=x.getImageData(Math.round(r.x),Math.round(r.y),Math.max(1,Math.floor(r.width)),Math.max(1,Math.floor(r.height))).data,v=[];
     for(let i=0;i<d.length;i+=4){const B=[d[i],d[i+1],d[i+2]],F=B.map((z,k)=>f[k]*a+z*(1-a)),m=Y(F),n=Y(B);v.push([(Math.max(m,n)+.05)/(Math.min(m,n)+.05),B,F])}
     v.sort((m,n)=>m[0]-n[0]);const P=t=>v[Math.floor((v.length-1)*t)],hx=c=>'#'+c.map(z=>Math.round(z).toString(16).padStart(2,'0')).join('');return{lo:P(.05)[0],mid:P(.5)[0],bg:hx(P(.05)[1]),bgm:hx(P(.5)[1]),fg:hx(P(.05)[2])}})},[png,it]);
   it.forEach((o,k)=>rows.push({job:j.id,state,...o,...res[k]}));
  };
  const cdp=j.press&&await c.newCDPSession(p);if(cdp){await cdp.send('DOM.enable');await cdp.send('CSS.enable')}
  for(let i=0;i<9;i++){
   await meas('rest',i);
   if(cdp&&i<4){const{root}=await cdp.send('DOM.getDocument',{depth:0}),{nodeIds}=await cdp.send('DOM.querySelectorAll',{nodeId:root.nodeId,selector:'button:not(:disabled),a,summary,[role=button],label'});
    for(const [n,cl] of [['hover',['hover']],['press',['hover','active']],['rest',[]]]){for(const id of nodeIds)await cdp.send('CSS.forcePseudoState',{nodeId:id,forcedPseudoClasses:cl}).catch(()=>{}); // 도중에 사라진 말풍선 등은 건너뛴다.
    if(n!=='rest')await meas(n,i)}}
   const moved=await p.evaluate(()=>{const m=document.querySelector('#modal:not(.hidden)'),l=(m?[...m.querySelectorAll('*'),m]:[document.scrollingElement]).filter(e=>e.scrollHeight>e.clientHeight+8&&(e===document.scrollingElement||/auto|scroll/.test(getComputedStyle(e).overflowY))).sort((a,b)=>b.clientHeight*b.clientWidth-a.clientHeight*a.clientWidth),e=l[0];if(!e)return 0;const o=e.scrollTop;e.scrollTop+=Math.min(560,e.clientHeight*.75);return e.scrollTop-o});
   if(moved<4)break;await p.waitForTimeout(120);
  }
 }catch(e){errs.push(j.id+' '+e.message.slice(0,140))}
 await c.close();
}
const n=jobs.length;await Promise.all(Array.from({length:6},async()=>{const h=await b.newPage();for(let j;j=jobs.shift();)await run(j,h)}));
await b.close();if(process.env.CONTRAST_JSON)writeFileSync(process.env.CONTRAST_JSON,JSON.stringify(rows));
// 비활성 조작은 WCAG 예외다. 글자와 겹친 획은 중앙값으로, 스크롤 중 메뉴에 가린 자리는 같은 글자의 가장 잘 보인 측정으로 걸러 낸다.
const need=r=>r.kind==='icon'||r.size>=24||r.size>=18.66&&r.weight>=700?3:4.5,bad=new Map();
// 첫 만남의 탄생 빛(is-first)은 빛나는 그림이고 이름이 바로 아래에 따로 있어 아이콘 대비에서 뺀다.
const seen=new Map();for(const r of rows){const k=[r.job,r.state,r.sel,r.text].join('|');if(!seen.has(k)||seen.get(k).mid<r.mid)seen.set(k,r);}
for(const r of seen.values())if(!r.dis&&!(r.kind==='icon'&&/birth-glow\S*\.is-first/.test(r.sel))&&r.mid<need(r)-.005){const k=r.sel+r.state;if(!bad.has(k)||bad.get(k).mid>r.mid)bad.set(k,r);}
for(const r of bad.values())console.log('FAIL',r.job,r.state,r.mid.toFixed(2)+':1',r.fg,'on',r.bgm,r.text,'|',r.sel);
for(const e of errs)console.log('ERROR',e);
assert.equal(bad.size+errs.length,0);console.log('contrast ok',n,'screens',rows.length,'samples');
