import {motionMs} from './motion-time.mjs?v=public-511-1-nari-empty-20261213';
export function bindPostcardFoil(card, motionEnabled) {
 if (!card) return;
 const finePointer = window.matchMedia('(any-pointer: fine)');
 let touchId = null;
 let releaseTimer;
 function shine(event) {
  if (!motionEnabled()) return;
  const bounds = card.getBoundingClientRect();
  const fraction = (offset, size) => Math.min(1, Math.max(0, offset / size));
  const x = fraction(event.clientX - bounds.left, bounds.width);
  const y = fraction(event.clientY - bounds.top, bounds.height);
  card.style.setProperty('--foil-x', x * 100 + '%');
  card.style.setProperty('--foil-y', y * 100 + '%');
  card.style.setProperty('--foil-tilt-x', (0.5 - y) * 3 + 'deg');
  card.style.setProperty('--foil-tilt-y', (x - 0.5) * 4 + 'deg');
  card.classList.add('foil-active');
 }
 function reset() {
  clearTimeout(releaseTimer);
  touchId = null;
  card.classList.remove('foil-active');
 }
 card.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || event.pointerType !== 'touch') return;
  clearTimeout(releaseTimer);
  touchId = event.pointerId;
  shine(event);
 });
 card.addEventListener('pointermove', event => {
  const inContact = event.pointerId === touchId;
  const hover = event.pointerType !== 'touch' && finePointer.matches;
  if (inContact || hover) shine(event);
 });
 card.addEventListener('pointerup', event => {
  if (event.pointerId !== touchId) return;
  touchId = null;
  releaseTimer = setTimeout(reset, motionMs(getComputedStyle(card), 'postcard-touch-linger'));
 });
 card.addEventListener('pointerleave', event => { if(event.pointerType !== 'touch') reset(); });
 card.addEventListener('pointercancel', reset);
}
