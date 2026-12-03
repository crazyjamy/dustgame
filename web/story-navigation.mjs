export function storyNavigation(copy, previous, next) {
  if (!previous && !next) return '';
  return `<nav class="story-page-nav reader-navigation" aria-label="${copy('이야기 탐색','Story navigation')}">
    ${previous ? `<button type="button" class="button secondary" ${previous}>${copy('이전 기록','Previous')}</button>` : ''}
    ${next ? `<button type="button" class="button secondary story-next" ${next}>${copy('다음 기록','Next')}</button>` : ''}
  </nav>`;
}
