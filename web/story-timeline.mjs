import {uiIcon} from './ui-icons.mjs?v=settings-rows';

// A related list owns its surface; its rows never own rounded card borders.
export function recordGroup(rows, className = '', mode = 'divided', surface = '') {
  const content = Array.isArray(rows) ? rows.filter(Boolean).join('') : rows;
  return content ? `<div class="${className ? className + ' ' : ''}record-list-group record-list-${mode}"${surface ? ` data-card-surface="${surface}"` : ''}>${content}</div>` : '';
}

export function storyStep(available, content) {
  const state = available ? 'is-open' : 'is-locked';
  return `<li class="growth-step ${state}">${content}</li>`;
}

export function storyRow({title, label, available = true, unread = false, action = '', icon = 'story', disclosure = false}) {
  const tag = disclosure ? 'summary' : available ? 'button' : 'div';
  const state = available ? (unread ? ' is-unread' : '') : ' is-locked';
  const attrs = disclosure ? '' : available ? 'type="button" ' + action : '';
  return `<${tag} class="shared-record-row chapter-list-row${state}" ${attrs}>
    <span><b>${escapeText(title)}</b>${label != null ? `<small>${escapeText(label)}</small>` : ''}</span>
    ${uiIcon(available ? icon : 'lock')}</${tag}>`;
}
function escapeText(value) {
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
}

// Shared disclosure header, preserving native keyboard and touch interaction.
export function disclosureSummary(title, label='') {
  return `<summary class="ui-disclosure-summary"><span><b>${escapeText(title)}</b>${label?`<small>${escapeText(label)}</small>`:''}</span>${uiIcon('next')}</summary>`;
}

// Read-only notification row: trusted rendered art/body/actions, escaped identity and metadata.
export function notificationRow({title,time,label,art,body,receipt='',actions=''}) {
 return `<article class="life-entry notification-row"><span class="notification-art" aria-hidden="true">${art}</span><div class="notification-copy"><header class="notification-heading"><h4>${escapeText(title)}</h4><small>${escapeText(time)}</small></header><small class="notification-meta">${escapeText(label)}</small><div class="notification-body">${body}</div>${receipt}${actions}</div></article>`;
}
