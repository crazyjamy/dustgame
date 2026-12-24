import {spaceItemArt} from './space-items.mjs?v=galaxy-stories-100-20261213';
const shapes={




 bookshelf:'<rect x="7" y="6" width="38" height="41" rx="3" fill="#cbb697"/><path d="M11 25H41M11 42H41" stroke="#9b866d"/><path d="M14 12V24H20V12Z" fill="#a8bfad"/><path d="M24 15L28 13L33 24H28Z" fill="#e0c087"/><path d="M15 31H31V36H15Z" fill="#bea7bf"/>',
 teacup:'<ellipse cx="25" cy="43" rx="21" ry="4" fill="#ded5b8"/><path d="M9 21H37L34 39Q24 45 13 39Z" fill="#bad0bf"/><path d="M37 25Q49 22 45 32Q42 37 36 34"/><ellipse cx="23" cy="22" rx="14" ry="4" fill="#eddfb8"/><path d="M19 15Q14 10 20 5M29 15Q24 10 30 5" stroke="#b7c9ba"/>',
 basket:'<path d="M9 24H43L39 45H13Z" fill="#d7bd91"/><path d="M16 24Q13 4 26 5Q39 4 36 24M9 29H43M12 36H40M19 25L21 44M30 25L29 44" stroke="#ae956d"/><path d="M21 19Q17 9 11 14Q11 22 21 19Z" fill="#b4c599"/>',
 windchime:'<path d="M26 4V12M13 22Q13 10 26 10Q39 10 39 22Z" fill="#bbd5d4"/><path d="M26 22V42M17 23V34M35 23V33"/><ellipse cx="26" cy="43" rx="5" ry="3" fill="#dfc995"/><circle cx="17" cy="36" r="3" fill="#d2b8cb"/><circle cx="35" cy="35" r="3" fill="#c3d2ac"/>',
 hourglass:'<path d="M12 6H40M12 46H40M16 7Q16 20 26 26Q36 32 36 45M36 7Q36 20 26 26Q16 32 16 45" stroke="#a89bb0" stroke-width="3"/><path d="M17 11H35Q33 20 26 23Q19 20 17 11ZM19 42Q22 34 26 32Q30 34 33 42Z" fill="#e4cf9f" stroke="none"/><path d="M26 27V30" stroke="#d4b471"/>',
 musicbox:'<path d="M8 28H44V44Q26 50 8 44Z" fill="#d8b2bd"/><path d="M8 28L15 15H43L44 28Z" fill="#ead0d3"/><path d="M15 17L17 8H43V16" fill="#e4c6cd"/><path d="M44 35H49V41M25 20V31M25 20L34 17V28" stroke="#a391a0"/><ellipse cx="22" cy="31" rx="4" ry="3" fill="#baa6bf"/><ellipse cx="31" cy="28" rx="4" ry="3" fill="#baa6bf"/>',
 catalog:'<rect x="11" y="7" width="30" height="38" rx="6" fill="#e3dfbf"/><path d="M19 7V45M25 18H34M25 25H34M25 32H31"/>',
 residents:'<path d="M7 24L26 8L45 24V44H7Z" fill="#d9cbea"/><path d="M21 44V30H32V44"/><path d="M7 24L26 8L45 24" stroke="#a589c3"/>',








 coin:'<circle cx="26" cy="26" r="19" fill="#efd576"/><circle cx="26" cy="26" r="13" stroke="#c4a052"/><path d="M30 20H24Q19 20 19 26Q19 32 26 32H31V26H26"/>',
 rug:'<ellipse cx="26" cy="30" rx="23" ry="13" fill="#dfb0aa"/><ellipse cx="26" cy="30" rx="17" ry="8" stroke="#f8e3ce"/><path d="M8 37L5 41M16 41L14 45M35 41L37 45M43 37L47 41"/>',
 plant:'<path d="M18 31H36L33 46H21Z" fill="#d8b89a"/><path d="M27 32V16"/><path d="M27 23C12 26 11 12 13 10C24 9 30 15 27 23Z" fill="#aabd91"/><path d="M27 18C26 5 37 4 42 7C42 17 36 22 27 18Z" fill="#bdce9f"/>',
 lamp:'<path d="M26 27V44M17 45H35"/><path d="M17 10H35L43 29H9Z" fill="#ead591"/><path d="M26 29V34" stroke="#d4b252"/>',
 cushion:'<path d="M7 20Q10 13 18 17Q26 11 34 17Q44 13 46 23L44 38Q35 43 27 39Q16 43 8 38Z" fill="#bfcfe0"/><path d="M16 24Q26 20 37 24M14 32Q26 37 40 31" stroke="#eaf0f5"/>',
starlamp:'<path d="M26 6l5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2Z" fill="#dfcce9"/><path d="M26 38v8M17 47h18"/>',
glassjar:'<path d="M17 10h18v6l6 8v19q-15 7-30 0V24l6-8Z" fill="#d4e7df"/><path d="M15 8h22M14 18h24"/><path d="M25 23l3 7 7 2-7 3-3 7-2-7-7-3 7-2Z" fill="#f5dfa0"/>',
wishboard:'<path d="M10 13h32v29H10ZM16 42l-3 6M36 42l3 6" fill="#dbc9ac"/><path d="M17 19h18v15H17Z" fill="#fcf5db"/><path d="M21 23h10M21 28h7M18 7l8-4 8 4"/>',
postbox:'<path d="M9 17q0-11 17-11t17 11v22H9ZM26 39v8M19 48h14" fill="#dcb6bd"/><path d="M15 18h22M16 25h20v10H16Z"/><path d="M16 25l10 7 10-7"/>',
prism:'<path d="M25 8L6 42h39Z" fill="#d4d9ed"/><path d="M3 22h18M31 23l18-8M34 28l15-1M36 33l13 7" stroke="#b6b0d7"/><path d="M25 8v34M6 42l19-10 20 10"/>',
starmobile:'<path d="M26 3v8M7 17q19-12 38 0M12 15v15M26 11v29M40 15v15"/><path d="M12 26l3 6 6 1-5 5 1 6-5-3-5 3 1-6-5-5 6-1ZM40 26l2 4 5 1-4 4 1 5-4-3-4 3 1-5-4-4 5-1Z" fill="#e8d49e"/><circle cx="26" cy="43" r="5" fill="#d8c8df"/>',
workbench:'<path d="M5 22h42v7H5ZM10 29v18M42 29v18M10 37h32" fill="#cbb398"/><path d="M12 9h9v12h-9ZM24 13h7v8h-7ZM34 7h7v14h-7Z" fill="#d5d4b9"/>',
candle:'<ellipse cx="26" cy="44" rx="19" ry="5" fill="#d4c5ac"/><path d="M17 21h18v21q-9 5-18 0Z" fill="#edc7a3"/><path d="M26 20v-5M26 3q12 11 0 14Q14 14 26 3Z" fill="#f4dc8d"/><path d="M17 24q5 8 9 0q5 6 9-1"/>',
blanket:'<path d="M8 12q17-7 35 0l3 29q-18-6-36 2Z" fill="#c1d5c9"/><path d="M11 19q14-6 30 0M12 28q14-6 30 0M11 41v6M19 40v7M28 40v7M37 40v7M45 41v6"/><path d="M24 11l6 28" stroke="#e9edce"/>',
terrarium:'<path d="M18 7h16v10l9 11v14q-17 8-34 0V28l9-11Z" fill="#d4e5d5"/><path d="M11 37q17-10 30 2M25 37V24"/><path d="M25 31q-13-1-10-10 11-1 10 10ZM25 28q0-12 12-9 0 11-12 9Z" fill="#a9c797"/><circle cx="31" cy="12" r="2" fill="#a7d6df"/>'
};
// A few silver facets stay readable both on shop cards and in 24px recipes.
const shade = 'var(--furniture-shade, #aab5c00c)';
const surface = 'var(--furniture-surface, #aab5c01b)';
const highlight = 'var(--furniture-highlight, #aab5c029)';
const outlineColor = 'var(--furniture-outline, #a4abb4)';

