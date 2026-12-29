import {performMove} from './furniture-play.mjs?v=galaxy-stories-100-20261213';
// The original 52 × 52 furniture art has a tilted ellipse, partly hidden by the planet.
export function ringPoint(turn){
 const a=turn*2*Math.PI,r=-22*Math.PI/180;
 const x=22*Math.cos(a),y=6*Math.sin(a);
 return {x:26+x*Math.cos(r)-y*Math.sin(r),y:27+x*Math.sin(r)+y*Math.cos(r),depth:Math.sin(a)};
}

export function ridingScale(diameter,ringWidth){
 // Leave the outline visible, even for mature stars on narrower phones.
 return Math.max(.48,Math.min(.64,ringWidth*.27/diameter));
}

const active=new Set();
export function riding(){return active.size>0;}
export function cancelRide(){for(const stop of active)stop();}

export function playAtFurniture(host,svg,ms,still,id,onComplete){
 if(!host.isConnected||!ms||active.size>=2||host.matches('.ring-rider,.light-friend'))return false;
 let cleanup;
 const stop=()=>{if(active.delete(stop))cleanup();};
 if(still){
  host.classList.add('greeting-smile');
  const timer=setTimeout(stop,ms);
  cleanup=()=>{clearTimeout(timer);host.classList.remove('greeting-smile');};
  active.add(stop);return true;
 }
 const matrix=svg?.getScreenCTM();
 if(!matrix)return false;
 host.classList.add('ring-rider','greeting-smile');
 host.dataset.playingAt=id;
 // Cancellation removes the motion without announcing a completed game.
 const finish=()=>{if(active.has(stop)){stop();onComplete?.()}};
 if(id!=='rug'){
  const clear=performMove(host,svg,id,ms,finish);
  cleanup=()=>{clear();delete host.dataset.playingAt;host.classList.remove('ring-rider','greeting-smile');};
  active.add(stop);return true;
 }
 const body=host.querySelector('.dust-body').getBoundingClientRect();
 const x=body.left+body.width/2,y=body.top+body.height/2;
 const lift=host.querySelector('.dust-lift');
 const normal=parseFloat(getComputedStyle(lift).scale)||1;
 const small=normal*ridingScale(Math.max(body.width,body.height),44*Math.hypot(matrix.a,matrix.b));
 // Use a full welcome beat for the lap, preserving the approach and return.
 const transfer=ms*.18,lap=ms;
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
 cleanup=()=>{
  delete host.dataset.playingAt;
  orbit.onfinish=null;
  orbit.cancel();size.cancel();rim.cancel();
  host.classList.remove('ring-rider','greeting-smile');
 };
 orbit.onfinish=finish;
 active.add(stop);return true;
}
