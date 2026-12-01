// Preserve dialogue, punctuation and whitespace while animating one sentence at a time.
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('ko', {granularity:'sentence'}) : null;
export function storySentences(body) {
  const text = String(body);
  if (segmenter) return Array.from(segmenter.segment(text), part => part.segment);
  return text.match(/[^.!?。！？]*[.!?。！？]+[”’"')\]]*\s*|[^.!?。！？]+$/gu) || (text ? [text] : []);
}
export const escapeText = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let formatStory = text => text;
export function setStoryFormatter(format) { formatStory = format; }

export function sentenceMarkup(body){
  return storySentences(formatStory(body)).map((sentence, index) => `<span class="story-sentence" style="--sentence-index:${index}">${escapeText(sentence)}</span>`).join('');
}
export function storyParagraph(body, firstRead=false, className='') {
  const classes = [className, firstRead ? 'story-shimmer' : ''].filter(Boolean).join(' ');
  const content = firstRead
    ? sentenceMarkup(body)
    : escapeText(formatStory(body));
  return `<p${classes ? ` class="${escapeText(classes)}"` : ''}>${content}</p>`;
}

export function storyNote(title, text, {author = "lumi", subtitle, source, sourceLabel = '관측 자료 읽기 ↗', firstRead = false} = {}) {
  if (!text) return '';
  const caption = subtitle ? `<p class="note-subtitle">${escapeText(subtitle)}</p>` : '';
  const link = source ? `<a href="${escapeText(source)}" target="_blank" rel="noopener noreferrer">${escapeText(sourceLabel)}</a>` : '';
  return `<section class="observation-note star-record-card has-foil" data-note-author="${escapeText(author)}"><h3>${escapeText(title)}</h3>${caption}${storyParagraph(text, firstRead, 'observation-copy')}${link}</section>`;
}

export function observationNote(text, source, firstRead = false) {
  return storyNote('루미의 관측 노트', text, {source, firstRead});
}
