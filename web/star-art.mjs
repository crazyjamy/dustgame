const outlines = {
  scallop: 'M50 10C62 10 66 19 70 24C84 23 91 31 87 44C96 56 91 66 81 70C82 83 71 89 60 84C53 94 42 94 34 85C22 89 13 81 17 69C6 63 7 51 14 44C10 31 18 23 30 24C33 17 40 10 50 10Z',
  bow: 'M18 19C28 14 40 27 50 34C60 27 72 14 82 19C93 25 84 43 73 50C85 57 91 76 80 82C70 87 60 74 50 67C40 74 30 87 20 82C9 76 15 57 27 50C16 43 7 25 18 19Z',
  arch: 'M16 65V47C16 25 29 13 50 13C71 13 84 25 84 47V68Q84 85 68 85H32Q16 85 16 65Z',
  octagon: 'M35 13H65Q70 13 74 17L84 27Q88 31 88 36V64Q88 70 84 74L74 84Q70 88 65 88H35Q30 88 26 84L16 74Q12 70 12 64V36Q12 31 16 27L26 17Q30 13 35 13Z',
  shell: 'M12 64C12 48 23 31 36 22C53 10 76 14 86 27C99 45 88 54 77 59C68 64 69 81 56 87C39 95 12 84 12 64Z',
  kite: 'M48 10Q53 8 58 13L86 44Q91 50 86 55L54 89Q49 94 45 87L17 59Q12 53 15 46Z',
  crown: 'M13 33Q12 23 20 28L34 36L46 13Q50 7 54 13L66 36L80 28Q88 23 87 33L79 73Q76 86 64 86H36Q24 86 21 73Z',
  wave: 'M11 42C12 27 19 22 29 25C36 27 43 18 51 17C63 16 71 25 73 34C84 35 90 44 89 55C88 68 78 73 72 75C63 86 52 84 44 78C34 85 26 82 22 72C10 66 8 54 11 42Z',
  twin: 'M50 26C58 15 72 14 81 26C91 39 90 64 79 76C71 85 57 84 50 73C42 84 29 85 20 76C9 64 9 39 19 26C28 14 42 15 50 26Z',
  comet: 'M12 56C12 33 33 21 50 24C64 25 76 14 87 16Q93 18 87 26L74 40C84 54 81 72 68 82C49 97 12 83 12 56Z',
  fan: 'M13 68C7 57 14 48 22 43C18 28 29 18 40 22C41 13 57 10 64 22C77 19 87 30 82 43C93 50 94 61 86 71C76 86 24 87 13 68Z',
  cushion: 'M18 17C29 19 38 23 50 23C62 23 71 19 82 17Q91 16 83 33C78 44 79 56 84 68Q91 85 81 84C70 82 61 77 50 77C39 77 30 82 19 84Q9 85 16 68C21 56 22 44 17 33Q9 16 18 17Z',
  // Rounded and expressive silhouettes inspired by Material Shapes.
  scoop: 'M13 47C11 30 20 22 32 26C39 14 57 15 65 24C76 17 89 26 87 40C97 49 92 63 81 67C74 82 61 85 50 80C37 88 25 80 22 72C10 69 6 56 13 47Z',
  puddle: 'M15 63C9 54 17 44 30 40C42 36 39 19 54 22C69 25 65 38 78 39C91 40 97 51 87 60C91 71 79 79 66 76C53 85 35 83 29 74C22 75 14 71 15 63Z',
  slanted: 'M40 20H80C90 20 92 26 88 35L67 75Q63 82 54 82H20C10 82 9 75 13 68L32 28Q35 20 40 20Z',
  hexagon: 'M26 21Q29 16 36 16H64Q71 16 74 21L89 45Q93 51 89 57L74 81Q71 86 64 86H36Q29 86 26 81L11 57Q7 51 11 45Z',
  arrowhead: 'M20 20Q22 12 31 16L87 44Q99 50 87 57L31 84Q22 88 20 80L28 56Q30 50 28 44Z',
  bubble: 'M28 33C25 22 33 14 43 17C51 8 65 13 69 24C83 19 91 31 85 43C97 52 90 65 78 67C73 83 58 87 46 79C33 88 20 79 21 67C7 65 8 48 21 44Q23 37 28 33Z',
  seedPod: 'M50 14C64 13 76 29 72 43C79 56 70 75 57 85Q50 91 43 85C30 75 21 56 28 43C24 29 36 13 50 14Z',
  pentagon: 'M43 14Q50 9 57 14L83 32Q90 37 87 45L76 77Q74 85 66 85H34Q26 85 24 77L13 45Q10 37 17 32Z',
  lemon: 'M14 52C9 44 15 38 24 38C32 23 47 20 60 25C73 20 83 28 83 38C96 44 95 55 84 61C79 76 62 82 50 76C33 83 19 72 18 62Q12 59 14 52Z',
  lavender: 'M22 36C22 27 33 22 39 24C40 13 57 13 60 24C69 21 78 27 78 36C90 37 91 49 83 54C90 63 83 74 73 72C69 84 57 84 50 77C43 84 31 84 27 72C17 74 10 63 17 54C9 49 10 37 22 36Z',
  bell: 'M50 15C59 15 63 22 65 29C77 35 79 49 79 58Q81 65 86 70Q92 76 84 80Q50 88 16 80Q8 76 14 70Q19 65 21 58C21 49 23 35 35 29C37 22 41 15 50 15Z',
  crystal: 'M48 10Q52 7 56 12L72 26Q78 29 78 37V62Q78 69 73 73L54 90Q50 94 46 90L27 73Q22 69 22 62V37Q22 29 28 26Z',
  mushroom: 'M9 47C5 37 17 18 37 16C55 8 81 19 89 35Q99 51 86 56L72 57C78 72 69 84 55 84H45C31 84 22 72 28 57L14 56Q9 55 9 47Z',
  pinwheel: 'M50 27C60 14 76 11 81 21C84 28 77 35 75 40C92 40 97 55 86 61C80 65 74 62 69 63C76 79 64 90 55 83C49 79 48 73 44 70C32 85 16 80 18 67C19 59 26 56 28 51C11 48 10 33 20 28C30 23 41 29 50 27Z',
  flame: 'M21 60C18 46 25 35 36 28C38 39 45 39 49 31C56 21 54 12 60 12C71 13 74 32 72 43C83 49 86 63 79 74C68 94 27 90 21 60Z',
  acorn: 'M13 41C10 26 27 22 40 22C42 14 47 9 52 13Q57 17 55 21C71 21 88 26 87 41C91 48 86 55 79 56C78 70 65 83 54 88Q50 90 46 88C35 83 22 70 21 56C14 55 9 48 13 41Z',
  echo: 'M16 37C16 27 25 20 36 20H64C75 20 84 27 84 37V47C96 55 95 67 85 73C78 79 67 77 61 74Q50 84 39 74C33 77 22 79 15 73C5 67 4 55 16 47Z',
  orbitWave: 'M12 59C5 51 12 42 25 40C35 38 41 24 55 24C68 24 72 35 80 36C91 36 97 46 90 55C86 63 75 63 69 68C59 77 48 79 38 74C25 69 18 69 12 59Z',
  blob: 'M50 12C56 12 56 28 68 33C75 37 88 35 89 43C90 50 77 57 75 67C73 77 80 88 73 90C66 92 58 84 50 84C40 84 33 91 27 89C20 86 26 75 24 67C22 57 10 50 11 43C12 35 26 37 33 33C44 28 44 12 50 12Z',
  round: 'M50 13C72 13 87 28 87 51C87 73 71 87 50 87C28 87 13 73 13 51C13 28 28 13 50 13Z',
  square: 'M32 17H68Q84 17 84 34V68Q84 84 68 84H32Q16 84 16 68V34Q16 17 32 17Z',
  triangle: 'M41 20Q50 6 59 20L86 67Q97 84 77 84H23Q4 84 14 67Z',
  pill: 'M40 24H60C80 24 89 37 89 52C89 68 78 79 60 79H40C22 79 11 68 11 52C11 37 21 24 40 24Z',
  gem: 'M32 15H68L87 39L76 73L50 89L24 73L13 39Z',
  diamond: 'M43 16Q50 9 57 16L84 43Q91 50 84 57L57 84Q50 91 43 84L16 57Q9 50 16 43Z',
  moon: 'M63 15C41 8 20 24 17 48C14 73 32 88 54 87C67 86 78 77 83 66C69 76 56 71 54 60C60 57 65 47 62 41C53 31 58 21 63 15Z',
  flower: 'M50 12C62 12 65 24 66 29C78 24 89 30 89 41C89 50 82 55 76 57C86 65 82 79 72 83C61 88 54 78 50 73C45 81 38 87 28 83C18 79 14 65 24 57C11 53 9 42 14 34C18 27 27 25 34 29C35 23 40 12 50 12Z',
  clover: 'M50 25C60 6 85 12 84 31C84 38 81 44 75 48C93 59 87 82 69 84C60 85 54 80 50 73C45 80 37 86 28 84C12 81 9 58 25 48C7 36 17 11 36 15C42 16 47 19 50 25Z',
  ghost: 'M19 74V48C19 25 32 14 50 14C68 14 81 25 81 48V74Q81 86 73 81L65 74L55 84Q50 89 45 84L35 74L27 81Q19 86 19 74Z',
  heart: 'M50 27C63 8 89 18 88 38C87 60 58 79 50 88C42 79 13 60 12 38C11 18 37 8 50 27Z',
  drop: 'M44 16Q50 7 56 16C66 31 83 47 83 62C83 80 68 89 50 89C32 89 17 80 17 62C17 47 34 31 44 16Z',
  leaf: 'M75 17C92 29 89 53 72 71C57 87 32 89 20 74C9 59 16 37 32 27C47 17 63 23 75 17Z',
  bean: 'M39 19C62 13 86 27 87 48C88 70 78 82 58 81C49 81 46 76 36 78C23 80 13 73 14 60C14 48 19 25 39 19Z',
  cloud: 'M19 47C11 34 23 22 36 24C43 9 67 12 71 29C87 29 92 41 86 53C98 70 81 83 67 79C55 88 40 86 32 78C12 83 6 61 19 47Z',
  fluff: 'M25 28C24 13 42 10 50 22C62 8 80 16 77 30C93 27 98 45 85 51C98 62 87 79 74 74C77 89 59 93 50 81C41 93 23 89 26 74C11 80 3 64 15 52C3 41 12 25 25 28Z',
  ripple: 'M50 15C64 6 75 18 74 29C90 27 94 43 83 51C94 62 84 77 72 73C69 88 57 90 50 81C42 92 26 88 27 74C11 77 6 62 17 51C7 40 15 27 28 30C25 15 39 8 50 15Z',
  moss: 'M14 60C14 47 21 42 27 38C23 24 37 19 45 25C51 12 68 14 72 30C87 30 92 45 85 55C94 68 82 82 65 82H36C23 82 14 74 14 60Z',
  snow: 'M50 11Q56 11 57 21L59 31L69 25Q85 16 85 29L74 42L84 45Q96 51 85 57L74 60L84 72Q87 85 72 79L61 71L57 82Q50 97 43 82L39 71L28 79Q13 85 16 72L26 60L15 57Q4 51 16 45L26 42L15 29Q15 16 31 25L41 31L43 21Q44 11 50 11Z',
  star: 'M50 9Q55 9 57 25L63 37L87 44Q96 47 86 54L69 62L65 85Q63 94 56 86L50 76L40 88Q33 94 32 84L29 62L13 54Q4 49 13 44L36 37L43 19Q46 9 50 9Z',
};

