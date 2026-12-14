import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';

export function storyNavigation(copy, previous, next, label, position, count) {
  const location = copy(label + ' · 열린 ' + count + '편 중 ' + position + '번째',
    label + ' · ' + position + ' of ' + count + ' unlocked');
  function arrow(direction, action, name) {
    return `<button type="button" class="button secondary reader-${direction}" ${action} aria-label="${name}" title="${name}">${uiIcon(direction)}</button>`;
  }
  return `<nav class="story-page-nav reader-navigation" data-reader-controls aria-label="${location}">
    ${previous ? arrow('previous', previous, copy('이전 편','Previous entry')) : ''}
    ${count > 1 ? `<span class="reader-count" aria-hidden="true">${position} / ${count}</span>` : ''}
    ${next ? arrow('next', next, copy('다음 편','Next entry'))
      : `<button type="button" class="button secondary reader-finish" data-reader-finish>${copy('읽기 마치기','Finish reading')}</button>`}
  </nav>`;
}
