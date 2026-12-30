import {FURNITURE, installed, toggleFurniture} from './economy.mjs?v=galaxy-stories-100-20261213';

export const unlockGalaxy={
 rug:1,plant:1,lamp:2,basket:3,teacup:4,cushion:5,bookshelf:6,windchime:8,postbox:10,
 glassjar:12,hourglass:15,wishboard:18,musicbox:20,blanket:25,prism:30,candle:35,
 starlamp:40,workbench:50,starmobile:70,terrarium:80
};
// Eligibility and the progress shown by Nari use the same counter.
const counted=(label,count,total)=>[label,s=>count(s)>=total,s=>[Math.min(count(s),total),total]];
const discoveries=n=>counted('별 '+n+'종 발견하기',s=>s.collectionBook.discovered.length,n);
const returns=n=>counted('루미의 모험 귀환 보상 '+n+'번 받기',s=>s.adventureCount,n);
const missions = {
 rug: ['첫 별의 이야기 읽기', s => s.dusts.some(d => d.readStories.length > 0)||Object.keys(s.finalObservations||{}).length>0],
 plant: discoveries(2),
 lamp: ['',()=>true],
 cushion: discoveries(5),
 bookshelf: discoveries(8),
 teacup: discoveries(3),
 basket: returns(1),
 windchime: returns(3),
 hourglass: ['',()=>true],
 musicbox: ['',()=>true],
 starlamp: discoveries(10),
 glassjar: ['',()=>true],
 wishboard: ['작은 쉼터의 기억 복원하기', s => s.roomMemory.claimed],
 postbox: counted('모험 엽서 5장 모으기',s=>s.life.postcards.length,5),
 prism: discoveries(15),
 starmobile: ['',()=>true],
 workbench: discoveries(20),
 candle: ['',()=>true],
 blanket: returns(6),
 terrarium: ['루미의 모험 귀환 보상 10번 받기 또는 외곽 관측소 1회 완주', s => (s.deskArchive?.clears ?? 0) >= 1 || s.adventureCount >= 10],
};

export function furnitureQuest(s, id) {
 const f = FURNITURE.find(item => item.id === id);
 if (!f) return null;
 const [task, meetsCondition, progress] = missions[id];
 const gate=unlockGalaxy[id],locked=s.roomLevel<gate;
 const condition=gate===1?task:'은하계 Lv.'+gate+(!task?'':' · '+task);
 const owned = s.ownedFurniture.includes(id);
 return {f, condition, owned, gate, locked, progress:!locked&&!owned&&progress?progress(s):undefined, ready: !owned && !locked && meetsCondition(s)};
}

export function claimFurnitureQuest(s, id, now=Date.now()) {
 const quest = furnitureQuest(s, id);
 if (!quest) return {ok:false, message:'설치물을 확인해 주세요.'};
 if (quest.owned) return {ok:false, message:'이미 보유한 설치물이에요.'};
 if (!quest.ready) return {ok:false, message:'별빛 임무에 표시된 조건을 먼저 달성해 주세요.'};
 s.ownedFurniture.push(id);
 s.furnitureLevels[id] = 1;
 if (!installed(s,id)) toggleFurniture(s,id,now);
 return {ok:true, furniture:quest.f};
}
