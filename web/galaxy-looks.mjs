import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';
import {priceLabel} from './price-label.mjs?v=galaxy-stories-100-20261213';
import {escapeText} from './story-text.mjs?v=galaxy-stories-100-20261213';
import {zoneCount,currentZone,zoneTitle} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {guestLevel} from './guest-memories.mjs?v=galaxy-stories-100-20261213';
import {collectionProgress} from './journal-components.mjs?v=galaxy-stories-100-20261213';
import {recordGroup} from './story-timeline.mjs?v=galaxy-stories-100-20261213';
// Cosmetics are independent of furniture slots, gold rates and story rewards.
export const styleLevel=10;
export const groups={sky:['배경','Sky'],light:['별빛','Starlight'],motion:['빛 효과','Effects'],edge:['테두리','Border']};
export const looks=[
 ['lilac','sky',15000,'라일락 성운','Lilac Nebula'],
 ['tide','sky',15000,'청록빛 물결','Teal Tides'],
 ['eclipse','sky',50000,'푸른 일식','Blue Eclipse'],
 ['dawn','sky',100000,'여명의 은하수','River of Dawn'],
 ['honey','light',3000,'꿀빛 별가루','Honey Dust'],
 ['ice','light',3000,'얼음 결정','Ice Crystals'],
 ['rose','light',3000,'장밋빛 별','Rose Stars'],
 ['shower','motion',8000,'한밤의 유성우','Midnight Meteors'],
 ['fireflies','motion',8000,'반딧불의 춤','Firefly Waltz'],
 ['ring','edge',8000,'금빛 궤도','Golden Orbit'],
 ['lace','edge',8000,'초승달 화관','Crescent Garland']
].map(([id,group,cost,ko,en])=>({id,group,cost,ko,en}));
export function wardrobe(s){
 const v=s.galaxyLooks??{owned:[],wear:{}},z=currentZone(s);
 return {owned:v.owned,wear:z===0?v.wear:v.byZone?v.byZone[z]??{}:v.wear};
}
export function validateLooks(s){
 if(s.galaxyLooks===undefined)return;
 const v=s.galaxyLooks;
 const validWear=w=>w&&typeof w==='object'&&!Array.isArray(w)&&Object.entries(w).every(
  ([g,id])=>v.owned.includes(id)&&looks.some(x=>x.id===id&&x.group===g));
 if(!v||!Array.isArray(v.owned)||new Set(v.owned).size!==v.owned.length||
   !v.owned.every(id=>looks.some(x=>x.id===id))||!validWear(v.wear))throw Error('invalid galaxy looks');
 if(v.byZone!==undefined&&(!v.byZone||typeof v.byZone!=='object'||Array.isArray(v.byZone)||
   !Object.entries(v.byZone).every(([k,w])=>/^[1-9][0-9]*$/.test(k)&&Number(k)<zoneCount(s.roomLevel)&&validWear(w))))throw Error('invalid zone looks');
}
export function changeLook(s,group,id,buy=false){
 if(s.roomLevel<styleLevel||!Object.hasOwn(groups,group))return false;
 const {owned,wear}=wardrobe(s),item=looks.find(x=>x.id===id&&x.group===group);
 if(id!=='default'&&!item)return false;
 const needsGold=!!item&&!owned.includes(id);
 if(buy!==needsGold||needsGold&&s.gold<item.cost)return false;
 const equipped={...wear};
 if(item)equipped[group]=id;else delete equipped[group];
 if(needsGold)s.gold-=item.cost;
 if(s.oneSky){s.galaxyLooks={owned:needsGold?[...owned,id]:owned,wear:equipped};return true}
 // Freeze the shared look from older saves before editing any zone.
 const first=s.galaxyLooks?.wear??{},z=currentZone(s);
 const byZone=s.galaxyLooks?.byZone??Object.fromEntries(
  Array.from({length:zoneCount(s.roomLevel)-1},(_,i)=>[i+1,{...first}]));
 if(z)byZone[z]=equipped;
 s.galaxyLooks={owned:needsGold?[...owned,id]:owned,wear:z?first:equipped,byZone};
 return true;
}
const lights={ice:'#96edff',honey:'#ffda87',rose:'#ffadc4'};
const dust=Array.from({length:43},(_,i)=>{
 const x=(i*71+13)%101,y=(i*i*17+i*7+13)%103;
 return '<i style="left:'+x+'%;top:'+y+'%;--size:'+(i%7===0?4:1+i%2)+'px;--delay:-'+(i%11)/2+'s"></i>';
}).join('');
export function skyArt(wear){
 const {sky,light,motion,edge}=wear;
 const haze=sky?'<span class="gl-haze gl-'+sky+'"></span>':'';
 const stars=light||motion==='fireflies'?'<span class="gl-sparks" style="--light:'+(lights[light]||'#ffe7a3')+'">'+dust+'</span>':'';
 const trails=motion==='shower'?'<span class="gl-trails"><i></i><i></i><i></i></span>':'';
 const frame=edge?'<span class="gl-edge gl-'+edge+'"><i></i><i></i></span>':'';
 return '<span aria-hidden="true" class="gl-art'+(motion==='fireflies'?' gl-pulse':'')+'">'+haze+stars+trails+frame+'</span>';
}
export function studioView(s,group,id,confirm,t){
 const {owned,wear}=wardrobe(s);
 const items=looks.filter(x=>x.group===group);
 const chosen=items.find(x=>x.id===id);
 const active=wear[group]||'default';
 const preview={...wear};if(chosen)preview[group]=id;else delete preview[group];
 const price=chosen&&!owned.includes(id)?chosen.cost:0;
 const money=n=>n.toLocaleString('en-US')+t('골드',' gold');
 const tabs=Object.entries(groups).map(([key,name])=>`<button type="button" data-look-tab="${key}" aria-pressed="${key===group}">${t(...name)}</button>`).join('');
 const title=x=>x?t(x.ko,x.en):t('기본','Default');
 const options=[null,...items].map(x=>{
  const key=x?.id||'default',equipped=key===active;
  const label=equipped?t('사용 중','In use'):!x||owned.includes(key)?t('소장 중','Owned'):priceLabel('gold',x.cost,t);
  return `<button type="button" data-look-pick="${key}" aria-pressed="${id===key}" data-equipped="${equipped}">${id===key?uiIcon('check','gl-selected'):''}<span class="gl-sample">${skyArt(x?{[group]:key}:{})}</span><span class="gl-name">${title(x)}<small>${label}</small></span></button>`;
 }).join('');
 const canAfford=s.gold>=price;
 const summary=price?canAfford?t('구매 후 ','After purchase ')+money(s.gold-price):t('부족한 금액 ','Short by ')+money(price-s.gold):t('무료로 변경할 수 있어요.','Switch for free.');
 const action=id===active?t('사용 중','In use'):price?`<span class="payment-label">${priceLabel('gold',price,t)}${t('구매하기','Buy')}</span>`:t('적용하기','Apply');
 return `<section class="gl-studio" data-card-surface="group" data-card-layout="related">
  <div class="gl-tabs" role="group" aria-label="${t('꾸미기 분류','Categories')}">${tabs}</div>
  <div class="gl-preview" aria-live="polite" aria-atomic="true">${skyArt(preview)}<small data-card-part="meta" translate="no">${s.oneSky?t('은하계','Galaxy'):escapeText(zoneTitle(s,currentZone(s),t))} · ${id===active?t('사용 중','In use'):t('미리보기','Preview')}</small><strong data-card-part="title">${title(chosen)}</strong></div>
  ${confirm?'':`<div class="gl-options">${options}</div>`}
  <div class="gl-wallet" data-card-part="meta"><span>${t('보유 ','Balance ')}${money(s.gold)}</span><span data-short="${!canAfford}">${summary}</span></div>
  ${confirm?`<p data-card-part="description">${t('〈'+title(chosen)+'〉 · '+money(price)+'로 구매하고 바로 적용할까요?','Buy and apply '+title(chosen)+' for '+money(price)+'?')}</p><div class="gl-decide" data-card-part="actions"><button data-card-part="action" class="button secondary" data-look-cancel>${t('취소','Cancel')}</button><button data-card-part="action" class="button primary" data-look-commit="${id}">${t('구매 확정','Confirm purchase')}</button></div>`:`<button data-card-part="action" type="button" class="button primary full" data-look-action="${id}" ${id===active||!canAfford?'disabled':''}>${action}</button>`}
  <small class="gl-note" data-card-part="meta">${s.oneSky?t('구매한 장식은 언제든 다시 쓸 수 있어요.','Reuse purchased decorations anytime.'):t('현재 공간에만 적용해요. 구매한 장식은 모든 공간에서 무료로 다시 쓸 수 있어요.','Changes apply to this zone only. Reuse purchases in any zone for free.')}</small>
 </section>`;
}

