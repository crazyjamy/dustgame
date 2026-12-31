import {motionMs} from './motion-time.mjs?v=galaxy-stories-100-20261213';
// Shared 24px line icons for game controls. Illustrated game objects use icons.mjs.
// Standard controls adapt useAnimations 3.1.1 artwork to the game’s 24px grid.
// Game-specific symbols retain their original silhouettes. See ICON-GUIDE.md.
// License: assets/useanimations-LICENSE.txt
const sliders = [[4, 14, 10], [12, 8, 16], [20, 16, 8]].map(([x, rest, active]) =>
 `<g style="--slider-shift:${active - rest}px;--rail-active:${active - 6} 6 18">
   <path class="slider-rail" d="M${x} 3v18" stroke-dasharray="${rest - 6} 6 18"/>
   <path class="slider-handle" d="M${x - 3} ${rest}h6"/>
 </g>`
).join('');

// useAnimations 3.1.1 Menu V4 resting shape and Infinity loop.
const infinityPath = 'M-3.264-3.903C-5.706-6.534-10.612-7.135-13.15-4.596C-15.688-2.058-15.688 2.057-13.15 4.597C-10.612 7.135-5.701 6.528-3.259 3.897C-1.196 1.675 1.205-1.657 3.254-3.893C5.679-6.54 10.611-7.135 13.149-4.596C15.688-2.058 15.688 2.057 13.149 4.597C10.611 7.135 5.684 6.545 3.259 3.898C1.21 1.663-1.201-1.68-3.264-3.903Z';
// Visibility V3's 32px eye, pupil and five lashes, scaled to the game's grid.
function visibilityEye(hidden) {
 const open = 'M5 16C5 16 9 8 16 8S27 16 27 16C27 16 23 24 16 24S5 16 5 16Z';
 const shut = 'M5 16C5 16 9 24 16 24S27 16 27 16C27 16 23 24 16 24S5 16 5 16Z';
 function transition(attribute, shown, concealed, duration) {
  const [from, to] = hidden ? [shown, concealed] : [concealed, shown];
  return `<animate attributeName="${attribute}" from="${from}" to="${to}" begin="indefinite" dur="${duration}s" calcMode="spline" keyTimes="0;1" keySplines=".33 0 .67 1"/>`;
 }
 return `<g transform="scale(.75)" stroke-width="2">
  <circle cx="16" cy="${hidden ? 19 : 16}" r="3" opacity="${hidden ? 0 : 1}">
   ${transition('cy', 16, 19, .4)}${transition('opacity', 1, 0, .4)}
  </circle>
  <path d="${hidden ? shut : open}">${transition('d', open, shut, .4)}</path>
  <path d="m1.19 22.28 2.3-1.93m3.03 7.9 1.72-2.46M16 27.81v3m7.88-5.09 1.5 2.6m3.13-7.97 2.3 1.93" opacity="${hidden ? 1 : 0}">
   ${transition('opacity', 0, 1, .57)}
  </path></g>`;
}

