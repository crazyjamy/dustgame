import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {disclosureSummary,notificationRow,recordGroup} from '../web/story-timeline.mjs';

import {groupJournalHistory} from '../web/dust-life.mjs';

const read=file=>readFileSync(new URL('../web/'+file,import.meta.url),'utf8');
const ui=read('dust.mjs');
test('return journal puts pending gifts before the story and keeps history separate',()=>{
 const entry={id:1,kind:'offline',at:86400000,title:'네가 없는 동안에도',text:'별이 쉬었어요.',starUids:[1]};
 const state={life:{journal:[entry,{...entry,id:2,seen:true}]},dailySparkles:{drops:[{uid:1,day:1,amount:2}]}};
 let html,ids;
 const ctx={state,notificationRow,recordGroup,tripCopy:k=>k,userPrefs:{language:'ko'},DUSTS:[],
   esc:String,displayCopy:String,getDust:()=>({name:'솔라'}),uiIcon:()=>'',journalCards:x=>x,
   groupJournalHistory,storyModal:(_key,_reopen,_title,body)=>html=body,acknowledgeLifeBook:x=>ids=[...x]};
 vm.runInNewContext(ui.slice(ui.indexOf('function journalReward('),ui.indexOf('function lifeDate('))+';lifeBook()',ctx);
 assert.match(html,/data-journal-sparkle="\[\[1,1\]\]">반짝이 2개 받기[\s\S]*별이 쉬었어요/);
 assert.equal(html.split('별이 쉬었어요.').length-1,1);
 assert.doesNotMatch(html,/이전 기록/);
 assert.deepEqual(ids,[1]);
 assert.doesNotMatch(html,/class="notification-meta"[^>]*>부재 중 이야기/);
 state.dailySparkles.drops=[];
 vm.runInNewContext('lifeBook()',ctx);
 assert.doesNotMatch(html,/data-journal-sparkle/);
});
test('life records use reading size and one inset at date boundaries',()=>{
 const css=read('notebook-layout.css');
 assert.match(css,/\.life-dialog \.notification-row \.journal-line \{\s*font-size: var\(--type-reading\)/);
 assert.match(css,/\.life-dialog \.journal-section, \.survey-journal\) \.journal-date \{[^}]*font-weight: var\(--type-weight-regular\)/);
 assert.match(css,/\.notification-row:first-child \{ padding-block-start: 0/);
 assert.match(css,/\.notification-row:last-child \{ padding-block-end: 0/);
 assert.match(css,/\.journal-reward > \.button.reward \{\s*--action-bg: var\(--color-reward\)/);
});

test('read through new entries in place and acknowledge only displayed cards',()=>{
 const make=(id,kind)=>({id,kind,title:'Entry '+id,text:'Story',at:id*60000});
 const journal=[make(1,'friend'),make(2,'wish'),make(3,'offline')];
 const state={life:{journal},dailySparkles:{drops:[]}};
 let html;
 const ctx={state,notificationRow,recordGroup,tripCopy:(_,en)=>en,userPrefs:{language:'en'},DUSTS:[],
  esc:String,uiIcon:()=>'',journalCards:x=>x,groupJournalHistory,storyModal:(_key,_reopen,_title,body)=>html=body,
  acknowledgeLifeBook:ids=>journal.forEach(e=>{if(ids.includes(e.id))e.seen=true;})};
 vm.runInNewContext(ui.slice(ui.indexOf('function journalReward('),ui.indexOf('function lifeDate(')),ctx);
 ctx.lifeBook();
 assert.doesNotMatch(html,/data-next-journal-news/);
 for(const entry of journal){
  assert.ok(html.includes(entry.kind==='offline'?entry.text:entry.title));
  assert.ok(entry.seen);
 }
});

test('group repeated routines across intervening news while keeping distinct events',()=>{
 const routine={kind:'offline',title:'하루',text:'쉬었어요.',starUids:[1]};
 const reward={...routine,earnedSparkles:1},discovery={...routine,newDecoration:true};
 const rows=[routine,{kind:'friend'},routine,reward,discovery,{...routine,text:'다른 별이 놀았어요.',starUids:[2]}];
 const grouped=groupJournalHistory(rows);
 assert.equal(grouped[0].repeats,2);
 assert.equal(grouped.length,5);
 assert.deepEqual(groupJournalHistory(rows,[routine]),[rows[1],reward,discovery,rows[5]]);
 assert.equal(routine.repeats,undefined);
});

test('legacy routine appears once alongside a multi-star return and retains event receipts',()=>{
 const text='솔라는 몸을 좌우로 기울이며 폭신하게 납작해져요.';
 const old={kind:'offline',title:'네가 없는 동안에도',text};
 const recent={...old,starUids:[1]};
 const current={...recent,text:text+'\n아리아가 쉬었어요.',earnedSparkles:1};
 const event={...old,newDecoration:true};
 assert.deepEqual(groupJournalHistory([recent,old,event],[current]),[event]);
 assert.deepEqual(groupJournalHistory([recent,old,event]),[{...recent,repeats:2},event]);
});

test('away stories show the latest line per star, cap at three and fold the rest without losing any',()=>{
 const make=(id,text)=>({id,kind:'offline',title:'네가 없는 동안에도',text,at:id*60000,seen:false});
 const texts=['솔라는 쉬었어요.','루나는 돌아요.','솔라는 놀았어요.\n베가는 적었어요.','헬리아는 준비했어요.'];
 const journal=texts.map((text,i)=>make(i+1,text)).reverse();
 let html;
 const ctx={state:{life:{journal},dailySparkles:{drops:[]}},notificationRow,recordGroup,disclosureSummary,tripCopy:k=>k,userPrefs:{language:'ko'},
  DUSTS:['솔라','루나','베가','헬리아'].map(name=>({id:name,name})),speciesPortrait:id=>'['+id+']',
  esc:String,uiIcon:()=>'',journalCards:x=>x,groupJournalHistory,storyModal:(_key,_reopen,_title,body)=>html=body,acknowledgeLifeBook(){}};
 vm.runInNewContext(ui.slice(ui.indexOf('function journalReward('),ui.indexOf('function lifeDate('))+';lifeBook()',ctx);
 const [first,rest]=html.split('<details');
 assert.deepEqual([...first.matchAll(/journal-line">([^<]+)/g)].map(m=>m[1]),['헬리아는 준비했어요.','솔라는 놀았어요.','베가는 적었어요.']);
 assert.deepEqual([...rest.matchAll(/journal-line">([^<]+)/g)].map(m=>m[1]),['루나는 돌아요.','솔라는 쉬었어요.']);
 assert.match(rest,/이야기 2개 더 보기/);
});

test('a star napping beside its own kind is called another star',async()=>{
 const {createState}=await import('../web/dust-engine.mjs');
 const {resumeLife,companionship}=await import('../web/dust-life.mjs');
 const now=Date.UTC(2026,11,28),s=createState(now);
 s.dusts.push({...s.dusts[0],uid:2,readStories:[]});s.nextUid=3;s.roomPositions.dust[1]=s.roomPositions.dust[2]={x:45,y:50};
 assert.ok(companionship(s,s.dusts[0]),'가까이 있는 두 별');
 assert.match(resumeLife(s,now+3600000).text,/^솔라는 다른 솔라 곁에서 /);
});

test('previous entries put stars beside plain descriptions and count repeated lines once',()=>{
 const make=(id,kind,title,text,extra={})=>({id,kind,title,text,at:id*60000,seen:true,...extra});
 const journal=[make(5,'offline','네가 없는 동안에도','솔라는 쉬었어요.\n루나는 돌아요.'),make(4,'friend','둘이 함께한 첫 순간','솔라와 루나, 나란히 잠들었어요.'),
  make(3,'wish','솔라의 작은 고마움','마음을 알아주었어요.',{earnedSparkles:2}),make(2,'offline','네가 없는 동안에도','솔라는 쉬었어요.'),make(1,'offline','네가 없는 동안에도','루미가 지도를 폈어요.')];
 let html;
 const ctx={state:{life:{journal},dailySparkles:{drops:[]}},notificationRow,recordGroup,disclosureSummary,tripCopy:k=>k,userPrefs:{language:'ko'},
  DUSTS:['솔라','루나'].map(name=>({id:name,name})),speciesPortrait:id=>'['+id+']',
  esc:String,displayCopy:String,uiIcon:id=>'<'+id+'>',journalCards:x=>x,groupJournalHistory,storyModal:(_key,_reopen,_title,body)=>html=body,acknowledgeLifeBook(){}};
 vm.runInNewContext(ui.slice(ui.indexOf('function journalReward('),ui.indexOf('function lifeDate('))+';lifeBook()',ctx);
 const rows=html.split('<li class="away-story">').slice(1);
 assert.deepEqual(rows.map(r=>r.match(/journal-line">([^<]+)/)[1]),['솔라는 쉬었어요.','루나는 돌아요.','솔라와 루나, 나란히 잠들었어요.','마음을 알아주었어요.','루미가 지도를 폈어요.']);
 assert.match(rows[0],/\[솔라\]<\/span>[\s\S]*2회/);
 assert.match(rows[2],/\[솔라\]\[루나\]/);
 assert.match(rows[3],/솔라의 작은 고마움[\s\S]*반짝이 \+2/);
 assert.match(rows[4],/<away>/);
 assert.doesNotMatch(html,/부재 중 이야기|둘이 함께한 첫 순간|notification-row/);
 for(const entry of journal)if(entry.kind!=='offline')entry.seen=false;
 vm.runInNewContext('lifeBook()',ctx);
 const news=html.split('<section ').find(x=>x.includes('새 소식'));
 assert.equal(news.split('<li class="away-story">').length-1,2);
 assert.match(news,/needs-review/);
 assert.doesNotMatch(news,/둘이 함께한 첫 순간|notification-row/);
});
