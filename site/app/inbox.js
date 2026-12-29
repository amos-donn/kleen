// Inbox notifications for the app. Browser storage only.
import { withBase } from '../src/base.js';
import { safeSet } from '../src/storage-safe.js';
import { fmtRange } from './format.js';
import { modelDisplayName } from './models.js';

export const INBOX_KEY = 'kleen.inbox.v1';
export const INBOX_LIMIT = 30;

const KINDS = ['welcome', 'trial', 'trial-ended', 'plan', 'saved', 'limit', 'invite', 'export', 'contact', 'integration', 'receipt'];

// One honest line for saved contact messages and integration notes.
export const INBOX_SENTENCE = 'Saved to your Inbox.';
export const INBOX_TEXT_LIMIT = 4000;

// One short line for a saved result: model, region, energy, water, CO2.
export function resultSummaryLine(result) {
  if (!result) return '';
  const r = result.routing || {};
  const modelId = r.modelName || r.model || (result.byModel && result.byModel[0] && result.byModel[0].model) || '';
  const model = modelId ? (modelDisplayName(modelId) || modelId) : '';
  const rm = result.region || {};
  const region = rm.mode === 'selected' ? (rm.name || rm.code || '') : 'Default region';
  const t = result.totals || {};
  const parts = [];
  if (model) parts.push(model);
  if (region) parts.push(region);
  const NB = String.fromCharCode(160);
  const nbUnit = (s) => String(s).replace(/ /g, NB);
  if (t.energy) parts.push(nbUnit(fmtRange(t.energy, 'energy').mid));
  if (t.water) parts.push(`${nbUnit(fmtRange(t.water.total || t.water, 'water').mid)}${NB}water`);
  if (t.co2) parts.push(`${nbUnit(fmtRange(t.co2, 'co2').mid)}${NB}CO2`);
  return parts.join(' \u00b7\u00a0');
}

const ICONS = {
  welcome: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12 5 5L20 6"/></svg>',
  trial: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  'trial-ended': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 3 20h18L12 4Z"/><path d="M12 10v4"/><path d="M12 17h.01"/></svg>',
  plan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16"/></svg>',
  saved: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4V4Z"/></svg>',
  limit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 3 20h18L12 4Z"/><path d="M12 10v4"/><path d="M12 17h.01"/></svg>',
  invite: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="8" r="3.5"/><path d="M3.5 20c0-3.5 3-6 6.5-6"/><path d="M18 8v6"/><path d="M15 11h6"/></svg>',
  export: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/></svg>',
  contact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16v11H8.5L4 20V6Z"/><path d="M8 10h8M8 13h5"/></svg>',
  integration: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13.5a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1.3 1.3"/><path d="M14 10.5a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1.3-1.3"/></svg>',
  receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2V3.5Z"/><path d="M9 8h6M9 12h6"/></svg>',
};

function uid() {
  return `n-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

function emptyInbox() {
  return { items: [], intro: false, offer: false };
}

function cleanItem(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (typeof raw.title !== 'string' || typeof raw.text !== 'string') return null;
  let action = null;
  if (raw.action && typeof raw.action === 'object' && typeof raw.action.label === 'string') {
    if (typeof raw.action.href === 'string' && (raw.action.href.startsWith('#') || raw.action.href.startsWith(withBase('/#')) || raw.action.href.startsWith(withBase('/signin')))) {
      action = { label: raw.action.label, href: raw.action.href };
    } else if (typeof raw.action.action === 'string' && raw.action.action.startsWith('inbox-')) {
      action = { label: raw.action.label, action: raw.action.action };
    }
  }
  const when = typeof raw.at === 'string' && !Number.isNaN(new Date(raw.at).getTime()) ? raw.at : new Date().toISOString();
  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : uid(),
    kind: KINDS.includes(raw.kind) ? raw.kind : 'plan',
    title: raw.title.slice(0, 200),
    text: raw.text.slice(0, INBOX_TEXT_LIMIT),
    at: when,
    read: raw.read === true,
    action,
    key: typeof raw.key === 'string' && raw.key ? raw.key : null,
  };
}

export function loadInbox() {
  try {
    const raw = JSON.parse(localStorage.getItem(INBOX_KEY) || 'null');
    if (!raw || typeof raw !== 'object') return emptyInbox();
    const seen = new Set();
    const items = [];
    for (const entry of (Array.isArray(raw.items) ? raw.items : [])) {
      const item = cleanItem(entry);
      if (!item || seen.has(item.id)) continue;
      seen.add(item.id);
      items.push(item);
    }
    items.sort((a, b) => String(b.at).localeCompare(String(a.at)));
    return {
      items: items.slice(0, INBOX_LIMIT),
      intro: raw.intro === true,
      offer: raw.offer === true,
    };
  } catch (e) {
    return emptyInbox();
  }
}

export function saveInbox(store) {
  const items = (store.items || []).slice(0, INBOX_LIMIT);
  return safeSet('local', INBOX_KEY, JSON.stringify({
    items,
    intro: store.intro === true,
    offer: store.offer === true,
  }));
}

export function inboxAdd(store, item) {
  if (!item || typeof item !== 'object') return null;
  const kind = KINDS.includes(item.kind) ? item.kind : 'plan';
  const title = String(item.title || '').slice(0, 200);
  const text = String(item.text || '').slice(0, INBOX_TEXT_LIMIT);
  const explicitKey = typeof item.key === 'string' && item.key ? item.key : null;
  const key = explicitKey || `${kind}|${title}|${text}`;
  // One item per real event. Repeated clicks with the same content do not add another row.
  if (store.items.some((i) => i.key === key || (!i.key && i.kind === kind && i.title === title && i.text === text))) return null;
  if (explicitKey && store.items.some((i) => i.key === explicitKey)) return null;
  let action = null;
  if (item.action && typeof item.action === 'object' && typeof item.action.label === 'string') {
    if (typeof item.action.href === 'string' && (item.action.href.startsWith('#') || item.action.href.startsWith(withBase('/#')) || item.action.href.startsWith(withBase('/signin')))) {
      action = { label: item.action.label, href: item.action.href };
    } else if (typeof item.action.action === 'string') {
      action = { label: item.action.label, action: item.action.action };
    }
  }
  const rec = {
    id: uid(),
    kind,
    title,
    text,
    at: new Date().toISOString(),
    read: item.read === true,
    action,
    key,
  };
  store.items.unshift(rec);
  if (store.items.length > INBOX_LIMIT) store.items.length = INBOX_LIMIT;
  return rec;
}

export function inboxRemoveKey(store, key) {
  const before = store.items.length;
  store.items = store.items.filter((i) => i.key !== key);
  return store.items.length !== before;
}

export function inboxRead(store, id) {
  const item = store.items.find((i) => i.id === id);
  if (!item || item.read) return false;
  item.read = true;
  return true;
}

export function inboxReadAll(store) {
  let changed = false;
  for (const item of store.items) {
    if (!item.read) {
      item.read = true;
      changed = true;
    }
  }
  return changed;
}

export function inboxUnread(store) {
  return (store.items || []).filter((i) => !i.read).length;
}

export function inboxIcon(kind) {
  return ICONS[kind] || ICONS.plan;
}

export function inboxTime(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const now = new Date();
  const hm = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  if (d.toDateString() === now.toDateString()) return `Today, ${hm}`;
  const yest = new Date(now);
  yest.setDate(now.getDate() - 1);
  if (d.toDateString() === yest.toDateString()) return `Yesterday, ${hm}`;
  return d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' });
}
