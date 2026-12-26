import test from 'node:test';
import assert from 'node:assert/strict';
import {shopMoaMood,fairyDirector,moods,panelFairy,showMood,updateFairies,startFairyGaze} from '../web/fairy-moods.mjs';
import {icon} from '../web/icons.mjs';
const all=new Set(['fairy','keeper','nari']),none=new Set();
test('each guide has eight moods with a single face slot and distinct eye shapes',()=>{
 for(const id of all){
  assert.equal(icon(id).match(/class="fairy-expression"/g).length,1);
  const slot={},svg={dataset:{fairy:id},querySelector:()=>slot};
  const faces=new Set();
  const eyes={dataset:{joint:'fairy-eyes'},setAttribute(){}};
  if(id==='fairy'){
   svg.dataset.moaRig='';
   slot.dataset={joint:'fairy-expression'};
   svg.querySelectorAll=()=>[eyes,slot,{dataset:{joint:'fairy-base'},style:{}}];
  }
  for(const mood of moods){
   showMood(svg,mood);
   if(slot.innerHTML)faces.add((eyes.innerHTML||'')+slot.innerHTML);
  }
  assert.equal(faces.size,id==='fairy'?8:6);
  if(id!=='fairy')assert.match(icon(id),/fairy-joy/);
  assert.match(icon(id),/fairy-eyes/);
 }
});
test('solo idle mode rotates all expressions and ready buttons stay awake',()=>{
 const d=fairyDirector(0),seen={fairy:new Set(),keeper:new Set(),nari:new Set()};
 for(let t=8000;t<8000+15*6500;t+=6500){
  const f=d.frame(t,all,none,false),entries=Object.entries(f).filter(([,m])=>m!=='calm');
  assert.equal(entries.length,1);
  const [id,m]=entries[0];seen[id].add(m);
  assert.equal(d.frame(t+1,all,new Set([id]))[id],'joy');
 }
 for(const set of Object.values(seen))assert.equal(set.size,5);
 const solo=fairyDirector(0);
 assert.equal(solo.frame(8000,all,new Set(['keeper','nari'])).fairy,'bored');
 solo.touch(8050);
 assert.equal(solo.frame(8100,all,none).fairy,'calm');
 assert.deepEqual(solo.frame(22000,all,all),{fairy:'joy',keeper:'joy',nari:'joy'});
});
test('returning, merging and successful rewards wait for home, expire and restore readiness',()=>{
 const d=fairyDirector(0);
 d.signal('welcome',0);
 assert.deepEqual(d.frame(10000,all,none),{fairy:'eager',keeper:'joy',nari:'shy'});
 d.signal('merge',12000);
 assert.deepEqual(d.frame(20000,all,none),{fairy:'surprise',keeper:'eager',nari:'proud'});
 for(const event of ['gold','return','mission'])d.signal(event,21000);
 assert.deepEqual(d.frame(22000,all,all),{fairy:'proud',keeper:'joy',nari:'proud'});
 assert.equal(d.frame(25000,all,all).fairy,'joy');
 d.signal('gold',30000);
 assert.equal(d.frame(160000,all,all).fairy,'joy');
});

test('collect-all resumes on a rebuilt Moa without restarting or affecting the other guides',()=>{
 const director=fairyDirector(0);
 const make=()=>({dataset:{fairy:'fairy'},style:{setProperty(k,v){this[k]=v;}},closest:()=>null,querySelector:()=>({})});
 let svg=make();
 const root={getElementById:id=>id==='fairyCollect'?{querySelector:()=>svg}:null};
 director.signal('gold',20);
 updateFairies(root,director,200);
 assert.equal(svg.style['--moa-elapsed'],'0ms');
 updateFairies(root,director,500);
 assert.equal(svg.style['--moa-elapsed'],'0ms');
 svg=make();
 updateFairies(root,director,1000);
 assert.equal(svg.dataset.mood,'proud');
 assert.equal(svg.style['--moa-elapsed'],'-800ms');
 updateFairies(root,director,2900);
 assert.equal(svg.dataset.mood,'calm');
 assert.equal(director.started('fairy'),undefined);
});

