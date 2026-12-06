import {motionMs} from './motion-time.mjs';
import letters from './final-postcard-text.mjs';

// Use the same distance and axis tolerance as the first-day guide.
function bindPostcardSwipe(stage, flip) {
  let start = null;
  let resetTimer;
  function moveLight(event) {
    clearTimeout(resetTimer);
    const bounds = stage.getBoundingClientRect();
    const fraction = (offset, size) => Math.max(0, Math.min(1, offset / size));
    const x = fraction(event.clientX - bounds.left, bounds.width);
    const y = fraction(event.clientY - bounds.top, bounds.height);
    stage.style.setProperty('--letter-light-x', (100 * x) + '%');
    stage.style.setProperty('--letter-light-y', (100 * y) + '%');
  }
  function release() {
    clearTimeout(resetTimer);
    start = null;
    stage.style.removeProperty('--letter-light-x');
    stage.style.removeProperty('--letter-light-y');
  }
  stage.onpointerdown = event => {
    if (!event.isPrimary) {
      release();
      return;
    }
    if (event.button !== 0) return;
    start = {id: event.pointerId, x: event.clientX, y: event.clientY};
    moveLight(event);
    stage.setPointerCapture(event.pointerId);
  };
  stage.onpointermove = event => {
    if (!start && event.pointerType === 'mouse') {
      moveLight(event);
      return;
    }
    if (event.pointerId !== start?.id) return;
    const dx = Math.abs(event.clientX - start.x);
    const dy = Math.abs(event.clientY - start.y);
    if (event.pointerType === 'touch' && dy >= 12 && dx < dy * 1.4) release();
    else moveLight(event);
  };
  stage.onpointerup = event => {
    if (event.pointerId !== start?.id) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    start = null;
    if (Math.abs(dx) >= 48 && Math.abs(dx) >= Math.abs(dy) * 1.4) {
      release();
      flip(Math.sign(dx));
    } else if (event.pointerType !== 'mouse') {
      resetTimer = setTimeout(release, motionMs(getComputedStyle(stage), 'postcard-touch-linger'));
    }
  };
  stage.onpointerleave = event => {
    if (!start && event.pointerType === 'mouse') release();
  };
  stage.onpointercancel = stage.onlostpointercapture = event => {
    if (event.pointerId === start?.id) release();
  };
}

export function mountFinalPostcard(root, {star, art, esc, language, oldName, newName, date, memory}) {
  const lang = language === 'en' ? 'en' : 'ko';
  const letter = letters[star.id][lang];
  const english = lang === 'en';
  const frontLabel = english ? 'Front · Farewell' : '앞면 · 마지막 인사';
  const backLabel = english ? 'Back · First hello' : '뒷면 · 첫인사';
  const viewFront = english ? 'View front' : '앞면 보기';
  const viewBack = english ? 'View back' : '뒷면 보기';
  function side(back) {
    const name = back ? 'back' : 'front';
    return `<div class="final-letter-side" data-side="${name}" aria-hidden="${back}">
      <article class="postcard-paper star-record-card" style="--record-color:${esc(star.color)}">
        <div class="final-letter-face${back ? ' is-back' : ''}">
          <small>${back ? backLabel : frontLabel}</small>
          <span class="final-letter-stamp" aria-hidden="true">${art(star.id, back ? 0 : 2, back ? '' : 'story-finished', back ? 1 : 6)}</span>
          <h3>${esc(letter.title)}</h3><p>${esc(letter[name])}</p>${date?`<small>${esc(back ? oldName : memory)}</small><footer>${esc(back ? newName : oldName)} · ${esc(date)}</footer>`:`<footer>${esc(letter.name)}</footer>`}
        </div>
      </article></div>`;
  }
  const sources = letters[star.id].sources.map(({title,url}) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)}</a>`).join('');
  root.lang = lang;
  root.innerHTML = `<div class="final-letter-stage" aria-live="polite" aria-atomic="true">
    <div id="finalLetterSheet" class="final-letter-sheet" data-show="front">${side(false)}${side(true)}</div></div>
    <button type="button" class="button secondary full" data-flip aria-controls="finalLetterSheet">${viewBack}</button>
    <details><summary>${english ? 'Closing story' : '마지막 이야기'}</summary><p>${esc(letter.story)}</p></details>
    <details><summary>${english ? 'Lumi’s observing note' : '루미의 관측 노트'}</summary><p>${esc(letter.note)}</p><div class="final-letter-sources">${sources}</div></details>`;
  const sheet = root.querySelector('.final-letter-sheet');
  const button = root.querySelector('[data-flip]');
  let angle = 0;
  function flip(direction) {
    const back = sheet.dataset.show === 'front';
    angle += direction * 180;
    sheet.dataset.show = back ? 'back' : 'front';
    sheet.style.setProperty('--final-letter-angle', angle + 'deg');
    for (const face of sheet.children) face.setAttribute('aria-hidden', String(face.dataset.side !== sheet.dataset.show));
    button.textContent = back ? viewFront : viewBack;
  }
  bindPostcardSwipe(root.querySelector('.final-letter-stage'), flip);
  button.onclick = () => flip(sheet.dataset.show === 'front' ? 1 : -1);
}
