// lifeScene already checks residency, favourite distance (18) and the prop's zone.
export function ringRider(scene,visible,selectedUid){
 const riders=visible.filter(d=>{
  const entry=scene.get(d.uid);
  return entry?.near&&entry.profile.favorite.id==='rug';
 });
 return riders.find(d=>d.uid===selectedUid)??riders[0];
}

// The original 52 × 52 furniture art has a tilted ellipse, partly hidden by the planet.
export function ringPoint(turn){
 const a=turn*2*Math.PI,r=-22*Math.PI/180;
 const x=22*Math.cos(a),y=6*Math.sin(a);
 return {x:26+x*Math.cos(r)-y*Math.sin(r),y:27+x*Math.sin(r)+y*Math.cos(r),depth:Math.sin(a)};
}

// Session-only. Both a requested ride and a spontaneous one leave the sky quiet.
export function ringClock(){
 let idleAt=0,againAt=0;
 return {
  pause(now){idleAt=now+5000;},
  ready(now){return now>=idleAt&&now>=againAt;},
  played(now){againAt=now+45000;}
 };
}

export function ridingScale(diameter,ringWidth){
 // Leave the outline visible, even for mature stars on narrower phones.
 return Math.max(.55,Math.min(.73,ringWidth*.31/diameter));
}

let stop;
export function riding(){return !!stop;}
export function cancelRide(){stop?.();}

export function rideRing(host,svg,ms,still){
 cancelRide();
 if(!host.isConnected||!ms)return;
 if(still){
  host.classList.add('greeting-smile');
  const timer=setTimeout(cancelRide,ms);
  stop=()=>{stop=null;clearTimeout(timer);host.classList.remove('greeting-smile');};
  return;
 }
 const matrix=svg?.getScreenCTM();
 if(!matrix)return;
 host.classList.add('ring-rider','greeting-smile');
 const body=host.querySelector('.dust-body').getBoundingClientRect();
 const x=body.left+body.width/2,y=body.top+body.height/2;
 const lift=host.querySelector('.dust-lift');
 const normal=parseFloat(getComputedStyle(lift).scale)||1;
 const small=normal*ridingScale(Math.max(body.width,body.height),44*Math.hypot(matrix.a,matrix.b));
 // Slow only the lap by 20%. Keep both transfers at their original duration.
 const transfer=ms*.18,lap=(ms-2*transfer)/.8;
 const duration=2*transfer+lap;
 const join=transfer/duration,leave=1-join;
 const frames=[];
 const frame=(dx,dy,offset)=>({
  translate:`calc(-50% + ${dx}px) calc(-50% + ${dy}px)`,
  offset
 });
 frames.push({...frame(0,0,0),easing:'ease-in-out'});
 // Join at the near rim, follow one continuous loop, then settle at the original anchor.
 for(let i=0;i<=72;i++){
  const point=ringPoint(.25+i/72);
  const p=new DOMPoint(point.x,point.y).matrixTransform(matrix);
  frames.push(frame(p.x-x,p.y-y,(transfer+lap*i/72)/duration));
 }
 frames.at(-1).easing='ease-in-out';
 frames.push(frame(0,0,1));
 const orbit=host.animate(frames,{duration});
 // Shrink only the artwork. Keep the full button available for touch.
 const size=lift.animate([normal,small*1.06,small*.94,small*1.06,normal].map((scale,i)=>({
  scale:String(scale),offset:[0,join,.5,leave,1][i],easing:'ease-in-out'
 })),{duration});
 const rim=svg.animate([{opacity:1},{opacity:.55},{opacity:1}],{duration,easing:'ease-in-out'});
 stop=()=>{
  stop=null;
  orbit.onfinish=null;
  orbit.cancel();size.cancel();rim.cancel();
  host.classList.remove('ring-rider','greeting-smile');
 };
 orbit.onfinish=stop;
}
