// Original expressions, on the existing face coordinate system.
const e=(x,y,rx,ry)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="currentColor"/>`;
const line=(d,w=2.2)=>`<path d="${d}" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" fill="none"/>`;
const both=(fn)=>fn(41)+fn(59);
const blush='<g fill="#d88b99" opacity=".55"><ellipse cx="33" cy="55" rx="3.3" ry="1.7"/><ellipse cx="67" cy="55" rx="3.3" ry="1.7"/></g>';
const open=(x,y=48,rx=2.5,ry=3.6)=>e(x,y,rx,ry);
const smile=(x,depth=3)=>line(`M${x-3} 49 Q${x} ${49-depth} ${x+3} 49`);
const rest=x=>line(`M${x-3} 47.7 Q${x} 50.8 ${x+3} 47.7`);
const small=line('M47 58 Q50 61 53 58',2.2),happy=line('M45 57 Q50 63 55 57',2.6);
const profiles={
 look: [open(43)+open(61),small],
 soft:[both(x=>open(x,48,2.5,2.6)),small],
 softSmile:[both(x=>smile(x)),small],
 drowsy:[both(x=>line(`M${x-3} 48 Q${x} 49 ${x+3} 48`)+e(x,49,2,1.4)),small],
 rest:[both(rest),small],
 avert:[open(39,49,2.2,3.3)+open(57,49,2.2,3.3),small],
 shy:[open(41,49,2.1,2.6)+smile(59)+blush,small],
 bright:[both(x=>open(x,47,2.9,3.9)),happy],
 joy:[both(x=>smile(x,5.8)),'<path d="M45 57 Q50 59 55 57 Q54 64 50 64 Q46 64 45 57" fill="currentColor"/>'],
 wonder:[both(x=>open(x,47,3.3,4.4))+'<g fill="#fff" opacity=".85"><circle cx="40" cy="45.5" r=".9"/><circle cx="58" cy="45.5" r=".9"/></g>',e(50,59,2.1,2.5)],
 wink:[open(41)+smile(59),happy]
};
export const expressionProfiles=Object.freeze({
 '조용한 관찰자':['soft','softSmile'],
 '느긋한 꿈꾸미':['drowsy','rest'],
 '수줍은 다정함':['avert','shy'],
 '장난꾸러기':['bright','joy'],
 '호기심 수집가':['look','wonder']
});
export function expressionPair(id,mood){
 return id==='soot'?['bright','wink']:id==='violet'?['drowsy','rest']:expressionProfiles[mood];
}
export function giftExpressionArt(name,rank=5){
 if(!Object.hasOwn(profiles,name))throw Error('unknown gift expression');
 return profiles[name][0]+(rank===1?'':profiles[name][1]);
}
export function giftExpressionAt(plan,ms){
 if(plan.duration===0)return {phase:'static',face:plan.face};
 const [a,b,c]=plan.boundaries;
 if(ms>=plan.duration)return {phase:'idle',face:null};
 if(ms<a)return {phase:'notice',face:'look'};
 if(ms<b)return {phase:'change',face:plan.normalFace};
 if(ms<c)return {phase:'hold',face:plan.face};
 return {phase:'return',face:ms<c+(plan.duration-c)*.55?plan.normalFace:null};
}
