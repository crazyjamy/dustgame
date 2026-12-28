// 우주 배경 3~5단계. 390 × 844 기준의 두 배 좌표를 사용하고 장식만 그린다.
// ROOM_TIERS 순서로 [중심 x, 지평선 위 높이, 가로 반경, 세로 반경, 불투명도].
const lights=[
 [[390,0,260,105,.12]],
 [[205,8,435,310,.17],[195,0,240,56,.11]],
 [[540,8,365,180,.24],[645,148,180,260,.10]],
 [[388,0,205,450,.22],[388,0,350,85,.10]],
 [[84,0,385,190,.23],[720,0,305,140,.19]],
 [[582,82,435,330,.16],[590,5,215,110,.12]],
 [[206,30,380,380,.15],[475,0,310,140,.15]],
 [[390,4,810,115,.29],[390,0,510,44,.12]],
 [[174,0,230,345,.23],[589,0,248,240,.26]],
 [[390,0,565,260,.145],[390,0,225,94,.125]]
];
// 효과마다 난수열을 고정해 다른 효과를 꺼도 배치가 바뀌지 않는다.
function sequence(seed){
 return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
}
function grain(ctx,y,rad){
  const {width,height}=ctx.canvas,sx=width/780,sy=height/1688;
  const frame=ctx.getImageData(0,0,width,Math.ceil((y+110)*sy)),pixels=frame.data,rand=sequence(17);
  for(let col=0;col<width;col++){
   const edge=(y+rad-Math.sqrt(rad*rad-(col/sx-390)**2))*sy;
   for(let row=Math.max(0,Math.floor(edge-515*sy));row<edge;row++){
    const j=4*(row*width+col),strength=Math.min(1,pixels[j+1]/30);
    const grain=(rand()+rand()-1)*18*strength*(1-(edge-row)/(520*sy));
    for(let c=0;c<3;c++)pixels[j+c]+=grain;
   }
  }
  ctx.putImageData(frame,0,0);
}
function skyTexture(ctx,y,rad){
 grain(ctx,y,rad);
 const aspect=780*ctx.canvas.height/(1688*ctx.canvas.width);
 function dot(x,y,r,a){
  ctx.fillStyle='rgba(197,219,249,'+a+')';
  ctx.beginPath();ctx.ellipse(x,y,r*aspect,r,0,0,Math.PI*2);ctx.fill();
 }
 {
  const rand=sequence(301);
  for(let i=0;i<2800;i++){
   const x=rand()*780, offset=rand()+rand()+rand()-1.5;
   const row=735-x*.62+58*Math.sin(x/123)+offset*235;
   if(row>115)dot(x,row,.3+rand()*.63,.025+rand()*.105);
  }
 }
 {
  const rand=sequence(2212);
  for(let i=0;i<370;i++){
   const x=rand()*780,row=110+rand()*(y-95),size=rand()**5;
   if(size>.83){dot(x,row,6,.024);dot(x,row,3.3,.07)}
   dot(x,row,.46+size*1.28,.14+size*.48);
  }
 }
}

function draw(canvas,room,strength,cover,pan){
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 if(!ctx)return false;
 ctx.setTransform(canvas.width/780,0,0,canvas.height/1688,0,0);
 const color=room.accent,y=1688*.57,rad=780*1.28,curve=cover?4:1;
 const rgb=color.slice(1).match(/../g).map(s=>parseInt(s,16));
 const mean=(rgb[0]+rgb[1]+rgb[2])/3;
 const tint=rgb.map(v=>Math.max(0,Math.min(255,Math.round(mean+2.1*(v-mean)))));
 ctx.fillStyle='#03050b';ctx.fillRect(0,0,780,1688);
 // 좁고 긴 상점 배너에서는 제목 오른쪽에 행성 중심을 둔다.
 if(cover){ctx.translate(780*.37,0);ctx.scale(.72,1)}
 function glow(x,h,w,r,a,c){
  ctx.save();ctx.translate(x,y+curve*(rad-Math.sqrt(rad**2-(x-390)**2))-h);ctx.scale(w,cover?r*1.5:r);
  const g=ctx.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,'rgba('+c+','+a+')');g.addColorStop(1,'rgba('+c+',0)');
  ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
 }
 glow(390,0,800,620,.066,[199,211,230]);
 glow(390,0,580,225,.059,[199,211,230]);
 for(const [x,h,w,r,a] of lights[room.theme])glow(x,h,w,r,a*strength,tint);
 if(cover){
  glow(390,0,300,200,.17*strength,tint);
  const rand=sequence(22);
  ctx.fillStyle='rgba(205,225,255,.46)';
  for(let i=0;i<Math.round(canvas.width/10);i++){
   const x=rand()*780,row=rand()*1130,size=rand()+.5;
   ctx.beginPath();ctx.ellipse(x,row,size*780/(canvas.width*.72),size*1688/canvas.height,0,0,Math.PI*2);ctx.fill();
  }
 }else skyTexture(ctx,y,rad);
 if(pan)return true;
 ctx.beginPath();ctx.ellipse(390,y+rad*curve,rad,rad*curve,0,0,2*Math.PI);ctx.fillStyle='#05070c';ctx.fill();
 ctx.strokeStyle=color+Math.round(85*strength).toString(16).padStart(2,'0');ctx.lineWidth=cover?1688/canvas.height:1.6;ctx.stroke();
 return true;
}

// 같은 구간 안에서 별을 고르거나 재화를 받아도 하늘은 다시 그리지 않는다.
export function showHorizon(host,room,pan=false){
 if(!host)return;
 const old=host.querySelector('.level-horizon');
 if(!room){old?.remove();host.querySelector('.planet-arc')?.remove();return;}
 const strength=host.querySelector('.gl-haze') ? .3 : 1;
 const key=room.theme+'-'+strength+(pan?'-pan':'');
 if(old?.dataset.sky===key)return;
 const canvas=document.createElement('canvas');
 canvas.className='level-horizon';
 canvas.dataset.sky=key;
 canvas.setAttribute('aria-hidden','true');
 // 짧은 공방 미리보기와 큰 화면 모두 픽셀 예산 안에서 렌더링한다.
 const w=host.clientWidth||390,h=host.clientHeight||844;
 const scale=Math.min(2,1688/Math.max(w,h));
 canvas.height=Math.max(1,Math.round(h*scale));
 canvas.width=Math.max(1,Math.round(w*scale));
 if(!draw(canvas,room,strength,host.classList?.contains('gl-cover')||host.hasAttribute?.('data-expansion-sky')||host.hasAttribute?.('data-growth-sky'),pan))return;
 host.querySelector('.planet-arc')?.remove();
 old?.remove();
 host.prepend(canvas);
 if(pan){
  // Keep the themed sky cached while the nearer horizon travels independently.
  const arc=document.createElement('div');
  arc.className='planet-arc';
  arc.setAttribute('aria-hidden','true');
  arc.style.backgroundColor='#05070c';
  arc.style.borderColor=room.accent+Math.round(85*strength).toString(16).padStart(2,'0');
  host.append(arc);
 }
}