test('Lumi distinguishes a saved return from the identical ready smile, resumes and expires',()=>{
 const director=fairyDirector(0);
 const make=()=>({dataset:{fairy:'keeper'},style:{setProperty(k,v){this[k]=v;}},
  closest:()=>({dataset:{badge:'1'}}),querySelector:()=>({})});
 let svg=make();
 const root={getElementById:id=>id==='adventureDoor'?{querySelector:()=>svg}:null};
 const draw=t=>updateFairies(root,director,t);
 draw(1);
 assert.equal(svg.dataset.mood,'joy');
 assert.equal(svg.dataset.homecoming,undefined);
 director.signal('return',100);
 director.signal('welcome',200);
 draw(4000);
 assert.equal(svg.dataset.homecoming,'4000');
 assert.equal(svg.style['--lumi-elapsed'],'0ms');
 draw(4200);
 assert.equal(svg.style['--lumi-elapsed'],'0ms');
 svg=make();
 draw(5200);
 assert.equal(svg.style['--lumi-elapsed'],'-1200ms');
 draw(6700);
 assert.equal(svg.dataset.homecoming,undefined);
 assert.equal(svg.dataset.mood,'joy');
 director.signal('return',7000);
 draw(127001);
 assert.equal(svg.dataset.homecoming,undefined);
});

test('breathing continues on ready badges but yields to a gesture and returns after it',()=>{
 const director=fairyDirector(0);
 const make=id=>({dataset:{fairy:id},style:{setProperty(){}},querySelector:()=>({}),
  closest:()=>({dataset:{badge:id==='nari'?'':'1'},classList:{contains:()=>false}})});
 const icons={fairyCollect:make('fairy'),adventureDoor:make('keeper'),roomQuestGuide:make('nari')};
 const root={getElementById:id=>({querySelector:()=>icons[id]})};
 const resting=t=>{
  updateFairies(root,director,t);
  return Object.values(icons).map(svg=>'resting' in svg.dataset);
 };
 assert.deepEqual(resting(0),[true,true,true]);
 director.signal('return',100);
 assert.deepEqual(resting(110),[true,false,true]);
 assert.deepEqual(resting(2810),[true,true,true]);
 director.signal('gold',3000);
 assert.deepEqual(resting(3100),[false,true,true]);
 assert.deepEqual(resting(11100),[true,true,false]);
 director.touch(11200);
 assert.deepEqual(resting(11200),[true,true,true]);
 director.signal('mission',11300);
 assert.deepEqual(resting(11300),[true,true,false]);
});

test('Nari claps only for the latest saved mission, not a merge or a pending reward',()=>{
 const director=fairyDirector(0);
 const make=()=>({dataset:{fairy:'nari'},style:{setProperty(k,v){this[k]=v;}},
  closest:()=>({dataset:{},classList:{contains:()=>true}}),querySelector:()=>({})});
 let svg=make();
 const root={getElementById:id=>id==='roomQuestGuide'?{querySelector:()=>svg}:null};
 const draw=t=>updateFairies(root,director,t);
 draw(0);
 assert.equal(svg.dataset.mood,'joy');
 director.signal('merge',10);
 draw(20);
 assert.equal(svg.dataset.mood,'proud');
 assert.equal(svg.dataset.celebrating,undefined);
 director.signal('mission',100);
 director.signal('mission',400);
 draw(3000);
 assert.equal(svg.dataset.celebrating,'3000');
 assert.equal(svg.style['--nari-elapsed'],'0ms');
 svg=make();
 draw(4000);
 assert.equal(svg.style['--nari-elapsed'],'-1000ms');
 draw(5700);
 assert.equal(svg.dataset.celebrating,undefined);
 assert.equal(svg.dataset.mood,'joy');
 director.signal('mission',6000);
 draw(126001);
 assert.equal(svg.dataset.celebrating,undefined);
});

