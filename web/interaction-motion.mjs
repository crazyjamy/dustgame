// Use the existing lifecycle: selection and focus belong to the component.
const motionAllowed = () => !document.documentElement.matches('.reduce-motion, .simple-effects') &&
  matchMedia('(prefers-reduced-motion: no-preference)').matches;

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
