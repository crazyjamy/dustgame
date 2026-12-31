import test from 'node:test';
import assert from 'node:assert/strict';
import {booksFor,shelfSlots,findBooks,rememberPage} from '../web/bookshelf.mjs';
import {createState,restore} from '../web/dust-engine.mjs';
import {sceneState} from '../web/dev-scenes.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {editions,creditReturn} from '../web/monthly-sky.mjs';
import {FURNITURE} from '../web/economy.mjs';
import {journal} from '../web/star-trips.mjs';

const day='2026-12-31',copy=x=>x;
const shelf=s=>booksFor(s,copy,copy,day);
test('only accessible books appear and chapter search respects locks',()=>{
 const books=shelf(createState());
 assert.deepEqual(books.map(b=>b.key),['home-memory','home-galaxy']);
 const story=books[1].rows[1];
 assert.equal(story.open,false);
 assert.deepEqual(findBooks(books,story.title,copy),[]);
});
test('fixed shelf has 163 identities and 1016 chapters',()=>{
 const s=createState();
 s.roomLevel=100;
 s.dusts[0].xp=10;
 for(const d of DUSTS.slice(1))s.dusts.push({uid:s.nextUid++,id:d.id,xp:10,stored:true,readStories:[]});
 s.ownedFurniture=FURNITURE.map(f=>f.id);
 s.furnitureLevels=Object.fromEntries(s.ownedFurniture.map(k=>[k,10]));
 for(const e of editions)creditReturn(s,'솔라',day,'crumb',e.id);
 journal(s).counts.fill(1);
 const books=shelf(s);
 assert.equal(new Set(books.map(b=>b.key)).size,163);
 assert.equal(books.flatMap(b=>b.rows).length,1016);
});
test('practice shelf retains per-book positions, item reads and a single volume per species',()=>{
 const s=sceneState({mode:'books'});
 s.dusts.push({...s.dusts[0],uid:s.nextUid++,stored:true,nickname:'작은 빛',readStories:[]});
 rememberPage(s,'star-crumb',2).offset=45;
 rememberPage(s,'item-rug',0);
 rememberPage(s,'item-rug',0);
 const loaded=restore(JSON.stringify(s)),books=shelf(loaded);
 assert.equal(books.length,20);
 assert.equal(findBooks(books,'작은빛',copy)[0].key,'star-crumb');
 assert.equal(findBooks(books,'#01',copy)[0].start,2);
 assert.equal(books[0].rows[2].read,true);
 assert.equal(books[0].fresh,true);
 assert.equal(rememberPage(loaded,'star-crumb',2).offset,45);
 assert.deepEqual(loaded.readingDesk.items.rug,[0]);
 assert.equal(rememberPage(loaded,'star-crumb',3).offset,undefined);
});
test('corrupt optional bookmarks cannot block reading',()=>{
 const s=createState();
 s.readingDesk={marks:1,items:{rug:'bad'}};
 rememberPage(s,'item-rug',0);
 assert.deepEqual(s.readingDesk.items.rug,[0]);
 assert.equal(s.readingDesk.marks['item-rug'].chapter,0);
});

test('missing covers have no chapters and personal journals do not change the collection target',()=>{
 const books=shelf(createState());
 const {missing,collected,total}=shelfSlots([...books,{kind:'journal',key:'journal-visits'}],copy);
 assert.equal(collected,2);
 assert.equal(total,163);
 assert.equal(missing.length,161);
 assert.ok(missing.every(b=>b.locked&&!b.rows));
 assert.equal(new Set([...books,...missing].map(b=>b.key)).size,total);
});
