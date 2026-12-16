// Read-only everyday variation. The existing Korean day boundary is shared
// with gifts and daily requests. No visit counter, streak, timestamp or reward.
import {growthBond} from './growth-bond.mjs?v=galaxy-stories-100-20261213';
import {characterProfile} from './dust-character.mjs?v=galaxy-stories-100-20261213';
import {localDay} from './dust-life.mjs?v=galaxy-stories-100-20261213';
import {preferredMaterial} from './star-gifts.mjs?v=galaxy-stories-100-20261213';
import {destinations} from './star-trips.mjs?v=galaxy-stories-100-20261213';
import {aftermathFor,STORY_ROUTES} from './story-aftermath.mjs?v=galaxy-stories-100-20261213';
import {english} from './english.mjs?v=galaxy-stories-100-20261213';

// Neutral, present-moment gestures and short invitations, not new story events.
// The early gesture uses the existing growth amplitude and individual motion.
const everyday={
 crumb:['작은 온기를 향해 몸을 살짝 포개요.','Nestles a little toward the warmth.','오늘은 여기에 나란히 있을까?','Shall we stay side by side here today?'],
 soot:['둥근 몸을 기울였다 다시 세워요.','Tilts its round body and straightens again.','오늘은 천천히 굴러 볼래.','Today I want to roll slowly.'],
 pink:['조심스럽게 몸을 내밀어요.','Carefully leans out a little.','먼저 작은 인사를 건넬래.','I’ll offer a little greeting first.'],
 puff:['작은 박자를 따라 몸을 흔들어요.','Sways to a tiny rhythm.','오늘 박자는 조금 느려도 좋아.','It’s fine if today’s beat is a little slow.'],
 violet:['눈을 감고 잠깐 고요히 있어요.','Closes its eyes and rests for a moment.','조용한 빛도 같이 보자.','Let’s watch the quiet light together.'],
 star:['작은 점을 살피듯 고개를 기울여요.','Tilts as if examining a tiny point.','이 작은 점에서 시작하자.','Let’s start with this tiny point.'],
 milk:['온기를 느끼듯 몸을 말아요.','Curls as if feeling the warmth.','지금 이 속도가 좋아.','I like this pace right now.'],
 toast:['작은 빛에 가볍게 들썩여요.','Bobs lightly at a little light.','작은 인사도 좋은 시작이야.','A little greeting is a good start.'],
 sprout:['빛을 살피며 몸을 살랑 펼쳐요.','Gently unfolds while watching the light.','오늘의 빛은 어떤 색일까?','What color is today’s light?'],
 moss:['흐릿한 빛 곁에서 숨을 골라요.','Takes a breath beside a hazy light.','선명하지 않아도 괜찮아.','It’s okay if things aren’t clear.'],
 cloud:['몸을 부드럽게 낮춰요.','Gently lowers its body.','우리 쉴 자리도 남겨 두자.','Let’s leave a place for ourselves to rest.'],
 peach:['색조각을 살피듯 살짝 흔들려요.','Sways as if studying a piece of color.','한 가지 색만 고르지 않아도 돼.','We don’t have to pick just one color.'],
 mint:['매끈한 몸을 작은 원처럼 기울여요.','Tilts its smooth body like a little circle.','오늘의 모양도 괜찮지?','Today’s shape is nice, too, isn’t it?'],
 coral:['무언가 듣듯 몸을 톡 기울여요.','Tilts with a little pop as if listening.','오늘은 네 얘기를 듣고 싶어.','Today I’d like to listen to you.'],
 clover:['작은 반짝임 쪽으로 빼꼼 움직여요.','Peeks toward a little sparkle.','작은 좋은 일도 같이 찾아볼까?','Shall we look for a little good thing?'],
 snow:['은은한 빛에서 살며시 고개를 내밀어요.','Gently peeks out in a soft light.','편한 만큼만 가까이 와도 돼.','Come only as close as feels comfortable.'],
 dew:['낮은 빛을 따라 몸을 조금 굴려요.','Rolls a little toward a low light.','낮은 곳에도 볼 게 많아.','There’s plenty to see down low.'],
 tangerine:['몸을 가볍게 좌우로 까딱여요.','Lightly bobs from side to side.','오늘 농담은 조그맣게 할게.','I’ll keep today’s joke a little one.'],
 night:['잠깐 눈을 감고 느리게 흔들려요.','Closes its eyes briefly and sways slowly.','말없이 쉬는 시간도 좋아.','Quiet time together is nice, too.'],
 opal:['희미하게 바뀌는 빛 쪽으로 기울어요.','Tilts toward the shifting faint light.','하나씩 다른 빛을 발견해 보자.','Let’s discover different lights one by one.'],
 linen:['접힌 모양처럼 몸을 조용히 포개요.','Quietly folds itself into a tucked shape.','잠깐 쉬었다 펼쳐도 괜찮아.','It’s fine to rest before unfolding.'],
 cookie:['빈 곳을 살피듯 조그맣게 움직여요.','Moves a little as if looking for an empty spot.','빈칸은 나중에 채워도 돼.','We can fill the empty space later.'],
 puddle:['작은 파문처럼 몸을 굴려요.','Rolls its body like a little ripple.','잔잔한 물결도 같이 보자.','Let’s watch the gentle ripples together.'],
 breeze:['가벼운 바람처럼 살랑 움직여요.','Moves softly like a light breeze.','바람이 멈추면 잠깐 쉬자.','Let’s rest a little when the breeze stops.'],
 honey:['눈을 느리게 깜빡이며 생각해요.','Blinks slowly as if thinking.','음… 한마디씩 해도 돼.','Hmm… one word at a time is fine.'],
 ash:['작은 받침처럼 몸을 낮춰요.','Lowers itself like a little support.','오늘은 나도 기대어 쉴래.','I’d like to lean and rest today, too.'],
 bubble:['작은 방울처럼 가볍게 까딱여요.','Bobs lightly like a little bubble.','방울 하나만이어도 예쁘지?','Even one bubble is beautiful, right?'],
 petal:['빛의 색을 살피듯 몸을 내밀어요.','Leans out as if studying the light’s color.','마음에 드는 빛부터 골라 보자.','Let’s choose the light we like first.'],
 sesame:['작은 자리에서 빼꼼 움직여요.','Peeks out from a little spot.','작은 내 자리도 참 좋아.','I really like my little spot, too.'],
 cocoa:['몸을 살짝 웅크리고 가만히 있어요.','Curls up a little and stays still.','오늘은 천천히 한 줄씩 읽자.','Let’s read slowly, one line at a time today.'],
 lemon:['다른 쪽 빛으로 고개를 기울여요.','Tilts toward the light on the other side.','다른 쪽에서도 한번 볼까?','Shall we look from the other side, too?'],
 lavender:['빛깔을 고르듯 가볍게 흔들려요.','Sways lightly as if choosing colors.','오늘 고른 색을 그대로 둘래.','I’ll keep the colors I chose today.'],
 seafoam:['반대 방향으로 몸을 살짝 말아요.','Curls a little in the opposite direction.','우리 서로 다른 길도 괜찮아.','It’s fine if our paths are different.'],
 chestnut:['둥근 쪽을 내밀듯 몸을 기울여요.','Tilts as if offering its round side.','모서리에서도 편한 곳을 찾자.','Let’s find somewhere comfortable by the corner.'],
 lily:['작은 빛을 향해 조심스레 기울어요.','Tilts carefully toward a tiny light.','작은 표시 하나부터 남길까?','Shall we start with just one little mark?'],
 butterfly:['접힌 몸을 조금씩 펼쳐요.','Slowly unfolds its tucked body.','조금씩 펼쳐도 좋아.','It’s fine to unfold a little at a time.'],
 sugar:['고요한 빛에 몸을 부드럽게 포개요.','Gently nestles into a quiet light.','서늘한 빛도 다정할 수 있어.','Cool light can be gentle, too.'],
 mushroom:['작은 흔들림을 느끼듯 몸을 기울여요.','Tilts as if sensing a small vibration.','듣는 방법은 여러 가지야.','There are different ways to listen.'],
 aurora:['여러 빛을 따라 살랑 흔들려요.','Gently sways along several lights.','오늘은 어떤 빛으로 인사할까?','What light shall I greet you with today?'],
 comet:['길을 살피듯 몸을 조금 굴려요.','Rolls a little as if checking the way.','오늘의 길은 여기서 쉬어 가자.','Let’s take a rest on today’s path.'],
 lullaby:['작은 숨을 따라 천천히 움직여요.','Moves slowly with a little breath.','한 박자 쉬어도 괜찮아.','It’s fine to pause for one beat.'],
 ripple:['떨림을 느끼듯 몸이 살짝 흔들려요.','Sways a little as if sensing a tremor.','작은 흔들림부터 살펴보자.','Let’s look at the smallest tremor first.'],
 flame:['작은 불씨처럼 몸을 살짝 펴요.','Unfolds a little like a tiny ember.','작은 빛이면 충분해.','A little light is enough.'],
 pearl:['길을 가리키듯 고개를 낮춰요.','Lowers its head as if pointing out a path.','길을 찾아도 쉬는 곳은 남겨 두자.','Let’s leave a place to rest as we find our way.'],
 dandelion:['씨앗처럼 몸을 가볍게 흔들어요.','Sways lightly like a seed.','다른 창의 하늘도 궁금해.','I’m curious about the sky from another window.'],
 mist:['흐린 빛의 끝을 빼꼼 살펴요.','Peeks at the edge of a hazy light.','보이는 만큼만 함께 보자.','Let’s look together at what we can see.'],
 ribbon:['느슨한 끈처럼 살짝 흔들려요.','Sways a little like a loose ribbon.','오늘은 매듭을 느슨하게 두자.','Let’s keep the knot loose today.'],
 acorn:['조그만 자국을 살피듯 몸을 말아요.','Curls as if studying a little mark.','작은 자국도 길이 될 수 있어.','A little mark can become a path, too.'],
 echo:['신호를 기다리듯 빼꼼 움직여요.','Peeks out as if waiting for a signal.','답장은 천천히 보내도 돼.','We can take our time replying.'],
 rainbow:['반사광 쪽으로 살랑 기울여요.','Gently tilts toward a reflection.','네 빛은 네 색 그대로 좋아.','I like your light in its own color.']
};

