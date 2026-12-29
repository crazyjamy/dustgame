import {roomResidents} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {greetingFrames} from './star-greetings.mjs?v=galaxy-stories-100-20261213';

// T-14: a star that shared a first greeting with the traveler comes to meet it.
// It only reads saved meetings. Nothing is saved, rewarded or held back.
const knows=(a,b)=>a.metBy?.uid===b.uid&&a.metBy.id===b.id;
export function returnFriends(state,traveler){
 if(!traveler)return [];
 return roomResidents(state).filter(d=>d.uid!==traveler.uid&&(knows(traveler,d)||knows(d,traveler)));
}
// Take turns, so the same friend is not always the one at the door.
export function returnFriend(state,traveler){
 const friends=returnFriends(state,traveler);
 return friends[(state.adventureCount||0)%friends.length]||null;
}

// The traveler greets first and the friend answers. Buttons work the whole time.
export function greetReturn(home,friend,traveler,visitor,ms){
 const stars=[[home,traveler,.2],[friend,visitor,.58]];
 if(!ms||stars.some(([el])=>!el?.isConnected))return;
 const greet=()=>{
  if(!home.isConnected||!friend.isConnected)return;
  for(const [el,star,at] of stars)el.firstElementChild.animate(greetingFrames(star),{delay:ms*at,duration:ms*.34,easing:'ease-in-out'});
 };
 // The first-trip medal is added right after this and covers the card.
 queueMicrotask(()=>{
  const medal=document.querySelector('.quest-receipt');
  if(!medal)return greet();
  const watch=new MutationObserver(()=>{if(!medal.isConnected){watch.disconnect();greet();}});
  watch.observe(document.body,{childList:true});
 });
}
