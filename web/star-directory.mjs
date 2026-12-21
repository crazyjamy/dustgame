// A dense room shares touch targets, never balances. Each tap claims one UID.
export function nextRoomReward(entries,selectedUid){
 return entries.find(d=>d.uid===selectedUid)??entries[0];
}