const motifs = {
  dots: '<circle cx="35" cy="30" r="3"/><circle cx="46" cy="26" r="2"/><circle cx="30" cy="39" r="1.6"/>',
  bands: '<path d="M24 36Q37 29 51 31M50 72Q66 74 77 64" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
  specks: '<path d="M38 26l2 4 4 2-4 2-2 4-2-4-4-2 4-2ZM64 65l2 3 3 2-3 1-2 4-1-4-4-1 4-2Z"/>',
  facets: '<path d="M34 23h29l9 12-16-4ZM27 63l14 6 9 12Z"/>',
  waves: '<path d="M31 31q8-8 16 0t16 0M31 67q8-6 16 0t16 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
};

const baseMotifs = {
  blob: 'specks', moon: 'dots', fluff: 'specks', square: 'dots', flower: 'dots', ghost: 'specks', star: 'specks',
  pill: 'bands', triangle: 'facets', leaf: 'bands', moss: 'dots', cloud: 'waves',
  heart: 'dots', diamond: 'facets', ripple: 'waves', clover: 'dots', snow: 'specks',
  drop: 'bands', bean: 'waves', gem: 'facets',
};

const collectionLooks = [
  ['cushion', 'bands'], ['scoop', 'bands'], ['puddle', 'dots'], ['slanted', 'waves'], ['hexagon', 'facets'],
  ['arrowhead', 'facets'], ['bubble', 'waves'], ['scallop', 'specks'], ['seedPod', 'specks'], ['pentagon', 'bands'],
  ['lemon', 'specks'], ['lavender', 'dots'], ['wave', 'facets'], ['crown', 'specks'], ['bell', 'dots'],
  ['twin', 'waves'], ['crystal', 'dots'], ['mushroom', 'specks'], ['pinwheel', 'dots'], ['comet', 'dots'],
  ['arch', 'dots'], ['orbitWave', 'waves'], ['flame', 'bands'], ['shell', 'dots'], ['fan', 'specks'],
  ['octagon', 'bands'], ['bow', 'specks'], ['acorn', 'bands'], ['echo', 'waves'], ['kite', 'bands'],
];

