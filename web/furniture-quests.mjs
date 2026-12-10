import {FURNITURE, installed, toggleFurniture} from './economy.mjs?v=cf4d2669';

const metricValue = {
 collection: s => s.collectionBook.discovered.length,
 level: s => s.roomLevel,
 returns: s => s.adventureCount,
 postcards: s => s.life.postcards.length,
};
function counted(condition, kind, target) {
 return [condition, s => metricValue[kind](s) >= target, {kind,target}];
}

const missions = {
 rug: ['첫 별의 이야기 읽기', s => s.dusts.some(d => d.readStories.length > 0)],
 plant: counted('별 2종 발견하기', 'collection', 2),
 lamp: counted('은하계 Lv.2 달성하기', 'level', 2),
 cushion: counted('별 5종 발견하기', 'collection', 5),
 bookshelf: counted('별 8종 발견하기', 'collection', 8),
 teacup: counted('별 3종 발견하기', 'collection', 3),
 basket: counted('루미의 모험 귀환 보상 1번 받기', 'returns', 1),
 windchime: counted('루미의 모험 귀환 보상 3번 받기', 'returns', 3),
 hourglass: counted('은하계 Lv.5 달성하기', 'level', 5),
 musicbox: counted('은하계 Lv.8 달성하기', 'level', 8),
 starlamp: counted('별 10종 발견하기', 'collection', 10),
 glassjar: counted('은하계 Lv.12 달성하기', 'level', 12),
 wishboard: ['작은 쉼터의 기억 복원하기', s => s.roomMemory.claimed],
 postbox: counted('모험 엽서 5장 모으기', 'postcards', 5),
 prism: counted('별 15종 발견하기', 'collection', 15),
 starmobile: counted('은하계 Lv.15 달성하기', 'level', 15),
 workbench: counted('별 20종 발견하기', 'collection', 20),
 candle: counted('은하계 Lv.10 달성하기', 'level', 10),
 blanket: counted('루미의 모험 귀환 보상 6번 받기', 'returns', 6),
 terrarium: ['루미의 모험 귀환 보상 10번 받기', s => (s.deskArchive?.clears ?? 0) >= 1 || s.adventureCount >= 10],
};

export function furnitureQuest(s, id) {
 const f = FURNITURE.find(item => item.id === id);
 if (!f) return null;
 const [condition, meetsCondition, metric] = missions[id];
 const owned = s.ownedFurniture.includes(id);
 const progress = metric && { ...metric, value: Math.min(metric.target, metricValue[metric.kind](s)) };
 return {f, condition, owned, progress, ready: !owned && meetsCondition(s)};
}

export function claimFurnitureQuest(s, id, now=Date.now()) {
 const quest = furnitureQuest(s, id);
 if (!quest) return {ok:false, message:'설치물을 확인해주세요.'};
 if (quest.owned) return {ok:false, message:'이미 보유한 설치물이에요.'};
 if (!quest.ready) return {ok:false, message:'별빛 임무에 표시된 조건을 먼저 달성해주세요.'};
 s.ownedFurniture.push(id);
 s.furnitureLevels[id] = 1;
 if (!installed(s,id)) toggleFurniture(s,id,now);
 return {ok:true, furniture:quest.f};
}
