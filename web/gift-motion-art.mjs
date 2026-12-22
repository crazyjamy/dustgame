import {roomBud} from './room-star-growth.mjs?v=galaxy-stories-100-20261213';
import {starEyes} from './star-eyes.mjs?v=eye-curves-1';
// Preview-only portrait renderer copied from the existing game's dustArt.
import {DUSTS,STAGES} from './dust-data.mjs';
import {starAppearance,starLevelScale,crescentFaceInset,starLight,starFace} from './star-art.mjs';
const getDust=id=>DUSTS.find(d=>d.id===id);
const growthName=rank=>STAGES[Math.min(rank,STAGES.length)-1];
let dustArtSequence=0;
export function dustArt(id, s=0, extra='', rank=[1,2,5][s]){
 const d=getDust(id);
 const hidden=extra.includes('silhouette'),mature=s===2,calm=mature&&extra.includes('story-finished');
 const glowing=d.rarity==='legend'&&!hidden;
 const {path,pattern}=starAppearance(d.shape,s,rank);
 // A flat SVG avoids filter-compositing artifacts while scrolling on mobile.
 if(hidden)return `<span class="dust-art ${extra}" role="img" aria-label="아직 만나지 못한 별"><svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(50 50) scale(${starLevelScale(rank)}) translate(-50 -50)"><path d="${path}" fill="var(--color-outline)"/></g></svg></span>`;

 const showPattern=!hidden&&!!pattern;
 const artId=hidden?0:++dustArtSequence;
 const gradientId='dust-glow-'+artId;
 const reflectionId='dust-reflection-'+artId;
 const face=starFace;
 const clipId='dust-pattern-'+artId;
 const mouth=s===1?'M47 58Q50 61 53 58':!calm&&d.shape==='square'?'M46 59Q50 54 54 59':'M45 57Q50 63 55 57';
 const faceInset=crescentFaceInset(d.shape,rank);
 const bud=roomBud(id,rank,extra,gradientId);
 const eyes=starEyes(face,{young:bud?.young,sleepy:calm||mature&&d.expression==='sleepy',wink:mature&&d.expression==='wink'});
 const expression=s===0?'':mature&&!calm&&d.expression==='surprised'?`<ellipse cx="50" cy="59" rx="2.5" ry="3.2" fill="${face}"/>`:`<path class="dust-mouth" d="${mouth}" stroke="${face}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 return `<span class="dust-art ${extra} ${hidden?'':'pastel-star'} ${glowing?'rare-glow':''}" role="img" aria-label="${hidden?'아직 만나지 못한 별':d.name+' '+growthName(rank)}" style="--dust-color:${d.color};--dust-face:${face}"><svg viewBox="0 0 100 100" aria-hidden="true">
 ${!hidden?`<defs>
 <linearGradient id="${gradientId}" x1="14%" y1="5%" x2="82%" y2="100%">${starLight(d.color,d.rarity).map(([offset,color])=>`<stop offset="${offset}" stop-color="${color}"/>`).join('')}</linearGradient>
 <radialGradient id="${reflectionId}" cx="24%" cy="17%" r="58%">
 <stop offset="0" stop-color="#fff" stop-opacity=".72"/><stop offset=".38" stop-color="#f6fcff" stop-opacity=".27"/><stop offset="1" stop-color="#f6fcff" stop-opacity="0"/>
 </radialGradient>
 </defs>`:''}
 ${showPattern?`<defs><clipPath id="${clipId}"><path d="${path}"/></clipPath></defs>`: ''}
 <g transform="translate(50 50) scale(${starLevelScale(rank)}) translate(-50 -50)"><g class="dust-body"><path d="${path}" fill="${hidden?d.color:'url(#'+gradientId+')'}"/>
 ${hidden?'':`<path d="${path}" fill="url(#${reflectionId})" stroke="${glowing?'#fff8':'#fff4'}" stroke-width="${glowing?'1.3':'.75'}" stroke-linejoin="round"/>`}
 ${bud?.glow||''}
 ${hidden?'':`${showPattern?`<g class="star-pattern" clip-path="url(#${clipId})" fill="currentColor" color="${face}" opacity=".24">${pattern}</g>`: ''}
 ${mature&&!calm&&d.expression==='shy'?`<g fill="${face}" opacity=".18"><ellipse cx="35" cy="55" rx="4" ry="2"/><ellipse cx="65" cy="55" rx="4" ry="2"/></g>`:''}
 <g transform="translate(${-faceInset} ${faceInset})"><g class="pet-gaze"><g class="dust-eyes" fill="${face}">${eyes}</g><g class="base-mouth">${expression}</g>${s===0?'':'<path class="reaction-mouth" d="M45 57Q50 63 55 57" fill="none" stroke="'+face+'" stroke-width="2.6" stroke-linecap="round" opacity="0"/>'}</g></g>`}</g></g></svg></span>`;
}