// Level two introduces one broad feature. The adult outline supplies the finer detail.
const grain = 'M23 55C23 45 34 37 48 36C62 33 77 41 77 54C78 65 66 72 50 72C34 73 23 67 23 55Z';
const bead = 'M50 29C62 29 71 40 71 54C71 68 61 76 49 76C35 76 28 67 28 54C28 42 36 29 50 29Z';
const sliver = 'M29 52C32 40 48 32 60 33C71 34 75 44 71 55C68 66 56 73 42 72C30 71 25 63 29 52Z';
const buds = {
  corner: 'M29 37Q34 32 48 32L65 32Q77 33 78 46L78 58Q77 70 64 72L38 72Q24 70 24 58L24 49Q24 42 29 37Z',
  facet: 'M45 28Q51 24 57 29L74 44Q81 50 75 59L57 74Q50 79 43 73L27 59Q21 53 27 45Z',
  tip: 'M27 55C27 45 38 44 43 34Q50 21 56 33C60 43 76 43 76 56C76 68 65 75 50 75C35 75 25 68 27 55Z',
  petals: 'M50 34C59 25 71 30 74 42C81 53 75 70 61 72Q50 76 39 72C25 70 19 53 26 42C29 30 41 25 50 34Z',
  cloud: 'M24 50C21 42 30 33 39 35C44 26 59 25 65 36C76 35 82 47 77 56C77 67 64 74 50 72C37 76 22 69 23 59Q21 55 24 50Z',
  dome: 'M24 57C24 40 36 28 50 28C65 28 77 40 77 57Q79 68 68 71Q50 76 32 71Q21 69 24 57Z',
  sweep: 'M25 55C25 42 37 34 48 33C57 33 65 26 71 29C76 32 71 41 75 48C81 65 64 77 47 75C34 74 23 68 25 55Z',
  long: 'M19 55C19 43 31 37 43 37L57 36C71 36 82 41 82 53C82 65 69 70 57 69L42 70C29 71 19 67 19 55Z',
};
const budFamilies = {
  corner: ['square', 'octagon', 'cushion', 'slanted', 'pentagon'],
  facet: ['diamond', 'gem', 'hexagon', 'crystal', 'kite'],
  tip: ['blob', 'star', 'crown', 'triangle', 'drop', 'arrowhead', 'flame'],
  petals: ['clover', 'flower', 'bow', 'heart', 'lavender', 'pinwheel', 'twin'],
  cloud: ['fluff', 'snow', 'cloud', 'ripple', 'scallop', 'wave', 'moss', 'bubble', 'fan', 'scoop'],
  dome: ['ghost', 'arch', 'bell', 'acorn', 'mushroom', 'echo'],
  sweep: ['moon', 'shell', 'comet', 'bean', 'leaf', 'lemon'],
  long: ['pill', 'puddle', 'seedPod', 'orbitWave'],
};
const grains = { corner: grain, facet: bead, tip: bead, petals: bead, cloud: grain, dome: bead, sweep: sliver, long: grain };
const familyFor = new Map(Object.entries(budFamilies).flatMap(([family, names]) => names.map(name => [name, family])));
const mixPoint = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// Sample our closed, absolute SVG paths by arc length so a long edge and a tiny
// corner receive proportional space, regardless of the number of Bézier commands.
function perimeter(path) {
  const points = [];
  for (const [, command, args] of path.matchAll(/([MLHVQCZ])([^MLHVQCZ]*)/g)) {
    const v = args.trim().split(/\s+/).map(Number);
    const start = points.at(-1);
    switch (command) {
      case 'M': case 'L': points.push(v); break;
      case 'H': points.push([v[0], start[1]]); break;
      case 'V': points.push([start[0], v[0]]); break;
      case 'Z': points.push(points[0]); break;
      default: {
        const controls = [start, v.slice(0, 2), v.slice(2, 4)];
        if (command === 'C') controls.push(v.slice(4, 6));
        for (let i = 1; i <= 10; i++) {
          let row = controls;
          while (row.length > 1) row = row.slice(1).map((next, j) => mixPoint(row[j], next, i / 10));
          points.push(row[0]);
        }
      }
    }
  }
  const lengths = [0];
  for (let i = 1; i < points.length; i++) lengths.push(lengths[i - 1] + distance(points[i - 1], points[i]));
  let end = 1;
  const count = 48;
  return Array.from({ length: count }, (_, i) => {
    const target = lengths.at(-1) * i / count;
    while (lengths[end] <= target) end++;
    return mixPoint(points[end - 1], points[end], (target - lengths[end - 1]) / (lengths[end] - lengths[end - 1]));
  });
}

