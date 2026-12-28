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
 chestnut:['모서리에 살짝 몸을 기대요.','Leans gently against a corner.','모서리에서도 편한 곳을 찾자.','Let’s find somewhere comfortable by the corner.'],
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

// Each day pairs a gesture (Lv.1–2) with a spoken line (Lv.3+).
const thirdDay={
 crumb:["폭신한 자리를 톡톡 눌러요.", "Pats a soft spot.", "여기 눌러 봐. 폭신하지?", "Press here. Soft, isn’t it?"],
 soot:["반 바퀴 구르다 멈칫해요.", "Stops halfway through a roll.", "어라, 하늘이 거꾸로야!", "Hey, the sky’s upside down!"],
 pink:["한쪽 눈만 살며시 떠요.", "Opens just one eye.", "내가 먼저 손 흔들면… 봐 줄래?", "If I wave first… will you look?"],
 puff:["두 박자 흔들고 잠깐 멈춰요.", "Sways twice, then pauses.", "딩, 동… 다음은 네 차례야.", "Ding, dong… your turn."],
 violet:["졸린 듯 눈꺼풀이 내려와요.", "Sleepy eyelids droop.", "눈을 감아도 별이 보여.", "I see stars with my eyes closed."],
 star:["두 점 사이를 번갈아 봐요.", "Looks from one dot to the next.", "두 점을 이으면 길이 돼.", "Join two dots and you get a path."],
 milk:["이불을 덮듯 몸을 폭 감싸요.", "Snuggles under an imaginary quilt.", "이불 끝을 조금만 더 당길래.", "I’ll pull the quilt up a bit."],
 toast:["아침 햇살처럼 톡 솟아요.", "Pops up like the morning sun.", "내 인사는 위로 폴짝!", "My hello goes straight up!"],
 sprout:["새싹처럼 고개를 쏙 내밀어요.", "Pokes up like a sprout.", "저 빛엔 초록이 한 방울 있어.", "There’s a drop of green in that light."],
 moss:["희미한 빛에 살며시 기대요.", "Leans into a faint glow.", "흐린 데선 테두리가 부드러워.", "Hazy light softens the edges."],
 cloud:["구름처럼 폭 내려앉아요.", "Sinks down like a cloud.", "여기엔 베개가 잘 어울리겠다.", "A pillow would fit nicely here."],
 peach:["두 빛을 섞듯 빙글 돌아요.", "Twirls as if mixing two colors.", "분홍에 노랑 한 방울, 어때?", "A drop of yellow in pink, maybe?"],
 mint:["조그만 원을 그리며 굴러요.", "Rolls in a tiny circle.", "내가 그린 원, 끝이 어디게?", "Guess where my circle ends."],
 coral:["귀를 기울이듯 한쪽으로 쏠려요.", "Leans in to listen.", "그래서, 그다음은?", "And then what happens?"],
 clover:["빛나는 틈을 가만히 들여다봐요.", "Peers into a glimmering gap.", "행운이 숨기 딱 좋은 틈이네.", "Just the spot for luck to hide."],
 snow:["눈송이처럼 살포시 내려와요.", "Lands as softly as a snowflake.", "이만큼 가까워도 괜찮아?", "Is it okay if I sit this close?"],
 dew:["물방울처럼 낮은 쪽으로 굴러요.", "Rolls downhill like a dewdrop.", "아래에서 보니 별이 더 커!", "Stars look bigger from down here!"],
 tangerine:["장난스레 한쪽 눈을 찡긋해요.", "Gives a playful wink.", "내 농담은 한쪽만 까 볼게.", "Just one slice of a joke, okay?"],
 night:["눈을 감고 깊이 숨을 쉬어요.", "Closes its eyes and breathes deeply.", "지금은 귀도 쉬는 시간이야.", "Even our ears can rest now."],
 opal:["각도를 바꿔 빛을 들여다봐요.", "Studies the light from a new angle.", "고개를 돌리면 색이 바뀌어.", "Turn your head. The colors shift."],
 linen:["모서리를 맞추듯 몸을 접어요.", "Folds up with the corners aligned.", "오늘은 지도 한 칸만 펼치자.", "Let’s unfold one square of the map."],
 cookie:["빈틈에 꼭 맞게 몸을 오므려요.", "Tucks neatly into a gap.", "여기엔 어떤 조각이 맞을까?", "Which piece goes here?"],
 puddle:["물결을 타듯 둥실 떠올라요.", "Bobs up on an imaginary wave.", "내가 움직이면 하늘도 흔들려.", "When I move, the sky ripples too."],
 breeze:["바람결에 한쪽으로 살랑 쏠려요.", "Drifts sideways on a breeze.", "바람이 어디서 오는지 맞혀 봐.", "Guess where the breeze comes from."],
 honey:["한참 뒤에 고개를 끄덕여요.", "Gives a slow, thoughtful nod.", "음… 이제 할 말이 떠올랐어.", "Hmm… now I know what to say."],
 ash:["아래쪽에 몸을 단단히 붙여요.", "Braces itself low to the ground.", "이쪽은 내가 받치고 있을게.", "I’ll hold up this side."],
 bubble:["가볍게 솟았다 둥실 내려와요.", "Springs up and floats down.", "퐁! 어디까지 올라갔게?", "Pop! Guess how high I went."],
 petal:["꽃잎처럼 사뿐히 흔들려요.", "Flutters like a petal.", "이 빛을 책갈피로 쓰고 싶어.", "I’d mark a page with this light."],
 sesame:["작은 점처럼 몸을 바짝 모아요.", "Shrinks into a tiny dot.", "지도에 나만 한 점이 있어.", "There’s a dot my size on the map."],
 cocoa:["책장을 넘기듯 고개를 돌려요.", "Turns as if flipping a page.", "이 줄은 소리 내서 읽어 줄래?", "Will you read this line aloud?"],
 lemon:["가볍게 뛰며 시선을 바꿔요.", "Hops for a different view.", "폴짝 뛰니 저쪽도 보여!", "One hop and I can see over there!"],
 lavender:["두 빛 사이에서 살랑거려요.", "Sways between two lights.", "보라에 파랑을 살짝 얹을래.", "I’ll brush blue over the purple."],
 seafoam:["파도 끝처럼 몸을 둥글게 말아요.", "Curls like the tip of a wave.", "나는 물결을 따라 돌아갈래.", "I’ll take the long way with the waves."],
 chestnut:["둥근 등을 살짝 내밀어요.", "Offers its rounded back.", "뾰족한 쪽은 내가 가려 줄게.", "I’ll cover the pointy bit."],
 lily:["빛 한 점에 고개를 쏙 내밀어요.", "Peeks out at a speck of light.", "조그만 점 하나면 알아볼까?", "Would one tiny dot be enough?"],
 butterfly:["날개처럼 양쪽을 살짝 펼쳐요.", "Opens a little like a pair of wings.", "한쪽씩 펴도 날개가 되네.", "One at a time still makes a pair."],
 sugar:["가만히 내려앉아 눈을 감아요.", "Settles down and shuts its eyes.", "서늘한 쪽에 내 자리를 둘래.", "I’ll take the cooler spot."],
 mushroom:["빗소리를 듣듯 고개를 까딱여요.", "Nods as if listening to rain.", "톡, 토독. 빗방울 같지?", "Tap, tap-tap. Sounds like rain, right?"],
 aurora:["빛의 띠처럼 길게 흔들려요.", "Sways like a ribbon of light.", "인사할 때마다 색을 바꿔 볼까?", "A new color for each hello?"],
 comet:["달려갈 듯 몸을 앞으로 기울여요.", "Leans forward, ready to dash.", "출발선은 여기로 할까?", "Shall we start from here?"],
 lullaby:["숨결에 맞춰 조용히 오르내려요.", "Rises and falls with each breath.", "숨 한 번에 노래 한 마디야.", "One breath for each bar of music."],
 ripple:["잔물결처럼 좌우로 퍼져요.", "Spreads out like a ripple.", "가운데를 톡 건드려 볼래?", "Want to tap the middle?"],
 flame:["불씨처럼 짧게 톡 튀어요.", "Flicks up like a spark.", "후, 살살 불어 봐.", "Go on, blow gently."],
 pearl:["빛나는 쪽으로 몸을 기울여요.", "Leans toward the gleam.", "길을 비출 만큼만 빛날게.", "I’ll glow just enough to light the path."],
 dandelion:["씨앗처럼 가볍게 떠올라요.", "Lifts like a windborne seed.", "바람아, 저 창까지 부탁해!", "Wind, take me to that window!"],
 mist:["흐린 빛 사이로 눈을 내밀어요.", "Peers through a haze of light.", "가까운 것부터 하나씩 보자.", "Let’s start with what’s close."],
 ribbon:["매듭을 풀듯 천천히 움직여요.", "Moves slowly like a knot coming loose.", "한쪽 끝을 살짝 잡아 줘.", "Hold one end for me."],
 acorn:["모자를 고쳐 쓰듯 몸을 흔들어요.", "Wiggles as if adjusting a cap.", "내 모자, 삐뚤어졌어?", "Is my cap crooked?"],
 echo:["한 박자 뒤에 빼꼼 나와요.", "Peeks out a beat later.", "안녕… 안녕! 두 번째는 내 거야.", "Hello… hello! The second one’s mine."],
 rainbow:["빛을 따라 왼쪽으로 기울어요.", "Tilts left to follow the light.", "여기서 보니 색이 하나 더 있어!", "There’s one more color from here!"]
};
const quietDay={
 crumb:["옆자리를 조금 비워 둬요.", "Scoots over to make room.", "내 옆이 제일 따뜻해.", "It’s warmest right next to me."],
 soot:["데굴 구르며 한쪽 눈을 감아요.", "Winks mid-roll.", "이번엔 딱 한 바퀴만!", "Just one spin this time!"],
 pink:["숨을 고르고 빼꼼 나와요.", "Takes a breath and peeks out.", "저기… 나 여기 있어.", "Um… I’m right here."],
 puff:["여린 종처럼 살랑거려요.", "Swings like a tiny bell.", "가만히 들어 봐. 끝이 길지?", "Listen. Hear that last note linger?"],
 violet:["그늘에 동그랗게 몸을 말아요.", "Curls up in the shade.", "꿈에 그릴 별 하나만 골라 줘.", "Pick a star for my dream."],
 star:["먼 빛을 향해 고개를 쏙 빼요.", "Cranes toward a distant light.", "저 반짝이는 점까지 가 볼까?", "Shall we go as far as that spark?"],
 milk:["느릿느릿 기지개를 켜요.", "Takes a long, slow stretch.", "일어나는 건 한숨 더 자고…", "I’ll get up after one more nap…"],
 toast:["발돋움하듯 살짝 들려요.", "Rises as if on tiptoe.", "먼저 웃는 쪽이 아침이야.", "Morning starts with the first smile."],
 sprout:["빛을 따라 천천히 펴져요.", "Unfurls toward the light.", "어느 쪽으로 자라 볼까?", "Which way shall I grow?"],
 moss:["그늘 곁에 차분히 내려앉아요.", "Settles by a patch of shade.", "여긴 눈이 참 편해.", "It’s easy on the eyes here."],
 cloud:["옆에 작은 틈을 남겨요.", "Leaves a little gap beside it.", "내 구름 반쪽 빌려줄까?", "Want half of my cloud?"],
 peach:["물감이 번지듯 살랑 움직여요.", "Drifts like a wash of paint.", "이 색엔 무슨 이름을 붙일까?", "What shall we call this color?"],
 mint:["동그랗게 말렸다 톡 펴져요.", "Curls into a ball and pops open.", "조금 찌그러져도 원이야!", "A wonky circle still counts!"],
 coral:["말을 꺼내듯 톡톡 들썩여요.", "Bounces as if about to speak.", "우리 한 줄씩 번갈아 말하자.", "Let’s tell it one line at a time."],
 clover:["고개를 빼꼼 내밀고 눈을 빛내요.", "Peeks out, eyes shining.", "좋은 일이 보이면 눈을 깜빡여 줘.", "Blink if you spot a bit of luck."],
 snow:["한 뼘 떨어져 가만히 기다려요.", "Waits a handspan away.", "네가 편한 데서 멈출게.", "I’ll stop wherever feels right to you."],
 dew:["바닥 가까이에서 빛을 받아요.", "Catches the light near the ground.", "한 방울에 하늘이 다 들어가.", "A whole sky fits in one drop."],
 tangerine:["폴짝 뛰고 시치미를 떼요.", "Hops and looks innocent.", "나 안 웃었어. 눈이 웃었지!", "I didn’t laugh. My eyes did!"],
 night:["어둠에 몸을 가만히 맡겨요.", "Rests in the dark.", "쉿, 밤이 기지개를 켜.", "Shh, the night is stretching."],
 opal:["눈을 깜빡이며 잔빛을 좇아요.", "Blinks after a fading glint.", "이 빛은 사진에 담길까?", "Would this glow show up in a photo?"],
 linen:["접힌 자락을 펴듯 늘어나요.", "Stretches like unfolding cloth.", "접힌 선도 길처럼 보이네.", "Even the creases look like roads."],
 cookie:["모서리 너머를 빼꼼 살펴요.", "Peeks around a corner.", "빈칸에 네가 좋아하는 걸 그려 줘.", "Draw something you love in the gap."],
 puddle:["둥근 파문을 따라 빙글 돌아요.", "Turns with a widening ripple.", "물결이 멎을 때까지 세 볼까?", "Shall we count until it’s still?"],
 breeze:["살랑이다 한순간 멈춰요.", "Flutters, then goes still.", "잠깐, 바람이 숨을 들이켜.", "Wait, the wind is breathing in."],
 honey:["천천히 다가와 살짝 기대요.", "Edges closer for a gentle lean.", "대답을 조금 더 굴려 볼래.", "I’ll mull it over a little longer."],
 ash:["힘을 풀고 옆으로 기대요.", "Relaxes and leans sideways.", "우리 번갈아 기대자.", "Let’s take turns leaning."],
 bubble:["비눗방울처럼 동그랗게 부풀어요.", "Puffs up like a soap bubble.", "방울 안에 네 얼굴이 보여!", "I can see you in the bubble!"],
 petal:["책장 사이로 나오듯 몸을 펴요.", "Unfolds as if slipping out of a book.", "어느 쪽에 꽃잎을 끼울까?", "Which page gets the petal?"],
 sesame:["틈 사이로 눈만 빼꼼 보여요.", "Just its eyes peek through a gap.", "여기 딱 나 하나 들어가!", "Just enough room for me!"],
 cocoa:["한 줄을 따라 눈이 움직여요.", "Its eyes follow a line of print.", "마침표에서 숨을 쉬자.", "Let’s take a breath at the period."],
 lemon:["몸을 옆으로 기울여 살펴요.", "Tips sideways for a closer look.", "거꾸로 보면 뭐가 보일까?", "What would we see upside down?"],
 lavender:["빛깔을 견주듯 번갈아 봐요.", "Glances back and forth at the colors.", "이 둘은 나란히 있을 때 예뻐.", "These two look lovely together."],
 seafoam:["한 바퀴 돌아 반대쪽을 봐요.", "Rolls around to face the other way.", "다른 길 끝에서 손 흔들자.", "Let’s wave from the ends of our paths."],
 chestnut:["구석에 몸을 꼭 맞춰 기대요.", "Nestles snugly into a corner.", "여기 모퉁이가 딱 내 모양이야.", "This corner fits me perfectly."],
 lily:["고개를 숙여 자리를 살펴요.", "Bows its head to inspect the spot.", "내 표시 옆에 네 것도 그려 줘.", "Put your mark next to mine."],
 butterfly:["접힌 끝을 나풀나풀 흔들어요.", "Flutters its folded tips.", "내 날개에 바람 좀 불어 줄래?", "Blow a little breeze my way?"],
 sugar:["포근한 곳에 살며시 파묻혀요.", "Burrows into a cozy spot.", "여긴 시원하고 저긴 포근해.", "It’s cool here and cozy over there."],
 mushroom:["작은 울림에 맞춰 몸을 흔들어요.", "Sways to a faint vibration.", "귀 말고 발끝으로 들어 봐.", "Try listening with your toes."],
 aurora:["커튼을 걷듯 옆으로 살랑 비켜요.", "Parts like a curtain in a breeze.", "짜잔, 하늘이 열렸어!", "Ta-da! The sky is open!"],
 comet:["한 번 튀고 숨을 골라요.", "Bounces once and catches its breath.", "잠깐만, 꼬리가 따라오는 중이야.", "Wait, my tail’s catching up!"],
 lullaby:["느린 박자 끝에 눈을 감아요.", "Closes its eyes on the last beat.", "끝 음은 작게 불러 줄게.", "I’ll sing the last note softly."],
 ripple:["살짝 떨다 고요해져요.", "Quivers, then goes still.", "작은 떨림이 벌써 저기까지 갔어.", "That tiny ripple went all the way over there."],
 flame:["빛을 감싸듯 몸을 오므려요.", "Cups itself around a glow.", "요만큼만 밝혀도 잘 보여.", "I can see by this little flame."],
 pearl:["길가에 쉬듯 몸을 내려놓아요.", "Settles as if resting by the road.", "다음 쉼터는 네가 골라 줘.", "You pick our next resting spot."],
 dandelion:["바람을 기다리듯 몸을 세워요.", "Straightens as if waiting for wind.", "저 창에선 내가 씨앗처럼 보일까?", "Do I look like a seed from up there?"],
 mist:["안개처럼 나타났다 살짝 숨어요.", "Appears like mist, then slips back.", "내 윤곽이 보이면 알려 줘.", "Tell me when you see my outline."],
 ribbon:["끈 끝처럼 가볍게 나부껴요.", "Flutters like the end of a ribbon.", "느슨하게 묶어야 풀기 쉬워.", "A loose knot is easier to untie."],
 acorn:["작은 자국 옆에서 데굴 멈춰요.", "Rolls to a stop beside a tiny mark.", "이 점들을 이으면 어디로 갈까?", "Where would these dots lead us?"],
 echo:["신호를 듣듯 고개를 세워요.", "Perks up as if hearing a signal.", "네가 부르면 끝 음을 돌려줄게.", "Call out and I’ll send the last note back."],
 rainbow:["여러 색 사이를 천천히 살펴요.", "Looks slowly from color to color.", "네 색 옆에 내 색을 놓을래.", "I’ll put my color beside yours."]
};

export function bondDayPhase(d,now=Date.now()){
 return ((localDay(now)+d.uid)%4+4)%4;
}
export function dailyBond(s,d,rank,now=Date.now(),phase=bondDayPhase(d,now)){
 const base=growthBond(d.id,rank),row=(phase===2?thirdDay:phase===3?quietDay:everyday)[d.id];
 if(!base||!row)return base;
 if(phase===0)return {...base,kind:'baseline'};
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
 if(!reaction?.text||rank<3||phase!==1&&phase!==3)return null;
 if(reaction.tone==='friend'){
  if(phase!==1||!reaction.friendName)return null;
  const line=aftermathFor(d).voice;
  const reply=english(line).replace(/^[A-Z](?=[a-z])/,c=>c.toLowerCase());
  return {text:reaction.friendName+', '+line,en:english(reaction.friendName)+', '+reply,speech:true};
 }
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
