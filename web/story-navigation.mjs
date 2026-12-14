export function storyNavigation(copy, previous, next, label, position, count) {
  const location = copy(label + ' · 열린 ' + count + '편 중 ' + position + '번째',
    label + ' · ' + position + ' of ' + count + ' unlocked');
  const status = copy(label + ' · 현재 ' + position + '/' + count,
    label + ' · Now ' + position + '/' + count);
  const action = next ? copy('다음 편','Next entry') : copy('읽기 마치기','Finish reading');
  return `<nav class="story-page-nav reader-navigation" aria-label="${location}">
    ${previous ? `<button type="button" class="button secondary" ${previous}>${copy('이전 편','Previous entry')}</button>` : ''}
    <button type="button" class="button secondary${next ? ' story-next' : ''}" ${next || 'data-reader-finish'}>
      <span>${action}<br><small>${status}</small></span>
    </button>
  </nav>`;
}