function winding(points) {
  return Math.sign(points.reduce((area, [x, y], i) => {
    const next = points[(i + 1) % points.length];
    return area + x * next[1] - y * next[0];
  }, 0));
}

function intermediatePaths(bud, adult) {
  const from = perimeter(bud), to = perimeter(adult);
  if (winding(from) !== winding(to)) to.reverse();
  // Match the closest rotation of the two contours before blending. A crescent
  // and its bud, for example, start at different places in their source SVGs.
  const n = to.length;
  let offset = 0, best = Infinity;
  for (let shift = 0; shift < n; shift++) {
    const cost = from.reduce((sum, p, i) => sum + distance(p, to[(i + shift) % n]) ** 2, 0);
    if (cost < best) { best = cost; offset = shift; }
  }
  const coord = point => point.map(v => Number(v.toFixed(1))).join(' ');
  function blend(amount) {
    const ring = from.map((p, i) => mixPoint(p, to[(i + offset) % n], amount));
    const middle = i => coord(mixPoint(ring[i], ring[(i + 1) % n], .5));
    return 'M' + middle(n - 1) + ring.map((p, i) => 'Q' + coord(p) + ' ' + middle(i)).join('') + 'Z';
  }
  return [blend(.34), blend(.68)];
}

const pathsByOutline = new Map();
const levelIndex = level => Math.max(1, Math.min(level, 5)) - 1;
export const starLevelScale = level => [.76, .83, .89, .95, 1][levelIndex(level)];
export const crescentFaceInset = (shape, level) => shape === 'moon' ? [0, 0, 3, 6, 9][levelIndex(level)] : 0;

