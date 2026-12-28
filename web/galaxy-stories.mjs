import {ROOMS,ROOM_CHAPTERS,readRoomChapter} from './rooms.mjs?v=galaxy-stories-100-20261213';
// Lv.1 and every tenth level retain the original source, rewards and IDs.
// Remaining levels are narrative-only records from the reviewed 2026-12-13 manuscript.
const records = {
 "2": [
  "나란히 앉을 자리",
  "솔라는 새로 생긴 두 자리에 작은 빛을 비췄어요. 나리는 새롭게 만날 항법 비콘의 이름을 지도에 적었어요. 아직 친구가 오지 않은 자리도 따뜻하게 남겨 두었지요.",
  "Places Side by Side",
  "Sola shone a little light on the two new spots. Nari wrote the navigation beacon’s name on the map. Even the places awaiting new friends were kept warm."
 ],
 "3": [
  "별들이 고른 첫 풍경",
  "나리가 설치물을 조금 더 가꿀 수 있는 방법을 알려 주었어요. 루미는 모험에서 돌아오면 운석 표본 캡슐을 만날 때 필요한 기록도 살펴보자고 했어요. 솔라는 언젠가 보고 싶은 풍경을 지도에 그렸어요.",
  "The First View the Stars Chose",
  "Nari showed how to improve the furnishings a little more. Lumi suggested checking the records needed to find a meteorite sample capsule after the next expedition. Sola drew a landscape they hoped to see someday."
 ],
 "4": [
  "조용한 밤의 온기",
  "나리는 새 설치물 자리에 따뜻한 빛을 그려 놓았어요. 열 제어 모듈을 만나게 된다면 친구들이 어떤 밤을 보내게 될지, 솔라는 조용히 상상했어요.",
  "Warmth in the Quiet Night",
  "Nari drew a warm glow where new furniture could stand. Sola quietly imagined the nights their friends might enjoy if they found a thermal control module."
 ],
 "5": [
  "우리 집이라고 부르는 곳",
  "루미가 달 착륙 포드의 그림을 펼치자 솔라는 모르는 풍경까지 상상하게 되었어요. 나리는 다섯 종류의 친구를 만나면 그 장비를 얻을 길이 열린다고 알려 주었지요. 이제 설치물도 한 번 더 가꿀 수 있지만, 마음에 드는 모습을 그대로 두어도 괜찮았어요. 우리 집은 서로의 선택이 모여 만들어지는 곳이었어요.",
  "A Place Called Home",
  "Lumi unfolded a drawing of a lunar landing pod, and Sola imagined unfamiliar landscapes. Nari explained that meeting five kinds of friends would open a way to earn the equipment. They could improve their furnishings again, but it was fine to keep a favorite look. Their home was shaped by everyone’s choices."
 ],
 "6": [
  "조금 더 넓어진 세상",
  "루미는 궤도 기록 장치의 이름 옆에 아직 만나지 못한 별들의 자리를 그렸어요. 솔라는 새 설치물 자리를 살피며 언젠가 그곳에 관측의 기억을 놓을 수 있겠다고 생각했어요.",
  "A Slightly Wider World",
  "Beside the orbit recorder’s name Lumi drew places for stars they had yet to meet. Sola looked at the new furniture slot and imagined one day keeping a memory of observation there."
 ],
 "7": [
  "친구를 기다리는 불빛",
  "솔라는 별빛을 바라보다가 다음 친구를 위해 조그만 자리를 비워 두었어요. 지나가던 루미도 그곳을 지도에 표시했어요.",
  "A Light Awaiting a Friend",
  "Watching the starlight, Sola left a little space for the next friend. Passing by, Lumi marked it on the map."
 ],
 "8": [
  "작은 별들의 약속",
  "루미는 태양풍 감지기를 만나려면 여행의 기록을 차근차근 모으자고 했어요. 솔라는 새로 마련된 설치물 자리의 빛을 바라봤어요. 돌아오는 친구가 언제든 편안히 쉬도록 하자는 것이 별들의 약속이 되었어요.",
  "A Promise Among Little Stars",
  "Lumi suggested collecting travel records step by step to find a solar wind detector. Sola gazed at the light in the new furniture space. The stars promised that returning friends could always rest comfortably."
 ],
 "9": [
  "창문 너머의 빛",
  "루미가 아직 보여주지 않은 사진 한 장을 꺼냈어요. 사진의 가장자리에서 얇은 빛이 길을 내고 있었어요.",
  "Light Beyond the Window",
  "Lumi took out a photograph they had not yet shared. A thin light traced a path along its edge."
 ],
 "11": [
  "열린 창 곁에서",
  "첫 관측창을 기억하는 솔라는 지도에 창가의 이름을 적었어요. 밖을 보고 돌아와도 쉴 수 있는 곳이 생겼어요.",
  "Beside the Open Window",
  "Remembering the first observation window, Sola named the window seat on the map. There was a place to rest after looking outside and returning home."
 ],
 "12": [
  "별빛을 고르는 오후",
  "루미가 우주 먼지 포집기의 그림을 꺼내자 나리와 솔라는 저마다 눈에 띄는 작은 빛을 골랐어요. 같은 하늘도 보는 친구마다 다른 표정을 짓는다는 게 재미있었어요.",
  "An Afternoon Choosing Starlight",
  "Lumi unfolded a drawing of a cosmic dust collector, and Nari and Sola each picked a little light that caught their eye. How amusing that the same sky could look different to each friend."
 ],
 "13": [
  "창가의 작은 그림",
  "루미는 관측한 모습을 작은 그림으로 남겨 보자고 했어요. 솔라의 그림에는 창문과 그 앞에서 쉬는 별들의 점이 함께 있었어요.",
  "A Little Picture by the Window",
  "Lumi suggested drawing what they observed. Sola’s picture included the window and dots for the stars resting before it."
 ],
 "14": [
  "아침을 모아 두는 법",
  "모아는 오늘 모인 빛을 한곳에 모으며 바쁜 친구들에게도 인사를 건넸어요. 별들이 돌아온 자리마다 조금씩 따뜻함이 남았어요.",
  "How to Keep the Morning",
  "Moa gathered today’s light in one place and greeted the busy friends. A little warmth lingered wherever stars returned."
 ],
 "15": [
  "우리에게 맞는 빛",
  "나리는 새로 생긴 설치물 자리와 더 깊게 가꿀 수 있게 된 설치물들을 살펴봤어요. 루미는 펄서 시계의 그림을 펼쳐 두고, 친구들이 언제 쉬고 언제 떠나고 싶은지 물었어요. 솔라는 서로 다른 대답을 지우지 않았지요. 이곳에는 하나의 정답 대신 여러 취향이 머물기로 했어요.",
  "Light That Suits Us",
  "Nari looked over the new furniture space and furnishings that could be improved further. Lumi unfolded a drawing of a pulsar clock and asked when everyone liked to rest and depart. Sola kept all their different answers. Many tastes would live here, rather than one right answer."
 ],
 "16": [
  "겹치지 않는 자리",
  "루미가 새 자리를 표시하자 솔라는 친구들이 쉬던 곳은 그대로 남겼어요. 자리가 늘어도 소중한 기억을 옮길 필요는 없었어요.",
  "Places That Don’t Overlap",
  "When Lumi marked the new spaces, Sola left each friend’s resting place as it was. More room did not mean precious memories had to move."
 ],
 "17": [
  "서로 다른 밤",
  "누군가는 창가를 바라보고 누군가는 조용히 몸을 말았어요. 나리는 모두가 같은 시간에 같은 일을 할 필요는 없다고 했어요.",
  "Different Nights",
  "One friend gazed out the window while another curled up quietly. Nari said they need not do the same thing at the same time."
 ],
 "18": [
  "작은 부탁의 신호",
  "나리는 심우주 송신기의 그림 옆에 작은 쉼터의 지도를 펼쳤어요. 루미는 쉼터의 기억을 완성하면 먼 곳에 신호를 전할 장비를 만날 길이 열린다고 알려 주었지요. 돌아올 곳의 이야기가 먼 우주와 이어지는 순간이었어요.",
  "A Signal from a Little Request",
  "Nari opened the shelter map beside a drawing of the deep-space transmitter. Lumi explained that completing the shelter memories would open a way to earn equipment for sending distant signals. The story of home was reaching into faraway space."
 ],
 "19": [
  "항로에 남긴 빈칸",
  "루미가 다음 관측 지도의 가장자리를 길게 펼쳤어요. 아직 가보지 못한 길은 점선으로 남겨 두었어요.",
  "A Blank on the Route",
  "Lumi unfolded the edge of the next observation map. Paths not yet explored remained dotted lines."
 ],
 "21": [
  "여행을 준비하는 자리",
  "루미의 지도 옆에는 작은 출발 자리가 생겼어요. 솔라는 모험을 떠나는 친구에게 돌아올 곳을 꼭 기억해 달라고 했어요.",
  "A Place to Prepare for Travel",
  "A small departure point appeared beside Lumi’s map. Sola asked friends going on expeditions to remember the place they would return to."
 ],
 "22": [
  "돌아오기를 기다리는 일",
  "빈자리를 바라보던 솔라가 루미에게 돌아오는 길도 지도에 있는지 물었어요. 루미는 출발과 귀환을 같은 장에 적었어요.",
  "Waiting for a Return",
  "Looking at an empty place, Sola asked Lumi whether the map showed the way home, too. Lumi wrote departure and return on the same page."
 ],
 "23": [
  "엽서 여백의 이름",
  "나리는 아직 쓰이지 않은 엽서 한 장을 살짝 들어 보였어요. 솔라는 어떤 친구의 이름이 적히게 될지 기다리기로 했어요.",
  "A Name in the Postcard’s Margin",
  "Nari gently lifted an unwritten postcard. Sola decided to wait and see whose name would appear."
 ],
 "24": [
  "작은 발견의 목록",
  "루미는 모험 중 만난 것들을 그림으로 남길 빈칸을 그렸어요. 솔라는 커다란 발견뿐 아니라 작은 인사도 기억에 넣고 싶었어요.",
  "A List of Little Discoveries",
  "Lumi drew blank spaces for pictures of things encountered on expeditions. Sola wanted to remember little greetings as well as big discoveries."
 ],
 "25": [
  "길 끝에서 시작하는 이야기",
  "루미가 재진입 열 차폐판의 그림을 지도에 덧붙였어요. 나리는 귀환 보상을 여섯 번 모으면 만날 수 있는 장비라며 천천히 여행을 이어가자고 했지요. 솔라는 넓어진 별 자리와 새 설치물 자리를 둘러보며, 더 가꿀 수 있게 된 장비의 풍경을 상상했어요. 쉼터의 지도가 넓어진 만큼 서로의 여행을 기다릴 여유도 커졌어요.",
  "A Story Beginning at the Journey’s End",
  "Lumi added a drawing of a reentry heat shield to the map. Nari said it could be earned after collecting six return rewards, and suggested traveling at a gentle pace. Sola looked at the expanded star and furniture spaces and imagined the furnishings they could improve further. A wider shelter map also meant more room to wait for one another."
 ],
 "26": [
  "쉬어 가는 시간",
  "솔라는 서둘러 다음 길을 찾기보다 잠깐 쉬어 가기로 했어요. 루미도 지도를 접고 별들이 남긴 이야기를 천천히 살펴봤어요.",
  "Time to Rest",
  "Instead of rushing to find the next path, Sola took a break. Lumi folded the map and slowly revisited the stories the stars had left."
 ],
 "27": [
  "작은 기념품의 자리",
  "나리는 기억이 꼭 커다란 물건에 담겨야 하는 건 아니라고 했어요. 솔라는 앞으로 만날 작은 조각들에도 저마다 자리를 마련했어요.",
  "A Place for Little Keepsakes",
  "Nari said memories need not be held in big objects. Sola made room for the little fragments they might find."
 ],
 "28": [
  "함께 보는 지도",
  "별들은 저마다 궁금한 곳을 지도 위에 하나씩 짚었어요. 루미는 서로 다른 목적지를 골라도 같은 집으로 돌아올 수 있다고 말했어요.",
  "A Map We Share",
  "Each star pointed to a place they were curious about. Lumi said different destinations could lead back to the same home."
 ],
 "29": [
  "낯선 손님을 위한 표시",
  "솔라는 새로운 자리 하나에 낯선 친구의 모습을 상상해 그렸어요. 나리는 이름을 몰라도 따뜻하게 맞이할 수 있도록 빈칸을 남겼어요.",
  "A Mark for an Unfamiliar Guest",
  "Sola imagined a new friend and drew them in a new place. Nari left a blank so they could welcome someone warmly without knowing their name."
 ],
 "31": [
  "낯선 인사의 온도",
  "처음 보는 친구가 오면 어떤 말을 건넬지 솔라가 생각했어요. 나리는 짧은 안부도 좋은 시작이 될 수 있다고 말했어요.",
  "The Warmth of a Stranger’s Greeting",
  "Sola wondered what to say when meeting a new friend. Nari said a brief hello could be a lovely start."
 ],
 "32": [
  "집을 소개하는 지도",
  "루미는 방문자가 헤매지 않도록 은하계의 길을 간단하게 표시했어요. 솔라는 쉬어 갈 곳마다 작게 웃는 얼굴을 그렸어요.",
  "A Map Introducing Home",
  "Lumi marked simple routes through the galaxy so visitors would not get lost. Sola drew small smiles at the resting places."
 ],
 "33": [
  "함께 쉬는 거리",
  "별들과 나란히 쉴 수 있는 거리를 생각하며 솔라는 빈자리를 살폈어요. 누구에게나 편안한 간격이 있겠지요.",
  "Room to Rest Together",
  "Sola examined empty spaces, thinking about how to rest beside other stars. Everyone has a distance that feels comfortable."
 ],
 "34": [
  "마음을 묻는 자리",
  "나리는 부탁이 있다면 조용히 들어 주자고 했어요. 솔라는 아무 말도 하고 싶지 않은 날도 존중하기로 했어요.",
  "A Place to Ask How You Feel",
  "Nari suggested listening quietly to anyone with a request. Sola decided to respect days when a friend did not want to talk."
 ],
 "35": [
  "손님에게 내어 준 한 칸",
  "나리는 새로 생긴 설치물 자리에 무엇을 두면 좋을지 물었어요. 루미는 태양 관측기의 그림을 펼치고, 더 깊게 가꿀 수 있게 된 장비도 소개했지요. 솔라는 손님이 찾아온다면 함께 빛을 바라볼 수 있는 풍경을 상상했어요. 누군가를 기다리는 자리에는 정해진 이름이 없어도 괜찮았어요.",
  "A Space for a Guest",
  "Nari asked what might suit the new furniture space. Lumi unfolded a drawing of a solar observatory and introduced equipment that could be improved further. Sola imagined sharing the light with a visiting friend. A spot waiting for someone did not need a fixed name."
 ],
 "36": [
  "서로의 다른 취향",
  "솔라가 좋아하는 풍경과 다른 친구가 좋아하는 풍경은 달랐어요. 루미는 그 차이 덕분에 지도가 더 다채로워진다고 했어요.",
  "Our Different Tastes",
  "Sola’s favorite landscape differed from another friend’s. Lumi said those differences made the map more colorful."
 ],
 "37": [
  "안부가 머무는 곳",
  "모아는 밝은 빛 사이에서 작은 안부를 놓치지 않으려 애썼어요. 솔라는 친구마다 잘 지내냐는 말을 마음속으로 건넸어요.",
  "Where Greetings Linger",
  "Moa tried not to miss little greetings among the bright lights. Sola silently wished each friend well."
 ],
 "38": [
  "하루를 기록하는 방법",
  "나리는 특별한 일만 기억하는 것은 아니라고 했어요. 별들은 아무 일 없이 편안했던 날도 한 줄에 남겼어요.",
  "How to Record a Day",
  "Nari said memories need not be special events. The stars wrote a line about days that had passed peacefully, too."
 ],
 "39": [
  "새로운 구름의 사진",
  "루미가 희미한 구름 사진을 펼치며 다음에는 별이 자라는 이야기를 살펴보자고 했어요. 솔라는 사진 곁에 처음 만났던 친구의 이름을 떠올렸어요.",
  "A Picture of a New Cloud",
  "Lumi unfolded a faint cloud photograph and suggested exploring how stars grow next. Beside it, Sola recalled the name of a first friend."
 ],
 "41": [
  "작게 빛나는 시작",
  "별 하나의 처음을 생각하던 솔라는 자신의 오래된 모습을 떠올렸어요. 나리는 작은 모습 역시 소중한 한 시절이라고 했어요.",
  "A Little Shining Beginning",
  "Thinking about how a star begins, Sola remembered being small. Nari said that being little was a precious time, too."
 ],
 "42": [
  "조급하지 않은 마음",
  "솔라는 친구가 언제 자랄지 묻는 대신 곁에 앉았어요. 별마다 달라지는 모습은 기다림 속에서 발견할 수 있었어요.",
  "A Patient Heart",
  "Sola sat beside a friend instead of asking when they would grow. Waiting allowed each star’s changing appearance to be discovered."
 ],
 "43": [
  "기억 속의 첫 표정",
  "나리는 별을 처음 만났을 때 기억나는 표정을 물었어요. 솔라는 대답마다 작은 표시를 남기며 친구들의 이야기를 들었어요.",
  "The First Expression in Memory",
  "Nari asked what expressions they remembered from meeting the stars. Sola made little marks for the answers and listened to their stories."
 ],
 "44": [
  "비워 둔 그림의 끝",
  "루미의 종이에는 아직 색칠하지 않은 곳이 있었어요. 솔라는 앞으로 보여 줄 풍경을 위해 그곳을 남겨 두었어요.",
  "An Unfinished Corner of the Picture",
  "Lumi’s paper still had an uncolored corner. Sola left it for landscapes yet to be seen."
 ],
 "45": [
  "자라는 친구의 속도",
  "루미의 지도에는 멀어진 곳을 가늠할 눈금이 있었어요. 나리는 새 설치물 자리에도 마음에 드는 것을 천천히 골라 놓자고 했지요. 어떤 별은 더 오래 쉬고, 어떤 별은 먼 곳을 궁금해했어요. 눈금은 길을 찾는 표시일 뿐, 서로의 속도를 재촉하는 숫자는 아니었어요.",
  "A Growing Friend’s Pace",
  "Lumi’s map had marks for estimating distance. Nari suggested choosing something they loved for the new furniture spot at their own pace. Some stars wanted to rest longer, and others wondered about distant places. The scale helped find paths; it was not a number to hurry anyone along."
 ],
 "46": [
  "함께 쓴 한 줄",
  "솔라는 혼자 기억한 일과 친구가 기억하는 일이 조금 다를 수 있다고 생각했어요. 두 가지 이야기 모두 남겨 두기로 했어요.",
  "A Line Written Together",
  "Sola thought a friend might remember an event differently. They decided to keep both versions."
 ],
 "47": [
  "오랜 친구의 그림자",
  "나리는 지난날 별들이 남긴 작은 빛의 흔적을 떠올렸어요. 이름을 부르면 그때의 마음이 다시 반짝이는 것 같았어요.",
  "Traces of an Old Friend",
  "Nari remembered the little traces of light stars had left behind. Calling their names made old feelings sparkle again."
 ],
 "48": [
  "새 그림을 그리는 날",
  "루미는 관측 노트의 새 장을 열었어요. 솔라는 오래된 그림을 지우지 않고 옆에 지금의 모습을 그렸어요.",
  "A Day to Draw Something New",
  "Lumi opened a fresh observation notebook page. Rather than erase the old picture, Sola drew the present beside it."
 ],
 "49": [
  "세 개의 점",
  "솔라가 빈 지도에 점 셋을 찍자 루미는 다음 관측에서 그 점들을 함께 살펴보자고 했어요. 별들은 서로 다른 모양을 상상했어요.",
  "Three Dots",
  "Sola put three dots on a blank map, and Lumi suggested looking at them in the next observation. The stars imagined different shapes."
 ],
 "51": [
  "이어지는 선의 여백",
  "루미는 지도 위에 선을 긋기 전에 점들을 천천히 살폈어요. 솔라는 선 사이의 빈 공간에도 이야기가 살아 있다고 느꼈어요.",
  "The Space Between Lines",
  "Lumi examined the dots carefully before drawing lines on the map. Sola felt stories lived in the spaces between them."
 ],
 "52": [
  "내가 보는 하늘",
  "친구들은 같은 사진에서 제각기 다른 모양을 발견했어요. 나리는 어느 그림도 정답으로 정하지 않았어요.",
  "The Sky I See",
  "Friends found different shapes in the same photograph. Nari did not choose any one drawing as correct."
 ],
 "53": [
  "별들의 이름표",
  "솔라는 점 옆에 이름을 적으며 멀리 있는 친구의 이름도 잊지 않으려 했어요. 루미는 지도와 실제 하늘을 함께 살펴보기로 했어요.",
  "Name Tags for the Stars",
  "Sola wrote names beside dots so distant friends would not be forgotten. Lumi planned to look at the map and the real sky together."
 ],
 "54": [
  "기억이 만나는 방향",
  "두 별의 기억이 한 장의 종이 위에서 만났어요. 별들은 서로의 이야기를 읽고 자신만의 표시를 더했어요.",
  "Where Memories Meet",
  "Two stars’ memories met on one sheet of paper. They read each other’s stories and added their own marks."
 ],
 "55": [
  "종이 위의 별무늬",
  "루미는 별들이 그린 점들을 종이 위에서 이어 보자고 했어요. 실제 하늘과 우리가 상상한 그림은 서로 다른 기록이니까요. 나리는 새 설치물 자리도 좋아하는 모습으로 꾸밀 수 있다고 말했지요. 솔라는 완성되지 않은 그림 옆에 다음 관측을 위한 여백을 남겼어요.",
  "Star Patterns on Paper",
  "Lumi suggested connecting the dots drawn by the stars. The actual sky and their imagined pictures were different records. Nari said they could decorate the new furniture spot however they liked. Sola left a margin for the next observation beside the unfinished drawing."
 ],
 "56": [
  "멀리서 바라보는 풍경",
  "솔라는 한곳에서 보이던 그림을 조금 떨어진 자리에서 다시 상상했어요. 익숙했던 점들이 새롭게 느껴졌어요.",
  "A Landscape Seen from Afar",
  "Sola imagined the familiar picture from a slightly more distant place. The familiar dots felt new."
 ],
 "57": [
  "나란히 놓인 두 장",
  "루미는 관측 사진과 별들이 그린 상상 그림을 나란히 놓았어요. 서로 다른 기록이 어울리는 모습이 재미있었어요.",
  "Two Pages Side by Side",
  "Lumi placed an observation photo beside a picture from the stars’ imagination. It was delightful to see different records together."
 ],
 "58": [
  "하늘을 읽는 작은 습관",
  "별들은 지도 한쪽을 보다가 잠깐 눈을 감고 기억해 봤어요. 루미는 다음에 다시 보며 비교할 수 있도록 날짜를 남겼어요.",
  "A Little Habit of Reading the Sky",
  "The stars looked at a corner of the map and closed their eyes to remember. Lumi dated it so they could compare it next time."
 ],
 "59": [
  "늦게 도착할 기록",
  "솔라는 아직 읽지 않은 편지를 위해 노트 한 장을 비웠어요. 루미는 다음 장에서 빛과 시간 이야기를 들려주겠다고 했어요.",
  "A Record Yet to Arrive",
  "Sola left a notebook page for an unread letter. Lumi promised a story about light and time on the next page."
 ],
 "61": [
  "오래 기다린 편지",
  "나리가 늦게 펼친 기록을 읽자 솔라가 조용히 귀를 기울였어요. 도착한 순서가 달라도 소중한 기억에는 변함이 없었어요.",
  "A Long-Awaited Letter",
  "When Nari read a record opened late, Sola listened quietly. Arriving in a different order did not change the worth of a memory."
 ],
 "62": [
  "지난날의 빛",
  "루미가 오래된 관측 노트를 다시 펼쳤어요. 별들은 그날 자신이 어떤 마음으로 하늘을 바라봤는지 떠올렸어요.",
  "Light from Days Gone By",
  "Lumi reopened an old observation notebook. The stars recalled how they had felt looking at the sky that day."
 ],
 "63": [
  "처음과 지금 사이",
  "솔라는 처음 그렸던 지도와 지금의 지도를 나란히 놓았어요. 둘 사이에 생긴 많은 빈칸마다 이야기가 채워졌지요.",
  "Between Then and Now",
  "Sola placed the first map beside today’s map. The many blanks between them had filled with stories."
 ],
 "64": [
  "읽고 남긴 책갈피",
  "나리는 다시 읽고 싶은 페이지마다 조그만 표시를 달았어요. 솔라는 아직 만나지 못한 이야기도 기다리기로 했어요.",
  "A Bookmark Left Behind",
  "Nari marked each page worth rereading. Sola decided to wait for the stories they had yet to meet."
 ],
 "65": [
  "종이 사이의 새 자리",
  "루미가 지난 관측 노트와 새로 쓸 종이를 나란히 펼쳤어요. 나리는 넓어진 설치물 자리도 아직 무엇을 놓을지 정하지 않아도 좋다고 했지요. 솔라는 오래된 문장을 다시 읽다가 예전과 조금 다른 마음을 발견했어요. 새로운 기억이 찾아올 여백을 한 장 남겨 두었어요.",
  "A New Place Between Pages",
  "Lumi laid old observation notes beside fresh paper. Nari said there was no hurry to fill the expanded furniture space. Rereading an old sentence, Sola found a feeling a little different from before. They left a page for new memories."
 ],
 "66": [
  "소리 없는 응원",
  "별들이 조용히 쉴 때 솔라는 커다란 말을 전하는 대신 곁을 지켰어요. 나리는 작은 응원도 오래 기억될 수 있다고 했어요.",
  "Silent Encouragement",
  "While the stars rested, Sola stayed nearby instead of making a big speech. Nari said small encouragement could linger for a long time."
 ],
 "67": [
  "달라진 이름의 자리에",
  "루미는 지금의 이름과 예전의 기억을 따로 표시해 두었어요. 솔라는 달라진 모습도 처음의 모습을 지우지 않는다는 생각을 했어요.",
  "Beside a Changed Name",
  "Lumi marked the present name and old memories separately. Sola thought a changed appearance did not erase the first one."
 ],
 "68": [
  "먼 곳에서 돌아온 마음",
  "솔라는 멀리 가는 길을 생각하며 익숙한 자리를 바라봤어요. 나리는 돌아온 친구가 원하는 만큼 쉴 수 있게 기다리자고 했어요.",
  "A Heart Returning from Afar",
  "Thinking of a distant journey, Sola looked at a familiar spot. Nari suggested letting returning friends rest as long as they wished."
 ],
 "69": [
  "종이를 뒤집기 전에",
  "루미가 달 그림이 있는 종이를 조심스럽게 뒤집을 준비를 했어요. 솔라는 아직 보지 않은 풍경에도 아침이 있다면 어떤 모습일지 궁금했어요.",
  "Before Turning the Paper Over",
  "Lumi prepared to turn over a sheet with a picture of the Moon. Sola wondered what morning might look like in a landscape they had not seen."
 ],
 "71": [
  "다른 쪽의 풍경",
  "솔라는 달 그림의 뒷면을 상상하며 그림을 완성해 갔어요. 루미는 보이지 않던 곳에 대해 궁금해하는 마음을 기록했어요.",
  "The Landscape on the Other Side",
  "Sola imagined the other side of the Moon drawing as they finished the picture. Lumi recorded their curiosity about unseen places."
 ],
 "72": [
  "떠나기 전의 인사",
  "별들은 출발을 준비하는 마음과 기다리는 마음이 다를 수 있음을 이야기했어요. 나리는 어느 쪽에도 편안한 자리를 남겨 두었어요.",
  "A Greeting Before Departure",
  "The stars discussed how preparing to leave might feel different from waiting. Nari left comfortable places for both."
 ],
 "73": [
  "지도의 빈 여백",
  "루미가 아직 관측하지 않은 부분에 선을 긋지 않았어요. 솔라는 모르는 것이 있다는 사실을 기쁘게 받아들였어요.",
  "The Blank Margin of the Map",
  "Lumi did not draw lines where they had not observed. Sola welcomed the fact there was still something to learn."
 ],
 "74": [
  "길을 고르는 저녁",
  "솔라는 작은 지도를 여러 번 접었다 펼쳤어요. 어떤 길이든 준비하고 돌아오는 마음을 잊지 않기로 했어요.",
  "An Evening Choosing a Path",
  "Sola folded and unfolded the little map several times. Whatever path they chose, they would remember to prepare and return home."
 ],
 "75": [
  "멀리 있어도 이어지는 곳",
  "루미는 먼 길을 떠올리며 지도에 귀환의 표시를 남겼어요. 나리는 새 설치물 자리를 여행의 기념으로 꾸미거나 조용하게 비워 두어도 좋다고 했지요. 솔라는 떠나는 친구와 머무르는 친구의 선택이 모두 소중하다고 생각했어요. 서로 다른 길도 같은 집과 이어질 수 있었어요.",
  "Connected Even from Far Away",
  "Thinking of distant routes, Lumi marked the way home. Nari said the new furniture space could hold a travel keepsake or remain quietly empty. Sola valued the choices of travelers and those who stayed. Different paths could still lead to one home."
 ],
 "76": [
  "창가에서 바라본 길",
  "솔라는 떠나지 않는 날에도 먼 풍경을 상상했어요. 루미는 사진 속에서 궁금한 것을 찾아 적어 보자고 했어요.",
  "A Path Seen from the Window",
  "Even on days they stayed home, Sola imagined distant places. Lumi suggested noting things in the pictures that sparked curiosity."
 ],
 "77": [
  "작은 쉼의 의미",
  "나리는 긴 이야기를 읽고 쉬어도 좋다고 했어요. 별들은 조용히 머물다가 다시 궁금한 것을 발견했어요.",
  "The Meaning of a Little Rest",
  "Nari said it was fine to rest after reading a long story. The stars stayed quietly for a while and discovered new questions."
 ],
 "78": [
  "돌아올 이름을 적는 밤",
  "솔라가 빈 종이에 아직 오지 않은 친구들을 떠올렸어요. 이름을 모르는 곳은 그대로 남겨 두어도 충분했어요.",
  "Writing the Names of Returning Friends",
  "Sola imagined friends who had not arrived while looking at blank paper. There was no need to fill in names they did not yet know."
 ],
 "79": [
  "안부를 담을 종이",
  "루미는 작은 엽서 그림을 펼치고 다음 장의 이야기를 예고했어요. 솔라는 멀리 있어도 전하고 싶은 인사를 생각했어요.",
  "Paper for a Greeting",
  "Lumi unfolded a postcard picture and hinted at the next page. Sola thought of a greeting to send even from far away."
 ],
 "81": [
  "받는 이가 없는 편지",
  "솔라는 언젠가 읽어 줄 친구를 생각하며 짧은 안부를 적었어요. 나리는 아직 받을 사람이 정해지지 않아도 마음은 간직할 수 있다고 했어요.",
  "A Letter Without an Addressee",
  "Sola wrote a short greeting for a friend who might read it someday. Nari said a feeling could be treasured even before its recipient was known."
 ],
 "82": [
  "여백에 남긴 인사",
  "루미의 노트 끝에는 조금 비어 있는 곳이 있었어요. 솔라는 모두가 각자의 말을 더할 수 있게 그곳을 남겼어요.",
  "A Greeting in the Margin",
  "There was a little blank at the end of Lumi’s notebook. Sola left it so everyone could add their own words."
 ],
 "83": [
  "다시 읽는 편지",
  "나리가 오래된 엽서를 펼치자 솔라는 자신이 예전에 했던 말을 떠올렸어요. 같은 문장이 새삼 다정하게 느껴졌어요.",
  "A Letter Read Again",
  "Nari unfolded an old postcard, and Sola recalled words they had once said. The same sentence felt newly tender."
 ],
 "84": [
  "서로 다른 목소리",
  "루미는 길이가 제각각인 안부를 읽었어요. 곁에서 모아는 별들이 모아 둔 골드의 작은 반짝임을 살폈지요. 짧은 인사도 긴 이야기만큼 마음을 따뜻하게 했어요.",
  "Different Voices",
  "Lumi read greetings of many lengths. Nearby, Moa watched the glints of gold the stars had gathered. A brief hello warmed the heart as much as a long story."
 ],
 "85": [
  "간직하고 싶은 안부",
  "루미는 여행에서 만나는 엽서와 그날의 짧은 생활 기록을 서로 다른 기억으로 살폈어요. 솔라는 쌓인 기록 사이에서 꼭 다시 읽고 싶은 안부를 떠올렸지요. 모든 순간을 같은 종이에 적을 수는 없지만, 그때 전해진 마음까지 사라지는 것은 아니었어요. 나리는 남기고 싶은 기억을 천천히 펼쳐 보자고 했어요.",
  "A Greeting Worth Keeping",
  "Lumi treated travel postcards and short daily records as different kinds of memories. Sola thought of greetings worth reading again among the collected records. Not every moment could fit on the same paper, but the feelings shared then would not disappear. Nari suggested slowly revisiting memories worth keeping."
 ],
 "86": [
  "조용히 전하는 마음",
  "솔라는 친구에게 많은 말을 하지 않고 잠깐 곁에 앉았어요. 그 조용한 시간도 나리에게는 하나의 다정한 기억이었어요.",
  "Quietly Sharing a Feeling",
  "Sola sat beside a friend for a while without saying much. To Nari, that quiet time was another gentle memory."
 ],
 "87": [
  "여러 곳에서 온 이야기",
  "루미가 서로 다른 풍경 그림을 펴자 별들은 각자 떠올리는 기억을 말했어요. 지도는 하나였지만 이야기의 방향은 여럿이었어요.",
  "Stories from Many Places",
  "Lumi spread pictures of different landscapes, and the stars shared their memories. There was one map but many directions for stories."
 ],
 "88": [
  "오래된 종이의 새 자리",
  "루미는 오래된 안부를 다시 읽고 새 종이를 펼쳤어요. 솔라는 흘려보내는 순간도, 다시 떠올리고 싶은 기억도 모두 이곳의 시간이었음을 느꼈어요.",
  "A New Place for Old Paper",
  "Lumi reread old greetings and unfolded fresh paper. Sola felt that passing moments and memories worth revisiting were all part of their time here."
 ],
 "89": [
  "커다란 지도 한쪽",
  "루미가 더 넓은 하늘을 담은 지도를 들고 왔어요. 솔라는 그곳 안에 우리가 머무는 자리도 표시할 수 있을지 궁금했어요.",
  "A Corner of a Big Map",
  "Lumi brought a map of a wider sky. Sola wondered whether they could mark their own little place on it."
 ],
 "91": [
  "나만의 작은 지도",
  "루미는 실제 하늘의 별자리와 우리가 만들 수 있는 작은 별자리를 서로 다른 지도에 표시했어요. 솔라는 어느 점을 이어 볼지 상상하며 자신이 좋아하는 모양을 골라 보고 싶어졌어요.",
  "My Own Little Map",
  "Lumi marked real constellations and the little constellations they could create on separate maps. Sola imagined which dots to connect and wanted to choose a favorite shape."
 ],
 "92": [
  "잇고 싶은 이름",
  "나리는 어떤 친구의 이야기를 기억하고 싶은지 물었어요. 솔라는 새로 발견한 친구뿐 아니라 오래전에 함께한 친구도 떠올렸어요.",
  "Names to Connect",
  "Nari asked which friends’ stories they wished to remember. Sola recalled old companions as well as newly discovered friends."
 ],
 "93": [
  "고요하게 빛나는 여백",
  "별들은 지도에서 아무 표시가 없는 부분을 바라봤어요. 아직 쓰지 않은 페이지가 있다는 것이 반갑게 느껴졌어요.",
  "A Quietly Shining Blank",
  "The stars looked at an unmarked part of the map. It was comforting that unwritten pages remained."
 ],
 "94": [
  "우리가 고른 풍경",
  "솔라는 지금의 은하계에서 좋아하는 곳들을 하나씩 생각했어요. 루미는 그 풍경을 기록하면 나중에 다시 볼 수 있다고 했어요.",
  "The Landscape We Chose",
  "Sola recalled favorite places in the galaxy one by one. Lumi said recording those views would let them see them again later."
 ],
 "95": [
  "돌아오는 곳의 이름",
  "루미는 첫 지도를 지금의 지도 옆에 펼쳤어요. 솔라는 함께 지낸 친구들과 언젠가 다시 만날 친구의 이름을 떠올렸지요. 곁에 있는 별도, 먼 곳에 있거나 쉬고 있는 별도 각자의 길을 걸을 수 있었어요. 집은 얼마나 넓은지보다 어떤 마음으로 돌아오는지로 기억되는 곳이었어요.",
  "The Name of the Place We Return To",
  "Lumi unfolded the first map beside the current one. Sola recalled friends they had lived with and those they might meet again. Stars nearby, far away, or resting could each follow their own paths. Home was remembered not by its size but by the feelings with which they returned."
 ],
 "96": [
  "남겨 두는 한 장",
  "별들이 지난 이야기를 돌아보는 동안 솔라는 아직 쓰지 않은 종이를 펼쳤어요. 이야기가 쌓여도 앞으로 남길 자리는 필요했어요.",
  "One Page Left Blank",
  "While the stars recalled earlier stories, Sola opened unwritten paper. Even as stories accumulated, they needed room for more."
 ],
 "97": [
  "마지막을 기다리는 마음",
  "루미는 완성에 가까운 지도를 천천히 살폈어요. 나리는 서두르지 않아도 여기까지 걸어온 모든 순간이 소중하다고 말했어요.",
  "Waiting for the Last Page",
  "Lumi slowly looked over the nearly finished map. Nari said every moment of the journey mattered, even without rushing."
 ],
 "98": [
  "처음 켜진 작은 점",
  "솔라는 가장 처음 바라보았던 작은 동그라미를 떠올렸어요. 많은 기억 사이에서도 그 점은 자신에게 여전히 선명했어요.",
  "The First Little Dot",
  "Sola remembered the first little circle they had seen. Amid many memories, that dot was still vivid."
 ],
 "99": [
  "마지막 장 앞의 빈칸",
  "루미가 마지막 장의 앞쪽을 조심스럽게 펼쳤어요. 솔라는 앞으로 만날 이야기를 위한 빈칸까지 함께 지켜 두었어요.",
  "The Blank Before the Last Page",
  "Lumi carefully opened the page before the last. Sola kept the blank for stories still to come."
 ]
};
export function galaxyStory(n){
 if(!Number.isInteger(n)||n<1||n>100)return null;
 const room=ROOMS[n-1],chapter=ROOM_CHAPTERS.find(c=>c.level===n);
 if(chapter)return {level:n,kind:'main',title:chapter.title,body:chapter.body,chapter,room};
 if(n===1)return {level:n,kind:'prologue',title:room.storyTitle,body:room.story,room};
 const [title,body,enTitle,enBody]=records[n];
 return {level:n,kind:n%10===5?'special':'record',title,body,enTitle,enBody,room};
}
export const galaxyStoryRead=(s,n)=>(n%10===0?s.roomGrowth.read:s.roomGrowth.storyRead||[]).includes(n);
export function readGalaxyStory(s,n){
 if(!galaxyStory(n)||n>s.roomLevel)return false;
 if(n%10===0)return readRoomChapter(s,n);
 const reads=s.roomGrowth.storyRead??=[];
 if(!reads.includes(n))reads.push(n);
 return true;
}
export function galaxyStoryProgress(s){
 const unlocked=Array.from({length:s.roomLevel},(_,i)=>i+1);
 const unread=unlocked.filter(n=>!galaxyStoryRead(s,n));
 return {unlocked:s.roomLevel,read:s.roomLevel-unread.length,unread:unread.length,firstUnread:unread[0]||null};
}
export function galaxyStoryGroups(s){
 return Array.from({length:Math.ceil(s.roomLevel/10)},(_,i)=>{
  const lo=i*10+1,hi=Math.min(lo+9,s.roomLevel);
  const levels=Array.from({length:hi-lo+1},(_,j)=>lo+j);
  return {lo,hi,levels,read:levels.filter(n=>galaxyStoryRead(s,n)).length};
 });
}
