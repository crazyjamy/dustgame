// UI durations are inherited, so a component can override a token locally.
export function motionMs(style, name, fallback = 0) {
  const value = style.getPropertyValue('--motion-' + name).trim();
  const match = /^(\d+(?:\.\d+)?|\.\d+)(ms|s)$/.exec(value);
  if (!match) return fallback;
  return Number(match[1]) * (match[2] === 's' ? 1000 : 1);
}
