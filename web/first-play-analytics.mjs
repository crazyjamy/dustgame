const progressKey = 'dustgame-first-play-analytics';
const measurementId = 'G-X33EB761KV';
let progress = null;

export function trackFirstPlay(step) {
  if (globalThis.Capacitor?.isNativePlatform() || typeof globalThis.gtag !== 'function') return;

  try {
    progress = globalThis.localStorage.getItem(progressKey) ?? progress;
  } catch {
    // Keep deduplicating within the current page when storage is unavailable.
  }

  const previous = step === 'start' ? null : 'start';
  if (progress !== previous) return;

  globalThis.gtag('event', `first_play_${step}`, { send_to: measurementId });
  progress = step;
  try {
    globalThis.localStorage.setItem(progressKey, progress);
  } catch {
    // Analytics storage must never interrupt the game.
  }
}
