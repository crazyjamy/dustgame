import { sky, observingNotebook, constellationFigure, isSeoulFigure, recordSeoulObservation } from './constellation.mjs?v=galaxy-stories-100-20261213';
import { monthlyStories } from './monthly-story-data.mjs?v=galaxy-stories-100-20261213';

export const releaseDays = [1, 7, 14, 21, 28];
const firstYear = ['Cas','Ori','Tau','Gem','Leo','UMa','Vir','Boo','Sco','Lyr','Cyg','Peg'];
const ordered = [...firstYear, ...monthlyStories.map(s => s.id).filter(id => !firstYear.includes(id))];
export const editions = ordered.map(id => monthlyStories.find(s => s.id === id));
export const firstMonth = 2026 * 12 + 10;

export function releaseMonth(id) {
  const slot = firstMonth + ordered.indexOf(id);
  return Math.floor(slot / 12) + '-' + String(slot % 12 + 1).padStart(2, '0');
}

export function currentStory(day) {
  const slot = Number(day.slice(0, 4)) * 12 + Number(day.slice(5, 7)) - 1 - firstMonth;
  return editions[slot] || null;
}

export function status(state, story, day) {
  const saved = state.monthlySky?.entries?.[story.id];
  const travelers = Array.isArray(saved?.travelers) ? saved.travelers.slice(0, 5).filter(n => typeof n === 'string') : [];
  const due = story.episodes.length;
  const opened = Math.min(due, travelers.length);
  const cardReady = opened === story.episodes.length;
  return {due, opened, cardReady, credits:travelers.length, travelers, sender:cardReady ? travelers[opened - 1] : '', cardSeen:saved?.cardSeen === true};
}

export function completedPostcards(state, day) {
  return editions.flatMap(story => {
    const progress = status(state, story, day);
    return progress.cardReady ? [{story, sender:progress.sender,
      starId:state.monthlySky.entries[story.id].senderStarId}] : [];
  }).reverse();
}

export function activeStory(state, day) {
  const name = sky(day, state.nightSky?.days?.[day])?.[0];
  return editions.find(s => s.name === name) || null;
}

export function availableStories(state, day) {
  const active = activeStory(state, day);
  const notes = new Set(observingNotebook(state).notes.map(n => n.name));
  return editions.filter(s => s === active || status(state,s,day).credits > 0 || notes.has(s.name));
}

export function selectStory(state, story, day) {
  return Boolean(story && activeStory(state,day)?.id === story.id && status(state,story,day).credits < 5);
}

export function creditReturn(state, name, day, starId, expeditionId) {
  const story = expeditionId ? editions.find(s => s.id === expeditionId) : activeStory(state, day);
  if (!story) return null;
  const old = status(state,story,day);
  if (old.credits >= 5) return null;
  const book = state.monthlySky ??= {};
  book.entries ??= {};
  const entry = book.entries[story.id] ??= {};
  entry.creditDays = old.travelers.map((_, i) => entry.creditDays?.[i] ?? null).concat(day);
  entry.travelers = [...old.travelers, name];
  entry.observationDates ??= {};
  entry.observationDates[old.credits] = day;
  entry.cardSeen = false;
  if (old.credits === 4) {
    entry.finalPending = true;
    if (starId) entry.senderStarId = starId;
  }
  if (old.credits === 4 && book.target === story.id) delete book.target;
  return {story, opened:status(state,story,day).opened > old.opened};
}


// Older saves retained travelers, but no receipt dates. Keep those chapters undated.
export function collectedChapters(state, today) {
  const chapters = [];
  for (const story of editions) {
    const entry = state.monthlySky?.entries?.[story.id];
    if (!entry) continue;
    const {opened} = status(state, story, today);
    for (let index = 0; index < opened; index++) {
      const receipt = entry.creditDays?.[index];
      const release = releaseMonth(story.id) + '-' + String(releaseDays[index]).padStart(2, '0');
      const date = entry.observationDates?.[index] || (typeof receipt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(receipt)
        ? (index < (entry.expeditionUnlocked || 0) || receipt > release ? receipt : release > '2026-12-08' ? '2026-12-08' : release) : null);
      chapters.push({story, index, date, fresh: Boolean(date) && !entry.read?.includes(index)});
    }
  }
  return chapters.reverse().sort((a,b) => (b.date || '').localeCompare(a.date || ''));
}

export function markChapterRead(state, story, index, day) {
  if (!story || !Number.isInteger(index) || index < 0 || index >= status(state,story,day).opened) return false;
  const entry = state.monthlySky.entries[story.id];
  entry.read ??= [];
  if (entry.read.includes(index)) return false;
  entry.read.push(index);
  return true;
}

export function pendingFinalStory(state, day) {
  return editions.find(story => state.monthlySky?.entries?.[story.id]?.finalPending === true
    && status(state,story,day).cardReady) || null;
}

// Selected Seoul trips share the original story IDs and count book, not the representative day receipt.
export function seoulNeeds(state,story,day){
 if(!story||!isSeoulFigure(story.name))return null;
 const total=constellationFigure(story.name)[1].length;
 const points=Math.min(total,state.nightSky?.counts?.[story.name]||0);
 const chapters=status(state,story,day).opened;
 return {points,total,chapters,remaining:Math.max(total-points,5-chapters)};
}
export function creditSeoulReturn(state,trip,sender,day,starId){
 const story=editions.find(s=>s.id===trip?.skyTarget);
 if(!story||story.name!==trip.seoulObservation?.name)return null;
 const receipt=recordSeoulObservation(state,trip.seoulObservation,sender,day);
 if(!receipt)return null;
 return {...receipt,credited:creditReturn(state,sender,day,starId,story.id)};
}
