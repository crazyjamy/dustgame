// Space is reserved above the tray for the two stars. These are screen
// coordinates for the performance only. Never write them to roomPositions.
export function meetingPoints(width,top,bottom,spots){
 const span=Math.max(0,bottom-top);
 const size=Math.min(84,width*.22,span*.57);
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 const points=spots.map((spot,i)=>({
  x:clamp(spot?.x??width*(i?.72:.28),size*.8,width-size*.8),
  y:clamp(spot?.y??top+span*.5,top+size*.5,bottom-size*.5)
 }));
 const [a,b]=points;
 if(Math.abs(a.x-b.x)<size*1.55){
  const center=clamp((a.x+b.x)/2,size*1.7,width-size*1.7);
  const side=a.x>b.x?-1:1;
  a.x=center-side*size*.86;
  b.x=center+side*size*.86;
 }
 return {points,size};
}

// Let both stars lean in, pause side by side, then grow into the new art.
export function mergePose(t,x,y,ra,rb){
 const distance=Math.max(1,Math.hypot(x,y)),ux=x/distance,uy=y/distance;
 const dir=x<0?-1:1;
 const reach=Math.min(18,distance*.13),near=Math.min(distance*.72,ra+rb+7);
 const bend=Math.min(48,distance*.19);
 const travel=780+Math.min(340,distance*.93),meet=330+travel;
 const ease=(start,len)=>{const n=Math.max(0,Math.min(1,(t-start)/len));return n*n*(3-2*n)};
 const look=ease(0,300)*(1-ease(meet-120,210));
 const approaching=ease(330,travel),lean=ease(180,travel+160),nest=ease(meet+210,540);
 const r=reach*lean*(1-ease(meet+330,800));
 const arch=4*approaching*(1-approaching)*bend;
 const nudge=3*Math.sin(Math.PI*ease(40,320));
 const along=(distance-(distance-reach-near)*approaching+nudge)*(1-nest)+r*nest;
 const nod=Math.sin(Math.PI*ease(meet-70,420));
 const breath=Math.sin(Math.PI*ease(meet+300,540));
 const rise=ease(meet+440,460),settle=ease(meet+900,420);
 const bob=-6*Math.sin(Math.PI*lean)+nod*2-5*(rise-settle);
 return {ax:ux*r,ay:uy*r+bob,bx:ux*along-x+uy*dir*arch,by:uy*along-y-ux*dir*arch+2*nod*(1-nest),
  tiltA:dir*(7*look+6*nod-4*(rise-settle)),tiltB:-dir*(9*look+6*nod),
  gazeX:ux*2*look,gazeY:uy*2*look,smileA:t>=meet+60,smileB:t>=meet-75,
  blend:ease(meet+490,205),shrink:1-.74*nest,fade:1-ease(meet+350,360),
  breath,rise,settle,warm:ease(meet-110,660)*(1-ease(meet+590,720)),
  glowX:ux*near*.48*(1-nest),glowY:uy*near*.48*(1-nest),
  wave:.52*ease(meet+465,170)*(1-ease(meet+650,520)),
  radius:.38+1.16*ease(meet+430,810),done:t>=meet+1330};
}

export function stagePair(root,stars,portrait,roles){
 const tray=root.querySelector('.merge-tray');
 const top=Math.max(64,document.querySelector('.topbar')?.getBoundingClientRect().bottom||0);
 const bottom=tray.getBoundingClientRect().top-34;
 const spots=stars.map(d=>{
  const el=document.querySelector('.care-mode .room-dust[data-dust="'+d.uid+'"]');
  if(!el)return null;
  const r=el.querySelector('.dust-body').getBoundingClientRect();
  el.classList.add('merge-source');
  return {x:r.x+r.width/2,y:r.y+r.height/2};
 });
 const {points,size}=meetingPoints(innerWidth,top,bottom,spots);
 stars.forEach((d,i)=>{
  const el=document.createElement('div');
  el.className='merge-actor';
  el.setAttribute('aria-hidden','true');
  Object.assign(el.style,{left:points[i].x-size/2+'px',top:points[i].y-size/2+'px',width:size+'px',height:size+'px'});
  el.innerHTML=portrait(d)+'<span>'+roles[i]+' #'+d.uid+'</span>';
  root.append(el);
 });
}

export function playMerge(root,art,still){
 if(still||document.hidden)return Promise.resolve();
 const [a,b]=root.querySelectorAll('.merge-actor');
 if(!a||!b)return Promise.resolve();
 const pos=e=>e.getBoundingClientRect();
 const x=pos(b).left-pos(a).left,y=pos(b).top-pos(a).top;
 const A=a.querySelector('.dust-art'),B=b.querySelector('.dust-art');
 const radius=el=>pos(el.querySelector('.dust-body>path')).width/2;
 const ra=radius(A),rb=radius(B);
 a.insertAdjacentHTML('afterbegin',art);
 const grown=a.firstElementChild;
 grown.classList.add('merge-grown');
 const ratio=ra/Math.max(1,radius(grown));
 const glow=document.createElement('i'),wave=document.createElement('i');
 glow.className='merge-warmth';wave.className='merge-wave';a.prepend(glow,wave);
 const gazeA=A.querySelector('.pet-gaze'),gazeB=B.querySelector('.pet-gaze');
 const start=performance.now(),width=innerWidth,height=innerHeight;
 const move=(el,x,y)=>{el.style.translate=x+'px '+y+'px';};
 return new Promise(resolve=>{
  let frameId;
  function finish(){
   cancelAnimationFrame(frameId);document.removeEventListener('visibilitychange',finish);resolve();
  }
  function frame(now){
   if(!root.isConnected||width!==innerWidth||height!==innerHeight)return finish();
   const f=mergePose(now-start,x,y,ra,rb);
   move(a,f.ax,f.ay);move(b,f.bx,f.by);
   a.style.rotate=f.tiltA+'deg';b.style.rotate=f.tiltB+'deg';
   move(gazeA,f.gazeX,f.gazeY);move(gazeB,-f.gazeX,-f.gazeY);
   a.classList.toggle('greeting-smile',f.smileA);
   b.classList.toggle('greeting-smile',f.smileB);
   B.style.scale=f.shrink;b.style.opacity=f.fade;
   A.style.opacity=1-f.blend;A.style.scale=1-.075*f.breath;
   grown.style.opacity=f.blend;grown.style.scale=ratio*(1-f.rise)+f.rise+.075*(f.rise-f.settle);
   glow.style.opacity=f.warm;move(glow,f.glowX,f.glowY);glow.style.scale=.53+.6*f.rise;
   wave.style.opacity=f.wave;wave.style.scale=f.radius;
   if(f.done)return finish();
   frameId=requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange',finish);
  frameId=requestAnimationFrame(frame);
 });
}
