import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';

export function storyNavigation(copy, previous, next, label, position, count) {
  const location = copy(label + ' · 열린 ' + count + '편 중 ' + position + '번째',
    label + ' · ' + position + ' of ' + count + ' unlocked');
  function arrow(direction, action, name) {
    return `<button type="button" class="button reader-arrow reader-${direction}" ${action || 'disabled'} aria-label="${name}" title="${name}">${uiIcon(direction==='next'?'pageNext':'pageBack')}</button>`;
  }
  return `<nav class="story-page-nav reader-navigation" data-reader-controls aria-label="${location}">
    ${arrow('previous', previous, copy('이전 편','Previous entry'))}
    <button type="button" class="button reader-list" data-reader-list aria-label="${copy('이야기 목록','Story list')} · ${position} / ${count}">
      <span>${uiIcon('journal')}${copy('목록','List')}</span><small class="reader-count">${position} / ${count}</small>
    </button>
    ${arrow('next', next, copy('다음 편','Next entry'))}
  </nav>`;
}

export function mountStoryNavigation(body, openList) {
  const controls = body.querySelector('[data-reader-controls]');
  if (!controls) return;
  const card = body.parentElement;
  card.classList.add('story-reader-page');
  card.append(controls);
  controls.querySelector('[data-reader-list]').onclick = openList;
}
