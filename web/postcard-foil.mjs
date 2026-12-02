import {motionMs} from './motion-time.mjs';
export function bindPostcardFoil(card, motionEnabled) {
 if (!card) return;
 const finePointer = window.matchMedia('(any-pointer: fine)');
 const isNote = card.classList.contains('observation-note');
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
 const noteMouse = event => isNote && event.pointerType === 'mouse';
 card.addEventListener('pointerenter', event => {
  if (noteMouse(event)) shine(event);
 });
 card.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || noteMouse(event) || (!isNote && event.pointerType !== 'touch')) return;
  clearTimeout(releaseTimer);
  touchId = event.pointerId;
  shine(event);
 });
 card.addEventListener('pointermove', event => {
  const inContact = event.pointerId === touchId;
  const hover = isNote ? noteMouse(event) : event.pointerType !== 'touch' && finePointer.matches;
  if (inContact || hover) shine(event);
 });
 card.addEventListener('pointerup', event => {
  if (event.pointerId !== touchId) return;
  if (isNote) return reset();
  touchId = null;
  releaseTimer = setTimeout(reset, motionMs(getComputedStyle(card), 'postcard-touch-linger'));
 });
 card.addEventListener('pointerleave', event => { if(event.pointerType !== 'touch') reset(); });
 card.addEventListener('pointercancel', reset);
}
