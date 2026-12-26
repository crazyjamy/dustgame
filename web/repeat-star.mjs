import {DUSTS} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {mergeCandidates,unlockedStories} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {roomResidents} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {hasHomeSpace} from './rooms.mjs?v=galaxy-stories-100-20261213';
import {completedSpecies,farewellStatus} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import {storagePair} from './storage-pair.mjs?v=galaxy-stories-100-20261213';
import {firstSteps,collectionGrowthGoal} from './progression.mjs?v=galaxy-stories-100-20261213';

// A star at home whose next growth story opens after meeting the same kind once more.
// Read only. Anything the player can already do for free or chose by hand comes first.
export function repeatStar(s){
 if(s.importedCats||!s.collectionBook||s.collectionBook.target||s.pending||!hasHomeSpace(s))return null;
 if(!firstSteps(s).every(step=>step.done)||storagePair(s)||collectionGrowthGoal(s))return null;
 const home=roomResidents(s);
 const busy=d=>farewellStatus(s,d)==='ready'||mergeCandidates(s,d.uid).length||
  Array.from({length:unlockedStories(d)},(_,i)=>i).some(i=>!d.readStories.includes(i));
 if(home.some(busy))return null;
 return home.filter(d=>d.xp<10&&!completedSpecies(s,d.id)&&!s.dusts.some(x=>x.uid!==d.uid&&x.id===d.id&&x.xp<10))
  .sort((a,b)=>Number(b.uid===s.selectedUid)-Number(a.uid===s.selectedUid)||a.xp-b.xp||a.uid-b.uid)[0]||null;
}
export function repeatStarCopy(id,t,copy){
 const name=DUSTS.find(d=>d.id===id).name;
 const particle=(name.charCodeAt(name.length-1)-44032)%28?'을':'를';
 return {title:t(name+particle+' 한 번 더 만나기','Meet '+copy(name)+' again'),
  label:t('같은 별이 찾아오면 다음 이야기가 열려요.','When a matching star joins, the next story opens.')};
}