const materialShapes = {
 groupSample: `<path d="M10 32q6-10 15-7 8-8 17-3-3 12-14 16-10 4-18-1Z" fill="${surface}"/><path d="M13 32q12 4 23-6"/><circle cx="17" cy="19" r="4" fill="${shade}"/><circle cx="29" cy="13" r="3" fill="${highlight}"/>`,
 raritySample: `<path d="m11 25 7-11 16-3 8 13-13 17-14-4Z" fill="${shade}"/><path d="m11 25 13-4 10-10m-10 10 5 20 6-16 7-1m-18-3 11 4" /><path d="m18 14 6 7 10-10Z" fill="${highlight}"/>`,
 essenceSample: `<path d="M21 9h10v5H21Z" fill="${shade}"/><path d="M22 14v6c0 4-10 8-10 15q0 9 14 9t14-9c0-7-10-11-10-15v-6Z" fill="${surface}"/><path d="M15 32q5-3 11 0t11 0q5 10-11 10T15 32Z" fill="${highlight}"/>`,

 daily: `<path d="M13 37a8 8 0 0 1-1-16 10 10 0 0 1 17-5 8 8 0 0 1 13 7 7 7 0 0 1-2 14Z" fill="${shade}"/><path d="M12 26q2-5 7-4m5-5q4 0 6 4"/>`,
 pop: `<path d="M25 13c2-9 14-7 12 3 9-2 13 9 4 13 6 8-3 15-10 10-3 10-15 7-14-2-9 2-14-8-6-13-6-7 3-15 10-10Z" fill="${shade}"/><circle cx="26" cy="26" r="5" fill="${highlight}"/>`,
 dream: `<path d="m24 8 5 12 12 5-12 5-5 13-5-13-12-5 12-5Z" fill="${surface}"/><path d="M40 7v7m-3.5-3.5h7"/>`,
 common: `<path d="m17 17-4 21q13 5 26 0l-4-21Z" fill="${shade}"/><path d="M20 17v-3a6 6 0 0 1 12 0v3m-17 4h22"/><circle cx="26" cy="30" r="3" fill="${highlight}"/>`,
 rare: `<path d="m13 18 13-9 13 9-3 22H16Z" fill="${surface}"/><path d="m26 18 2.5 6 6.5 1-5 4.5 1 6-5-3-5 3 1-6-5-4.5 6.5-1Z" fill="${shade}"/>`,
 legend: `<path d="m10 19 9-9h14l9 9-16 23Z" fill="${shade}"/><path d="m19 10 3 9 4 23 4-23 3-9m-23 9h32"/><path d="m22 19 4-9 4 9Z" fill="${highlight}"/>`,
 leaf: `<path d="m9 33 7-18 12-7 7 11-6 21-12 4Z" fill="#a1dadb" fill-opacity=".46"/><path d="m16 15 7 7 5-14m-5 14-6 22m6-22 12-3"/><path d="m32 33 7-8 5 4-4 10-8 2Z" fill="#b8e6e7" fill-opacity=".6"/>`,
 spark: `<circle cx="26" cy="26" r="9" fill="${surface}"/><path d="M26 7v5m0 28v5M7 26h5m28 0h5M12 12l4 4m20 20 4 4m-28 0 4-4m20-20 4-4"/>`,
 moon: `<path d="M33 9a18 18 0 1 0 9 27A20 20 0 0 1 33 9Z" fill="${surface}"/><path d="M40 12v6m-3-3h6"/>`,
 dew: `<path d="M26 7c-5 10-14 18-14 26a14 14 0 0 0 28 0c0-8-9-16-14-26Z" fill="${shade}"/><path d="M18 31q-1 7 6 9"/>`,
 ember: `<path d="M29 6q13 17 9 30c-3 12-24 13-25-2q-1-9 8-16-1 8 4 9 7-8 4-21Z" fill="${shade}"/><path d="M26 30q8 9 1 13-8-1-4-9Z" fill="${highlight}"/>`,
 stardust: `<path d="m22 9 3.5 10.5L36 23l-10.5 3.5L22 38l-3.5-11.5L8 23l10.5-3.5Z" fill="${surface}"/><path d="m39 31 2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/><circle cx="39" cy="13" r="1.5" fill="${highlight}"/>`,
 twig: `<path d="m7 30 5-12 12-7 13 4 8 13-5 10-17 4-12-4Z" fill="#b69883" fill-opacity=".55"/><path d="m10 31 10 5 15-2 8-8"/><ellipse cx="21" cy="22" rx="4" ry="2.8"/><path d="M29 27q3-4 6-1"/>`,
 glowShell: `<path d="m7 30 7-12 16-8 12 7-2 14-12 10-14-2Z" fill="#b4cf82" fill-opacity=".58"/><path d="m14 18 12 4 16-5m-16 5 2 19m-15-8 7-11" /><path d="m19 18 10-5 6 3-10 3Z" fill="#dfeab9" stroke="none"/>`,
 moonstone: `<path d="m7 29 6-10 19-4 12 9-2 12-22 4-12-4Z" fill="#707784" fill-opacity=".75"/><path d="m8 29 13 4 21-7m-21 7-1 7"/><path d="m18 22 2-1m7-1 2 1m3 6 2-1m-9-1 1-1" stroke="#cad2d9"/>`,
};