const paths = {
 search: '<circle cx="10" cy="10" r="6.8"/><path data-motion="forward" d="m15 15 6 6"/>',
 gift: '<path d="M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C4 9 4 3 8 3c3 0 4 6 4 6s1-6 4-6c4 0 4 6-4 6Z"/>',
 menu4: '<path data-motion="in-left" d="M8.625 7.83h6.75"/><path d="M6 12.13h12"/><path data-motion="in-right" d="M8.625 16.37h6.75"/>',
 infinity: `<g transform="translate(12 12) scale(.75)" stroke-width="2"><g data-motion="beat"><path opacity=".3" d="${infinityPath}"/><path class="infinity-trace" pathLength="100" d="${infinityPath}"/></g></g>`,
 upgrade: '<g data-motion="lift"><path d="M12 18V4m-6 6 6-6 6 6"/></g><path d="M5 21h14"/>',
 home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path data-motion="page" d="M9 22V12h6v10"/>',
 collection: '<rect data-motion="tile" x="3" y="3" width="7" height="7" rx="1"/><rect data-motion="tile" x="14" y="3" width="7" height="7" rx="1" style="--icon-delay:var(--motion-icon-stagger)"/><rect data-motion="tile" x="3" y="14" width="7" height="7" rx="1" style="--icon-delay:var(--motion-icon-stagger)"/><rect data-motion="tile" x="14" y="14" width="7" height="7" rx="1" style="--icon-delay:calc(2 * var(--motion-icon-stagger))"/>',
 bag: '<path d="m3 6 3-4h12l3 4v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 6h18"/><path data-motion="lift" d="M8 10a4 4 0 0 0 8 0"/>',
 storage: '<path d="M21 8v13H3V8m7 4h4"/><rect data-motion="lid" x="2" y="3" width="20" height="5" rx="1"/>',
 shop: '<path d="M4 12v9h16v-9M10 21v-6h4v6"/><path data-motion="lid" d="m2 10 3-7h14l3 7q-2.5 4-6 0-4 4-8 0-3.5 4-6 0Z"/>',
 journal: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18"/><path data-motion="trace" pathLength="1" d="M11 8h6"/>',
 away: '<g stroke="var(--color-tertiary)" transform="translate(5.4 5.4) scale(.55)"><path d="M3 15h6l-6 6h6"/><path d="M12 3h9l-9 9h9"/></g>',
 story: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2Z"/><path data-motion="page" d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7Z"/>',
 detail: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Zm0 0v6h6"/><path data-motion="trace" pathLength="1" d="M8 9h2m-2 4h8m-8 4h8"/>',
 settings: sliders,
 globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 gold: '<circle cx="12" cy="12" r="9"/><circle data-motion="tile" cx="12" cy="12" r="5.5" fill="currentColor" stroke="none"/>',
 sparkle: '<path data-motion="glint" d="M12 2q1 8 10 10-9 2-10 10-1-8-10-10 9-2 10-10Z"/>',
 close: '<path data-motion="turn" d="m6 6 12 12M18 6 6 18"/>',
 dice: '<g data-motion="rotate"><rect x="3" y="3" width="18" height="18" rx="4"/><g fill="currentColor" stroke="none"><circle cx="8" cy="8" r="1.5"/><circle cx="16" cy="8" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="8" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/></g></g>',
 edit: '<path data-motion="write" d="m16 3 5 5L8 21l-6 1 1-6L16 3Zm-2 3 5 5"/>',
 eye: visibilityEye(false),
 eyeOff: visibilityEye(true),
 move: '<g data-motion="tile"><path d="M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3"/></g>',
 incomplete: '<circle cx="12" cy="12" r="8"/>',
 check: '<path data-motion="trace" d="m4 12 5 5L20 6" pathLength="1"/>',
 merge: '<circle data-motion="in-left" cx="5.5" cy="12" r="3.5"/><circle data-motion="in-right" cx="18.5" cy="12" r="3.5"/><path d="M12 9.5v5m-2.5-2.5h5"/>',
 survey: '<circle cx="12" cy="12" r="9"/><path data-motion="turn" d="M12 2v5m0 10v5M2 12h5m10 0h5"/>',
 planet: '<circle cx="12" cy="12" r="7"/><path data-motion="turn" d="M17 6c2-1 4-1 4 0 1 2-2 6-7 9s-9 5-10 3c-1-1 0-3 2-5"/>',
 mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path data-motion="flap" d="m2 6 10 7 10-7"/>',
 recipe: '<path d="M9 3h6m-5 0v7l-5 7a2.5 2.5 0 0 0 2 4h10a2.5 2.5 0 0 0 2-4l-5-7V3"/><path data-motion="turn" d="M8 14h8"/>',
 clock: '<circle cx="12" cy="12" r="10"/><path data-motion="hand" d="M12 6v6l4 2"/>',
 heart: '<path data-motion="heart-pulse" d="M12 20.5C10.2 19.2 3.5 14.6 3.5 9.4c0-2.8 1.9-4.7 4.5-4.7 1.9 0 3.3 1 4 2.6.8-1.6 2.2-2.6 4-2.6 2.6 0 4.5 1.9 4.5 4.7 0 5.2-6.7 9.8-8.5 11.1Z"/>',
 reload: '<g data-motion="rotate"><path d="M22 4v6h-6M2 20v-6h6"/><path d="M4.5 9a8 8 0 0 1 13.2-4L22 10M2 14l4.3 5a8 8 0 0 0 13.2-4"/></g>',
 notice: '<path d="M19 16.5H9l-4.5 3v-3A2.5 2.5 0 0 1 2 14V6.5A2.5 2.5 0 0 1 4.5 4h15A2.5 2.5 0 0 1 22 6.5V14a2.5 2.5 0 0 1-3 2.5Z"/><path data-motion="glint" d="M12 6.9q.7 3 3.35 3.35Q12.7 11 12 13.6q-.7-2.6-3.35-3.35Q11.3 9.9 12 6.9Z"/>',
 help: '<circle cx="12" cy="12" r="9"/><path data-motion="trace" pathLength="1" d="M9.4 8.9c.3-1.1 1.3-1.8 2.6-1.8 1.6 0 2.8 1 2.8 2.5 0 2.2-2.8 2.2-2.8 4.4"/><circle cx="12" cy="17" r=".8" fill="currentColor" stroke="none"/>',
 arrow: '<path data-motion="forward" d="M7 17 17 7M7 7h10v10"/>',
 lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
 moon: '<path data-motion="moon-rock" d="M16.8 3.9a8.8 8.8 0 1 0 3.9 12.8c-3.6 1.2-7.5-.7-8.5-4.2-1-3.4.9-7.1 4.6-8.6Z"/>',
 pin: '<g data-motion="lift"><path d="M9 3h6l-1 6 4 4H6l4-4Z"/><path d="M12 13v8"/></g>',
 flag: '<path d="M4 22V3"/><path data-motion="wave" d="M4 3c3-2 5-1 8 0s5 2 8 0v12c-3 2-5 1-8 0s-5-2-8 0Z"/>',
 cart: '<g data-motion="roll"><path d="M2 3h3l3 12h11l2-9H6"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></g>',
 pageBack: '<path data-motion="back" d="M20 12H4m7-7-7 7 7 7"/>',
 pageNext: '<path data-motion="forward" d="M4 12h16m-7-7 7 7-7 7"/>',
 more: '<path d="M5 12h14M12 5v14"/>',
 skyPoint: '<path d="m12 2 3 6.4 7 1-5 5 .9 7-5.9-3.2L5.8 21.4l1.2-7-5-5 7-1Z"/>',
 previous: '<path data-motion="back" d="m15 18-6-6 6-6"/>',
 next: '<path data-motion="roll" d="m9 18 6-6-6-6"/>',
 send: '<path data-motion="forward" d="m22 2-7 20-4-9-9-4 20-7Zm0 0L11 13"/>',
 download: '<path d="M3 17v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path data-motion="down" d="M12 2v14m-4-4 4 4 4-4"/>',
 upload: '<path d="M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4"/><path data-motion="lift" d="M12 15V3m-5 5 5-5 5 5"/>',
 volume: '<path d="M3 9.5h3.7l4.1-3.7c.7-.6 1.5-.1 1.5.7v11c0 .9-.8 1.3-1.5.7l-4.1-3.7H3Z"/><path data-motion="sound-wave" pathLength="1" d="M15.5 9c1.8 1.6 1.8 4.4 0 6"/><path data-motion="sound-wave" pathLength="1" style="--icon-delay:var(--motion-icon-stagger)" d="M18.4 6.2c3.8 3 3.8 8.6 0 11.6"/>',
};