test('a dragged star attracts one resting fairy without oscillating at the boundary',()=>{
 let reads=0;
 function guide(id,x,y){
  const props=new Map();
  return {dataset:{fairy:id},props,
   style:{setProperty:(key,value)=>props.set(key,value),removeProperty:key=>props.delete(key)},
   getBoundingClientRect(){reads++;return {left:x-25,top:y-25,width:50,height:50};}};
 }
 const moa=guide('fairy',200,300),nari=guide('nari',200,400),lumi=guide('keeper',200,50);
 const buttons={fairyCollect:moa,roomQuestGuide:nari,adventureDoor:lumi};
 const gaze=startFairyGaze({getElementById:id=>({querySelector:s=>s==='svg[data-resting]'?buttons[id]:null})});
 function watch(x,y,expected){
  gaze.follow(x,y);
  assert.deepEqual(Object.values(buttons).filter(g=>'watching' in g.dataset).map(g=>g.dataset.fairy),expected);
 }
 watch(10,300,[]);
 watch(140,280,['fairy']);
 assert.ok(parseFloat(moa.props.get('--look-x'))<0);
 for(let i=0;i<60;i++)watch(155,350+(i%2?3:-3),['fairy']);
 watch(155,380,['nari']);
 assert.equal(moa.props.size,0);
 watch(155,347,['nari']);
 watch(260,65,['keeper']);
 assert.ok(parseFloat(lumi.props.get('--look-tilt'))>0);
 watch(200,50,['keeper']);
 assert.equal(lumi.props.get('--look-x'),'0.00px');
 gaze.clear();
 gaze.clear();
 assert.ok(Object.values(buttons).every(g=>!g.props.size&&!('watching' in g.dataset)));
 assert.equal(reads,3);
});
test('gaze ignores missing, hidden or non-resting guides',()=>{
 const hidden={dataset:{fairy:'keeper'},getBoundingClientRect:()=>({width:0,height:0})};
 const gaze=startFairyGaze({getElementById:id=>id==='fairyCollect'?null:{
  querySelector:s=>id==='adventureDoor'||!s.includes('data-resting')?hidden:null
 }});
 gaze.follow(0,0);
 assert.equal(hidden.dataset.watching,undefined);
 gaze.clear();
});

test('Moa greets one partner on an idle turn, alternates and never chains replies',()=>{
 const d=fairyDirector(0);
 const draw=t=>d.frame(t,all,none);
 draw(7999);assert.equal(d.event('fairy'),undefined);
 draw(8000);
 assert.equal(d.event('fairy'),'wave');
 assert.equal(d.event('keeper'),'reply');
 assert.equal(d.event('nari'),undefined);
 assert.equal(d.started('keeper'),8000);
 draw(9999);assert.equal(d.event('keeper'),'reply');
 draw(10000);assert.equal(d.gesture('fairy'),'wave');
 draw(12039);assert.equal(d.event('keeper'),'reply');
 assert.deepEqual(draw(12040),{fairy:'calm',keeper:'calm',nari:'calm'});
 for(let i=1;i<=6;i++){
  draw(8000+6500*i);
  assert.equal(d.event('nari'),i===6?'reply':undefined);
  assert.equal(d.event('keeper'),undefined);
 }
});

test('an exchange yields to input, new rewards, missing partners and saved actions',()=>{
 for(const [visible,ready,enabled] of [[all,new Set(['fairy']),true],[all,new Set(['keeper']),true],
  [new Set(['keeper','nari']),none,true],[new Set(['fairy','nari']),none,true],[all,none,false]]){
  const d=fairyDirector(0);
  d.frame(8000,all,none);
  d.frame(8200,visible,ready,enabled);
  for(const id of all)assert.equal(d.event(id),undefined);
 }
 const d=fairyDirector(0);
 d.frame(8000,all,new Set(['keeper']));
 assert.equal(d.event('nari'),'reply');
 d.touch(8100);
 assert.deepEqual(d.frame(8200,all,none),{fairy:'calm',keeper:'calm',nari:'calm'});
 for(const action of ['mission','gold','return','merge']){
  const pair=fairyDirector(0);
  pair.frame(8000,all,none);
  pair.signal(action,9100);pair.frame(9200,all,none);
  assert.ok([...all].some(id=>pair.event(id)===action));
  assert.ok([...all].every(id=>!['wave','reply'].includes(pair.event(id))));
 }
});

