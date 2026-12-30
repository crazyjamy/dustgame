import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';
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

function animatedSentence(sentence, index) {
  return `<span class="story-sentence" style="--sentence-index:${index}">${escapeText(sentence)}</span>`;
}
export function sentenceMarkup(body){
  return storySentences(formatStory(body)).map(animatedSentence).join('');
}
export function storyParagraph(body, firstRead=false, className='') {
  const classes = [className, firstRead ? 'story-shimmer' : ''].filter(Boolean).join(' ');
  const text = formatStory(body);
  const sentences = storySentences(text);
  const parts = firstRead ? sentences.map(animatedSentence) : sentences.map(escapeText);
  let content = parts.join('');
  if (className === 'story-body' && parts.length > 2) {
    const passages = [];
    // Keep a quoted exchange together, including when the segmenter splits it.
    let start = 0, inQuote = false;
    sentences.forEach((sentence, i) => {
      for (const mark of sentence.match(/[“”"]/g) || []) {
        inQuote = mark === '"' ? !inQuote : mark === '“';
      }
      if (i + 1 < parts.length && (i === start || inQuote)) return;
      passages.push(`<span class="story-passage">${parts.slice(start, i + 1).join('')}</span>`);
      start = i + 1;
    });
    content = passages.join('');
  }
  return `<p${classes ? ` class="${escapeText(classes)}"` : ''}>${content}</p>`;
}

export function storyNote(title, text, {author = "lumi", subtitle, source, sources = [], sourceLabel = '관측 자료 읽기'} = {}) {
  if (!text) return '';
  const caption = subtitle ? `<p class="note-subtitle">${escapeText(subtitle)}</p>` : '';
  const links = [...(source ? [{url:source,title:sourceLabel}] : []), ...sources].map(({url,title}) => `<a href="${escapeText(url)}" target="_blank" rel="noopener noreferrer">${escapeText(title)} ${uiIcon('arrow')}</a>`).join('');
  return `<section class="observation-note star-record-card" data-card-surface="surface" data-note-author="${escapeText(author)}"><h3>${escapeText(title)}</h3>${caption}${storyParagraph(text, false, 'observation-copy')}${links}</section>`;
}

export function observationNote(text, source) {
  return storyNote('루미의 관측 노트', text, {source});
}
