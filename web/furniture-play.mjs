// Poses in the 52 × 52 art coordinate system. Positive x is the approach side.
// Each beat is [x from centre, y from centre, tilt, scale].
const moves={
 plant:['새잎 흔들기','Sway with a leaf','새잎도 같이 흔들려!','The little leaf sways with me!','M19 21Q10 9 5 17Q11 27 19 21M33 18Q39 6 47 10Q44 21 33 18',[[15,1,-9,.84],[8,-9,-20,.76],[20,-13,13,.79],[10,-8,-15,.74],[18,0,10,.86]]],
 lamp:['빛 따라가기','Chase the beacon','빛을 따라왔어!','I followed the light!','M26 9L7 0M26 9V0M26 9L45 0',[[18,6,-15,.82],[23,-18,8,.8],[0,-23,-5,.69],[-22,-17,-13,.74],[0,-21,12,.78],[18,-8,5,.84]]],
 cushion:['포근한 낮잠','Curl up for a nap','여기서 잠깐 쉴래.','A cozy spot to rest.','M32 15h6l-6 6h6M39 5h9l-9 9h9',[[12,-17,-9,.82],[0,-9,-26,.7],[0,-7,-30,.66],[0,-9,-26,.71],[0,-7,-30,.66],[7,-14,-4,.8]]],
 bookshelf:['기록 훑어보기','Scan the log','이 장면 기억나!','I remember this part!','M16 17H36M16 24H36M16 31H29',[[18,-15,-9,.76],[4,-13,-13,.68],[17,-5,9,.7],[5,0,-12,.68],[16,7,8,.73]]],
 teacup:['온기 쬐기','Warm up','따뜻해졌어.','All warmed up.','M16 16Q10 12 16 8T16 0M26 16Q20 12 26 8T26 0M36 16Q30 12 36 8T36 0',[[8,-12,0,.7],[2,-21,-5,.78],[0,-15,3,.75],[-3,-25,-4,.86],[4,-18,4,.8]]],
 basket:['운석 찾기','Find a meteorite','반짝이는 돌을 찾았어!','A shiny little rock!','M16 28l8-6 11 3 3 7-12 5-10-4Z',[[17,1,-16,.76],[8,3,-28,.53],[10,-12,12,.76],[-6,2,25,.56],[0,-20,0,.85]]],
 windchime:['태양풍 타기','Surf the solar wind','바람이 밀어 줬어!','The wind gave me a lift!','M3 9Q16 3 28 12T50 12M2 17Q14 11 25 20T48 20',[[19,0,16,.8],[8,-14,-16,.77],[-18,-9,-26,.82],[-8,-18,13,.74],[19,-12,24,.81]]],
 hourglass:['박자 맞추기','Keep the pulse','딱 맞았어!','Right on the beat!','M3 26H15L20 16L26 36L32 16L37 26H49',[[18,4,-4,.74],[18,-9,9,.83],[18,4,-6,.72],[18,-14,9,.88],[18,4,-6,.72],[18,-6,5,.8]]],
 musicbox:['전파에 맞춰 춤추기','Dance to the signal','신호가 춤을 춰!','The signal is dancing!','M34 7Q43 7 43 16M34 2Q48 2 48 16',[[20,0,-18,.8],[10,-13,20,.73],[0,0,-20,.82],[-12,-17,18,.76],[-19,0,-13,.82],[8,-9,16,.77]]],
 starlamp:['햇살 모으기','Gather sunlight','햇살을 모았어.','A pocket of sunshine!','M6 4L22 24M26 2V22M46 4L30 24',[[20,-20,8,.8],[1,0,0,.55],[-15,-21,-12,.78],[0,0,0,.6],[0,-19,10,.92]]],
 glassjar:['먼지 잡기','Catch a speck','잡았다!','Caught one!','M9 8h6m-3-3v6M30 19h6m-3-3v6M38 5h6m-3-3v6',[[17,-20,18,.73],[8,-5,-14,.65],[-14,-17,-22,.75],[0,0,0,.54],[12,-22,10,.81]]],
 wishboard:['신호 보내기','Send a signal','멀리까지 닿았을까?','Did it reach the stars?','M18 15Q26 7 34 15M12 10Q26 -3 40 10',[[11,8,0,.8],[0,-6,0,.63],[0,-19,0,.92],[0,-5,0,.63],[0,-18,0,.8]]],
 postbox:['소식 마중','Fetch a message','소식이 왔어!','A message arrived!','M15 17H37V31H15ZM15 17L26 25L37 17',[[22,7,-5,.79],[12,1,-22,.63],[5,0,-12,.5],[9,-19,6,.74],[24,-10,19,.81]]],
 prism:['빛 가르기','Split the light','색이 나뉘었어!','Look at those colors!','M3 25L25 26L49 13M25 26L49 26M25 26L49 39',[[23,-1,-5,.75],[0,0,0,.53],[-21,-13,-18,.8],[0,0,0,.54],[-21,13,15,.78]]],
 starmobile:['쌍성 오가기','Visit the twin stars','두 곳 다 들렀어!','I visited both stars!','M26 26C2 3 -1 48 26 26C53 4 50 49 26 26',[[15,-6,-12,.7],[11,7,8,.68],[0,0,0,.61],[-12,-7,-8,.68],[-16,6,12,.7],[0,0,0,.61],[15,-6,-12,.7]]],
 workbench:['무중력 실험','Float upside down','거꾸로 봐도 멋져!','Even better upside down!','M10 18H42M10 33H42',[[12,-12,0,.74],[0,-19,90,.71],[0,-20,180,.69],[0,-20,180,.69],[0,-19,270,.71],[12,-12,360,.74]]],
 candle:['일식 만들기','Make an eclipse','해를 살짝 가려 봤어.','I hid the sun for a moment.','M26 6a15 15 0 1 1-.01 0',[[23,-6,0,.7],[0,-5,0,.85],[0,-5,0,.85],[-22,-5,0,.69]]],
 blanket:['미끄럼 타기','Slide down','미끄러져 내려왔어!','What a slide!','M9 13L26 43L43 13',[[17,-16,-17,.76],[5,9,-8,.71],[0,17,0,.68],[-13,-6,14,.75],[-15,-12,8,.7],[0,16,-5,.8]]],
 terrarium:['얼음 위로 폴짝','Hop across ice','발끝이 시원해!','My toes feel cool!','M26 13V39M15 20L37 32M15 32L37 20',[[18,-9,-10,.73],[12,-23,-5,.78],[3,-5,8,.66],[-5,-21,11,.76],[-14,-5,-7,.7]]],
 'trip-0':['돌의자에 앉기','Sit on the stool','여기 경치가 좋아.','What a view!','M12 25Q26 18 40 25',[[17,-14,-8,.78],[1,-20,3,.75],[0,-9,0,.82],[0,-9,0,.82],[1,-9,10,.82],[12,-18,0,.76]]],
 'trip-1':['초록빛 밝히기','Light the lantern','초록빛이 번져!','A soft green glow!','M9 26Q26 -6 43 26Q26 56 9 26Z',[[14,4,14,.74],[0,-1,0,.48],[0,-1,0,.9],[0,-1,0,.53],[7,-18,-10,.8]]],
 'trip-2':['달 끝에 매달리기','Swing from the moon','달이 흔들려!','The moon is swinging!','M17 13Q19 36 39 19',[[8,-19,0,.72],[17,-3,-24,.68],[0,4,16,.71],[-6,0,26,.68],[10,4,-19,.71],[14,-12,0,.74]]]
};

