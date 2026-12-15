import {preferredMaterial} from './star-gifts.mjs?v=galaxy-stories-100-20261213';
import {destinations} from './star-trips.mjs?v=galaxy-stories-100-20261213';
import {giftVoices,giftVoicesEn} from './star-gift-voices.mjs?v=galaxy-stories-100-20261213';

// favoriteAt is recorded only when the actual gift matched the species' preference.
// No first-gift material was stored, so never infer the contents of that memory.
export function favoriteGiftMemory(id){
 const material=destinations[preferredMaterial(id)].material;
 const last=material.charCodeAt(material.length-1);
 const particle=(last-44032)%28?'을':'를';
 return {material,body:`${material}${particle} 선물했어요. “${giftVoices[id][1]}”`,replyEn:giftVoicesEn[id][1]};
}
