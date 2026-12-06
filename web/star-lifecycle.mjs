import {DUSTS, STORIES} from './dust-data.mjs?v=1.13.81-3f2b718b';
import {roomSpot} from './dust-life.mjs?v=postcard-titles';
import {isAway} from './adventures.mjs?v=cf4d2669';

export const completedSpecies = (s, id) => Object.hasOwn(s.finalObservations || {}, id);
export const remainingSpecies = s => DUSTS.filter(d => !completedSpecies(s, d.id));
export const finalStar = (s, d) => !!d && s.finalObservations?.[d.id]?.newUid === d.uid;

export function farewellStatus(s, star) {
  if (!star || completedSpecies(s, star.id) || star.xp !== 10 ||
      !STORIES[star.id].every((_, i) => star.readStories.includes(i))) return 'locked';
  if (isAway(s, star.uid)) return 'away';
  if (s.pending?.id === star.id) return 'pending';
  return 'ready';
}

export function farewellMemory(entries) {
  const candidates = entries.filter(e => ['postcards','place','friends'].includes(e.section));
  return candidates.find(e => !e.shared) || candidates[0] ||
    entries.filter(e => e.kind === 'growth' && e.read).at(-1);
}

export function completeObservation(s, uid, entries, now = Date.now()) {
  const index = s.dusts.findIndex(d => d.uid === uid);
  const old = s.dusts[index];
  if (farewellStatus(s, old) !== 'ready') return null;
  const records = entries.filter(e => e.available).map(e => ({
    key:e.key, section:e.section, kind:e.kind, title:e.title, body:e.body,
    read:e.read === true, shared:!!e.shared || e.kind === 'care',
    ...(e.at ? {at:e.at} : {}), ...(e.observation ? {observation:e.observation} : {})
  }));
  const memory = farewellMemory(records);
  if (!memory) return null;
  const uidNext = s.nextUid++;
  const next = {uid:uidNext, id:old.id, xp:10, stored:old.stored, nickname:'',
    readStories:STORIES[old.id].map((_,i) => i)};
  for (const key of ['goldAt','goldRemaining','goldBanked','sparkleDropDay']) {
    if (old[key] !== undefined) next[key] = old[key];
  }
  const positions = s.roomPositions.dust;
  if (positions[uid] || !old.stored) {
    positions[uidNext] = roomSpot(s,old);
    delete positions[uid];
  }
  if (s.life.requests[uid] !== undefined) s.life.requests[uidNext] = s.life.requests[uid];
  for (const drop of s.dailySparkles.drops) if (drop.uid === uid) drop.uid = uidNext;
  if (s.selectedUid === uid) s.selectedUid = uidNext;
  if (s.collectionBook.target === old.id) s.collectionBook.target = null;
  s.dusts[index] = next;
  s.finalObservations ??= {};
  const archive = {oldUid:uid, newUid:uidNext, nickname:old.nickname || '', at:now,
    memoryKey:memory.key, records, greeted:false};
  s.finalObservations[old.id] = archive;
  return archive;
}

export function initFinalObservations(s) {
  if (s.finalObservations === undefined) s.finalObservations = {};
  if (s.nariObservation === undefined) s.nariObservation = 0;
  const archive = s.finalObservations;
  if (!archive || typeof archive !== 'object' || Array.isArray(archive) ||
      ![0,1,2].includes(s.nariObservation)) throw Error('invalid final observations');
  const retired = new Set();
  for (const [id,a] of Object.entries(archive)) {
    if (!DUSTS.some(d => d.id === id) || !a || !Number.isSafeInteger(a.oldUid) ||
        a.oldUid < 1 || retired.has(a.oldUid) || a.oldUid >= a.newUid ||
        !s.dusts.some(d => d.id === id && d.uid === a.newUid && d.xp === 10 &&
          STORIES[id].every((_,i) => d.readStories.includes(i))) ||
        s.dusts.some(d => d.uid === a.oldUid) || s.pending?.id === id ||
        typeof a.nickname !== 'string' || !Number.isSafeInteger(a.at) || a.at < 0 || a.at > 8640000000000000 ||
        typeof a.greeted !== 'boolean' || !Array.isArray(a.records) || a.records.length > 12000 ||
        !a.records.every(e => e && ['key','section','kind','title','body'].every(k => typeof e[k] === 'string') &&
          typeof e.read === 'boolean' && typeof e.shared === 'boolean' &&
          (e.observation === undefined || typeof e.observation === 'string')) ||
        !a.records.some(e => e.key === a.memoryKey)) throw Error('invalid final observation record');
    retired.add(a.oldUid);
  }
  return s;
}