export function playCopy(id,t,still=false){
 const words=id==='rug'?['고리 타기','Ride the ring','고리 위가 포근해!','So cozy on the ring!']:moves[id];
 const i=still?2:0;
 return t(words[i],words[i+1]);
}
export const playIds=['rug',...Object.keys(moves)];
const favourites=new Set(['rug','plant','lamp','cushion','bookshelf','teacup','basket','windchime','hourglass','musicbox']);

// The ten favourites use the original affinity check. Other props welcome any
// nearby resident without assigning it a new favourite or granting a discovery.
export function playOptions(scene,props){
 const options=[];
 for(const {id,spot} of props){
  if(!spot||!playIds.includes(id))continue;
  for(const {d,near,profile,spot:home} of scene.values()){
   const distance=Math.hypot(home.x-spot.x,home.y-spot.y);
   if(distance>18)continue;
   if(favourites.has(id)&&(!near||profile.favorite.id!==id))continue;
   options.push({id,d,distance});
  }
 }
 return options;
}

// Screen-space bounds include the trip from each star to its destination.
// Leave room on both sides for the orbit, light arc and returning star.
export function separatePlays(a,b){
 if(a.id===b.id&&a.id!=='light')return false;
 if([a.d.uid,a.other?.uid].some(uid=>uid!=null&&(uid===b.d.uid||uid===b.other?.uid)))return false;
 const x=a.bounds,y=b.bounds;
 return Math.hypot(Math.max(0,x.left-y.right,y.left-x.right),Math.max(0,x.top-y.bottom,y.top-x.bottom))>=120;
}

