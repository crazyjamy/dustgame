// Shared card feedback uses actual pointer input for all actionable surfaces.
// This delegated controller only changes visual attributes, not input or gameplay.
// Different card types share this role-based implementation.
export const CARD_CONTROL = ':is(button, summary):is([data-card-surface="card"], [data-card-surface="row"], .chapter-list-row)';
export const CARD_ELIGIBLE = CARD_CONTROL + ':not(:disabled, [aria-disabled="true"], .is-locked, .is-selected, .selected, .active, .progress-complete, [aria-selected="true"], [aria-pressed="true"], [aria-current]:not([aria-current="false"]))';

export function installCardFeedback(doc, {panThreshold = 8} = {}) {
  let press = null;
  const root = doc.documentElement;
  const options = {capture: true, passive: true};
  const listeners = [];
  const listen = (host, type, fn) => {
    if (!host) return;
    host.addEventListener(type, fn, options);
    listeners.push([host, type, fn]);
  };
  function clear() {
    if (!press) return;
    press.row.removeAttribute('data-card-press');
    press = null;
  }
  function pointerMode(event) {
    if (!event.pointerType) return;
    const mode = event.pointerType === 'mouse' ? 'mouse' : 'direct';
    if (root.getAttribute('data-card-pointer') !== mode) {
      root.setAttribute('data-card-pointer', mode);
    }
  }
  function down(event) {
    pointerMode(event);
    clear();
    if (event.isPrimary === false || event.button !== 0) return;
    const row = event.target?.closest?.(CARD_ELIGIBLE);
    if (!row?.closest('#main, #modal')) return;
    press = {row, id: event.pointerId, x: event.clientX, y: event.clientY};
    row.setAttribute('data-card-press', '');
  }
  function move(event) {
    pointerMode(event);
    if (press?.id !== event.pointerId) return;
    // Scroll, drag or leaving the row is no longer a deliberate press.
    if (!press.row.isConnected || !press.row.matches(CARD_ELIGIBLE) ||
        Math.hypot(event.clientX - press.x, event.clientY - press.y) >= panThreshold ||
        !press.row.contains(event.target)) clear();
  }
  function end(event) {
    if (press?.id === event.pointerId) clear();
  }
  listen(doc, 'pointerdown', down);
  listen(doc, 'pointerover', event => {
    pointerMode(event);
    if (event.pointerType !== 'mouse') return;
    const button = event.target?.closest?.('button:is(.secondary, .text-button, .card-footer-action, .star-link)');
    if (button?.closest('#main, #modal') && !button.disabled) prepareActionLabels(button);
  });
  listen(doc, 'pointermove', move);
  listen(doc, 'pointerout', event => {
    if (press?.id === event.pointerId && !press.row.contains(event.relatedTarget)) clear();
  });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) listen(doc, type, end);
  // A scroll can occur without a final pointermove (e.g. inertial scrolling,
  // operating-system interruption or a returning reader).
  for (const type of ['scroll', 'click', 'contextmenu', 'visibilitychange', 'touchcancel', 'touchend']) listen(doc, type, clear);
  listen(doc.defaultView, 'blur', event => {
    if (event.target === doc.defaultView) clear();
  });
  listen(doc.defaultView, 'pagehide', clear);
  return () => {
    clear();
    for (const [host, type, fn] of listeners) host.removeEventListener(type, fn, options);
    root.removeAttribute('data-card-pointer');
  };
}

// Some secondary buttons contain bare text, others have a separate icon and caption.
function prepareActionLabels(button) {
  const doc = button.ownerDocument;
  const walker = doc.createTreeWalker(button, NodeFilter.SHOW_TEXT);
  const labels = [];
  while (walker.nextNode()) {
    const text = walker.currentNode;
    if (text.textContent.trim() && !text.parentElement.closest(
      '.action-motion-label, svg, [aria-hidden="true"], [data-card-part="media"], .effect-badge, [data-ui-icon]'
    )) labels.push(text);
  }
  for (const text of labels) {
    const label = doc.createElement('span');
    label.className = 'action-motion-label';
    text.replaceWith(label);
    label.append(text);
  }
}

if (typeof document !== 'undefined') installCardFeedback(document);
