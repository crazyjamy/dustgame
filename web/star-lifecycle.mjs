import {inheritGiftDay} from './star-gifts.mjs';
import {goldProduction} from './economy.mjs';
import {DUSTS, STORIES} from './dust-data.mjs?v=1.13.81-3f2b718b';
import {roomSpot} from './dust-life.mjs?v=postcard-titles';
import {isAway} from './adventures.mjs?survey-backlog-1';

export const completedSpecies = (s, id) => Object.hasOwn(s.finalObservations || {}, id);
export const remainingSpecies = s => DUSTS.filter(d => !completedSpecies(s, d.id));
export const finalStar = (s, d) => !!d && s.finalObservations?.[d.id]?.newUid === d.uid;

// A first farewell closes births. The ordinary stars already present can still grow.
export const remainingCompanion = (s, d) => !!d && completedSpecies(s, d.id) && !finalStar(s, d);
export const petsPerXp = 3;
export function growCompanion(s, d, points) {
  if (!remainingCompanion(s, d) || d.xp >= 10) return false;
  const total = (d.carePoints || 0) + points;
  d.xp = Math.min(10, d.xp + Math.floor(total / petsPerXp));
  d.carePoints = d.xp === 10 ? 0 : total % petsPerXp;
  return true;
}

export function farewellStatus(s, star) {
  if (!star || finalStar(s, star) || star.xp !== 10 ||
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
  if (completedSpecies(s, old?.id) || farewellStatus(s, old) !== 'ready') return null;
  const records = archiveRecords(entries);
  const memory = farewellMemory(records);
  if (!memory) return null;
  return replaceFirstStar(s, index, old, records, memory, now);
}

function archiveRecords(entries) {
  return entries.filter(e => e.available).map(e => ({
    key:e.key, section:e.section, kind:e.kind, title:e.title, body:e.body,
    read:e.read === true, shared:!!e.shared || e.kind === 'care',
    ...(e.at ? {at:e.at} : {}), ...(e.observation ? {observation:e.observation} : {})
  }));
}

function replaceFirstStar(s, index, old, records, memory, now) {
  const uid = old.uid;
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
  inheritGiftDay(s,uid,uidNext);
  s.finalObservations ??= {};
  const archive = {oldUid:uid, newUid:uidNext, nickname:old.nickname || '', at:now,
    memoryKey:memory.key, records, greeted:false};
  s.finalObservations[old.id] = archive;
  return archive;
}

export function completeCompanionFarewell(s, uid, entries, now = Date.now()) {
  const index = s.dusts.findIndex(d => d.uid === uid);
  const d = s.dusts[index];
  if (!remainingCompanion(s, d) || farewellStatus(s, d) !== 'ready') return null;
  const records = archiveRecords(entries);
  const memory = farewellMemory(records);
  if (!memory) return null;
  const item = {oldUid:uid, nickname:d.nickname || '', at:now, memoryKey:memory.key, records};
  const first = s.finalObservations[d.id];
  (first.companions ??= []).push(item);
  // Collect only gold this individual already produced. Existing sparkle drops stay collectible.
  s.gold += goldProduction(s, d, now).amount;
  s.dusts.splice(index, 1);
  delete s.roomPositions.dust[uid];
  delete s.life.requests[uid];
  if (s.selectedUid === uid) s.selectedUid = s.dusts.find(x => !x.stored && !isAway(s, x.uid))?.uid ?? null;
  return item;
}

function validMemory(a) {
  return typeof a.nickname === 'string' && Number.isSafeInteger(a.at) && a.at >= 0 && a.at <= 8640000000000000 &&
    Array.isArray(a.records) && a.records.length <= 12000 &&
    a.records.every(e => e && ['key','section','kind','title','body'].every(k => typeof e[k] === 'string') &&
      typeof e.read === 'boolean' && typeof e.shared === 'boolean' &&
      (e.observation === undefined || typeof e.observation === 'string')) &&
    a.records.some(e => e.key === a.memoryKey);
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
        typeof a.greeted !== 'boolean' || !validMemory(a)) throw Error('invalid final observation record');
    retired.add(a.oldUid);
    if (a.companions === undefined) continue;
    if (!Array.isArray(a.companions)) throw Error('invalid companion archive');
    for (const item of a.companions) {
      if (!item || !Number.isSafeInteger(item.oldUid) || item.oldUid < 1 || item.oldUid >= a.newUid ||
          retired.has(item.oldUid) || s.dusts.some(d => d.uid === item.oldUid) || !validMemory(item))
        throw Error('invalid companion memory');
      retired.add(item.oldUid);
    }
  }
  for (const d of s.dusts) {
    if (d.carePoints !== undefined && (!Number.isInteger(d.carePoints) || d.carePoints < 0 || d.carePoints >= petsPerXp))
      throw Error('invalid care progress');
  }
  return s;
}
