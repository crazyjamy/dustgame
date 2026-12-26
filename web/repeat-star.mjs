import {DUSTS} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {unlockedStories} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {roomResidents} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {hasHomeSpace,hasStorageSpace} from './rooms.mjs?v=galaxy-stories-100-20261213';
import {completedSpecies} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import {storagePair} from './storage-pair.mjs?v=galaxy-stories-100-20261213';
import {firstSteps,collectionGrowthGoal} from './progression.mjs?v=galaxy-stories-100-20261213';

// A star at home whose next growth story opens after meeting the same kind once more.
// Read only. Unread stories and pairs of other kinds do not hide it. A chosen goal does.
export function repeatStar(s){
 if(s.importedCats||!s.collectionBook||s.collectionBook.target||s.pending)return null;
 if(!hasHomeSpace(s)&&!hasStorageSpace(s))return null;
 const pair=storagePair(s);
 if(!firstSteps(s).every(step=>step.done)||pair&&pair.stage!=='offer'||collectionGrowthGoal(s))return null;
 const unread=d=>Array.from({length:unlockedStories(d)},(_,i)=>i).some(i=>!d.readStories.includes(i));
 return roomResidents(s).filter(d=>d.xp<10&&!unread(d)&&!completedSpecies(s,d.id)&&!s.dusts.some(x=>x.uid!==d.uid&&x.id===d.id&&x.xp<10))
  .sort((a,b)=>Number(b.uid===s.selectedUid)-Number(a.uid===s.selectedUid)||a.xp-b.xp||a.uid-b.uid)[0]||null;
}
// One source for Nari's card and the clue row. A full galaxy needs a free spot first.
export function repeatStarGoal(s,t,copy){
 const d=repeatStar(s);
 if(!d)return null;
 const text=repeatStarCopy(d.id,t,copy);
 if(hasHomeSpace(s))return {...text,cta:t('성장·조합 보기','View growth & recipe'),attr:'data-repeat-star="'+d.uid+'"'};
 return {title:text.title,label:t('은하계가 가득 찼어요. 다른 별을 보관해 자리를 만들어요.','Your galaxy is full. Store another star to make room.'),
  cta:t('보관함 열기','Open storage'),attr:'data-open-storage',full:true};
}
export function repeatStarCopy(id,t,copy){
 const name=DUSTS.find(d=>d.id===id).name;
 const particle=(name.charCodeAt(name.length-1)-44032)%28?'을':'를';
 return {title:t(name+particle+' 한 번 더 만나기','Meet '+copy(name)+' again'),
  label:t('같은 별이 찾아오면 다음 이야기가 열려요.','When a matching star joins, the next story opens.')};
}
