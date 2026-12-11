// Paths use the same 52 × 52 coordinates as the underlying furniture artwork.
export const designs = {
  rug: {name:'잎새 고리', en:'Leaf orbit', material:0, path:'M33 32q0-8 7-9 1 6-7 9Zm0 0q6-3 11 0-3 5-11 0Z'},
  plant: {name:'새싹 지지대', en:'Sprout stake', material:0, path:'M31 41V26l-4-5m4 5 5-7'},
  lamp: {name:'결정 등갓', en:'Crystal shade', material:1, path:'m15 21 4-9 12-2 7 10-12 5Z m4-9 7 13 5-15'},
  cushion: {name:'암석 착륙발', en:'Stone landing feet', material:0, path:'M3 40h10v3H3Zm36 0h10v3H39Z'},
  bookshelf: {name:'잎갈피', en:'Leaf bookmark', material:0, path:'M30 29q9 0 6 10-8-2-6-10Z'},
  teacup: {name:'물결 테두리', en:'Wave trim', material:1, path:'M15 33q3-5 7-1t7 0 8-1'},
  basket: {name:'표본 이름표', en:'Specimen tag', material:0, path:'M36 21l5 6m-6-2 7-2 4 8-8 3Z'},
  windchime: {name:'바람 방울', en:'Chime bell', material:1, path:'M38 31v6m0-1q-5 0-5 7h10q-1-7-5-7Z'},
  hourglass: {name:'초승달 시곗바늘', en:'Crescent hand', material:2, path:'M26 27l2-12m-2-3q-5 7 4 8-7 4-9-2-1-4 5-6Z'},
  musicbox: {name:'결정 다이얼', en:'Crystal dial', material:1, path:'M26 28a5 5 0 1 0 .1 0Zm0 5 3-3'},
  starlamp: {name:'감람석 날개', en:'Olivine wings', material:1, path:'M10 19l-6-5 1 8 9 1Zm33 0 5-5-1 8-8 1Z'},
  glassjar: {name:'결정 마개', en:'Crystal stopper', material:1, path:'m21 7 4-4 6 2 1 5-6 3-5-3Z'},
  wishboard: {name:'메아리 접시', en:'Echo dish', material:1, path:'M13 15q6 11 17 14m-12-12 12 12m-5-11 5 11'},
  postbox: {name:'엽서 표찰', en:'Postcard plaque', material:0, path:'M16 29h20v10H16Zm1 0 9 6 9-6'},
  prism: {name:'감람석 모서리', en:'Olivine edge', material:1, path:'M23 10l15 27h-4L22 15Z'},
  starmobile: {name:'쌍둥이 달', en:'Twin crescents', material:2, path:'M12 13q-4 6 4 7-8 4-9-2 0-4 5-5Zm28 18q4 6-4 7 8 4 9-2 0-4-5-5Z'},
  workbench: {name:'표본 받침', en:'Sample stand', material:0, path:'M12 26h13v3H12Zm2 3v3m9-3v3'},
  candle: {name:'일식 고리', en:'Eclipse rim', material:2, path:'M27 10q-14 10 0 22-13-2-12-12 0-7 12-10Z'},
  blanket: {name:'은빛 방패 테두리', en:'Silver shield rim', material:2, path:'M7 32l19 10 19-10-1 4-18 9L8 36Z'},
  terrarium: {name:'위성 결정', en:'Satellite crystal', material:2, path:'M37 33l6-7 5 9-7 8Z m6-7-2 17'},
  woodStool: {name:'납작돌 발판', en:'Flat stone footrest', material:0, path:'m12 34 6-5 16-1 5 5-5 4-16 1Z'},
  shellLamp: {name:'작은 쌍결정', en:'Twin crystals', material:1, path:'m30 31 2-6 4 1 1 5-4 3Z m7 3 2-4 3 1-1 4-3 1Z'},
  moonShelf: {name:'그믐달 받침', en:'Crescent bracket', material:2, path:'M36 31q-7 7 0 12-10-1-9-10Z'},
};
const palettes = [
  ['#705a3b','#c5af7f'],
  ['#647644','#bed292'],
  ['#76748d','#bbb9d6']
];
export const designCost = design => design.material === 0 ? 2 : 1;

export function designLayer(id) {
  const {material,path} = designs[id];
  const [fill,stroke] = palettes[material];
  return `<g class="furniture-ornament" fill="${fill}" stroke="${stroke}" stroke-width="1.5"><path d="${path}"/></g>`;
}

// Only newly crafted ornaments cost gold; owned variants switch for free.
export const ornamentGoldCost=choice=>choice==='old'?120:choice==='new'?240:0;
