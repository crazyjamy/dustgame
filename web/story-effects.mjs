export function connectStoryEffects(dialog) {
  const selector = '.story-shimmer';
  const dialogSeen = new Set();
  const dockSeen = new Set();
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (forced-colors: none)');
  let current = null;
  let frame = 0;

  function hasSurface() {
    return !dialog.classList.contains('hidden') || !!document.getElementById('dustPopup')?.firstElementChild;
  }

  function scope() {
    if (document.hidden || !motion.matches ||
        document.documentElement.matches('.reduce-motion, .simple-effects')) return null;
    if (!dialog.classList.contains('hidden')) {
      return dialog.inert ? null : dialog.querySelector('.modal-body');
    }
    return document.querySelector('#dustPopup > .care-dock:not([inert])');
  }

  function measure(sentence) {
    const rows = new Set([...sentence.getClientRects()]
      .filter(rect => rect.width > 0 && rect.height > 0)
      .map(rect => Math.round(rect.top)));
    sentence.style.setProperty('--sentence-lines', Math.max(1, rows.size));
  }

  function stop() {
    current?.sentence.classList.remove('shimmer-active');
    current = null;
  }

  function visible(text, panel) {
    if (!panel?.contains(text) || text.closest('details:not([open])')) return false;
    const box = text.getBoundingClientRect();
    const bounds = panel.getBoundingClientRect();
    const height = Math.min(box.bottom, bounds.bottom, window.innerHeight) -
      Math.max(box.top, bounds.top, 0);
    return box.height > 0 && height >= Math.min(box.height * 0.65, 48);
  }

  function highlight(sentence) {
    current.sentence = sentence;
    measure(sentence);
    sentence.classList.add('shimmer-active');
  }

  function refresh(preferred = null) {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const panel = scope();
      if (!panel) return stop();
      const seen = dialog.contains(panel) ? dialogSeen : dockSeen;
      const available = text => !seen.has(text.textContent) && visible(text, panel);
      if (current && (!visible(current.text, panel) || !current.sentence.isConnected ||
          (preferred && preferred !== current.text && available(preferred)))) stop();
      if (current) return;

      const candidates = preferred ? [preferred] : [...panel.querySelectorAll(selector)];
      const text = candidates.find(available);
      if (!text) return;
      const [first, ...remaining] = text.querySelectorAll('.story-sentence');
      if (!first) return;
      seen.add(text.textContent);
      current = {text, remaining};
      highlight(first);
    });
  }

  document.addEventListener('animationend', event => {
    if (!current || event.target !== current.sentence || event.animationName !== 'story-shimmer') return;
    current.sentence.classList.remove('shimmer-active');
    if (current.remaining.length && visible(current.text, scope())) {
      highlight(current.remaining.shift());
    } else {
      stop();
      refresh();
    }
  });

  // The room renderer can replace a whole dock, or only its hints after an upgrade.
  new MutationObserver(records => {
    if (!current && !hasSurface()) return;
    if ((current && !current.sentence.isConnected) || records.some(record =>
      [...record.addedNodes].some(node => node.nodeType === 1 &&
        (node.matches(selector) || node.querySelector(selector))))) refresh();
  }).observe(document.body, {childList: true, subtree: true});

  function remeasure() {
    if (current) measure(current.sentence);
    refresh();
  }
  window.addEventListener('resize', remeasure);
  document.fonts?.ready.then(remeasure);
  motion.addEventListener('change', () => refresh());
  new MutationObserver(() => refresh()).observe(document.documentElement, {attributes:true, attributeFilter:['class']});

  dialog.addEventListener('focusin', event => {
    const text = event.target.closest('[data-shimmer-region], details[open]')?.querySelector(selector);
    if (text) refresh(text);
  });
  document.addEventListener('scroll', () => {
    if (current || hasSurface()) refresh();
  }, {capture: true, passive: true});
  document.addEventListener('visibilitychange', () => refresh());

  return {
    refresh,
    // A newly opened room popup gets one pass. In-place updates keep their history.
    beginDock() {
      dockSeen.clear();
    },
    reset({keepSeen = false} = {}) {
      cancelAnimationFrame(frame);
      stop();
      if (!keepSeen) dialogSeen.clear();
    },
  };
}
