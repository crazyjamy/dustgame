import{roomResidents}from'./adventures.mjs?v=galaxy-stories-100-20261213';
import{DUSTS,RARITIES}from'./dust-data.mjs?v=galaxy-stories-100-20261213';
export const THEMES=[
 {id:'neighbors',name:'작은 이웃들',description:'서로 다른 버릇을 가진 첫 다섯 친구가 한집에 모여요.',members:['crumb','soot','pink','puff','violet'],reward:'다섯 친구 액자',color:'#e6c58c'},
 {id:'forest',name:'풀잎 산책',description:'혜성 얼음 정수에서 태어난 친구들과 작은 숲을 완성해요.',members:DUSTS.filter(d=>d.essence==='leaf').map(d=>d.id),reward:'풀잎 가랜드',color:'#b8ce9c'},
 {id:'moon',name:'달빛 친구들',description:'달빛 정수의 친구들이 모이면 은하계에도 작은 달이 떠요.',members:DUSTS.filter(d=>d.essence==='moon').map(d=>d.id),reward:'달조각 벽등',color:'#c5b8dc'}
];
export const knownDust=(s,id)=>s.collectionBook.discovered.includes(id);
export const essenceRoute=id=>({leaf:'bookshelf',dew:'bookshelf',spark:'window',ember:'window',moon:'moonpath',stardust:'moonpath'}[id]);
export function syncCollection(s){const b=s.collectionBook;if(!b)return s;for(const id of [...s.dusts.map(d=>d.id),...(s.life?.postcards||[]).map(p=>p.dustId)])if(!b.discovered.includes(id))b.discovered.push(id);return s;}
export function themeProgress(s,id){syncCollection(s);const theme=THEMES.find(t=>t.id===id);if(!theme)return null;const found=theme.members.filter(id=>knownDust(s,id));return {theme,found,missing:theme.members.filter(id=>!knownDust(s,id)),complete:found.length===theme.members.length,claimed:s.collectionBook.claimed.includes(id)};}
// Keep ties in catalog order. Pinning a star must not reorder the cards.
export function themeBoard(s){
 const rows=THEMES.map(t=>themeProgress(s,t.id));
 const ready=rows.filter(p=>p.complete&&!p.claimed);
 const active=rows.filter(p=>!p.complete).sort((a,b)=>a.missing.length-b.missing.length);
 const claimed=rows.filter(p=>p.claimed);
 return {ready,active,claimed};
}
export function initCollection(s){
 if(s.collectionBook===undefined)s.collectionBook={version:1,discovered:[],target:null,claimed:[],placed:[]};const b=s.collectionBook;
 if(!b||b.version!==1)throw Error('invalid collection');
 for(const key of['discovered','claimed','placed'])if(!Array.isArray(b[key])||new Set(b[key]).size!==b[key].length||!b[key].every(id=>key==='discovered'?DUSTS.some(d=>d.id===id):THEMES.some(t=>t.id===id)))throw Error('invalid collection list');
 if(b.target!==null&&!DUSTS.some(d=>d.id===b.target)||b.placed.some(id=>!b.claimed.includes(id)))throw Error('invalid collection target');
 syncCollection(s);if(b.claimed.some(id=>!themeProgress(s,id).complete))throw Error('unearned collection reward');return s;
}
export function setCollectionTarget(s,id){if(id!==null&&!DUSTS.some(d=>d.id===id))return false;s.collectionBook.target=id;return true;}
export function targetDust(s){return DUSTS.find(d=>d.id===s.collectionBook.target)||DUSTS.find(d=>d.id===THEMES.flatMap(t=>t.members).find(id=>!knownDust(s,id)))||DUSTS.find(d=>!knownDust(s,d.id))||null;}
// Read-only: Nari can preview another star without synchronizing or changing the book.
export function suggestedStar(s){
 const target=s.collectionBook.target;
 const missing=id=>id!==target&&!knownDust(s,id);
 const near=THEMES.filter(t=>t.members.includes(target));
 const id=[...near,...THEMES].flatMap(t=>t.members).find(missing);
 return DUSTS.find(d=>d.id===id)||DUSTS.find(d=>missing(d.id));
}
// 핀은 직접 정했고 아직 만나지 못한 별에만 붙는다. 만나고 나면 같은 테마의 다음 별을 추천한다.
export function nextGoalStar(s){
 const target=s.collectionBook.target,missing=id=>!knownDust(s,id),pinned=!!target&&missing(target);
 const near=target?THEMES.filter(t=>t.members.includes(target)):[];
 const id=pinned?target:suggestedStar(s)?.id;
 if(!id)return null;
 const theme=(near.find(t=>t.members.includes(id))||THEMES.find(t=>t.members.includes(id)));
 return {dust:DUSTS.find(d=>d.id===id),pinned,theme:theme?themeProgress(s,theme.id):null};
}
export function materialNeeds(s,id){const d=DUSTS.find(d=>d.id===id);if(!d)return [];const cost=RARITIES.find(r=>r.id===d.rarity).cost;return [['group',d.group,1],['rarity',d.rarity,1],['essence',d.essence,cost]].map(([key,id,need])=>({key,id,need,have:s.materials[key][id],missing:Math.max(0,need-s.materials[key][id])}));}
export function claimTheme(s,id){const p=themeProgress(s,id);if(!p||!p.complete||p.claimed)return {ok:false};s.collectionBook.claimed.push(id);s.collectionBook.placed.push(id);return {ok:true,theme:p.theme};}
export function toggleThemeDecor(s,id){if(!s.collectionBook.claimed.includes(id))return false;const b=s.collectionBook;b.placed=b.placed.includes(id)?b.placed.filter(x=>x!==id):[...b.placed,id];return true;}
export function routeCollection(s,route){const letters=(s.life?.postcards||[]).filter(p=>p.route===route),sent=new Set(letters.map(p=>p.dustId));return {letters,missing:DUSTS.filter(d=>!sent.has(d.id)),candidates:roomResidents(s).filter(d=>!sent.has(d.id)).filter((d,i,a)=>a.findIndex(x=>x.id===d.id)===i)};}
