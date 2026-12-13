import{DUSTS}from'./dust-data.mjs?v=public-511-1-nari-empty-20261213';
const VOICES={
 crumb:{bookshelf:'잎사귀 위를 번갈아 꾹꾹 눌러봤어요. 바스락 소리는 러그와 달랐지만, 내가 쉬어간 작은 동그라미가 남았어요. 집에 가면 내 자리 옆도 조금 눌러놓을게요.',window:'햇살이 닿은 창틀을 살짝 눌렀어요. 폭신하지 않아도 따뜻한 자리가 될 수 있네요. 우리 러그에도 이 온기를 데려가고 싶어요.',moonpath:'달구름을 두 번 꾹 누르자 작은 별이 튀어나왔어요. 구름에 남은 발자국을 세며 돌아왔어요. 꿈이 아니라는 걸 기억하려고요.'},
 soot:{bookshelf:'동그란 잎을 타고 데굴 굴렀어요. 마지막에 잎맥 턱에 걸려 멈췄는데, 숲이 나를 위해 작은 쿠션을 놓아준 것 같았어요.',window:'햇살 줄을 출발선 삼아 한 바퀴 굴렀어요. 창틀 끝에서는 멈췄어요. 집의 쿠션까지 한 바퀴를 남겨두고 싶었거든요.',moonpath:'별을 따라 굴러봤더니 위아래가 자꾸 바뀌었어요. 어지러워 잠깐 쉬는데 달이 나를 보고 윙크했어요. 이번 판은 달의 승리예요.'},
 pink:{bookshelf:'잎 뒤에서 작은 벌레를 빼꼼 봤어요. 그 친구도 나를 보고 숨었어요. 한참 뒤에 둘이 동시에 고개를 내밀어서, 말 대신 함께 웃었어요.',window:'유리에 비친 내 얼굴에게 인사를 연습했어요. 손으로 가리면 안 보일 줄 알았는데, 볼의 분홍빛은 그대로 남더라고요. 다음에는 먼저 인사할래요.',moonpath:'달 뒤에 숨으면 아무도 못 볼 줄 알았어요. 별 하나가 조용히 옆을 비켜주었어요. 숨을 곳이 아니라 함께 앉을 자리를 만들어준 거예요.'},
 puff:{bookshelf:'잎사귀가 흔들리는 박자에 맞춰 활짝 펴졌어요. 숲에는 종이 없는데도 합주가 되네요. 돌아와 바람 종에게 오늘 배운 박자를 알려줄래요.',window:'바람이 창틀을 두드릴 때마다 꽃잎을 활짝 폈어요. 빨랐다 느렸다, 악보는 없었어요. 내 몸이 오늘의 작은 악기가 됐어요.',moonpath:'소리가 없는 밤길에서 춤을 췄어요. 내가 활짝 펼쳐질 때마다 별이 한 번 반짝였어요. 오늘은 눈으로 듣는 합주를 했어요.'},
 violet:{bookshelf:'잎 그늘에 길게 누워 한숨 돌렸어요. 눈을 감으니 햇살이 잎을 통과하는 소리가 들리는 것 같았어요. 조금 졸았지만, 집으로 가는 길은 잊지 않았어요.',window:'따뜻한 유리 곁에서 몸을 길게 늘였어요. 딱 세 번만 숨 쉬고 일어나려 했는데, 구름이 한 칸 움직일 때까지 꿈을 꿨네요.',moonpath:'달빛이 너무 밝아 작은 별을 눈가리개 삼았어요. 잠결에 우리 조명의 빛을 알아봤어요. 멀리 나와도 돌아갈 온도는 기억할 수 있어요.'}
};
function profilePostscript(star) {
 return `\n\n이 길에서 떠올린 나의 시작\n${star.story}\n\n“${star.quote}”`;
}

export function personalPostcard(id, route, base) {
 return VOICES[id]?.[route] || base + profilePostscript(DUSTS.find(star => star.id === id));
}

// Match the complete authored insert so older or edited letters keep their own wording.
export function postcardPassages(star, text) {
 const postscript = profilePostscript(star);
 const start = text.indexOf(postscript);
 if (start <= 0) return {body: text};
 const tail = text.slice(start + postscript.length);
 if (tail && !tail.startsWith(' 돌아오면 ')) return {body: text};
 return {body: text.slice(0, start) + tail, about: {story: star.story, quote: star.quote}};
}
