// A return receipt is informational only: rewards are granted by the existing claim functions.
import {dustName} from './dust-character.mjs?v=galaxy-stories-100-20261213';
export const EXPEDITION_HISTORY_LIMIT=30, EXPEDITION_PAGE_SIZE=5;
export function expeditionHistory(state) {
  return Array.isArray(state.expeditionHistory) ? state.expeditionHistory.filter(validReceipt).sort((a,b)=>b.at-a.at).slice(0,EXPEDITION_HISTORY_LIMIT) : [];
}
function validReceipt(e) {
  return e && Number.isFinite(e.at) && e.at >= 0 &&
    ['random','chosen','seoul','distant','legacy'].includes(e.kind) &&
    ['dustId','name','destination','result'].every(key => typeof e[key]==='string') &&
    (e.skyTarget===undefined || typeof e.skyTarget==='string') &&
    Array.isArray(e.loot) && e.loot.every(item => item && Number.isSafeInteger(item.amount) && item.amount>0 &&
      (typeof item.label==='string' || (['group','rarity','essence'].includes(item.key) && typeof item.id==='string')));
}
export function appendExpeditionReturn(state, {at, dust, kind, destination, skyTarget, result, loot}) {
  const record = {at, dustId:dust?.id || '', name:dust ? dustName(dust) : '별', kind, destination,
    ...(skyTarget ? {skyTarget} : {}), result, loot:loot.filter(item => item.amount > 0)};
  state.expeditionHistory = [record, ...expeditionHistory(state)].sort((a,b)=>b.at-a.at).slice(0,EXPEDITION_HISTORY_LIMIT);
  return record;
}
export function unreadStories(state, chapters) {
  return chapters.filter(c => !state.monthlySky?.entries?.[c.story.id]?.read?.includes(c.index));
}
