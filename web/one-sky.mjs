// Only the UI opts in, after reading the old save with its original rules.
const steps=[5,10,15,25,35,50,75,100];
export function skyLimits(s,level=s.roomLevel){
 return {capacity:Math.max(s.oneSky.home,Math.min(50,level*2)),
  storage:Math.max(s.oneSky.storage,20+10*steps.filter(n=>n<=level).length)};
}
export function validateSky(s){
 const v=s.oneSky;
 if(v===undefined)return;
 if(!v||v.version!==1||!Number.isSafeInteger(v.home)||v.home<0||v.home>200||
    !Number.isSafeInteger(v.storage)||v.storage<0||v.storage>1190)throw Error('Invalid galaxy limits');
 for(const map of [v.dust,v.furniture]){
  if(!map||typeof map!=='object'||Array.isArray(map)||Object.values(map).some(p=>![0,1,2].includes(p)))throw Error('Invalid sky page');
 }
 const {capacity,storage}=skyLimits(s),used=s.dusts.filter(d=>!d.stored).length;
 if(used>capacity||s.dusts.length-used>storage||s.dusts.length+Number(!s.tempo&&!!s.pending)>capacity+storage)throw Error('Galaxy capacity exceeded');
}
export function convertSky(source,limits=null){
 if(source.oneSky!==undefined){validateSky(source);return source}
 const s=structuredClone(source),z=s.zones?.current??0;
 const v=s.oneSky={version:1,home:limits?.capacity??0,storage:limits?.storage??0,dust:{},furniture:{}};
 if(limits){
  v.previous={zones:s.zones,positions:s.roomPositions,looks:s.galaxyLooks,stars:{}};
  s.roomPositions=structuredClone(s.roomPositions);
  if(s.galaxyLooks){
   const looks=s.galaxyLooks;
   s.galaxyLooks={owned:[...looks.owned],wear:structuredClone(z&&looks.byZone?looks.byZone[z]??{}:looks.wear)};
  }
  const page=n=>n===z?1:n<z?0:2;
  for(const d of s.dusts){
   v.previous.stars[d.uid]=d.zone??0;
   if(s.roomPositions.dust[d.uid])v.dust[d.uid]=page(d.zone??0);
   delete d.zone
  }
  for(const id of Object.keys(s.roomPositions.furniture))v.furniture[id]=page(s.zones?.furniture?.[id]??0);
  for(const drop of s.dailySparkles?.drops||[])delete drop.zone;
  delete s.zones;
 }
 validateSky(s);
 return s
}
export function backupSky(store,key,raw){
 if(!raw)return;
 const backup=key+':pre-one-sky';
 const saved=store.getItem(backup);
 if(saved===null)store.setItem(backup,raw);
 if(store.getItem(backup)!==raw)throw Error('Could not verify galaxy backup');
}
export function shownStars(s,stars){
 if(!s.oneSky||stars.length<=50)return stars;
 const first=stars.slice(0,50),chosen=stars.find(d=>d.uid===s.selectedUid);
 if(chosen&&!first.includes(chosen))first[49]=chosen;
 return first
}
export function skyPage(s,d,i){
 if(!s.oneSky)return 1;
 const placed=s.oneSky.dust[d.uid];
 if(placed!==undefined)return placed;
 // A trip reserves the same slot. Stored stars do not spread a small group out.
 let home=0,index=-1;
 for(const star of s.dusts){
  if(star.stored)continue;
  if(star.uid===d.uid)index=home;
  if(++home===50)break;
 }
 return home<=9?1:[1,0,2][(index<0?i:index)%3];
}
export function propPage(s,id){
 if(!s.oneSky)return 1;
 const i=s.decorations.indexOf(id);
 return s.oneSky.furniture[id]??(i<5?1:[0,2,1][(i-5)%3]);
}
export const worldPoint=(p,page)=>({...p,x:p.x+100*(page-1)});

// Three 400px regions fit side by side on a wide screen. Save coordinates
// always stay in region units, even when the window changes size.
export function skyCamera(){
 let offset=1,focus=null,scale=1;
 function move(field,next){
  if(!field)return;
  const width=field.clientWidth||400,oldScale=scale,old=offset;
  scale=Math.max(1/3,Math.min(1,400/width));
  const range=Math.max(0,(3-1/scale)/2);
  offset=Math.max(1-range,Math.min(1+range,next));
  for(const el of field.querySelectorAll('[data-room-item], [data-gold-slot]')){
   const x=50+((parseFloat(el.style.left)-50)/oldScale+100*(old-offset))*scale;
   el.style.left=x+'%';el.style.setProperty('--room-x',x+'cqw');
   el.toggleAttribute('data-beyond',x<0||x>100);
   el.inert=x<0||x>100;
   el.toggleAttribute('data-clipped',x < -10000/width||x>100+10000/width)
  }
  const progress=range ? .5+(offset-1)/(2*range) : .5;
  field.style.setProperty('--sky-progress',progress);
  const shift=(1-offset)*scale*width;
  field.style.setProperty('--sky-shift',shift+'px');
  field.toggleAttribute('data-wide',!range);
  const track=field.ownerDocument.querySelector('.topbar .sky-beacon');
  if(track){
   track.hidden=!range;
   track.style.setProperty('--sky-window',100/(3*scale)+'%');
   track.style.setProperty('--sky-progress',progress);
   track.querySelector('.sky-pan').value=Math.round(progress*100);
  }
  const sky=field.ownerDocument.querySelector('.galaxy-sky');
  sky?.style.setProperty('--sky-depth',(shift/width*7)+'%');
  sky?.style.setProperty('--planet-shift',shift*.385+'px');
 }
 function center(field,uid,force=false){
  const el=field?.querySelector('[data-dust="'+uid+'"]');
  if(!el||(!force&&focus===uid))return;
  focus=uid;
  const x=parseFloat(el.style.left);
  if(x<7||x>93)move(field,offset+(x-50)/(100*scale))
 }
 function screen(p,page=1){return {...p,x:50+(p.x-50+100*(page-offset))*scale}}
 function local(p){
  const x=50+(p.x-50)/scale+100*offset,page=Math.min(2,Math.max(0,Math.floor(x/100)));
  return {page,x:x-page*100,y:p.y}
 }
 return {screen,move,center,local,get offset(){return offset},get scale(){return scale},reset(){focus=null;offset=1}}
}