export function starAppearance(shape, stage = 2, level = [1, 2, 5][stage]) {
  const variant = shape.startsWith('soft-') ? Number(shape.slice(5)) : 0;
  const [name, motif] = collectionLooks[variant - 1] || [shape, baseMotifs[shape]];
  const index = levelIndex(level);
  const family = familyFor.get(name) || 'cloud';
  const bud = buds[family], adult = outlines[name] || outlines.round;
  if (index === 0) return { path: grains[family], pattern: '' };
  if (index === 1) return { path: bud, pattern: '' };
  if (index === 4) return { path: adult, pattern: motifs[motif] || '' };
  if (!pathsByOutline.has(name)) pathsByOutline.set(name, intermediatePaths(bud, adult));
  return { path: pathsByOutline.get(name)[index - 2], pattern: '' };
}

// Use the same soft light in the catalog, on the planet and in the canvas map.
export const starFace = '#352743';

function blendLight(first, second, amount) {
  const channel = (hex, i) => parseInt(hex.slice(i, i + 2), 16);
  const channels = [1, 3, 5].map(i => Math.round(channel(first, i) * (1 - amount) + channel(second, i) * amount));
  return `rgb(${channels.join(', ')})`;
}

export function starLight(color, rarity) {
  const rare = rarity === 'legend';
  return [
    [0, blendLight(color, rare ? '#fff1db' : '#fff4e7', .78)],
    [.47, blendLight(color, '#ffffff', rare ? .42 : .30)],
    [.76, blendLight(color, rare ? '#a6e7fb' : '#c9b3ff', .61)],
    [1, blendLight(color, rare ? '#e9b5f2' : '#e7c9f8', .74)],
  ];
}
