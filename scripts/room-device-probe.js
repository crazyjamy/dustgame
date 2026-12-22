// Inject only into the disposable two-build QA origin, before loading the game.
(()=>{
 if(!window.__roomFixture||!location.pathname.endsWith('/index.html'))return;
 const q=s=>document.querySelector(s);
 const sleep=t=>new Promise(r=>setTimeout(r,t));
 const sequence=window.__roomSequence||[['old',50],['new',50],['new',24],['old',24],['old',9],['new',9]];
 const i=Number(new URL(location.href).searchParams.get('i')||0);
 const [version,n,variant='standard']=sequence[i];
 if(!location.pathname.endsWith('/'+version+'/index.html'))return;
 const start=performance.now();
 const state=window.__roomFixture;
 const storage='tiny-dust-club-v1';
 state.dusts=state.dusts.slice(0,n);
 for(const d of state.dusts)d.goldAt=Date.now()-120000;
 // Explicit QA-only option for iOS origins without persistent storage.
 if(window.__volatileQA){
  const map=new Map();
  Object.defineProperty(window,'localStorage',{value:{
   getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,String(v)),
   removeItem:k=>map.delete(k),clear:()=>map.clear(),key:i=>[...map.keys()][i]??null,
   get length(){return map.size}
  }});
 }
 const marker='density-test-origin';
 const prefs='tiny-dust-settings-v1';
 if(sessionStorage.getItem(marker)!==location.pathname.split('/')[1]&&(localStorage.getItem(storage)||localStorage.getItem(prefs)))return;
 sessionStorage.setItem(marker,location.pathname.split('/')[1]);
 const read=()=>JSON.parse(localStorage.getItem(storage));
 const saving=variant==='save';
 const reload=saving&&location.hash==='#reload';
 if(!reload){
 localStorage.setItem(storage,JSON.stringify(state));
 localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:false,visualEffects:true,language:'ko',introSeen:true}));
 }
 const report=async data=>{
  const res=await fetch('../report',{method:'POST',body:JSON.stringify({version,n,i,variant,...data})});
  if(!res.ok)throw Error('report failed');
 };
 let hidden=false;
 document.addEventListener('visibilitychange',()=>{hidden||=document.hidden});
 async function waitUntil(fn,label){
  const deadline=performance.now()+8000;
  while(!fn()){
   if(performance.now()>deadline)throw Error(label);
   await sleep(50);
  }
 }
 async function hit(selector){
  const el=q(selector);
  if(!el||el.disabled||el.closest('[inert]')||getComputedStyle(el).visibility==='hidden')throw Error(selector);
  const t=performance.now();
  for(const type of ['pointerdown','pointerup'])el.dispatchEvent(new PointerEvent(type,{isPrimary:true,bubbles:true,pointerId:1,pointerType:'touch'}));
  el.click();
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  return Math.round(performance.now()-t);
 }
 async function run(){
  if(variant==='noBlur'){
   const css=document.createElement('style');
   css.textContent='.room-playfield.touch-focus .touch-veil{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}';
   document.head.append(css);
  }
  await report({event:'start',size:[innerWidth,innerHeight,devicePixelRatio]});
  await waitUntil(()=>q('.room-dust.selected'),'room');
  if(q('#modal:not(.hidden) .close'))q('#modal .close').click();
  const load=Math.round(performance.now()-start);
  await sleep(900);
  if(document.querySelectorAll('.room-dust').length!==n)throw Error('count');
  const before=read();
  if(!before)throw Error('storage unavailable before interaction');
  if(reload){
   const expected=JSON.parse(sessionStorage.getItem('qa-checkpoint'));
   if(JSON.stringify([before.gold,before.sparkles,before.selectedUid])!==JSON.stringify(expected))throw Error('storage changed after reload');
   await report({event:'reload-ok'});
   sessionStorage.removeItem('qa-checkpoint');
   localStorage.removeItem(storage);localStorage.removeItem(prefs);
   location.replace('../done');return;
  }
  for(let round=1;round<=window.__roundCount;round++){
   const gaps=[];let last,raf,peak=0,phase='';
   function tick(){const t=performance.now();if(last){
    gaps.push(t-last);
    if(t-last>peak){peak=t-last;phase=q('[data-touch-phase]')?.dataset.touchPhase||'rest'}
   }last=t;raf=requestAnimationFrame(tick)}
   tick();
   const phases=[];const watch=new MutationObserver(()=>{const p=q('[data-touch-phase]')?.dataset.touchPhase||'none';if(phases.at(-1)?.p!==p)phases.push({p,at:Math.round(performance.now()-start)})});
   watch.observe(q('.room-dust.selected'),{attributes:true,attributeFilter:['data-touch-phase']});
   const resize=()=>phases.push({p:'resize',at:Math.round(performance.now()-start)});
   window.addEventListener('resize',resize);
   const a=await hit('.room-dust.selected');
   await sleep(2100);
   if(version!=='old'&&!q('.touch-invite'))await waitUntil(()=>q('.touch-invite'),'invite timeout');
   if(!q('#dustPopupName')||(version!=='old'&&!q('.touch-invite')))throw Error('selection '+JSON.stringify(phases));
   const b=await hit('.room-dust.selected');
   await sleep(4600);
   if(version!=='old'&&!phases.some(x=>x.p==='reply'))throw Error('missing reply');
   cancelAnimationFrame(raf);
   watch.disconnect();
   window.removeEventListener('resize',resize);
   gaps.sort((x,y)=>x-y);
   if(hidden||document.hidden)throw Error('background');
   const after=read();
   if(!before||!after)throw Error("storage unavailable");
   if(after.gold!==before.gold||after.sparkles!==before.sparkles)throw Error('balance');
   if(q('.touch-veil,.touch-invite,.neighbor-reply,.gift-expression'))throw Error('cleanup');
   if(round<window.__roundCount){
    await report({event:'round',round,phase,clicks:[a,b],p95:gaps[Math.floor(gaps.length*.95)],max:gaps.at(-1),over50:gaps.filter(x=>x>50).length});
    continue;
   }
   if(saving){
    await hit('[data-collect-gold]');
    await waitUntil(()=>read()?.gold>before.gold,'gold');
    await hit('[data-daily-sparkle]');
    await waitUntil(()=>read()?.sparkles>before.sparkles,'sparkles');
    const saved=read();
    sessionStorage.setItem('qa-checkpoint',JSON.stringify([saved.gold,saved.sparkles,saved.selectedUid]));
    await report({event:'collected'});
    location.hash='reload';location.reload();return;
   }
   await hit('.navigation [data-page="collection"]');
   await sleep(550);
   const left=document.querySelectorAll('.room-dust,.touch-veil,.touch-invite,.neighbor-reply,.gift-expression').length;
   if(left)throw Error('navigation');
   await report({event:'complete',round,phase,phases,load,clicks:[a,b],frames:gaps.length,p95:+gaps[Math.floor(gaps.length*.95)].toFixed(1),max:+gaps.at(-1).toFixed(1),over50:gaps.filter(x=>x>50).length,left});
  }
  if(sequence[i+1])location.replace('../'+sequence[i+1][0]+'/index.html?i='+(i+1));
  else{
   localStorage.removeItem(storage);
   localStorage.removeItem('tiny-dust-settings-v1');
   location.replace('../done');
  }
 }
 addEventListener('load',()=>run().catch(e=>report({event:'failed',reason:e.message.slice(0,300)})),{once:true});
})();