// The guides share glassy highlights, a warm rim and the same facial proportions.
const FAIRIES = {
 keeper: {light:'#efffff',color:'#77ddff',shade:'#5551a5',x:23,y:25},
 nari: {light:'#fff2ff',color:'#e4a6fc',shade:'#693d9f',x:28,y:19}
};
// Keep the pool of light outside the moving pose. Only room guides reveal it.
function guideGround(key,x,tint){
 return `<g class="guide-ground" display="none" pointer-events="none">
  <defs><radialGradient id="${key}-ground">
   <stop stop-color="${tint}" stop-opacity=".36"/>
   <stop offset=".56" stop-color="${tint}" stop-opacity=".14"/>
   <stop offset="1" stop-color="${tint}" stop-opacity="0"/>
  </radialGradient></defs>
  <ellipse cx="${x}" cy="54" rx="19" ry="4.4" fill="url(#${key}-ground)"/>
  <ellipse cx="${x}" cy="54" rx="9" ry="1.45" fill="#080a0d" opacity=".52"/>
 </g>`;
}
let fairySerial=0;
export function fairyArt(id,cls=''){
 if(id==='fairy')return cometMoa('fairy-fairy-'+(++fairySerial),cls);
 if(!Object.hasOwn(FAIRIES,id))return '';
 const {light,color,shade,x,y}=FAIRIES[id], moon=id==='keeper';
 const key='fairy-'+id+'-'+(++fairySerial),fill='url(#'+key+')',glow='url(#'+key+'-light)';
 const ring=front=>`<g class="nari-ring"><g class="guide-follow"><g transform="rotate(-14 28 22)">
  <path d="M3 22A25 9 0 0 ${front?0:1} 53 22" fill="none" stroke="url(#${key}-ring)" stroke-width="3.1"/>
  ${front?'<circle cx="13" cy="29.2" r="1.5" fill="#ffd881"/><path class="nari-gem" fill="#fff6c8" d="M43 25L44 28L47 29L44 30L43 33L42 30L39 29L42 28Z"/>':''}
 </g></g></g>`;
 const silhouette=moon?
  'M31 4C18 1 6 10 6 22C6 34 18 41 30 37C37 35 42 29 42 22C33 26 23 14 31 4Z':
  'M10 21a18 17 0 1 0 36 0a18 17 0 1 0 -36 0Z';
 return `<svg class="material-icon fairy-art ${cls}" data-fairy="${id}" viewBox="0 0 56 52" fill="none" stroke="none" aria-hidden="true">
 <defs>
  <radialGradient id="${key}" cx="54%" cy="43%" r="59%">
   <stop stop-color="${shade}"/><stop offset=".43" stop-color="${shade}"/><stop offset=".79" stop-color="${color}"${moon?' class="lumi-light"':''}/><stop offset="1" stop-color="${light}"/>
  </radialGradient>
  <radialGradient id="${key}-light" cx="45%" cy="76%" r="66%">
   <stop stop-color="${light}"/><stop offset=".45" stop-color="${color}"${moon?' class="lumi-light"':''}/><stop offset="1" stop-color="${color}" stop-opacity="0"/>
  </radialGradient>
  ${moon?`<radialGradient id="${key}-hands" cx="33%" cy="18%" r="90%">
   <stop stop-color="#f7ffff"/><stop offset=".4" stop-color="#88e5ff"/><stop offset="1" stop-color="#6f82de"/>
  </radialGradient>`:''}
  <linearGradient id="${key}-ring" x2="1" y2="0"><stop stop-color="#ad97ff"/><stop offset=".45" stop-color="#fff3ce"/><stop offset="1" stop-color="#ffc4eb"/></linearGradient>
 </defs>
 ${guideGround(key,x,color)}
 <g class="guide-lift"><g class="fairy-pose"><g class="fairy-attitude">
  ${moon?`<g class="lumi-wings" fill="${glow}" opacity=".84"><g class="guide-follow"><path d="M16 34C3 38 -3 19 3 21Q11 23 16 34Z"/><path d="M32 26C59 3 55 34 32 34Z"/></g></g>`:ring(false)}
  <g fill="${fill}">
   <ellipse cx="${x-3}" cy="46" rx="2.7" ry="4"/><ellipse cx="${x+4}" cy="45" rx="2.65" ry="3.8"/>
   <ellipse cx="${x}" cy="40" rx="8" ry="6.6"/>
  </g>
  <path d="${silhouette}" fill="${fill}" stroke="${light}" stroke-width=".25"/>
  <path d="${silhouette}" fill="${glow}"/>
  <ellipse cx="${x-8}" cy="10" rx="4.3" ry="1.3" transform="rotate(-30 ${x-8} 10)" fill="#fff" opacity=".9"/>
  <g fill="#fffbd5"><circle cx="${x-12}" cy="15" r=".75"/><circle cx="${x+1}" cy="9" r=".5"/>
  ${moon?'<path class="lumi-star" d="M37 7L38.5 12L43 13.5L38.5 15L37 20L35.5 15L31 13.5L35.5 12Z"/><circle class="lumi-dust" cx="44" cy="7" r=".9"/>':'<path d="M35 7L36 10L39 11L36 12L35 15L34 12L31 11L34 10Z"/>'}</g>
  <g transform="translate(${x} ${y})">
   <g fill="#ff7494" opacity=".64"><ellipse cx="-10" cy="4" rx="3" ry="1.7"/><ellipse cx="10" cy="4" rx="3" ry="1.7"/></g>
   <g class="fairy-base"><g class="fairy-eyes" fill="#301d4d">
    <ellipse cx="-6" rx="2.1" ry="3.45"/><ellipse cx="6" rx="2.1" ry="3.45"/>
    <g fill="white"><circle cx="-6.5" cy="-1.3" r=".92"/><circle cx="5.5" cy="-1.3" r=".92"/></g>
   </g>
   <g class="fairy-joy" display="none"><path d="M-9 0Q-6 -5.5 -3 0M3 0Q6 -5.5 9 0" stroke="#38214e" stroke-linecap="round" stroke-width="2"/></g>
   <path d="M-2.3 3Q0 4 2.3 3C2.3 7 -2.3 7 -2.3 3" fill="#502148"/>
   <path d="M-1.4 5.3Q0 4.3 1.4 5.3Q0 6.5 -1.4 5.3" fill="#ff799c"/></g><g class="fairy-expression"></g>
  </g>
  ${moon?'':`<g class="nari-wink" display="none" transform="translate(28 19)">
   <ellipse cx="-6" rx="2.35" ry="3" fill="#301d4d"/>
   <circle cx="-6.55" cy="-1" r=".95" fill="#fff"/>
   <path d="M8 -2L3.6 0 8.6 1.3M-2.6 3Q0 6.3 2.7 2.5" stroke="#301d4d" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
  </g>`+ring(true)}
  <g fill="${moon?'url(#'+key+'-hands)':fill}" stroke="${light}" stroke-width=".25">
   <ellipse ${moon?'class="lumi-left" ':'class="nari-left" '}cx="${x-7}" cy="38" rx="3" ry="4.4" transform="rotate(38 ${x-7} 38)"/>
   <ellipse ${moon?'class="lumi-right" ':'class="nari-right" '}cx="${x+7}" cy="38" rx="3" ry="4.4" transform="rotate(-38 ${x+7} 38)"/>
  </g>
 </g></g></g></svg>`;
}

