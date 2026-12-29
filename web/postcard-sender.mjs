import {validName,visitorName} from './star-greetings.mjs?v=galaxy-stories-100-20261213';

// T-18: a card keeps the sender as it was that day. Later renames, merges and
// farewells never change it. Older cards have no sender, and none is guessed.
export function initPostcardSenders(s){
 for(const card of s.life.postcards){
  const from=card.sender;
  if(from===undefined)continue;
  if(!from||typeof from!=='object'||!Number.isSafeInteger(from.uid)||from.uid<1||from.uid>=s.nextUid||!validName(from.nickname))delete card.sender;
 }
 return s;
}
export const sentBy=(card,star)=>card.sender?.uid===star.uid&&card.dustId===star.id;
export function postcardSignature(card,t,copy){
 if(!card.sender)return '';
 const name=visitorName({...card.sender,id:card.dustId},t,copy);
 return t(name+' 보냄','From '+name);
}