// The input owns focus, label activation and keyboard state. Only the artwork changes.
export function checkControl(attributes){
 return `<span class="choice-check"><input type="checkbox" ${attributes}>${uiIcon('check')}</span>`;
}

export function uiIcon(name, className = '') {
 const shape = paths[name];
 if (!shape) throw new Error(`Unknown UI icon: ${name}`);
 const classes = className ? `ui-icon ${className}` : 'ui-icon';
 return `<svg class="${classes}" data-icon="${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${shape}</svg>`;
}

// Delegate to the control so keyboard, touch and dynamically rendered screens use
// the same feedback. A price or status icon in a list stays still while reading.
export function bindIconFeedback() {
 const controls = 'button, a[href], summary, [role="button"]';
 const systemMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
 function play(control) {
  if (!control || systemMotion.matches || document.documentElement.matches('.reduce-motion, .simple-effects')) return;
  if (control.matches(':disabled, [aria-disabled="true"], .is-locked') || control.closest('[hidden], [inert]')) return;
  const icon = control.querySelector('.ui-icon [data-motion], .ui-icon .slider-handle')?.closest('.ui-icon');
  if (!icon || icon.closest(controls) !== control || icon.classList.contains('icon-playing')) return;
  icon.classList.add('icon-playing');
  // Allow the last staggered tile to finish. Detached controls need no DOM lookup.
  const timing = getComputedStyle(icon);
  const replayAfter = motionMs(timing, 'icon-gesture') + 2 * motionMs(timing, 'icon-stagger') + motionMs(timing, 'icon-rest');
  window.setTimeout(() => icon.classList.remove('icon-playing'), replayAfter);
 }
 document.addEventListener('pointerover', event => {
  if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
  const control = event.target.closest?.(controls);
  if (control && !(event.relatedTarget instanceof Node && control.contains(event.relatedTarget))) play(control);
 });
 document.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch') play(event.target.closest?.(controls));
 });
 document.addEventListener('focusin', event => {
  if (event.target.matches?.(':focus-visible')) play(event.target.closest(controls));
 });
 document.addEventListener('click', event => {
  const control = event.target.closest?.(controls);
  if (!control) return;
  // Changing tabs and toggles can replace the button in the same click handler.
  requestAnimationFrame(() => play(control.isConnected ? control : control.id && document.getElementById(control.id)));
 }, true);
}
