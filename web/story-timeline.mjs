import {uiIcon} from './ui-icons.mjs?v=galaxy-stories-100-20261213';

// A related list owns its surface; its rows never own rounded card borders.
export function recordGroup(rows, className = '', mode = 'divided', surface = '') {
  const content = Array.isArray(rows) ? rows.filter(Boolean).join('') : rows;
  return content ? `<div class="${className ? className + ' ' : ''}record-list-group record-list-${mode}"${surface ? ` data-card-surface="${surface}"` : ''} data-card-list="${mode}">${content}</div>` : '';
}

// Independent chapter cards share the same surface roles as the rest of the game.
// Structured options are for chapter cards; raw markup is reserved for compound timelines.
export function storyStep(available, content, extra = '') {
  const state = available ? 'is-open' : 'is-locked';
  const row = typeof content === 'string' ? content : storyRow({...content, available, surface: content.surface ?? (available ? 'card' : 'muted')});
  return `<li class="growth-step ${state}">${row}${extra}</li>`;
}

export function storyRow({title, label, available = true, unread = false, action = '', icon = 'story', disclosure = false, surface = '', artwork = ''}) {
  const tag = disclosure ? 'summary' : available ? 'button' : 'div';
  const state = available ? (unread ? ' is-unread' : '') : ' is-locked';
  const attrs = disclosure ? '' : available ? 'type="button" ' + action : '';
  return `<${tag} class="shared-record-row chapter-list-row${state}"${surface ? ` data-card-surface="${surface}"` : ''} ${attrs} data-card-item>
    ${artwork ? `<span class="record-art" aria-hidden="true">${artwork}</span>` : ''}<span><b>${escapeText(title)}</b>${label != null ? `<small>${escapeText(label)}</small>` : ''}</span>
    ${uiIcon(available ? icon : 'lock')}</${tag}>`;
}
function escapeText(value) {
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

// Shared disclosure header, preserving native keyboard and touch interaction.
// item: the summary is a list row, so it shares the hover and press feedback of card rows.
export function disclosureSummary(title, label='', item=false) {
  return `<summary class="ui-disclosure-summary"${item?' data-card-item':''}><span><b>${escapeText(title)}</b>${label?`<small>${escapeText(label)}</small>`:''}</span>${uiIcon('next')}</summary>`;
}

// Read-only notification row: trusted rendered art/body/actions, escaped identity and metadata.
export function notificationRow({title,time,label,art,body,receipt='',actions=''}) {
 return `<article class="life-entry notification-row"><span class="notification-art" data-card-part="media" aria-hidden="true">${art}</span><div class="notification-copy"><header class="notification-heading"><h4>${escapeText(title)}</h4><small data-card-part="meta">${escapeText(time)}</small></header>${label?`<small class="notification-meta" data-card-part="meta">${escapeText(label)}</small>`:""}<div class="notification-body">${body}</div>${receipt}${actions}</div></article>`;
}
