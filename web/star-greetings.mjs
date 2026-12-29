import {DUSTS} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {personality} from './dust-life.mjs?v=galaxy-stories-100-20261213';

// T-11: every star keeps one greeting. It never changes stats or rewards.
export const GREETINGS={
 spin:['빙글','Twirl'],hop:['폴짝','Hop'],sway:['살랑','Sway'],
 nod:['끄덕','Nod'],peek:['기웃','Peek'],stretch:['쭈욱','Stretch']
};
const ids=Object.keys(GREETINGS),known=id=>Object.hasOwn(GREETINGS,id);

// The first star of a species keeps the greeting its species always had.
export function speciesGreeting(id){
 const place=personality(id).favorite.id;
 if(['rug','musicbox','windchime'].includes(place))return 'spin';
 return ['lamp','basket','hourglass'].includes(place)?'hop':'sway';
}
export const greetingOf=star=>known(star.greeting)?star.greeting:speciesGreeting(star.id);

// Prefer a greeting no star of this species uses. The number decides between
// equals, so a merged-away greeting does not always come straight back.
export function chooseGreeting(family,star){
 if(!family.length)return speciesGreeting(star.id);
 const used=family.map(greetingOf),count=id=>used.filter(x=>x===id).length;
 const least=Math.min(...ids.map(count)),free=ids.filter(id=>count(id)===least);
 return free[star.uid%free.length];
}
// Departed stars can come back, so their greetings stay taken.
const everyStar=s=>[...s.dusts,...Object.values(s.departedStars||{}).map(e=>e.star)];
export function giveGreeting(s,star){
 star.greeting=chooseGreeting(everyStar(s).filter(d=>d.id===star.id&&d.uid!==star.uid),star);
}

export const validName=name=>typeof name==='string'&&Array.from(name).length<=12&&!/[\u0000-\u001f\u007f<>]/u.test(name);
function validMeeting(s,star){
 const m=star.metBy;
 return !!m&&typeof m==='object'&&Number.isSafeInteger(m.uid)&&m.uid>0&&m.uid<s.nextUid&&m.uid!==star.uid&&
  DUSTS.some(d=>d.id===m.id)&&validName(m.nickname);
}
// Older saves get greetings in birth order. A missing first visitor stays missing.
export function initGreetings(s){
 const families=new Map();
 for(const star of everyStar(s).sort((a,b)=>a.uid-b.uid)){
  if(!families.has(star.id))families.set(star.id,[]);
  families.get(star.id).push(star);
  if(star.metBy!==undefined&&!validMeeting(s,star))delete star.metBy;
 }
 for(const stars of families.values()){
  const settled=stars.filter(d=>known(d.greeting));
  for(const star of stars){
   if(known(star.greeting))continue;
   star.greeting=chooseGreeting(settled,star);
   settled.push(star);
  }
 }
 return s;
}

// The nearest neighbour answers first, so that star is the one to remember.
export function rememberWelcome(star,visitor){
 if(!visitor||star.metBy||visitor.uid===star.uid)return false;
 star.metBy={uid:visitor.uid,id:visitor.id,nickname:visitor.nickname||''};
 return true;
}
// Follow a later rename. After a merge or farewell, the saved name remains.
export function firstVisitor(s,star){
 const m=star?.metBy;
 if(!m)return null;
 const now=everyStar(s).find(d=>d.uid===m.uid&&d.id===m.id);
 return {uid:m.uid,id:m.id,nickname:now?now.nickname||'':m.nickname};
}

// One line per star: the greeting it does, then who greeted it first if known.
export function visitorName(first,t,copy){
 const species=copy(DUSTS.find(d=>d.id===first.id).name);
 return first.nickname?t(species+' ‘'+first.nickname+'’',first.nickname+' the '+species):species+' #'+first.uid;
}
export function greetingMemory(s,star,t,copy){
 const [ko,en]=GREETINGS[greetingOf(star)],first=firstVisitor(s,star);
 return {greeting:t('‘'+ko+'’ 인사',en+' greeting'),
  met:first?t('처음 반겨 준 별 '+visitorName(first,t,copy),'First greeted by '+visitorName(first,t,copy)):''};
}

const low='50% 85%',rest={translate:'0 0',rotate:'0deg',scale:'1 1',transformOrigin:low};
const pose=(offset,change)=>({...rest,...change,offset});
const frames={
 spin:[{...rest,transformOrigin:'50% 50%'},{...rest,rotate:'360deg',transformOrigin:'50% 50%'}],
 hop:[rest,pose(.2,{translate:'0 3%',scale:'1.1 .88'}),pose(.52,{translate:'0 -34%',scale:'.96 1.06'}),pose(.84,{translate:'0 2%',scale:'1.08 .9'}),rest],
 sway:[rest,pose(.22,{rotate:'-20deg'}),pose(.5,{rotate:'18deg'}),pose(.76,{rotate:'-12deg'}),rest],
 nod:[rest,pose(.25,{translate:'0 12%',scale:'1.05 .86'}),pose(.5,{}),pose(.75,{translate:'0 12%',scale:'1.05 .86'}),rest],
 peek:[rest,pose(.3,{translate:'24% -2%',rotate:'20deg'}),pose(.7,{translate:'24% -2%',rotate:'20deg'}),rest],
 stretch:[rest,pose(.25,{scale:'1.16 .8'}),pose(.55,{scale:'.82 1.24'}),pose(.72,{scale:'.82 1.24'}),rest]
};
export const greetingFrames=star=>frames[greetingOf(star)];