// Moa's hands, plume and face move independently of the collection button.
function cometMoa(key,cls){
 const glow='url(#'+key+'-glow)', jelly='url(#'+key+'-jelly)';
 return `<svg class="material-icon fairy-art comet-moa ${cls}" data-fairy="fairy" viewBox="0 0 56 52" fill="none" stroke="none" aria-hidden="true">
 <defs>
  <radialGradient id="${key}" cx="54%" cy="47%" r="57%">
   <stop stop-color="#693667"/><stop offset=".44" stop-color="#ad476b" class="moa-warm" style="--moa-base:#ad476b;--moa-gold:#ca704d"/><stop offset=".76" stop-color="#ff8163" class="moa-warm" style="--moa-base:#ff8163;--moa-gold:#ffb447"/><stop offset=".92" stop-color="#ffc262"/><stop offset="1" stop-color="#fff1ac"/>
  </radialGradient>
  <radialGradient id="${key}-glow" cx="45%" cy="87%" r="72%">
   <stop stop-color="#fff5ad"/><stop offset=".38" stop-color="#ffbb6b" class="moa-warm" style="--moa-base:#ffbb6b;--moa-gold:#ffdf80"/><stop offset=".72" stop-color="#ff7c73" class="moa-warm" style="--moa-base:#ff7c73;--moa-gold:#ffa451" stop-opacity=".62"/><stop offset="1" stop-color="#f2799d" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="${key}-jelly" x2=".8" y2="1">
   <stop stop-color="#fff7c0"/><stop offset=".32" stop-color="#ffb755"/><stop offset=".67" stop-color="#f17375" class="moa-warm" style="--moa-base:#f17375;--moa-gold:#ffac51"/><stop offset="1" stop-color="#ffe59a"/>
  </linearGradient>
  <linearGradient id="${key}-plume" x2=".2" y2="1">
   <stop stop-color="#fff492"/><stop offset=".22" stop-color="#ff9760" class="moa-warm" style="--moa-base:#ff9760;--moa-gold:#ffc05c"/><stop offset=".51" stop-color="#9d406d"/><stop offset=".77" stop-color="#67316d"/><stop offset="1" stop-color="#ff9e69"/>
  </linearGradient>
 </defs>
 ${guideGround(key,21,'#ffac78')}
 <g class="guide-lift"><g class="fairy-pose"><g class="fairy-attitude"><g class="moa-rest">
  <g stroke="#ffe7a3" stroke-width=".25" fill="${jelly}">
   <ellipse cx="20" cy="46" rx="2.8" ry="4.1" transform="rotate(-20 20 46)"/>
   <ellipse cx="28" cy="45" rx="2.7" ry="3.9" transform="rotate(-26 28 45)"/>
   <path d="M15 39Q15 33 22 32C31 32 36 44 26 46Q15 48 15 39Z" fill="url(#${key})"/>
  </g>
  <g class="moa-tail" stroke="#ffdc8c" stroke-width=".25" fill="url(#${key}-plume)"><g class="guide-follow">
   <path d="M21 14C24 10 34 13 29 8C26 4 32 2 38 4S49 8 50 3C52 13 41 10 39 13S35 22 29 24Z"/>
   <path d="M28 17C42 21 41 7 50 13Q52 15 51 17C47 12 46 20 41 22Q34 26 30 26Z"/>
   <path d="M26 13Q37 12 31 7Q34 4 42 7Q34 6 36 10Q37 14 26 16Z" fill="#ffc976" stroke="none"/>
   <ellipse class="moa-spark" cx="43" cy="2.2" rx="1.45" ry="1.05" fill="${jelly}"/>
   <circle class="moa-spark" cx="54" cy="12" r=".85" fill="#fff6ad" stroke="none"/>
  </g></g>
  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="url(#${key})" stroke="#ffe7a2" stroke-width=".25"/>
  <ellipse cx="22" cy="23.5" rx="17.4" ry="14.8" fill="${glow}"/>
  <path d="M8 20Q14 10 28 12C20 13 22 18 12 19Q17 16 17 15Z" fill="#ffca69" opacity=".65"/>
  <ellipse cx="14" cy="13.4" rx="4.2" ry="1.2" transform="rotate(-26 14 13.4)" fill="#fff9d5"/>
  <g fill="#fffac1"><circle cx="8" cy="19" r=".8"/><circle cx="24" cy="14" r=".56"/><circle cx="34" cy="16" r=".5"/><path class="moa-glint" d="M30 14L30.6 16.4L33 17L30.6 17.5L30 20L29.4 17.5L27 17L29.4 16.4Z"/></g>
  <g fill="#ff5367" opacity=".56"><ellipse cx="10" cy="29" rx="3" ry="1.7"/><ellipse cx="31" cy="29" rx="3" ry="1.7"/></g>
  <g class="moa-freckles" fill="#fff2b2" display="none">
   <circle cx="9" cy="28.6" r=".58"/><circle cx="11" cy="29.3" r=".5"/>
   <circle cx="30" cy="29.3" r=".5"/><circle cx="32" cy="28.6" r=".58"/>
  </g>
  <g class="fairy-base"><g class="fairy-eyes" fill="#431937">
   <ellipse cx="14" cy="25" rx="2.2" ry="3.6"/><ellipse cx="26.5" cy="25" rx="2.2" ry="3.6"/>
   <g fill="white"><circle cx="13.4" cy="23.7" r=".92"/><circle cx="25.9" cy="23.7" r=".92"/></g>
  </g>
  <g class="fairy-joy" display="none"><path d="M11 25Q14 19 17 25M23.5 25Q26.5 19 29.5 25" stroke="#501738" stroke-linecap="round" stroke-width="2"/></g>
  <path d="M18 28Q20 29 22.5 28C22.5 32 18 32 18 28" fill="#6b203e"/>
  <path d="M19 30.4Q20 29.4 21.6 30.4Q20 32 19 30.4" fill="#fa7085"/></g><g class="fairy-expression" transform="translate(20.25 25)"></g>
  <g class="moa-star"><path d="M20.5 33L22 36L25 37.5L22 39L20.5 42L19 39L16 37.5L19 36Z" fill="#fffce0" stroke="#ffcc55" stroke-width=".45"/></g>
  <g fill="${jelly}" stroke="#fff1a1" stroke-width=".25">
   <path class="moa-left" d="M17 40C11 43 10 37 15 35Q20 33 17 40Z"/>
   <path class="moa-right" d="M25 40C31 44 32 38 26 35Q21 33 25 40Z"/>
  </g>
 </g></g></g></g></svg>`;
}

