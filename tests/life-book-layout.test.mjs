import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {notificationRow,recordGroup} from '../web/story-timeline.mjs';

const read=file=>readFileSync(new URL('../web/'+file,import.meta.url),'utf8');
const ui=read('dust.mjs');
test('return journal puts pending gifts before the story and keeps history separate',()=>{
 const entry={id:1,kind:'offline',at:86400000,title:'네가 없는 동안에도',text:'별이 쉬었어요.',starUids:[1]};
 const state={life:{journal:[entry,{...entry,id:2,seen:true}]},dailySparkles:{drops:[{uid:1,day:1,amount:2}]}};
 let html,ids;
 const ctx={state,notificationRow,recordGroup,tripCopy:k=>k,userPrefs:{language:'ko'},DUSTS:[],
   esc:String,displayCopy:String,getDust:()=>({name:'솔라'}),uiIcon:()=>'',journalCards:x=>x,
   groupJournalHistory:x=>x,modal:(_,body)=>html=body,acknowledgeLifeBook:x=>ids=[...x]};
 vm.runInNewContext(ui.slice(ui.indexOf('function journalReward('),ui.indexOf('function lifeDate('))+';lifeBook()',ctx);
 assert.match(html,/data-journal-sparkle="\[\[1,1\]\]">반짝이 2개 받기[\s\S]*별이 쉬었어요[\s\S]*이전 기록/);
 assert.deepEqual(ids,[1]);
 assert.doesNotMatch(html,/class="notification-meta"[^>]*>부재 중 이야기/);
 state.dailySparkles.drops=[];
 vm.runInNewContext('lifeBook()',ctx);
 assert.doesNotMatch(html,/data-journal-sparkle/);
});
test('life records use reading size and one inset at date boundaries',()=>{
 const css=read('notebook-layout.css');
 assert.match(css,/\.life-dialog \.notification-row \.journal-line \{\s*font-size: var\(--type-reading\)/);
 assert.match(css,/\.notification-row:first-child \{ padding-block-start: 0/);
 assert.match(css,/\.notification-row:last-child \{ padding-block-end: 0/);
 assert.match(css,/\.journal-reward > \.button.reward \{\s*--action-bg: var\(--color-reward\)/);
});
