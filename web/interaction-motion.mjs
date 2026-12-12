// Use the existing lifecycle: selection and focus belong to the component.
const motionAllowed = () => !document.documentElement.matches('.reduce-motion, .simple-effects') &&
  matchMedia('(prefers-reduced-motion: no-preference)').matches;

export function enterContent(element) {
  if (!element || !motionAllowed()) return;
  element.classList.add('content-enter');
  const effect = element.getAnimations?.().find(animation => animation.animationName === 'selection-appear');
  const clear = () => element.classList.remove('content-enter');
  if (effect) effect.finished.then(clear, clear);
  else clear();
}

export function enterSections(container) {
  if (!container || !motionAllowed()) return;
  // Descend through layout wrappers, but keep controls, artwork and text intact.
  let parent = container;
  let sections;
  do {
    sections = [...parent.children].filter(child =>
      child instanceof HTMLElement && child.getClientRects().length &&
      !child.matches('nav, [role="tablist"], [aria-hidden="true"], .first-day-progress'));
    if (sections.length !== 1 || sections[0].matches('.dust-room') || !sections[0].matches('div, section, article, form, fieldset, main')) break;
    parent = sections[0];
  } while (parent.childElementCount);
  // Keep every card in the DOM, but animate only rows visible at filter time.
  if (parent.classList.contains('dust-grid')) {
    const height = window.innerHeight;
    sections = sections.filter(card => {
      const rect = card.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < height;
    });
  }
  // A running illustration or story reveal already owns its animation.
  sections = sections.filter(section => !section.getAnimations?.().some(effect => effect.animationName));
  const popup=container.closest('#modal .modal-card, #dustPopup > *');
  const opening=popup?.getAnimations().some(effect => effect.animationName==='popup-expand');
  sections.forEach((section, index) => {
    if(opening)section.classList.add('section-opening');
    section.style.setProperty('--section-order', index);
    section.classList.add('section-enter');
  });
  for (const section of sections) {
    const effect = section.getAnimations?.().find(animation => animation.animationName === 'section-appear');
    const clear = () => {
      section.classList.remove('section-enter','section-opening');
      section.style.removeProperty('--section-order');
    };
    if (effect) effect.finished.then(clear, clear);
    else clear();
  }
}

export function enterSurface(surface) {
  if (!surface) return;
  surface.inert = false;
  if (motionAllowed()) surface.dataset.motionPhase = 'enter';
  else delete surface.dataset.motionPhase;
}

export function exitSurface(surface, finish) {
  if (!surface || !motionAllowed() || !surface.getAnimations) return finish();
  if (surface.dataset.motionPhase === 'exit') return;
  surface.dataset.motionPhase = 'exit';
  surface.inert = true;
  const card = surface.firstElementChild;
  const exits = [...surface.getAnimations(), ...(card?.getAnimations() || [])]
    .filter(animation => ['surface-dismiss', 'blanket-dismiss'].includes(animation.animationName));
  // A replacement panel or a reopened dialog owns its own focus and content.
  const complete = () => {
    if (surface.dataset.motionPhase === 'exit' && surface.firstElementChild === card) finish();
  };
  if (exits.length) Promise.allSettled(exits.map(animation => animation.finished)).then(complete);
  else complete();
}

// Selection controls can be replaced by the game renderer in the same click.
export function bindSelectionMotion() {
  const tabs = '[role="tab"], .trip-tab';
  const choices = tabs + ', .filter-choice, [data-sky-day], #togglePlacement, #togglePlacementStars, [data-nari-wishes]';
  const keys = ['tripTab', 'dustFilter', 'furnitureFilter', 'skyDay'];
  const running = new WeakMap();
  document.addEventListener('click', event => {
    const button = event.target.closest?.(choices);
    if (!button || button.disabled || !motionAllowed()) return;
    const state = button.hasAttribute('aria-expanded') ? 'aria-expanded' :
      button.hasAttribute('aria-selected') ? 'aria-selected' : 'aria-pressed';
    const before = button.getAttribute(state);
    const tab = button.matches(tabs);
    const filter = button.matches('.filter-choice');
    const peers = tab ? [...button.parentElement.querySelectorAll(tabs)] : [];
    const back = tab && peers.indexOf(button) < peers.findIndex(peer => peer.getAttribute(state) === 'true');
    const key = keys.find(key => button.dataset[key] !== undefined);
    requestAnimationFrame(() => {
      const current = button.isConnected ? button : button.id ? document.getElementById(button.id) :
        key ? [...document.querySelectorAll(choices)].find(peer => peer.dataset[key] === button.dataset[key]) :
        button.hasAttribute('data-nari-wishes') && document.querySelector('[data-nari-wishes]');
      if (!current || current.getAttribute(state) === before || !motionAllowed()) return;
      if (tab && !current.closest('#main') && current.getAttribute(state) === 'true') {
        enterContent(document.getElementById(current.getAttribute('aria-controls')));
      }
      const underline = tab && !current.closest('.postcard-type-switch');
      const attr = underline ? 'tabMotion' : 'selectionMotion';
      current.dataset[attr] = underline ? (back ? 'back' : 'forward') : tab ? 'tab' : filter ? 'filter' : 'choice';
      const effect = current.getAnimations?.({subtree:true}).find(animation =>
        ['selection-appear','tab-underline'].includes(animation.animationName));
      running.set(current, effect);
      if (effect) effect.finished.then(clear, clear);
      else clear();
      function clear() {
        if (running.get(current) !== effect) return;
        delete current.dataset[attr];
        running.delete(current);
      }
    });
  }, true);
}
