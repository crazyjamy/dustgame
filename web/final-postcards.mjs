import {motionMs} from './motion-time.mjs?v=public-511-1-nari-empty-20261213';
import letters from './final-postcard-text.mjs?v=public-511-1-nari-empty-20261213';
import {storyNote, storyParagraph} from './story-text.mjs?v=public-511-1-nari-empty-20261213';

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

export function mountFinalPostcard(root, {star, art, esc, language, oldName, newName, date, memory, choice=false}) {
  const lang = language === 'en' ? 'en' : 'ko';
  const letter = letters[star.id][lang];
  const english = lang === 'en';
  const frontLabel = choice?(english?'Front · Our memories':'앞면 · 함께한 기억'):english ? 'Front · Farewell' : '앞면 · 마지막 인사';
  const backLabel = choice?(english?'Back · Our next journey':'뒷면 · 앞으로의 여정'):english ? 'Back · First hello' : '뒷면 · 첫인사';
  const viewFront = english ? 'View front' : '앞면 보기';
  const viewBack = english ? 'View back' : '뒷면 보기';
  function side(back) {
    const name = back ? 'back' : 'front';
    return `<div class="final-letter-side" data-side="${name}" aria-hidden="${back}">
      <article class="postcard-paper star-record-card" style="--record-color:${esc(star.color)}">
        <div class="final-letter-face${back ? ' is-back' : ''}">
          <small>${back ? backLabel : frontLabel}</small>
          <span class="final-letter-stamp" aria-hidden="true">${art(star.id, back&&!choice ? 0 : 2, back&&!choice ? '' : 'story-finished', back&&!choice ? 1 : 6)}</span>
          <h3>${esc(letter.title)}</h3><p>${esc(choice?(back?(english?'Wherever I stay, our time together will shine on.':'어디에 머물든 함께한 시간은 빛으로 남을 거예요.'):(english?'Thank you for watching me grow. I will keep our memories close.':'성장을 지켜봐 줘서 고마워요. 함께한 추억을 간직할게요.')):letter[name])}</p>${date?`<small>${esc(back ? oldName : memory)}</small><footer>${esc(back&&!choice ? newName : oldName)} · ${esc(date)}</footer>`:`<footer>${esc(letter.name)}</footer>`}
        </div>
      </article></div>`;
  }
  const sources = letters[star.id].sources;
  root.lang = lang;
  root.innerHTML = `<div class="final-letter-stage" aria-live="polite" aria-atomic="true">
    <div id="finalLetterSheet" class="final-letter-sheet" data-show="front">${side(false)}${side(true)}</div></div>
    <button type="button" class="button secondary full" data-flip aria-controls="finalLetterSheet">${viewBack}</button>
    ${choice ? '' : `<section class="final-closing-story"><h3>${english ? 'Closing story' : '마지막 이야기'}</h3>${storyParagraph(letter.story, false, 'story-body')}</section>`}
    ${storyNote(english ? 'Lumi’s observing note' : '루미의 관측 노트', letter.note, {sources})}`;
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
