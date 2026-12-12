export const skyLevel=90;
const paths=[
 [[10,32],[30,75],[49,40],[68,68],[90,21]],
 [[10,72],[28,44],[52,21],[74,36],[90,64]],
 [[16,38],[82,67],[51,17],[32,80],[86,29]]
];
export function validSky(s,sky){
 return s.roomLevel>=skyLevel && typeof sky?.name==='string' && sky.name.length<=16 &&
  sky.name.trim()===sky.name && !/[\p{Cc}\p{Cs}]/u.test(sky.name) &&
  Number.isInteger(sky.shape)&&!!paths[sky.shape] && Array.isArray(sky.ids) &&
  sky.ids.length===5 && new Set(sky.ids).size===5 && sky.ids.every(id=>s.collectionBook.discovered.includes(id));
}
export function drawSky({shape,ids},portrait){
 const points=paths[shape];
 return `<div class="my-sky" aria-hidden="true"><svg viewBox="0 0 100 50" preserveAspectRatio="none">
 ${[5,13,26,46,57,64,75,89,94,31,39,8,66,84,53,22,40,76,18].map((x,i)=>`<circle cx="${x}" cy="${(i*17+8)%48}" r="${i%3===0?.34:.19}" fill="currentColor"/>`).join('')}
 ${[5,ids.length].map((length,i)=>`<polyline points="${points.slice(0,length).map(([x,y])=>x+','+y/2).join(' ')}" fill="none" stroke="currentColor" stroke-width=".5" ${i?'':'opacity=".36" stroke-dasharray="1 1.5"'}/>`).join('')}</svg>
 ${points.map(([x,y],i)=>`<span style="left:${x}%;top:${y}%">${ids[i]?portrait(ids[i]):i+1}</span>`).join('')}</div>`;
}
