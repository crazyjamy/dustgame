import {DUSTS} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {personality} from './dust-life.mjs?v=galaxy-stories-100-20261213';
import {english} from './english.mjs?v=galaxy-stories-100-20261213';

// T-03: nickname ideas. Each star starts with names drawn from its own look and
// habits, then names for its temperament. Written separately in both languages.
export const STAR_NAMES={
 crumb:['햇살이 볕뉘 폭신이','Sunny Beam Squish'],
 soot:['까망이 데굴이 몽글이','Smudge Tumble Shady'],
 pink:['발그레 빼꼼이 분홍이','Blush Rosie Peek'],
 puff:['하늘이 방실이 활짝이','Puff Bloom Breezy'],
 violet:['꿈결이 자장이 라일락','Dreamy Lilac Hush'],
 star:['소원이 별부스러기 길벗','Wish Crumble Scout'],
 milk:['우유 담요 크림이','Milky Blanket Creamy'],
 toast:['토스트 식빵이 아침이','Toasty Biscuit Morning'],
 sprout:['새싹이 떡잎이 쑥쑥이','Sprout Leafy Beansprout'],
 moss:['이끼 푸릇이 천천이','Mossy Fern Slowpoke'],
 cloud:['뭉게 베개 솜구름','Pillow Cloudy Cumulus'],
 peach:['복숭이 하트 나눔이','Peachy Sweetie Halfsies'],
 mint:['박하 바람개비 동글이','Minty Pinwheel Roundie'],
 coral:['산호 깔깔이 까르르','Coral Giggles Chuckle'],
 clover:['네잎이 클로버 행운이','Clover Lucky Shamrock'],
 snow:['눈송이 서리 소복이','Snowy Flurry Frosty'],
 dew:['이슬이 또르르 물방울','Dewdrop Drip Roly'],
 tangerine:['귤이 감귤 탱글이','Tangy Clementine Mandarin'],
 night:['밤이 그림자 까무룩','Midnight Dusky Shadow'],
 opal:['오팔 빛깔이 영롱이','Opal Shimmer Pastel'],
 linen:['올올이 지도 실타래','Linen Mappy Thread'],
 cookie:['쿠키 바삭이 과자','Cookie Crunchy Crumbs'],
 puddle:['찰랑이 웅덩이 졸졸이','Puddle Splash Brook'],
 breeze:['산들이 살랑이 휘파람','Zephyr Whoosh Gust'],
 honey:['꿀단지 꿀방울 꼬마곰','Honey Honeypot Nectar'],
 ash:['연필이 흑연 든든이','Pencil Doodle Sturdy'],
 bubble:['비눗방울 퐁퐁이 동동이','Bubbles Floaty Pop'],
 petal:['꽃갈피 꽃잎이 분꽃','Petal Posy Primrose'],
 sesame:['깨알 참깨 요만이','Sesame Speck Tiny'],
 cocoa:['코코아 찻잔 모락이','Cocoa Mug Marshmallow'],
 lemon:['레몬이 상큼이 볕이','Lemony Zest Sherbet'],
 lavender:['향기 허브 보랏빛','Lavender Herbie Potpourri'],
 seafoam:['파도 소라 거품이','Seafoam Wavy Shelly'],
 chestnut:['밤톨이 군밤이 모서리','Chestnut Nutty Corner'],
 lily:['방울꽃 은방울 무늬','Lily Bellflower Swirl'],
 butterfly:['나비 나풀이 팔랑이','Flutter Wings Bowtie'],
 sugar:['설탕 각설탕 달달이','Sugar Sugarcube Icing'],
 mushroom:['버섯이 표고 톡톡이','Mushroom Button Morel'],
 aurora:['커튼 유리알 너울이','Glimmer Veil Glassy'],
 comet:['꼬리별 마중이 총총이','Comet Streak Homeward'],
 lullaby:['콧노래 자장가 박자','Lullaby Hum Tempo'],
 ripple:['잔물결 동심원 물수제비','Ripple Ringlet Skipper'],
 flame:['불씨 촛불이 모닥이','Ember Candle Campfire'],
 pearl:['진주 조가비 길잡이','Pearl Oyster Compass'],
 dandelion:['민들레 홀씨 폴폴이','Dandelion Puffball Drifter'],
 mist:['안개 입김 흐릿이','Misty Foggy Haze'],
 ribbon:['매듭이 리본 책갈피','Ribbon Knot Bookmark'],
 acorn:['도토리 모자 깍정이','Acorn Cappy Beanie'],
 echo:['메아리 답장 울림이','Echo Reply Yoohoo'],
 rainbow:['무지개 일곱빛 빗방울','Rainbow Raindrop Drizzle'],
};
export const MOOD_NAMES={
 '조용한 관찰자':['고요 소담 여울 은빛 달무리 이슬 잔별 미리내 노을 새벽 하늬 나래','Dusk Willow Pebble Sage Moonbeam Quill Birch Robin Velvet Whisper Wren Aspen'],
 '느긋한 꿈꾸미':['몽실이 달잠 두부 구름이 모찌 보송이 포근이 솜이 뭉치 둥이 꿈결 포포','Mochi Dumpling Snooze Pudding Cushion Noodle Yawny Bun Waffles Cozy Doze Muffin'],
 '수줍은 다정함':['온이 복숭아 도담이 봄이 다솜 살구 꽃잎 아롱이 말랑이 모모 토리 자두','Daisy Plum Poppy Cherry Apricot Dimple Berry Honeybun Buttercup Lovey Tulip Cuddles'],
 '장난꾸러기':['통통이 콩이 방울 깡총이 촐랑이 까불이 퐁이 팡이 구슬이 달콩이 땅콩이 초코','Peanut Pickles Bouncy Zippy Jellybean Wiggles Popcorn Rascal Ziggy Scamp Boing Hopper'],
 '호기심 수집가':['루아 반짝이 별솔 초롱이 은하 보리 단비 마루 누리 바다 우주 호두','Pip Marble Atlas Pocket Juniper Maple Tinker Riddle Ollie Quest Marlow Sprig'],
};

const fold=name=>name.trim().normalize('NFC').toLocaleLowerCase('en');
function shuffled(list,random){
 const a=[...list];
 for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
 return a;
}
// used: every nickname the player already has, including this star's own.
export function nameIdeas(id,{language='ko',used=[],random=Math.random}={}){
 const at=language==='en'?1:0,mood=personality(id).mood.name;
 const taken=new Set([...used,...DUSTS.flatMap(d=>[d.name,english(d.name)])].map(fold));
 const others=Object.keys(MOOD_NAMES).filter(name=>name!==mood).flatMap(name=>MOOD_NAMES[name][at].split(' '));
 return [STAR_NAMES[id][at].split(' '),MOOD_NAMES[mood][at].split(' '),others]
  .flatMap(group=>shuffled(group.filter(name=>!taken.has(fold(name))),random));
}
