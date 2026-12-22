// Design wiki nursery.js × profiles.js. Eye, spacing family, expression, light, reflection.
const traits={
 crumb:[0,0,'content','확산','#f3d447'],
 soot:[1,0,'wink','윤곽','#43494b'],
 pink:[2,0,'blush','맥동','#ef83bd'],
 puff:[3,0,'joy','확산','#fff1db'],
 violet:[4,0,'sleep','맥동','#eddfff'],
 star:[5,0,'wink','반짝임','#fff7c4'],
 milk:[4,1,'sleep','집중','#fffaea'],
 toast:[3,2,'joy','맥동','#ffeda8'],
 sprout:[7,3,'joy','집중','#fffdb7'],
 moss:[6,0,'content','윤곽','#dafab4'],
 cloud:[6,2,'content','확산','#fffbeb'],
 peach:[3,4,'joy','맥동','#fff4c9'],
 mint:[5,1,'wink','반짝임','#a0d4c4'],
 coral:[3,1,'joy','맥동','#ffe9a2'],
 clover:[5,3,'wink','반짝임','#f5ffca'],
 snow:[9,4,'blush','윤곽','#edffff'],
 dew:[7,1,'joy','집중','#9dcbdc'],
 tangerine:[5,4,'joy','확산','#fff1a2'],
 night:[4,2,'sleep','물결','#73758e'],
 opal:[1,3,'wink','반짝임','#fff4fc'],
 linen:[0,1,'content','윤곽','#fff2cd'],
 cookie:[1,2,'wink','물결','#fff2be'],
 puddle:[6,4,'joy','물결','#d4ffff'],
 breeze:[6,3,'joy','물결','#fcffbc'],
 honey:[0,2,'content','집중','#fff6b8'],
 ash:[8,1,'content','맥동','#d1eeff'],
 bubble:[7,0,'joy','확산','#e8ffdb'],
 petal:[2,2,'blush','확산','#fff0e5'],
 sesame:[8,0,'wink','반짝임','#f3ddc4'],
 cocoa:[4,4,'content','집중','#fff3df'],
 lemon:[7,4,'joy','확산','#ffffc3'],
 lavender:[9,1,'joy','물결','#f9dbff'],
 seafoam:[5,2,'wink','물결','#e5fff5'],
 chestnut:[8,2,'content','윤곽','#ffe6b0'],
 lily:[2,1,'blush','집중','#fffdee'],
 butterfly:[2,3,'blush','맥동','#ffd5ed'],
 sugar:[9,0,'content','윤곽','#ffffff'],
 mushroom:[1,4,'wink','맥동','#ffe8ba'],
 aurora:[8,4,'joy','물결','#eedaff'],
 comet:[1,1,'wink','집중','#dffffc'],
 lullaby:[4,3,'sleep','맥동','#bdefff'],
 ripple:[6,1,'content','물결','#eefff3'],
 flame:[3,3,'joy','확산','#fff2a2'],
 pearl:[0,3,'content','반짝임','#fff4e8'],
 dandelion:[7,2,'joy','반짝임','#fffddd'],
 mist:[2,4,'blush','윤곽','#9ce7df'],
 ribbon:[0,4,'content','물결','#ffeac9'],
 acorn:[8,3,'wink','집중','#ffe1a5'],
 echo:[9,2,'blush','맥동','#dbfdff'],
 rainbow:[9,3,'joy','반짝임','#fff7c9'],
};
const eyeShapes=[[8,3.3,4.5],[8.6,3.3,6.4],[10.4,2.6,3.4],[9,4,4.1],[8.8,4.1,2],
 [7.2,2.8,5],[10,4,2.9],[9.2,3.2,5.9],[6.6,2.7,2.7],[10.1,2.4,5.4]];
export const growthProfiles=Object.fromEntries(Object.entries(traits).map(([id,[index,form,style,type,light]])=>{
 const [distance,w,h]=eyeShapes[index];
 const gap=distance*[1.02,.94,1.07,.93,1][form];
 const young={gap,rx:w*.86,ry:h*.86};
 const bias={joy:.32,wink:.21,blush:-.12,content:0,sleep:-.36}[style];
 return [id,{young,style,type,light,bias,gap:9+(gap-9)*.6,eye:[.68+w*.1,.65+h*.09],
  mouth:.7+w*.075,ink:id==='mist'?'#fffaff':'#30233e'}];
}));
export function roomBud(id,rank,extra,gradient){
 if(rank>2||!extra.includes('room-young')||!Object.hasOwn(growthProfiles,id))return;
 const {young,light}=growthProfiles[id];
 const key=gradient+'-bud';
 return {young,glow:rank===2?`<defs><radialGradient id="${key}"><stop stop-color="${light}" stop-opacity=".4"/><stop offset="1" stop-color="${light}" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="20" fill="url(#${key})"/>`:''};
}
export const roomGain=rank=>rank===3?.5:rank===4?.75:1;