test('rebuilding portraits resumes the reply timeline and clears both poses on touch',()=>{
 const d=fairyDirector(0);
 const make=fairy=>({dataset:{fairy},style:{setProperty(k,v){this[k]=v}},closest:()=>null,querySelector:()=>({})});
 const icons={fairyCollect:make('fairy'),adventureDoor:make('keeper')};
 const root={getElementById:id=>({querySelector:()=>icons[id]})};
 updateFairies(root,d,8000);
 const moa=icons.fairyCollect;
 assert.equal(moa.dataset.greeting,'wave');
 icons.adventureDoor=make('keeper');
 updateFairies(root,d,9100);
 assert.equal(icons.adventureDoor.style['--greeting-elapsed'],'-1100ms');
 assert.equal(moa.style['--greeting-elapsed'],'0ms');
 d.touch(9200);updateFairies(root,d,9200);
 for(const svg of Object.values(icons)){
  assert.equal(svg.dataset.greeting,undefined);
  assert.equal(svg.dataset.resting,'');
 }
});

test('local morning and night replace only an eligible solo turn, including midnight',()=>{
 for(const [hour,expected] of [[0,'yawn'],[5,'yawn'],[6,'stretch'],[9,'stretch'],[10,undefined],[20,undefined],[21,'yawn'],[23,'yawn']]){
  for(const id of all){
   const d=fairyDirector(0,()=>hour),solo=new Set([id]);
   d.frame(7999,solo,none);assert.equal(d.event(id),undefined);
   d.frame(8000,solo,none);assert.equal(d.event(id),expected);
   d.frame(10999,solo,none);assert.equal(d.event(id),expected);
   d.frame(11000,solo,none);assert.equal(d.event(id),undefined);
  }
 }
});

test('greeting first, then one timed pose across the room despite time changes and resumes',()=>{
 let hour=23;
 const d=fairyDirector(0,()=>hour);
 d.frame(8000,all,none);
 assert.equal(d.event('fairy'),'wave');
 d.frame(14500,all,none);
 assert.equal(d.event('keeper'),'yawn');
 hour=0;d.frame(15000,all,none);
 assert.equal(d.started('keeper'),14500);
 assert.ok(d.touch(15100));
 for(const t of [16000,24000,32000,40000,48000]){
  hour=7;
  d.touch(t);d.frame(t+8000,all,none);
  for(const id of all)assert.ok(!['yawn','stretch'].includes(d.event(id)));
 }
 d.frame(63000,all,none);
 assert.equal([...all].filter(id=>d.event(id)==='stretch').length,1);
});

test('badges, reduced effects and expedition returns override the night routine',()=>{
 const only=new Set(['keeper']);
 const d=fairyDirector(0,()=>22);
 assert.equal(d.frame(8000,only,only).keeper,'joy');
 assert.equal(d.event('keeper'),undefined);
 d.frame(14500,only,none,false);
 assert.equal(d.event('keeper'),undefined);
 d.frame(21000,only,none);
 assert.equal(d.event('keeper'),'yawn');
 assert.equal(d.frame(21400,only,only).keeper,'joy');
 assert.equal(d.event('keeper'),undefined);
 d.frame(68000,only,none);
 assert.equal(d.event('keeper'),'yawn');
 d.signal('return',68100);
 assert.equal(d.frame(68200,only,none).keeper,'joy');
 assert.equal(d.event('keeper'),'return');
 assert.equal(d.frame(71000,only,none).keeper,'calm');
});

test('rebuilt routine resumes from elapsed time and touching a star restores gaze immediately',()=>{
 const d=fairyDirector(0,()=>7);
 const make=()=>({dataset:{fairy:'fairy'},style:{setProperty(k,v){this[k]=v}},closest:()=>null,querySelector:()=>({})});
 let svg=make();
 const root={getElementById:id=>id==='fairyCollect'?{querySelector:()=>svg}:null};
 updateFairies(root,d,8000);
 assert.equal(svg.dataset.routine,'stretch');
 assert.equal(svg.dataset.resting,undefined);
 svg=make();updateFairies(root,d,9500);
 assert.equal(svg.style['--routine-elapsed'],'-1500ms');
 d.touch(9600);updateFairies(root,d,9600,false);
 assert.equal(svg.dataset.routine,undefined);
 assert.equal(svg.dataset.resting,'');
});

