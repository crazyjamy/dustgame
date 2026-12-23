// Shared mobile notebook behavior. Keep scroll direction separate from rendering.
export function scrollTabState(previous, top, {max, threshold = 12, engaged = true, focused = false} = {}) {
  const y = Math.max(0, Math.min(top, max ?? Infinity));
  if (y <= 0) return {anchor: 0, hidden: false};
  // A focused tab stays visible in CSS. Do not queue a collapse on pointer-down blur.
  if (focused) return {anchor: y, hidden: false};
  if (!engaged) return {anchor: y, hidden: previous.hidden};
  const delta = y - previous.anchor;
  if (Math.abs(delta) < threshold) return previous;
  return {anchor: y, hidden: delta > 0 && y > threshold};
}

export function installNotebookTabs(modal) {
  const mobile = matchMedia('(max-width: 767px)');
  let active = null, state = {anchor: 0, hidden: false};
  let touching = false, pointerY = null, direction = 0;
  const scopes = '.quest-guide-dialog [role="tabpanel"]:not([hidden]), .trip-book-dialog .trip-book-content:not([data-trip-panel="discover"])';
  const findNav = el => el.closest('.quest-guide-dialog')?.querySelector('.nari-tabs') ||
    el.closest('.trip-book')?.querySelector('nav');
  function show(nav) {
    if (!nav) return;
    nav.classList.remove('notebook-tabs-hidden');
    nav.removeAttribute('data-scroll-tabs');
    nav.style.removeProperty('--notebook-tabs-height');
  }
  function reset() {
    show(active && findNav(active));
    active = null; state = {anchor: 0, hidden: false};
    touching = false; pointerY = null; direction = 0;
  }
  function reveal() {
    if (!active) return;
    state = {anchor: active.scrollTop, hidden: false};
    findNav(active)?.classList.remove('notebook-tabs-hidden');
  }
  modal.addEventListener('touchstart', event => {
    if (!event.target.closest(scopes)) return;
    const nav = findNav(event.target.closest(scopes));
    if (nav?.contains(document.activeElement)) document.activeElement.blur();
    touching = true; pointerY = event.touches[0]?.clientY; direction = 0;
  }, {passive:true});
  modal.addEventListener('touchmove', event => {
    if (!touching) return;
    const y = event.touches[0]?.clientY;
    if (y == null || pointerY == null || Math.abs(y-pointerY) < 4) return;
    direction = Math.sign(pointerY-y); pointerY = y;
    // A reverse gesture must reveal even when the content has reached its end.
    if (direction < 0 && state.hidden) reveal();
  }, {passive:true});
  for (const event of ['touchend','touchcancel']) modal.addEventListener(event, () => {
    touching = false; pointerY = null;
  }, {passive:true});
  modal.addEventListener('wheel', event => {
    if (!event.target.closest(scopes) || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    const nav = findNav(event.target.closest(scopes));
    if (nav?.contains(document.activeElement)) document.activeElement.blur();
    direction = Math.sign(event.deltaY);
    if (direction < 0) reveal();
  }, {passive:true});
  modal.addEventListener('scroll', event => {
    const el = event.target;
    if (!mobile.matches || !el.matches?.(scopes)) return;
    const nav = findNav(el);
    if (!nav) return;
    if (active !== el) {
      show(active && findNav(active));
      active = el; state = {anchor: 0, hidden: false};
    }
    const max = Math.max(0, el.scrollHeight-el.clientHeight);
    const y = Math.max(0, Math.min(el.scrollTop,max));
    if (!nav.hasAttribute('data-scroll-tabs')) {
      nav.style.setProperty('--notebook-tabs-height', Math.ceil(nav.getBoundingClientRect().height) + 'px');
      nav.setAttribute('data-scroll-tabs','');
    }
    // Ignore opposite layout-induced scroll changes while a gesture is settling.
    const delta = y-state.anchor;
    state = scrollTabState(state,y,{max,focused:nav.contains(document.activeElement),engaged: !direction || Math.sign(delta) === direction});
    nav.classList.toggle('notebook-tabs-hidden',state.hidden);
  }, {capture:true,passive:true});
  modal.addEventListener('keydown', () => { direction = 0; reveal(); });
  modal.addEventListener('pointerdown', event => { if (event.pointerType !== 'touch') direction = 0; }, {passive:true});
  modal.addEventListener('focusin', event => {
    if (event.target.closest('.nari-tabs, .trip-book > nav')) reveal();
  });
  modal.addEventListener('click', event => {
    if (event.target.closest('.nari-tabs button, .trip-book > nav button, .modal-heading .close')) reset();
  }, true);
  mobile.addEventListener('change',reset);
  new MutationObserver(() => {
    if (active && (!modal.contains(active) || active.hidden || modal.classList.contains('hidden'))) reset();
  }).observe(modal,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','class']});
}
if (typeof document !== 'undefined') {
  const modal = document.getElementById('modal');
  if (modal) installNotebookTabs(modal);
}