// Collectible room gold: separate from compact wallet and shop icons.
let goldSerial=0;
export function collectibleGoldArt(){
 const key='collectible-gold-'+(++goldSerial);
 return `<svg class="material-icon collectible-gold-art" viewBox="0 0 32 32" aria-hidden="true" fill="none">
 <defs><radialGradient id="${key}" cx="31%" cy="22%" r="82%"><stop stop-color="#fff5c7"/><stop offset=".55" stop-color="#f7d77e"/><stop offset="1" stop-color="#d7a34d"/></radialGradient></defs>
 <circle cx="16" cy="16" r="13.5" fill="#be8842"/>
 <circle cx="16" cy="14.9" r="12.7" fill="url(#${key})"/>
 <circle cx="16" cy="14.9" r="10" stroke="#fff3c0" stroke-opacity=".55" stroke-width=".8"/>
 <path d="M16 7.6Q17.5 13.4 23.2 14.9Q17.5 16.4 16 22.2Q14.5 16.4 8.8 14.9Q14.5 13.4 16 7.6Z" fill="#b98138" fill-opacity=".85"/>
 <path d="M16 7Q17.5 12.8 23.2 14.3Q17.5 15.8 16 21.6Q14.5 15.8 8.8 14.3Q14.5 12.8 16 7Z" fill="#fff3c0"/>
 </svg>`;
}

export function icon(id,cls=''){
 if (id==='fairy'||Object.hasOwn(FAIRIES,id)) return fairyArt(id,cls);
 const material = materialShapes[id];
 const art = material || shapes[id] || materialShapes.dream;
 const stroke = material ? outlineColor : '#716281';
 return `<svg class="material-icon ${material?'supply-art ':''}${cls}" viewBox="0 0 52 52" fill="none" stroke="${stroke}" stroke-width="${material ? .8 : 1.6}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art}</svg>`;
}

export function furnitureArt(id,level=1){
 const lv=Math.max(1,Math.min(10,level));
 const growth=(lv-1)/9;
 const art=spaceItemArt[id]||materialShapes.dream;
 const strokeWidth=(.68+growth*.15).toFixed(2);
 return `<svg class="material-icon furniture-art" viewBox="0 0 52 52" fill="none" stroke="${outlineColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${art}</svg>`;
}