export function bondDayPhase(d,now=Date.now()){
 return ((localDay(now)+d.uid)%4+4)%4;
}
export function dailyBond(s,d,rank,now=Date.now(),phase=bondDayPhase(d,now)){
 const base=growthBond(d.id,rank),row=everyday[d.id];
 if(!base||!row)return base;
 if(phase!==1&&phase!==3)return {...base,kind:'baseline'};
 const i=base.speech?2:0;
 const alternative={...base,text:row[i],en:row[i+1],kind:'everyday'};
 if(phase!==3||!base.speech)return alternative;
 // Do not infer materials from a species-wide discovery or firstAt.
 // Re-invitation returns the same UID and retains its actual gift timestamps.
 // A different individual (including a legacy successor) has no inferred memory.
 const gift=s.starGifts?.individuals?.[d.uid];
 const past=at=>Number.isFinite(at)&&at>=0&&localDay(at)<localDay(now);
 if(gift?.id===d.id&&past(gift.favoriteAt)){
  const material=destinations[preferredMaterial(d.id)].material;
  const particle=(material.charCodeAt(material.length-1)-44032)%28?'을':'를';
  return {...base,text:'그때 받은 '+material+particle+' 기억해.',en:'I remember the '+english(material).toLowerCase()+' you gave me.',kind:'favoriteGift'};
 }
 if(s.life?.memories?.includes(String(d.uid))){
  return {...base,text:'그때 좋아했던 자리, 지금도 기억해.',en:'I still remember that favorite spot.',kind:'placeMemory'};
 }
 if(gift?.id===d.id&&past(gift.firstAt)){
  return {...base,text:'처음 건네준 선물도 기억해.',en:'I remember your first gift, too.',kind:'firstGift'};
 }
 return alternative;
}

// The existing room-story gate proves context. Rotate only within that
// context; the actual friend-specific line never changes to a generic one.
export function dailyStoryBond(d,rank,reaction,phase){
 if(!reaction?.text||rank<3||phase!==1&&phase!==3||reaction.tone==='friend')return null;
 if(reaction.tone==='favorite'){
  const reflection=characterProfile(d.id).reflection;
  const ko=reflection.match(/“([^”]+)”/)?.[1],en=english(reflection).match(/“([^”]+)”/)?.[1];
  if(ko&&en&&!/[가-힣]/.test(en)&&ko!==reaction.text)return {text:ko,en,speech:true};
 }
 if(reaction.tone==='route'){
  const route=aftermathFor(d).route,name=STORY_ROUTES[route];
  const translated=name&&english(name);
  if(name&&translated&&translated!==name)return {text:name+'에서 본 풍경이 떠올라.',en:'I remember the view from the '+translated+'.',speech:true};
 }
 if(reaction.tone==='complete'&&rank>=6)return growthBond(d.id,6);
 return null;
}
