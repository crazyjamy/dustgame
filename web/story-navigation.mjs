export function storyNavigation(copy, previous, next, label, position, count) {
  const location = copy(label + ' · 열린 ' + count + '편 중 ' + position + '번째',
    label + ' · ' + position + ' of ' + count + ' unlocked');
  return `<nav class="story-page-nav reader-navigation" aria-label="${location}" data-reader-position="${location}">
    ${previous ? `<button type="button" class="button secondary" ${previous}>${copy('이전 편','Previous entry')}</button>` : ''}
    ${next ? `<button type="button" class="button secondary story-next" ${next}>${copy('다음 편','Next entry')}</button>`
      : `<button type="button" class="button secondary" data-reader-finish>${copy('읽기 마치기','Finish reading')}</button>`}
  </nav>`;
}
