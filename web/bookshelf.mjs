import {DUSTS,STORIES} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {unlockedStories} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {galaxyStory,galaxyStoryRead} from './galaxy-stories.mjs?v=galaxy-stories-100-20261213';
import {editions,status,collectedChapters} from './monthly-sky.mjs?v=galaxy-stories-100-20261213';
import {FURNITURE} from './economy.mjs?v=galaxy-stories-100-20261213';
import {FURNITURE_STORIES,furnitureLevel} from './furniture.mjs?v=galaxy-stories-100-20261213';
import {ROOM_MEMORY} from './room-memory.mjs?v=galaxy-stories-100-20261213';
import {destinations} from './star-trips.mjs?v=galaxy-stories-100-20261213';
import {travelChapters,chapterLevels} from './travel-chapters.mjs?v=galaxy-stories-100-20261213';

// Book identity never depends on the translated title, shelf order or acquisition time.
export function starChapters(s,d,stars){
 const first=s.finalObservations?.[d.id];
 const archive=new Map();
 if(first)for(const a of [first,...(first.companions||[])])
  for(const r of a.records)if(r.kind==='growth'&&r.read)archive.set(r.key,r);
 return STORIES[d.id].map(({title},i)=>{
  const record=archive.get('growth:'+i);
  const owner=stars.find(star=>star.readStories.includes(i))||stars.find(star=>i<unlockedStories(star));
  return {title,open:!!(owner||record),read:!!(record||owner?.readStories.includes(i)),uid:owner?.uid,record};
 });
}

export function booksFor(s,t,copy,day){
 const books=[];
 function add(kind,id,title,rows,extra={}){
  const opened=rows.filter(r=>r.open);
  if(!opened.length)return;
  const key=kind+'-'+id;
  const cursor=s.readingDesk?.marks?.[key];
  const saved=rows.findIndex((r,i)=>r.open&&(r.key??i)===cursor?.chapter);
  const unread=rows.findIndex(r=>r.open&&r.read===false);
  const start=saved>=0?saved:unread>=0?unread:rows.findIndex(r=>r.open);
  books.push({kind,id,key,title,rows,count:opened.length,start,marked:saved>=0,fresh:unread>=0,...extra});
 }
 const bySpecies=new Map();
 for(const star of s.dusts){
  if(!bySpecies.has(star.id))bySpecies.set(star.id,[]);
  bySpecies.get(star.id).push(star);
 }
 for(const d of DUSTS){
  const stars=bySpecies.get(d.id)||[];
  if(!stars.length&&!s.finalObservations?.[d.id])continue;
  const title=d.id==='violet'?t(d.name,'Lyra · Star'):copy(d.name);
  add('star',d.id,title,starChapters(s,d,stars),{number:d.dexNo,aliases:stars.map(v=>v.nickname).filter(Boolean)});
 }
 const m=s.roomMemory;
 const gates=[true,s.dusts.some(d=>d.xp>=2),Object.values(s.furnitureLevels||{}).some(n=>n>=2),s.adventureCount>0]
  .map((ok,i)=>ok||m.unlocked.includes(i));
 add('home','memory',t('작은 쉼터의 기억','Shelter Memories'),ROOM_MEMORY.map(({title},i)=>({
  title,open:m.read.includes(i)||i===m.read.length&&(i===4?gates.every(Boolean):gates[i]),read:m.read.includes(i)
 })));
 add('home','galaxy',t('우리 은하의 성장','Our Galaxy'),Array.from({length:100},(_,i)=>{
  const n=i+1,story=galaxyStory(n),read=galaxyStoryRead(s,n);
  return {title:story.enTitle?t(story.title,story.enTitle):story.title,open:n<=s.roomLevel,read,
   reward:!!story.chapter&&!s.roomGrowth.claimed.includes(n)};
 }));
 const fresh=new Set(collectedChapters(s,day).filter(c=>c.fresh).map(c=>c.story.id+':'+c.index));
 for(const e of editions){
  const {opened}=status(s,e,day);
  if(!opened)continue;
  add('sky',e.id,e.id==='Lyr'?t(e.name,'Lyra · Sky'):copy(e.name),e.episodes.map(([title],i)=>({
   title,open:i<opened,read:s.monthlySky.entries[e.id].read?.includes(i)?true:fresh.has(e.id+':'+i)?false:null
  })),{sky:e.name,subtitle:copy(e.title)});
 }
 for(const f of FURNITURE){
  const level=furnitureLevel(s,f.id);
  if(!level)continue;
  const reads=s.readingDesk?.items?.[f.id];
  add('item',f.id,copy(f.name),FURNITURE_STORIES[f.id].map(([title],i)=>({
   title,open:i<level,read:Array.isArray(reads)&&reads.includes(i)?true:null
  })));
 }
 const j=s.starTrips;
 if(j)destinations.forEach((d,k)=>{
  const discovery=d.quests.map((title,i)=>({title,key:'trip-'+(2*k+i),open:j.counts[2*k+i]>0}));
  const crafted=travelChapters[d.art].map(([ko,en],i)=>({title:t(ko,en),key:d.art+'-'+i,
   open:!!j.crafted[k]&&(j.levels?.[k]??1)>=chapterLevels[i]}));
  const rows=[...discovery,...crafted].map(r=>({...r,read:!!j.storyReads?.includes(r.key)}));
  add('travel',d.art,copy(d.name),rows,{destination:k,subtitle:copy(d.furniture)});
 });
 return books;
}

// Locked covers carry only artwork and a category, never chapter data or search terms.
export function shelfSlots(books,t){
 const owned=new Set(books.map(b=>b.key));
 const missing=[];
 function slot(kind,id,title,sky){
  const key=kind+'-'+id;
  if(!owned.has(key))missing.push({key,kind,id,title,sky,locked:true});
 }
 for(const d of DUSTS)slot('star',d.id,t('별','Star'));
 for(const e of editions)slot('sky',e.id,t('별자리','Constellation'),e.name);
 for(const f of FURNITURE)slot('item',f.id,t('설치물','Item'));
 for(const d of destinations)slot('travel',d.art,t('여행','Travel'));
 // The shelter and galaxy books are available from the start. Personal journals are bonuses.
 const collected=books.filter(b=>b.kind!=='journal').length;
 return {missing,collected,total:collected+missing.length};
}

export function rememberPage(s,book,chapter){
 // Reading history is optional and independent of unlocked stories and rewards.
 const map=value=>value&&typeof value==='object'&&!Array.isArray(value)?value:{};
 const desk=s.readingDesk=map(s.readingDesk);
 const marks=desk.marks=map(desk.marks);
 if(book.startsWith('item-')){
  const id=book.slice(5);
  const items=desk.items=map(desk.items);
  const reads=items[id]=Array.isArray(items[id])?items[id]:[];
  if(!reads.includes(chapter))reads.push(chapter);
 }
 const previous=marks[book];
 desk.latest=book;
 if(previous?.chapter!==chapter)marks[book]={chapter};
 return marks[book];
}

const fold=s=>String(s).normalize('NFKC').toLowerCase().replace(/\s+/g,'');
export function findBooks(books,query,copy){
 const term=fold(query);
 if(!term)return books;
 return books.flatMap(b=>{
  const matches=value=>value&&fold(value).includes(term);
  const hits=b.rows.flatMap((row,i)=>row.open&&matches(copy(row.title))?[i]:[]);
  if(!hits.length&&![b.title,b.subtitle,...(b.aliases||[])].some(matches)&&
     !(b.number&&/^#?\d+$/.test(term)&&Number(term.replace('#',''))===Number(b.number)))return [];
  return [{...b,hits}];
 });
}