// All entries reference real unlocks. A quest can still require another action.
export function roadmap({oneSky=false,chapters,furniture,gates,upgrades,limit,t,translate,routes=[],routeGate}){
 const levels=new Map();
 const add=(level,label)=>{
  if(!levels.has(level))levels.set(level,[]);
  levels.get(level).push(label);
 };
 add(90,t('나만의 별자리 만들기','Create your own constellation'));
 add(guestLevel,t('오늘의 손님 · 방문 기록','Daily guest · Guest memories'));
 add(styleLevel,t('별빛 공방 열림','Starlight Studio opens'));
 for(const route of routes){const gate=routeGate(route.id);if(gate>1)add(gate,translate(route.name)+t(' 열림',' opens'));}
 for(const c of chapters){
  add(c.level,translate(c.title));
  if(oneSky)add(c.level,t('먼지가 걷혀요','The dust clears'));else if(zoneCount(c.level)>zoneCount(c.level-1))add(c.level,t('공간 '+zoneCount(c.level)+' 열림','Zone '+zoneCount(c.level)+' opens'));
 }
 for(const f of furniture)add(gates[f.id],translate(f.name)+t(' 획득 임무',' quest'));
 upgrades.forEach((level,i)=>{if(i>=2)add(level,t('설치물 강화 Lv.','Furniture upgrades Lv.')+i);});
 for(let level=2;level<=100;level++)if(limit(level)>limit(level-1))add(level,t('설치물 자리 +1','+1 furniture slot'));
 return [...levels].sort(([a],[b])=>a-b);
}
export function roadView(s,steps,t,compact){
 const next=steps.filter(([l])=>l>s.roomLevel);
 const status=next.length?t('다음 목표','Up next'):t('마지막 은하계에 도착했어요','You reached the final galaxy');
 const limit=next[0]?.[0]||100;
 const label=next.length?status+' · Lv.'+s.roomLevel+' / '+limit:status+' · Lv.100';
 const meter=collectionProgress(label,s.roomLevel,limit,'var(--color-progress-fill)');
 const rows=next.slice(0,compact?1:2).map(([l,items])=>stepView(l,items));
 // Nari already supplies the group surface. Only the full map needs its own.
 return recordGroup([`<div class="gl-meter" data-card-layout="related">${meter}</div>`,...rows],'gl-road','divided',compact?'':'group');
}
export function chapterGoals(steps,lo,hi){
 return recordGroup(steps.filter(([l])=>l>=lo&&l<=hi).map(([l,items])=>stepView(l,items)),'gl-chapter','spaced');
}
export function stepView(level,items){
 return `<p class="gl-stop" data-card-layout="action"><b data-card-part="meta">Lv.${level}</b><span class="gl-goals" data-card-part="description">${items.map(item=>`<span>${item}</span>`).join('')}</span></p>`;
}