export const PLAY_INTERVAL=40000;
export function playDirector(random=Math.random){
 let idleAt=0,againAt=0,turn=0,lastLight=false;
 const props=new Map(),stars=new Map();
 return {
  pause(now){idleAt=now+10000;},
  ready(now){return now>=idleAt&&now>=againAt;},
  lightTurn(){return turn?!lastLight:random()<.5;},
  played(now,first,second){
   againAt=now+PLAY_INTERVAL;
   // A reunion is an extra. Light and furniture keep taking turns around it.
   if(first.id!=='reunion')lastLight=first.id==='light';
   turn++;
   for(const {id,d,other} of second?[first,second]:[first]){
    props.set(id,turn);
    stars.set(d.uid,turn);
    if(other)stars.set(other.uid,turn);
   }
  },
  choose(options,preferredUid){
   const last=d=>stars.get(d.uid)||0;
   const oldest=x=>Math.min(last(x.d),last(x.other??x.d));
   const newest=x=>Math.max(last(x.d),last(x.other??x.d));
   const order=(a,b)=>Number(b.d.uid===preferredUid)-Number(a.d.uid===preferredUid)||
    oldest(a)-oldest(b)||newest(a)-newest(b)||
    (props.get(a.id)||0)-(props.get(b.id)||0)||a.distance-b.distance||a.d.uid-b.d.uid;
   return options.reduce((best,next)=>!best||order(next,best)<0?next:best,undefined);
  }
 };
}

// The prop's own SVG supplies its centre, scale and viewing angle.
export function performMove(host,svg,id,ms,finish){
 const [, , , ,detail,beats]=moves[id];
 const matrix=svg.getScreenCTM(),centre=new DOMPoint(26,26).matrixTransform(matrix);
 const body=host.querySelector('.dust-body').getBoundingClientRect();
 const field=host.closest('.room-playfield').getBoundingClientRect();
 const x=body.left+body.width/2,y=body.top+body.height/2;
 const side=x>=centre.x?1:-1,margin=Math.max(body.width,body.height)*.5;
 const unit=Math.min(1.75,Math.max(.95,Math.hypot(matrix.a,matrix.b)));
 const lift=host.querySelector('.dust-lift'),normal=parseFloat(getComputedStyle(lift).scale)||1;
 const clamp=(v,min,max)=>Math.min(max-margin,Math.max(min+margin,v));
 const start={translate:'-50% -50%',easing:'ease-in-out'};
 const path=[start],poses=[{scale:String(normal),rotate:'0deg',easing:'ease-in-out'}];
 for(const [dx,dy,angle,k] of beats){
  const tx=clamp(centre.x+side*dx*unit,field.left,field.right)-x;
  const ty=clamp(centre.y+dy*unit,field.top,field.bottom)-y;
  path.push({translate:`calc(-50% + ${tx}px) calc(-50% + ${ty}px)`,easing:'ease-in-out'});
  poses.push({scale:String(normal*k),rotate:angle*side+'deg',easing:'ease-in-out'});
 }
 path.push(start);
 poses.push({...poses[0],rotate:id==='workbench'?360*side+'deg':'0deg'});
 const trace=document.createElementNS('http://www.w3.org/2000/svg','path');
 trace.setAttribute('d',detail);
 trace.setAttribute('stroke','var(--color-action-primary)');
 trace.setAttribute('stroke-width','1.4');
 trace.setAttribute('pathLength','1');
 trace.setAttribute('stroke-dasharray','1');
 trace.setAttribute('fill','none');
 svg.append(trace);
 const duration=ms*1.36;
 const travel=host.animate(path,{duration});
 const pose=lift.animate(poses,{duration});
 const light=trace.animate([{opacity:0,strokeDashoffset:'1'},{opacity:1,strokeDashoffset:'0',offset:.5},{opacity:0,strokeDashoffset:'0'}],{duration});
 travel.onfinish=finish;
 return ()=>{travel.onfinish=null;travel.cancel();pose.cancel();light.cancel();trace.remove();};
}
