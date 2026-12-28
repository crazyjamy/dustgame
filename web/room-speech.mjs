// Per-tab memory only. A blocked storage API must never prevent play.
export function speechMemory(store,key){
 let seen=new Set();
 try{
  const saved=JSON.parse(store().getItem(key));
  if(Array.isArray(saved))seen=new Set(saved.filter(x=>typeof x==='string'));
 }catch{}
 function take(token){
  if(seen.has(token))return false;
  seen.add(token);
  try{store().setItem(key,JSON.stringify([...seen]))}catch{}
  return true
 }
 return {
  enter:()=>take('entry'),
  line:(d,text)=>text&&take(JSON.stringify([d.uid,d.id,text]))?text:''
 }
}

const greetings={
 spin:['반가워, 빙글!','A twirl for you!'],
 hop:['폴짝! 어서 와.','Hop! Hi there.'],
 sway:['살랑살랑, 안녕!','A little wave for you!'],
 nod:['응, 왔구나.','There you are.'],
 peek:['앗, 눈이 마주쳤어!','Oh, I see you!'],
 stretch:['기지개 쭉, 안녕!','A big stretch and a hello!']
};
export function greetingLine(kind,t){return t(...(greetings[kind]||greetings.sway))}