test('a close encounter has a smaller range than gaze and clears on cancellation',()=>{
 const svg={dataset:{fairy:'fairy'},style:{setProperty(){},removeProperty(){}},
  getBoundingClientRect:()=>({left:75,top:75,width:50,height:50})};
 const g=startFairyGaze({getElementById:id=>id==='fairyCollect'?{querySelector:()=>svg}:null});
 g.follow(0,100);
 assert.equal(svg.dataset.watching,'');assert.equal(svg.dataset.nearStar,undefined);
 g.follow(35,100);assert.equal(svg.dataset.nearStar,'');
 g.follow(25,100);assert.equal(svg.dataset.nearStar,'');
 g.follow(10,100);assert.equal(svg.dataset.nearStar,undefined);
 g.follow(100,100);g.clear();assert.equal(svg.dataset.nearStar,undefined);
});

test('growth yields to queued and active rewards, and touch stops only the growth gesture',()=>{
 const d=fairyDirector(0);
 d.signal('gold',1);d.frame(2,all,none);
 d.signal('mission',3);d.signal('merge',4);d.frame(5,all,none);
 assert.deepEqual([...all].map(id=>d.event(id)),['gold','merge','mission']);
 assert.ok(d.touch(20));
 assert.deepEqual([...all].map(id=>d.event(id)),['gold',undefined,'mission']);
});

test('a growth reaction resumes on redraw and never starts a mission clap',()=>{
 const make=()=>({dataset:{fairy:'nari'},closest:()=>null,querySelector:()=>({}),style:{setProperty(k,v){this[k]=v}}});
 let svg=make();
 const root={getElementById:id=>id==='roomQuestGuide'?{querySelector:()=>svg}:null};
 const d=fairyDirector(0);
 d.signal('merge',50);updateFairies(root,d,500);
 assert.equal(svg.dataset.growth,'500');assert.equal(svg.dataset.celebrating,undefined);
 svg=make();updateFairies(root,d,1350);assert.equal(svg.style['--growth-elapsed'],'-850ms');
 updateFairies(root,d,1500,false);assert.equal(svg.dataset.growth,undefined);
 updateFairies(root,d,3200);assert.equal(svg.dataset.resting,'');
});

test('first discovery settles once, resumes after redraw and keeps a static face with motion off',()=>{
 const d=fairyDirector(0,null,()=>true);
 const make=()=>({dataset:{fairy:'keeper'},closest:()=>null,querySelector:()=>({}),style:{setProperty(){}}});
 let svg=make();
 const root={getElementById:id=>id==='adventureDoor'?{querySelector:()=>svg}:null};
 d.signal('discovery',10);d.signal('welcome',20);
 updateFairies(root,d,500);
 assert.equal(svg.dataset.mood,'surprise');
 assert.equal(svg.dataset.familiar,undefined);
 svg=make();updateFairies(root,d,1600);
 assert.equal(svg.dataset.mood,'eager');
 updateFairies(root,d,1700,false);
 assert.equal(svg.dataset.mood,'surprise');
 updateFairies(root,d,3200);
 assert.equal(svg.dataset.mood,'calm');
});

test('saved results preserve reward timing and take priority over shared reactions',()=>{
 for(const [result,expected] of [['find','eager'],['complete','proud'],[undefined,'joy']]){
  const d=fairyDirector(0);
  d.signal('return',10,result);d.signal('discovery',20);
  assert.deepEqual(d.frame(250,all,none),{fairy:'eager',keeper:expected,nari:'shy'});
  assert.equal(d.event('keeper'),'return');
  d.touch(300);assert.equal(d.event('fairy'),undefined);
  assert.equal(d.frame(2950,all,none).keeper,'calm');
 }
 for(const [result,expected] of [['wish','shy'],['theme','eager'],[undefined,'proud']]){
  const d=fairyDirector(0);
  d.signal('mission',10,result);d.signal('welcome',20);
  assert.equal(d.frame(250,all,all).nari,expected);
  assert.equal(d.event('nari'),'mission');
  assert.equal(d.frame(2950,all,none).nari,'calm');
 }
});

