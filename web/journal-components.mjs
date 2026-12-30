import {escapeText, sentenceMarkup} from './story-text.mjs?v=galaxy-stories-100-20261213';
import {ESSENCES} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';
import {furnitureArt, icon} from './icons.mjs?v=galaxy-stories-100-20261213';

// Only artwork produced by the game's renderers is passed as markup.
export function postcardCard({title, body, sender, signature = '', about, color, portrait = '', stamp = uiIcon('mail'), context = '', date = '', isNew = false}) {
  return `<article class="journal-postcard star-record-card has-foil${isNew ? ' is-new' : ''}"${color ? ` style="--record-color:${escapeText(color)}"` : ''}>
    <header><div>${context ? `<small>${escapeText(context)}</small>` : ''}<h3>${escapeText(title)}</h3></div>
      <span class="postcard-stamp" aria-hidden="true">${stamp}</span></header>
    <p class="postcard-body">${escapeText(body)}</p>
    <footer><span class="postcard-signature">${portrait ? `<span class="sender-portrait" aria-hidden="true">${portrait}</span>` : ''}${signature ? `<span translate="no">${escapeText(signature)}</span>` : `<span>${escapeText(sender)} 보냄</span>`}</span>
      ${date ? `<small>${escapeText(date)}</small>` : ''}</footer>
    ${about ? `<details class="postcard-about"><summary>보낸 별의 소개</summary><p>${escapeText(about.story)}</p><p data-star-speech>“${escapeText(about.quote)}”</p></details>` : ''}
  </article>`;
}

export function clueNote(text, label = '다음 단서', tag = 'p') {
  return `<${tag} class="journey-cue"><span>${escapeText(label)}</span><strong class="journey-cue-text story-shimmer">${sentenceMarkup(text)}</strong></${tag}>`;
}

export function collectionProgress(label, value, total, color) {
  const percent = Math.min(value / total, 1) * 100;
  return `<div class="theme-progress"><b>${escapeText(label)}</b></div>
    <div class="growth-track" aria-hidden="true"><i style="width:${percent}%;background:${color}"></i></div>`;
}

export function blueprintCard(destination, {index, discovered, stock, required, craftLabel = '제작하고 놓기', compact = false, crafted = false, clueText = ''}) {
  const ready = discovered && stock >= required;
  const status = discovered ? (ready ? '제작 가능' : '재료 모으는 중') : '미발견 도안';
  const {name, level, essence, quests, furniture, art, materialArt, material} = destination;
  const materialRow = `<p class="recipe-material"><span aria-hidden="true">${icon(materialArt)}</span><span>${escapeText(material)}</span>
      <span class="material-quantity">보유 ${stock} / 필요 ${required}</span></p>`;
  const craftAction = `<button type="button" class="button primary full action-large" data-card-part="action" data-trip-craft="${index}" ${ready ? '' : 'disabled'}>${craftLabel}</button>`;
  if (compact) {
    const hint = discovered ? '' : `<p class="journey-cue-text story-shimmer">${sentenceMarkup(clueText)}</p>`;
    return `<div class="lumi-recipe"><div class="theme-card-title">${icon(materialArt)}<h3>${escapeText(material)}</h3></div>
      ${collectionProgress('보유 '+stock+' / 필요 '+required,stock,required,'var(--color-progress-fill)')}${hint}</div>${ready && !crafted ? craftAction : ''}`;
  }
  const requirements = [name, `Lv.${level} 이상`];
 if (essence) requirements.push(ESSENCES.find(item => item.id === essence).name + ' 정수 별');
 requirements.push(`‘${quests[0]}’ 완료`);
 // 상태 줄이 이미 ‘미발견 도안’이라 단서에 이름표를 다시 붙이지 않고, 도안을 찾기 전에는 누를 수 없는 제작 버튼도 두지 않는다.
 const clue = discovered ? '' : `<p class="blueprint-clue" data-card-part="description">${sentenceMarkup(requirements.join(' · '))}</p>`;
  return `<article class="blueprint-card" data-card-surface="card" data-card-layout="action">
    <header><span class="blueprint-art" data-card-part="media" aria-hidden="true">${furnitureArt(art, 1)}</span><div>
      <small data-card-part="meta">${uiIcon(ready ? 'check' : discovered ? 'bag' : 'lock')}${status}</small><h3 data-card-part="title">${escapeText(furniture)}</h3>
    </div></header>
    ${clue}
    ${materialRow}
    ${discovered ? craftAction : ''}
  </article>`;
}

// attribute is the existing data-* hook for the owning screen.
export function choiceFilters({label, className, attribute, resultsId, selected, choices}) {
  const buttons = choices.map(([id, name, count]) =>
    `<button type="button" class="filter-choice" ${attribute}="${escapeText(id)}" aria-controls="${resultsId}" aria-pressed="${id === selected}"><span>${escapeText(name)}</span>${count === undefined ? '' : `<small>${escapeText(count)}</small>`}</button>`
  );
  return `<div class="selection-filters ${className}" role="group" aria-label="${escapeText(label)}">${buttons.join('')}</div>`;
}
