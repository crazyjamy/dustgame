import { Capacitor, registerPlugin } from '@capacitor/core';
import { tonightWidgetPayload } from './tonight-widget-payload.mjs';

const pluginName = 'DustgameWidget';
const SAVE_KEY = 'tiny-dust-club-v1';
const PREFS_KEY = 'tiny-dust-settings-v1';

function read(key) {
  try { return JSON.parse(localStorage.getItem(key) ?? 'null'); } catch { return null; }
}

async function startTonightWidget() {
  if (Capacitor.getPlatform() !== 'ios' || !Capacitor.isPluginAvailable(pluginName)) return;
  const widget = registerPlugin(pluginName);

  let previous;
  async function sync() {
    const payload = tonightWidgetPayload(read(SAVE_KEY), read(PREFS_KEY));
    const snapshot = JSON.stringify(payload);
    if (snapshot === previous) return;
    previous = snapshot;
    await widget.update({ payload: snapshot });
  }
  const trySync = () => { void sync().catch(() => { previous = undefined; }); };

  // 위젯을 눌러 앱을 열면 별자리 달력으로 이동한다.
  function openRoute(route) {
    if (!route) return;
    if (location.hash === '#' + route) history.replaceState(null, '', location.pathname + location.search);
    location.hash = route;
  }
  await widget.addListener('open', ({ route }) => openRoute(route));
  const { route } = await widget.takeLaunchRoute();
  openRoute(route);

  trySync();
  setInterval(() => { if (document.visibilityState === 'visible') trySync(); }, 15000);
  document.addEventListener('visibilitychange', trySync);
  addEventListener('pagehide', trySync);
}

void startTonightWidget().catch(() => {});
