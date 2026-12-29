import { Capacitor, registerPlugin } from '@capacitor/core';

const pluginName = 'DustgameTabBar';

async function startTabBar() {
  if (Capacitor.getPlatform() !== 'ios' || !Capacitor.isPluginAvailable(pluginName)) return;

  const nav = document.querySelector('.app-shell > .navigation');
  const buttons = Array.from(nav.querySelectorAll('button[data-page]'));
  const tabBar = registerPlugin(pluginName);
  const isVisible = () => !document.body.classList.contains('modal-open')
    && !document.documentElement.matches('.desk-open, .booting')
    // QA-043: the merge tray sits on the sky instead of in a popup, so it has no modal-open class.
    && !document.getElementById('skyMerge');

  let previous;
  async function update() {
    const state = {
      visible: isVisible(),
      selected: buttons.find(button => button.classList.contains('active'))?.dataset.page ?? '',
      // 탭 이름은 화면의 메뉴 이름을 쓴다. aria-label에는 '받을 보상 N개' 같은 안내가 붙을 수 있다(UX 14-5).
      titles: buttons.map(button => button.querySelector('.nav-label')?.textContent.trim() || button.getAttribute('aria-label')?.trim() || button.textContent.trim()),
      reduceMotion: document.documentElement.matches('.reduce-motion, .simple-effects'),
    };
    const snapshot = JSON.stringify(state);
    if (snapshot === previous) return;
    previous = snapshot;
    await tabBar.update(state);
  }

  const listener = await tabBar.addListener('select', ({ page }) => {
    if (isVisible()) buttons.find(button => button.dataset.page === page)?.click();
  });
  try {
    await update();
  } catch (error) {
    await listener.remove();
    throw error;
  }

  nav.style.display = 'none';
  // Match GameTabBar.swift: a 62pt bar max(8, safe-area bottom - 13) above the screen edge.
  const rootStyle = document.documentElement.style;
  const navBottom = 'max(8px, calc(env(safe-area-inset-bottom, 0px) - 13px))';
  rootStyle.setProperty('--floating-nav-height', '62px');
  rootStyle.setProperty('--floating-nav-bottom', navBottom);
  rootStyle.setProperty('--mobile-nav-bottom', navBottom);
  function sync() {
    void update().catch(() => {
      observer.disconnect();
      nav.style.removeProperty('display');
      rootStyle.removeProperty('--floating-nav-height');
      rootStyle.removeProperty('--floating-nav-bottom');
      rootStyle.removeProperty('--mobile-nav-bottom');
      void listener.remove().catch(() => {});
    });
  }
  const observer = new MutationObserver(sync);
  const classChanges = { attributeFilter: ['class'] };
  // The merge tray is added to and removed from body directly.
  observer.observe(document.body, { ...classChanges, childList: true });
  observer.observe(document.documentElement, classChanges);
  observer.observe(nav, { subtree: true, attributeFilter: ['class', 'aria-label'] });
  // Catch any navigation or modal change while the native bar was mounting.
  sync();
}

void startTabBar().catch(() => {});