test('panel portraits share result faces without consuming the queued room event',()=>{
 const seen=new Set(),d=fairyDirector(0);
 for(const [id,event,result] of [['keeper','return','find'],['fairy','discovery'],['nari','mission','wish']]){
  const art={dataset:{fairy:id},querySelector:()=>({})};
  d.signal(event,0,result);
  panelFairy(art,event,result,seen);
  assert.equal(art.dataset.panelFairy,'intro');
  assert.equal(art.dataset.mood,d.frame(500,all,none)[id]);
  panelFairy(art,'welcome',undefined,seen);
  assert.equal(art.dataset.panelFairy,'rest');
  assert.equal(d.event(id),event);
 }
});

test('shop Moa greets once, rests between poses and responds briefly to visitors',()=>{
 const at=t=>shopMoaMood(t,Infinity,true);
 assert.deepEqual([0,2000,3600,8500,11000,16000,22000].map(at),['eager','joy','calm','proud','calm','shy','calm']);
 assert.equal(shopMoaMood(4000,200,true),'shy');
 assert.equal(shopMoaMood(5500,1700,true),'calm');
 for(const t of [0,5000,16000])assert.equal(shopMoaMood(t,0,false),'joy');
});
test('saved care rotates one available guide, coalesces, expires and yields to rewards',()=>{
 const d=fairyDirector(0);
 let t=0;
 for(const event of ['pet','gift']){
  for(const id of all){
   d.signal('pet',t);
   d.signal(event,t);
   d.frame(t,all,none);
   assert.deepEqual([...all].filter(k=>d.gesture(k)),[id]);
   assert.equal(d.gesture(id),event==='pet'?'joy':'proud');
   d.frame(t+3199,all,none);
   assert.equal(d.event(id),event);
   t+=3200;
   d.frame(t,all,none);
   assert.equal(d.event(id),undefined);
  }
 }
 d.signal('pet',t);
 d.frame(t,all,new Set(['fairy']));
 assert.equal(d.event('keeper'),'pet');
 d.frame(t+1,all,all);
 assert.equal(d.event('keeper'),undefined);
 d.signal('gold',t+2);
 d.signal('gift',t+3);
 d.frame(t+4,all,none);
 assert.equal(d.event('fairy'),'gold');
 assert.equal(d.event('nari'),undefined);
 for(const [age,motion] of [[30001,true],[0,false]]){
  const x=fairyDirector(0);
  x.signal('gift',0);
  x.frame(age,all,none,motion);
  assert(![...all].some(k=>x.event(k)==='gift'));
 }
});
test('familiar reward finishes first, then one full gesture without replay after absence',()=>{
 for(const [id,event,pose] of [['fairy','gold','joy'],['keeper','return','proud'],['nari','mission','joy']]){
  for(const [at,motion,expected] of [[2700,true,pose],[2800,true,pose],[4000,true,undefined],[2700,false,undefined]]){
   const d=fairyDirector(0,null,()=>true);
   d.signal(event,0);
   d.frame(0,all,none,motion);
   d.frame(2699,all,none,motion);
   assert.equal(d.event(id),event);
   d.frame(at,all,none,motion);
   assert.equal(d.gesture(id),expected);
   d.frame(at+3199,all,none,motion);
   assert.equal(d.gesture(id),expected);
   d.frame(at+3200,all,none,motion);
   assert.equal(d.gesture(id),undefined);
  }
 }
});
test('care skips covered portraits and a remaining claim does not cancel thanks',()=>{
 const d=fairyDirector(0,null,()=>true);
 d.signal('gift',0);
 d.frame(0,all,none,true,id=>id==='nari');
 assert.equal(d.gesture('nari'),'proud');
 d.signal('mission',3500);
 for(const t of [3500,6200,9399])d.frame(t,all,all);
 assert.equal(d.gesture('nari'),'joy');
});
