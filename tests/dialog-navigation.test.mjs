import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');

// Root pages have nowhere to go back to. Everything else opens through storyModal.
test('every dialog outside the reviewed root pages remembers its parent',()=>{
 const titles=[...ui.matchAll(/(?<![\w.])(?<!function )modal\((.{0,48})/g)].map(m=>m[1]);
 const allowed=[/^title,html,after,\{\.\.\.options,story:true/,/^companionTitle\(\)/,/성장의 여정이 완성되었어요/,/^esc\(pairTitle\(p\)\)/,
  /^'Lv\.'\+level/,/^\(isNew\?/,/^'작은 기록과 설정'/,/^'돌아온 별 · '/,/은하계에 있는 별/,/^entry\.title/,
  /외곽 관측소 탐사 완료/,/^'별이 돌아왔어요'/,/^'새 엽서가 도착했어요'/,/^'기존 기록을 보호하고 있어요/];
 for(const title of titles)assert.ok(allowed.some(rule=>rule.test(title)),
  'Use storyModal so the header gets a back arrow, or review this as a root page: modal('+title);
});

test('page bodies do not repeat the header back control',()=>{
 assert.doesNotMatch(ui,/missionReturnButton|surveyBack|monthReturn|id="giftBack"|id="returnMix"|data-postcard-close/);
});

function harness(){
 const classes=new Set(['hidden']),log=[],stack=[{}];
 let pop,album=false,list=null;
 const dialog={classList:{contains:c=>classes.has(c)},dataset:{}};
 const history={get state(){return stack.at(-1);},pushState:s=>stack.push(s),
  back(){stack.pop();queueMicrotask(()=>pop());}};
 const code=ui.slice(ui.indexOf('let storyPanel=null'),ui.indexOf('// One return entry covers'))
  +'let memoryOrigin=null;'
  +ui.slice(ui.indexOf('function dismissBookList('),ui.indexOf('function showBookList('))
  +ui.slice(ui.indexOf('function endStoryNavigation(){'),ui.indexOf('// Capture the originating control before reading'))
  +ui.slice(ui.indexOf('// The header arrow, Escape'),ui.indexOf('// Opens a page that remembers'))
  +';this.api={stepBack,syncBackStep,releaseBackStep,storyParents};';
 const ctx={$:selector=>selector==='#bookList'?list:selector==='#albumRecords'?album:dialog,
  changeAlbumKind(kind){album=false;log.push(kind);ctx.api.syncBackStep();},history,queueMicrotask,window:{addEventListener:(_,fn)=>pop=fn},
  restoreMemoryOrigin(){},close(){classes.add('hidden');log.push('close');ctx.api.releaseBackStep();}};
 vm.runInNewContext(code,ctx);
 return {...ctx.api,log,stack,showList(){list={close:()=>log.push('list'),remove:()=>{list=null;}};},expand(){album=true;ctx.api.syncBackStep();},open(){classes.delete('hidden');ctx.api.syncBackStep();},close:ctx.close,
  browserBack:()=>{history.back();return settle();}};
}
const settle=()=>new Promise(resolve=>setImmediate(resolve));

test('browser back steps through parents, then closes the root dialog without leaving the game',async()=>{
 const h=harness();h.open();
 assert.equal(h.stack.length,2);
 h.storyParents.push({key:null,restore:()=>h.log.push('parent')});
 await h.browserBack();
 assert.deepEqual(h.log,['parent']);
 assert.equal(h.stack.length,2,'the parent dialog still needs one entry');
 await h.browserBack();
 assert.deepEqual(h.log,['parent','close']);
 assert.equal(h.stack.length,1);
});

test('closing returns the history entry, while close-then-reopen keeps it',async()=>{
 const h=harness();h.open();
 h.close();h.open();await settle();
 assert.equal(h.stack.length,2);
 h.close();await settle();
 assert.equal(h.stack.length,1);
 assert.deepEqual(h.log,['close','close'],'releasing the entry must not take another step');
});

// QA-029: the header is a grid whose close track is exactly 44px wide. A negative end margin
// alone leaves the button at the start of that track, so the × icon sat 12px inside the
// content edge while ← lined up. End-aligning the button lets the margin move it outward.
test('the header close button is end-aligned so its icon meets the content edge',()=>{
 const css=readFileSync(new URL('../web/galaxy-theme.css',import.meta.url),'utf8');
 const rule=css.match(/#modal \.modal-heading > \.close \{([^}]*)\}/);
 assert.ok(rule,'header close rule is missing');
 assert.match(rule[1],/justify-self:\s*end/);
 assert.match(rule[1],/margin-inline-end:\s*calc\(-1 \* var\(--space-action\)\)/);
 assert.match(css,/#modal \.modal-heading \.story-back \{ margin-inline-start: calc\(-1 \* var\(--space-action\)\); \}/);
});

test('Back closes the reader, then folds the album without leaving the game',async()=>{
 const h=harness();
 h.expand();h.open();
 assert.equal(h.stack.length,2);
 await h.browserBack();
 assert.deepEqual(h.log,['close']);
 assert.equal(h.stack.length,2);
 await h.browserBack();
 assert.deepEqual(h.log,['close','stories']);
 assert.equal(h.stack.length,1);
});

test('Back dismisses the chapter overlay without closing or rebuilding the reader',async()=>{
 const h=harness();h.open();h.showList();
 await h.browserBack();
 assert.deepEqual(h.log,['list']);
 assert.equal(h.stack.length,2);
 await h.browserBack();
 assert.deepEqual(h.log,['list','close']);
 assert.equal(h.stack.length,1);
});
