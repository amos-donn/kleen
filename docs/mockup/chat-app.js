/* Kleen Chat app. Full screen for signed-in Chat Plus, Chat Pro and Chat Team accounts.
   Replies are scripted; carbon numbers come from the real Kleen engine. History stays in this browser. */
import { loadEngine, READ_DATE, summarize, providerForModel } from './engine-client.js';
import CHAT_APP_TEMPLATE from './chat-app-template.js';
import { auditStorage, onStorageFailure, safeSet, safeRemove, STORAGE_MSG } from '../src/storage-safe.js';
import { fetchWithTimeout } from '../src/base.js';

function showChatStorageNotice(text) {
  if (!text || typeof document === 'undefined' || !document.body) return;
  let el = document.getElementById('chat-storage-notice');
  if (!el) {
    el = document.createElement('div');
    el.id = 'chat-storage-notice';
    el.className = 'chat-storage-notice';
    el.setAttribute('role', 'alert');
    document.body.appendChild(el);
  }
  el.textContent = text;
}
const CHAT_STORAGE_AUDIT = auditStorage();
if (CHAT_STORAGE_AUDIT.notice) setTimeout(() => showChatStorageNotice(CHAT_STORAGE_AUDIT.notice), 0);
onStorageFailure(() => showChatStorageNotice(STORAGE_MSG.chat));

(() => {
'use strict';

/* ============================================================ chat account + plan */
const CHAT_PLAN_NAMES = ['Chat Plus', 'Chat Pro', 'Chat Team'];
const CHAT_PLANS = {
  'Chat Plus': { name: 'Kleen Chat preview', priceLabel: 'No charge' },
  'Chat Pro': { name: 'Kleen Chat preview', priceLabel: 'No charge' },
  'Chat Team': { name: 'Kleen Chat preview', priceLabel: 'No charge' },
};
const CHAT_STORE_KEY = 'kleen.chat.app.v1';
const CHAT_SIDEBAR_KEY = 'kleen.chat.sidebar.v1';
const CHAT_SETTINGS_KEY = 'kleen.chat.settings.v1';
const CHAT_STYLES = [
  { id: 'custom', name: 'Custom', desc: 'Balanced replies with no set style.' },
  { id: 'concise', name: 'Concise', desc: 'Short answers that get to the point.' },
  { id: 'formal', name: 'Formal', desc: 'Polished wording for shared or external work.' },
  { id: 'comprehensive', name: 'Comprehensive', desc: 'Full explanations with more context and detail.' },
];
const styleById = (id) => CHAT_STYLES.find((s) => s.id === id) || CHAT_STYLES[0];
function loadChatSettings() {
  let baseTheme = 'dark';
  try { baseTheme = localStorage.getItem('kleen.theme.v1') === 'light' ? 'light' : 'dark'; } catch (err) { /* blocked */ }
  const raw = (() => { try { return JSON.parse(localStorage.getItem(CHAT_SETTINGS_KEY) || 'null'); } catch (err) { return null; } })();
  const out = { v: 1, theme: baseTheme, enterToSend: true, showTimestamps: false, startInProject: false, style: 'custom' };
  if (raw && typeof raw === 'object') {
    if (['dark', 'light', 'system'].includes(raw.theme)) out.theme = raw.theme;
    if (typeof raw.enterToSend === 'boolean') out.enterToSend = raw.enterToSend;
    if (typeof raw.showTimestamps === 'boolean') out.showTimestamps = raw.showTimestamps;
    if (typeof raw.startInProject === 'boolean') out.startInProject = raw.startInProject;
    if (CHAT_STYLES.some((s) => s.id === raw.style)) out.style = raw.style;
  }
  return out;
}
function saveChatSettings() {
  safeSet('local', CHAT_SETTINGS_KEY, JSON.stringify(state.settings));
}
function readJsonKey(key) {
  try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (err) { return null; }
}
function loadRailState() {
  const v = readJsonKey(CHAT_SIDEBAR_KEY);
  return v === true || !!(v && v.collapsed === true);
}
function saveRailState() {
  safeSet('local', CHAT_SIDEBAR_KEY, JSON.stringify({ collapsed: !!state.rail }));
}
function readChatIdentity() {
  const mock = readJsonKey('kleen.mock.account.v1');
  if (mock && typeof mock === 'object' && CHAT_PLAN_NAMES.includes(mock.plan)) {
    const email = typeof mock.email === 'string' ? mock.email : '';
    const name = typeof mock.name === 'string' && mock.name ? mock.name : (email ? email.split('@')[0] : 'Account');
    return { name, email, plan: mock.plan };
  }
  const app = readJsonKey('kleen.account.v1');
  if (app && app.signedIn === true && CHAT_PLAN_NAMES.includes(app.plan)) {
    const email = typeof app.email === 'string' ? app.email : '';
    const name = typeof app.name === 'string' && app.name ? app.name : (email ? email.split('@')[0] : 'Account');
    return { name, email, plan: app.plan };
  }
  return null;
}
const CHAT_IDENTITY = readChatIdentity();
if (!CHAT_IDENTITY) { if (CHAT_STORAGE_AUDIT.notice) setTimeout(() => showChatStorageNotice(CHAT_STORAGE_AUDIT.notice), 0); return; }
const initialsFor = (s) => (String(s || 'K').trim()[0] || 'K').toUpperCase();
const IDENTITY_INITIAL = initialsFor(CHAT_IDENTITY.name || CHAT_IDENTITY.email);
window.__kleenChatReady = true;
if (window.__kleenChatBootTimer) clearTimeout(window.__kleenChatBootTimer);

/* ============================================================ helpers + icons */
const $ = (id) => document.getElementById(id);
// Mount the chat app from the bundled template (the signed-out page carries no template).
(() => {
  const root = $('chat-app-root'), tpl = $('chat-app-template');
  if (root && !root.firstElementChild) {
    root.innerHTML = tpl ? tpl.innerHTML : CHAT_APP_TEMPLATE;
    root.hidden = false;
    const marketing = $('marketing-root');
    if (marketing) marketing.remove();
    if (tpl) tpl.remove();
  }
})();
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const svg = (inner, sw = 1.7) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
const ICONS = {
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  'arrow-up': svg('<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>', 2),
  stop: svg('<rect x="7" y="7" width="10" height="10" rx="1.6" fill="currentColor" stroke="none"/>'),
  mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0"/><path d="M12 17.5V21"/><path d="M8.5 21h7"/>'),
  'chevron-down': svg('<path d="m6 9 6 6 6-6"/>', 1.9),
  'chevron-right': svg('<path d="m9 6 6 6-6 6"/>', 1.9),
  x: svg('<path d="M6 6l12 12M18 6 6 18"/>', 1.9),
  search: svg('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'),
  menu: svg('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  panel: svg('<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/><path d="m16 9-2.5 3 2.5 3"/>'),
  pin: svg('<path d="M9 4h6l-1 5 3.5 3.5H6.5L10 9 9 4Z"/><path d="M12 12.5V20"/>'),
  chat: svg('<path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.2A8 8 0 1 1 20 11.5Z"/>'),
  folder: svg('<path d="M3.5 7.5a2 2 0 0 1 2-2h3.6l2 2.2h7.4a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7.5Z"/>'),
  spark: svg('<path d="M12 4.2 13.7 9.3l5.1 1.7-5.1 1.7L12 17.8l-1.7-5.1L5.2 11l5.1-1.7L12 4.2Z"/><path d="M18.5 15.5v3M17 17h3"/>'),
  plug: svg('<path d="M9 3.5v4M15 3.5v4"/><path d="M6 7.5h12v3.2a6 6 0 0 1-12 0V7.5Z"/><path d="M12 16.8v3.7"/>'),
  leaf: svg('<path d="M4.5 19.5C4.5 11 10 5 20 4.5c.5 9.5-4.5 15-13 15Z"/><path d="M4.5 19.5 14 10"/>'),
  check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>', 2),
  copy: svg('<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5v-2a2 2 0 0 0-2-2h-7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h2"/>'),
  retry: svg('<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5V9H9"/>'),
  'thumb-up': svg('<path d="M7 11v8"/><path d="M7 11l3.8-6a1.9 1.9 0 0 1 2.2 2.4L12 10h5a1.7 1.7 0 0 1 1.7 2l-1 5.6A2 2 0 0 1 15.7 19H7"/><path d="M7 11H4v8h3"/>'),
  'thumb-down': svg('<path d="M17 13V5"/><path d="M17 13l-3.8 6a1.9 1.9 0 0 1-2.2-2.4L12 14H7a1.7 1.7 0 0 1-1.7-2l1-5.6A2 2 0 0 1 8.3 5H17"/><path d="M17 13h3V5h-3"/>'),
  external: svg('<path d="M7 17 17 7"/><path d="M8 7h9v9"/>', 1.8),
  paperclip: svg('<path d="M20 11.5 11.6 19.9a4.5 4.5 0 0 1-6.4-6.4l8.6-8.6a3 3 0 1 1 4.2 4.2l-8.4 8.4a1.5 1.5 0 0 1-2.1-2.1l7.8-7.8"/>'),
  globe: svg('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5Z"/>'),
  file: svg('<path d="M7 3.5h7l4 4v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Z"/><path d="M14 3.5v4h4"/><path d="M8.5 12.5h7M8.5 16h5"/>'),
  hash: svg('<path d="M9.5 4 8 20M16 4l-1.5 16M5 9h15M4 15h15"/>'),
  book: svg('<path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v15.5H7.5A2.5 2.5 0 0 0 5 21V5.5Z"/><path d="M5 18.5A2.5 2.5 0 0 1 7.5 16H19"/>'),
  linear: svg('<path d="M12 3.5 20.5 12 12 20.5 3.5 12 12 3.5Z"/><path d="m8.2 12 3.8 3.8 3.8-3.8"/>'),
  github: svg('<circle cx="6.5" cy="6" r="2.2"/><circle cx="6.5" cy="18" r="2.2"/><circle cx="17.5" cy="8" r="2.2"/><path d="M6.5 8.2v7.6"/><path d="M17.5 10.2c0 3-2.4 3.8-5.5 4.2-2.4.3-4 .9-4.6 1.6"/>'),
  cloud: svg('<path d="M8.5 18.5h8.8a3.2 3.2 0 0 0 .5-6.4A5 5 0 0 0 8 10.7a3.9 3.9 0 0 0 .5 7.8Z"/>'),
  mail: svg('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7.5 7.5 5.7 7.5-5.7"/>'),
  calendar: svg('<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3.5v4M16 3.5v4"/>'),
  database: svg('<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"/><path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>'),
  webhook: svg('<circle cx="6.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><circle cx="12" cy="6" r="2.5"/><path d="M10.6 8.2 7.9 15M13.4 8.2l2.7 6.8M9 17.5h6"/>'),
  gauge: svg('<path d="M4.5 16.5a8 8 0 1 1 15 0"/><path d="m12 14 3.5-4.5"/><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none"/>'),
  layers: svg('<path d="M12 4 20 8.5 12 13 4 8.5 12 4Z"/><path d="m4 12.5 8 4.5 8-4.5"/><path d="m4 16.5 8 4.5 8-4.5"/>'),
  list: svg('<path d="M8.5 7h11M8.5 12h11M8.5 17h11"/><path d="M4.5 7h.01M4.5 12h.01M4.5 17h.01" stroke-width="2.4"/>'),
  table: svg('<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M3.5 10h17M3.5 14.5h17M9.5 5v14"/>'),
  shield: svg('<path d="M12 3.5 19 6v5.5c0 4.2-2.8 7.4-7 9-4.2-1.6-7-4.8-7-9V6l7-2.5Z"/><path d="m8.8 12 2.3 2.3 4.2-4.3"/>'),
  pen: svg('<path d="M4.5 19.5 5.5 15 16 4.5a2.1 2.1 0 0 1 3 3L8.5 18l-4 1.5Z"/><path d="m14.5 6 3 3"/>'),
  edit: svg('<path d="M11 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V13"/><path d="M18 4.2a2 2 0 0 1 2.8 2.8l-8.2 8.2-3.6.8.8-3.6L18 4.2Z"/>'),
  sliders: svg('<path d="M5 8h8M17 8h2M5 16h2M11 16h8"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>'),
  wallet: svg('<rect x="3.5" y="6" width="17" height="13" rx="2.5"/><path d="M3.5 10h17"/><path d="M15.5 14.5h2"/>'),
  info: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><path d="M12 7.8h.01" stroke-width="2.4"/>'),
  lock: svg('<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
  more: svg('<circle cx="5.5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12" r="1.4" fill="currentColor" stroke="none"/>', 1.7),
  archive: svg('<rect x="4" y="4.5" width="16" height="4.5" rx="1.5"/><path d="M5.5 9v8.5a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V9"/><path d="M9.5 13.5h5"/>'),
  trash: svg('<path d="M4.5 7h15"/><path d="M9.5 7V4.5h5V7"/><path d="M6.5 7l.8 12a1.8 1.8 0 0 0 1.8 1.5h5.8a1.8 1.8 0 0 0 1.8-1.5L17.5 7"/><path d="M10 11v5.5M14 11v5.5"/>'),
  'folder-plus': svg('<path d="M3.5 7.5a2 2 0 0 1 2-2h3.6l2 2.2h7.4a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7.5Z"/><path d="M12 11v5M9.5 13.5h5"/>'),
  user: svg('<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/>'),
  moon: svg('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>'),
  monitor: svg('<rect x="3.5" y="4.5" width="17" height="11.5" rx="2"/><path d="M8.5 20h7M12 16v4"/>'),
  download: svg('<path d="M12 4v10"/><path d="m8 10.5 4 4 4-4"/><path d="M5 19.5h14"/>'),
  spinner: '<span class="spinner"></span>',
};
const ico = (name, cls = '') => `<span class="ico${cls ? ' ' + cls : ''}">${ICONS[name] || ICONS.chat}</span>`;
function hydrateIcons(root = document) {
  root.querySelectorAll('[data-ico]').forEach((el) => {
    el.innerHTML = ICONS[el.dataset.ico] || '';
    el.removeAttribute('data-ico');
  });
}
const liveEl = $('live');
function announce(text) {
  if (!liveEl) return;
  liveEl.textContent = '';
  window.setTimeout(() => { liveEl.textContent = text; }, 30);
}

/* ============================================================ models: Kleen's model set with short notes.
   Rate table [energyIn, energyOut, waterIn, waterOut, co2In, co2Out] per 1,000 tokens comes from Kleen's engine (mid values). */
const MODELS = [
  { id: 'openai', label: 'OpenAI', models: [
    { id: 'gpt-6.3-astra', name: 'GPT-6.3 Astra', note: 'Flagship reasoning and long reports' },
    { id: 'gpt-6.2-sol', name: 'GPT-6.2 Sol', note: 'Balanced everyday model' },
    { id: 'gpt-6.1-terra', name: 'GPT-6.1 Terra', note: 'Fast generalist for daily work' },
    { id: 'gpt-6-luna', name: 'GPT-6 Luna', note: 'Smallest and quickest OpenAI model' },
    { id: 'gpt-5', name: 'GPT-5', note: 'Reliable classic, wide context' },
    { id: 'gpt-5-mini', name: 'GPT-5 mini', note: 'Light tasks and short summaries' },
    { id: 'gpt-oss-120b', name: 'GPT-OSS 120B', note: 'Open weights, light footprint' },
  ] },
  { id: 'anthropic', label: 'Anthropic', models: [
    { id: 'claude-opus-5.5', name: 'Claude Opus 5.5', note: 'Deepest reasoning for hard problems' },
    { id: 'claude-sonnet-5.5', name: 'Claude Sonnet 5.5', note: 'Best mix of speed and depth' },
    { id: 'claude-haiku-5.5', name: 'Claude Haiku 5.5', note: 'Quick drafts and short replies' },
    { id: 'claude-fable-5', name: 'Claude Fable 5', note: 'Long-form writing and edits' },
  ] },
  { id: 'google', label: 'Google', models: [
    { id: 'gemini-4-neon', name: 'Gemini 4 Neon', note: 'Multimodal with very long context' },
    { id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash', note: 'Fast, efficient at volume' },
  ] },
  { id: 'xai', label: 'xAI', models: [
    { id: 'grok-4', name: 'Grok 4', note: 'Direct style, strong reasoning' },
  ] },
  { id: 'meta', label: 'Meta', models: [
    { id: 'llama-4-maverick', name: 'Llama 4 Maverick', note: 'Open weights, strong generalist' },
    { id: 'llama-4-scout', name: 'Llama 4 Scout', note: 'Open weights, small and fast' },
  ] },
  { id: 'mistral', label: 'Mistral', models: [
    { id: 'mistral-large-4', name: 'Mistral Large 4', note: 'European flagship, concise' },
    { id: 'mistral-small-4', name: 'Mistral Small 4', note: 'Efficient drafts, quick answers' },
  ] },
  { id: 'deepseek', label: 'DeepSeek', models: [
    { id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro', note: 'Strong math and code, efficient' },
  ] },
  { id: 'alibaba', label: 'Alibaba / Qwen', models: [
    { id: 'qwen3.5-max', name: 'Qwen 3.5 Max', note: 'Strong multilingual model' },
    { id: 'qwen3-coder', name: 'Qwen3 Coder', note: 'Code generation and edits' },
  ] },
  { id: 'other', label: 'Other', models: [
    { id: 'kimi-k2', name: 'Kimi K2', note: 'Long documents and tool use' },
    { id: 'glm-5', name: 'GLM-5', note: 'Compact reasoning model' },
    { id: 'minimax-m2', name: 'MiniMax M2', note: 'Fast agent-style tasks' },
  ] },
];
const MODEL_BY_ID = {};
MODELS.forEach((g) => g.models.forEach((m) => { MODEL_BY_ID[m.id] = { ...m, provider: g.id, providerLabel: g.label }; }));
const RATES = {
  'gpt-6.3-astra': [0.771, 12.4, 2.081808, 33.481736, 0.248724, 4.000232],
  'gpt-6.2-sol': [0.087509, 0.87509, 0.239791, 2.397911, 0.028398, 0.283979],
  'gpt-6.1-terra': [0.087509, 0.87509, 0.239791, 2.397911, 0.028398, 0.283979],
  'gpt-6-luna': [0.015, 0.255, 0.040502, 0.688536, 0.004839, 0.082263],
  'gpt-5': [0.087509, 0.87509, 0.239791, 2.397911, 0.028398, 0.283979],
  'gpt-5-mini': [0.015, 0.255, 0.040502, 0.688536, 0.004839, 0.082263],
  'gpt-oss-120b': [0.087288, 0.901976, 0.365635, 3.778226, 0.023157, 0.239285],
  'claude-opus-5.5': [0.06975, 0.720754, 0.197272, 2.038482, 0.023162, 0.239336],
  'claude-sonnet-5.5': [0.06975, 0.720754, 0.197272, 2.038482, 0.023162, 0.239336],
  'claude-haiku-5.5': [0.034875, 0.348752, 0.098636, 0.986362, 0.011581, 0.115808],
  'claude-fable-5': [0.104626, 1.046255, 0.295909, 2.959087, 0.034742, 0.347424],
  'gemini-4-neon': [0.060032, 0.59486, 0.362484, 3.591883, 0.020142, 0.199591],
  'gemini-3.8-flash': [0.02183, 0.305616, 0.131812, 1.845371, 0.007324, 0.102542],
  'grok-4': [0.0924, 1.078, 0.448691, 5.234732, 0.038867, 0.45345],
  'llama-4-maverick': [0.0324, 0.324, 0.146906, 1.469062, 0.01092, 0.109203],
  'llama-4-scout': [0.0324, 0.324, 0.146906, 1.469062, 0.01092, 0.109203],
  'mistral-large-4': [0.0847, 0.847, 0.192588, 1.92588, 0.00351, 0.0351],
  'mistral-small-4': [0.0462, 0.4312, 0.105048, 0.980448, 0.001915, 0.017869],
  'deepseek-v4-pro': [0.077, 0.924, 0.17508, 2.10096, 0.040656, 0.487872],
  'qwen3.5-max': [0.0462, 0.539, 0.105048, 1.22556, 0.024108, 0.28126],
  'qwen3-coder': [0.0462, 0.539, 0.105048, 1.22556, 0.024108, 0.28126],
  'kimi-k2': [0.089832, 0.928264, 0.332225, 3.432987, 0.032244, 0.333186],
  'glm-5': [0.089832, 0.928264, 0.332225, 3.432987, 0.032244, 0.333186],
  'minimax-m2': [0.089832, 0.928264, 0.332225, 3.432987, 0.032244, 0.333186],
};
const PILOT_G_PER_MI = 8887 / 22; // EPA combined 22 mpg, 8,887 g CO2 per gallon. Same factors as the Kleen app.
const BOTTLE_ML = 500;
const CHAT_PLAN = CHAT_PLANS[CHAT_IDENTITY.plan] || CHAT_PLANS['Chat Plus'];
const EFFORTS = [
  { id: 'Low', desc: 'Fastest, short thinking. Good for small edits.' },
  { id: 'Medium', desc: 'Everyday balance of speed and depth.' },
  { id: 'High', desc: 'Deeper reasoning for reports and code.' },
  { id: 'Extra', desc: 'Hardest problems. Slowest, most thorough.' },
];
const EFFORT_ORDER = EFFORTS.map((e) => e.id);

/* ============================================================ workspace data */
const SKILLS = [
  { id: 'forecast', name: 'Forecast', cmd: '/forecast', icon: 'gauge', tag: 'Kleen', desc: 'Estimate energy, water and CO2 for a prompt before you send it.' },
  { id: 'summarize-thread', name: 'Summarize thread', cmd: '/summarize-thread', icon: 'list', tag: 'Connectors', desc: 'Use the Slack preview and chats to draft a short brief with decisions and owners.' },
  { id: 'source-check', name: 'Source check', cmd: '/source-check', icon: 'shield', tag: 'Kleen', desc: 'Check every claim in a draft against Kleen sources, with links.' },
  { id: 'table-build', name: 'Table build', cmd: '/table-build', icon: 'table', tag: 'Built in', desc: 'Turn numbers or a CSV into a clean table with units and a caption.' },
  { id: 'offset-plan', name: 'Offset plan', cmd: '/offset-plan', icon: 'leaf', tag: 'Kleen', desc: 'Draft a monthly plan to cut AI footprint and offset the rest.' },
  { id: 'rewrite-plain', name: 'Rewrite plain', cmd: '/rewrite-plain', icon: 'pen', tag: 'Built in', desc: 'Rewrite a draft in short, plain sentences.' },
];
const SKILL_BY_ID = Object.fromEntries(SKILLS.map((s) => [s.id, s]));
const COMMANDS = [
  { id: 'new', cmd: '/new', label: 'New chat', desc: 'Start a blank chat.', icon: 'edit' },
  { id: 'clear', cmd: '/clear', label: 'Clear input', desc: 'Remove text and chips from the composer.', icon: 'x' },
  { id: 'projects', cmd: '/projects', label: 'Open projects', desc: 'Browse projects, chats and files.', icon: 'folder' },
  { id: 'integrations', cmd: '/integrations', label: 'Open integration previews', desc: 'See integration previews that are on or off.', icon: 'plug' },
];

const PROJECTS = [
  {
    id: 'carbon-q4', name: 'Carbon report Q4', desc: 'Board deck and footprint numbers for Q4.', updated: 'Preview project',
    instructions: 'Use ranges with a mid value. Cite Kleen sources. Never round water below one bottle.',
    files: [
      { id: 'f-grid', name: 'q4-regional-grid.csv', size: '48 KB' },
      { id: 'f-notes', name: 'Q4-footprint-notes.md', size: '12 KB' },
      { id: 'f-outline', name: 'board-deck-outline.pdf', size: '1.2 MB' },
    ],
  },
  {
    id: 'launch-week', name: 'Launch week', desc: 'Pricing page, FAQ and launch posts.', updated: 'Preview project',
    instructions: 'Short sentences. Plain words. No dashes in product text.',
    files: [
      { id: 'f-brief', name: 'launch-brief.pdf', size: '860 KB' },
      { id: 'f-faq', name: 'faq-draft.md', size: '9 KB' },
    ],
  },
  {
    id: 'personal-offsets', name: 'Personal offsets', desc: 'Small habits and offset notes for me.', updated: 'Preview project',
    instructions: 'Keep it light and practical. Compare against a 500 mL bottle and a 2026 Honda Pilot.',
    files: [
      { id: 'f-offsets', name: 'offsets-2026.csv', size: '3 KB' },
    ],
  },
];

const CONNECTORS_SEED = [
  { id: 'slack', name: 'Slack (preview)', icon: 'hash', connected: true, desc: 'Preview channels and preview notes for @ mentions.', meta: 'Preview data, saved in this browser only' },
  { id: 'notion', name: 'Notion (preview)', icon: 'book', connected: true, desc: 'Preview project notes for @ mentions.', meta: 'Preview data, saved in this browser only' },
  { id: 'linear', name: 'Linear (preview)', icon: 'linear', connected: true, desc: 'Preview issues and project updates.', meta: 'Preview data, saved in this browser only' },
  { id: 'github', name: 'GitHub (preview)', icon: 'github', connected: true, desc: 'Preview pull requests and issues.', meta: 'Preview data, saved in this browser only' },
  { id: 'drive', name: 'Google Drive (preview)', icon: 'cloud', connected: false, desc: 'Preview docs and sheets.', meta: '' },
  { id: 'gmail', name: 'Gmail (preview)', icon: 'mail', connected: false, desc: 'Preview threads and attachments.', meta: '' },
  { id: 'calendar', name: 'Calendar (preview)', icon: 'calendar', connected: false, desc: 'Preview meeting notes and agendas.', meta: '' },
  { id: 'postgres', name: 'Postgres (preview)', icon: 'database', connected: false, desc: 'Preview query rows.', meta: '' },
  { id: 'webhook', name: 'Webhook (preview)', icon: 'webhook', connected: false, desc: 'Preview endpoint summary. Nothing is sent.', meta: '' },
];

/* One record list per simulated connector. Saved previews feed @ mentions. */
const CONNECTOR_RECORDS = {
  slack: [
    { id: 'rec-slack-1', icon: 'hash', label: 'Slack #ops: "Q4 numbers are in"', sub: 'Priya Nair · 4 Dec · Slack', keywords: 'slack ops priya q4 numbers output tokens' },
    { id: 'rec-slack-2', icon: 'hash', label: 'Slack #ops: grid shift notice', sub: 'Marco Ruiz · 9 Dec · Slack', keywords: 'slack ops marco grid us-east-1 traffic' },
  ],
  notion: [{ id: 'rec-notion-1', icon: 'book', label: 'Q4 sustainability review', sub: 'Notion · preview record', keywords: 'notion sustainability review q4' }],
  linear: [{ id: 'rec-linear-1', icon: 'linear', label: 'KLE-142 Water factor update', sub: 'Linear · In progress', keywords: 'linear kle-142 water factor update issue' }],
  github: [{ id: 'rec-github-1', icon: 'github', label: 'PR #48: estimator water factors', sub: 'GitHub · kleen/estimator', keywords: 'github pr 48 estimator water factors' }],
  drive: [{ id: 'rec-drive-1', icon: 'cloud', label: 'Google Drive: Q4 board deck', sub: 'Slides · preview record', keywords: 'drive google slides board deck q4' }],
  gmail: [{ id: 'rec-gmail-1', icon: 'mail', label: 'Gmail: Q4 vendor invoice thread', sub: '6 messages · Google Drive', keywords: 'gmail mail invoice vendor q4 thread' }],
  calendar: [{ id: 'rec-calendar-1', icon: 'calendar', label: 'Calendar: Q4 footprint review', sub: 'Meeting · 16 Dec', keywords: 'calendar meeting q4 footprint review agenda' }],
  postgres: [{ id: 'rec-postgres-1', icon: 'database', label: 'Postgres: usage_daily table', sub: 'Read-only query · warehouse', keywords: 'postgres database sql table usage daily warehouse' }],
  webhook: [{ id: 'rec-webhook-1', icon: 'webhook', label: 'Webhook: ops-digest endpoint', sub: 'Send summaries to your endpoint', keywords: 'webhook endpoint ops digest send' }],
};

const SOURCES = {
  slack: { label: 'Slack #ops (preview)', icon: 'hash', kind: 'Preview connector · Slack', title: 'Slack #ops preview', body: '<p>Preview data shown below. No Slack account is linked and no messages were read. No Slack account is linked and no messages were read.</p><div class="sp-quote"><strong>Preview note · Priya Nair · 4 Dec</strong><p>Q4 numbers are in. Output tokens per request grew after the summarizer launch.</p></div><div class="sp-quote"><strong>Preview note · Marco Ruiz · 9 Dec</strong><p>Heads up: 11% of traffic moved to us-east-1 for capacity. Grid factor there is higher.</p></div>', actions: [{ label: 'Open integration previews', panel: 'integrations' }] },
  'file-grid': { label: 'q4-regional-grid.csv', icon: 'file', kind: 'Project file · Carbon report Q4', title: 'q4-regional-grid.csv', body: '<p>276 rows across 4 regions and 3 months, with token counts for Q3 and Q4. Read for this reply: totals by region, model and month.</p>', actions: [{ label: 'Open Carbon report Q4', panel: 'projects', focus: 'carbon-q4' }] },
  method: { label: 'Kleen method', icon: 'book', kind: 'Kleen page', title: 'How Kleen estimates', body: '<p>Energy comes from model Wh per token, then PUE. Water adds direct and indirect use. CO2 uses the grid carbon factor. Every number keeps a low to high range.</p>', actions: [{ label: 'Read the method', href: '/kleen/mockup/method/' }] },
  'model-data': { label: 'Model energy table', icon: 'table', kind: 'Kleen data', title: 'Model energy table', body: '<p>Wh per 1,000 input and output tokens for each model in Kleen\'s set, with a source and year per row.</p>', actions: [{ label: 'See data center sources', href: '/kleen/mockup/carbon/sources/' }] },
  'chat-water': { label: 'Data center water notes', icon: 'chat', kind: 'Kleen Chat thread', title: 'Data center water notes', body: '<p>A chat in Carbon report Q4 about direct and indirect water use by region.</p>', actions: [{ label: 'Open chat', chat: 'water-notes' }] },
  web: { label: 'Web results (preview)', icon: 'globe', kind: 'Preview connector · Web search', title: 'Web results preview', body: '<p>Preview results. No live web search runs and no pages were fetched. A live reply would show each link with its quote and date.</p>', actions: [{ label: 'How Kleen checks sources', href: '/kleen/mockup/method/' }] },
  credits: { label: 'Carbon credits', icon: 'leaf', kind: 'Kleen page · Offsets', title: 'Kleen carbon credits', body: '<p>Kleen does not sell or retire credits in this release. A test order in this browser saves a test receipt only.</p>', actions: [{ label: 'Read about carbon credits', href: '/kleen/mockup/carbon/credits/' }] },
  pricing: { label: 'Chat preview', icon: 'wallet', kind: 'Kleen Chat preview', title: 'Kleen Chat preview', body: `<p>Kleen Chat is a preview in this browser. Replies are scripted and connectors and files are simulated. No subscription is charged, and every reply shows carbon from the real Kleen engine.</p>`, actions: [] },
  brand: { label: 'Kleen look', icon: 'book', kind: 'Kleen design', title: 'Kleen look and tokens', body: '<p>Flat black #08090A, bright green #3AE374, mint #A6FAC2, hairline dividers. Inter for text and the Kleen serif for labels and numbers.</p>', actions: [{ label: 'See the Kleen site', href: '/kleen/mockup/' }] },
};

/* ============================================================ tool, reply and chat seeds */
const toolSlack = (channel, messages, titleRun) => ({
  id: 't-slack-' + channel, kind: 'slack', icon: 'hash', title: 'Read Slack preview #' + channel, titleRun: titleRun || ('Reading Slack preview #' + channel),
  meta: 'Preview data · ' + messages + ' preview messages', metaRun: 'Loading preview notes', status: 'running', open: false,
  results: [
    { who: 'Priya Nair', when: '4 Dec', text: 'Q4 numbers are in. Output tokens per request grew after the summarizer launch.' },
    { who: 'Marco Ruiz', when: '9 Dec', text: 'Heads up: 11% of traffic moved to us-east-1 for capacity. Grid factor there is higher.' },
    { who: 'Priya Nair', when: '11 Dec', text: 'Board deck needs this in ranges, not single numbers.' },
  ],
});
const toolFile = () => ({
  id: 't-grid', kind: 'file', icon: 'file', title: 'Read preview q4-regional-grid.csv', titleRun: 'Reading preview q4-regional-grid.csv',
  meta: 'Preview file · 4 regions', metaRun: 'Reading preview project file', status: 'running', open: false,
  results: [
    { who: 'File', when: 'Project Carbon report Q4', text: 'Totals by region, model and month for Q3 and Q4, with token counts.' },
    { who: 'Rows', when: '276', text: 'Columns: month, region, model, requests, input tokens, output tokens.' },
  ],
});
const toolModelTable = () => ({
  id: 't-rates', kind: 'kleen', icon: 'table', title: 'Checked model energy table', titleRun: 'Checking model energy table',
  meta: 'Kleen data · 24 models', metaRun: 'Reading Wh per token by model', status: 'running', open: false,
  results: [
    { who: 'Kleen data', when: 'Model energy', text: 'Wh per 1,000 input and output tokens, with a source and year per row.' },
    { who: 'Method', when: 'Kleen', text: 'IT energy x PUE gives total energy. Grid factors give water and CO2.' },
  ],
});
const toolProjectFiles = () => ({
  id: 't-files', kind: 'file', icon: 'folder', title: 'Read preview project files', titleRun: 'Reading preview project files',
  meta: 'Preview project · 3 files', metaRun: 'Loading preview project notes', status: 'running', open: false,
  results: [
    { who: 'q4-regional-grid.csv', when: '48 KB', text: 'Totals by region, model and month for Q3 and Q4.' },
    { who: 'Q4-footprint-notes.md', when: '12 KB', text: 'Talking points and open questions for the board deck.' },
  ],
});
const toolWeb = () => ({
  id: 't-web', kind: 'web', icon: 'globe', title: 'Preview web results', titleRun: 'Loading preview web results',
  meta: '3 preview results', metaRun: 'Loading preview results', status: 'running', open: false,
  results: [
    { who: 'Preview 1', when: 'Preview', text: 'A preview grid operator note on regional carbon factors for Q4.' },
    { who: 'Preview 2', when: 'Preview', text: 'A preview data center water report with on-site and upstream figures.' },
    { who: 'Preview 3', when: 'Preview', text: 'A preview 2026 efficiency review of open weight models.' },
  ],
});
const toolSlackOff = () => ({
  id: 't-slack-off', kind: 'slack', icon: 'hash', title: 'Read Slack #ops (preview)', titleRun: 'Checking Slack preview', failed: true,
  meta: 'Slack preview is off', metaRun: 'Checking preview state', status: 'running', open: false, results: [],
});

/* Seeded conversation: Q4 footprint review. Turn 2 starts in the generating state. */
const Q4_T1 = `Q4 AI usage is **up 18%** over Q3. Three changes explain almost all of it:

### What changed
- **Model mix.** Traffic moved to \`claude-sonnet-5.5\` and \`gpt-6.3-astra\`. Both use more energy per output token than the Q3 mix.
- **Longer output.** Average output grew from 420 to 610 tokens after the summarizer launch.
- **Region shift.** 11% of traffic moved to us-east-1, where the grid is more carbon and water intensive.

### Q4 at a glance
| Metric | Q3 | Q4 | Change |
| --- | --- | --- | --- |
| Energy | 38.4 kWh | 46.1 kWh | +20% |
| Water | 112 L | 138 L | +23% |
| CO2 | 14.2 kg | 17.0 kg | +20% |
| Requests | 21,400 | 25,300 | +18% |

**Water grew fastest.** Most of the rise is indirect water tied to the grid mix in us-east-1, not cooling on site.

Slack #ops backs up the timing: Priya posted the Q4 numbers on 4 Dec, and Marco flagged the traffic shift to us-east-1 on 9 Dec. Priya also asked for ranges, not single numbers, in the board deck.`;

const Q4_T2 = `The increase is concentrated in **us-east-1**. It carries about a third of total traffic, but it drove about **62% of the water rise**, because its grid is more water and carbon intensive.

### Why us-east-1 stands out
- **Water.** Its grid is more water intensive, so each kWh adds more indirect water. About 0.9 mL of the 1.4 mL rise per request comes from there.
- **Carbon.** Its grid factor is higher too, which is why CO2 rose in step with energy.

### Is moving traffic worth it?
On paper, yes. Moving that 11% slice to us-west-2 would cut its water and carbon by roughly **30%**, with a small latency cost for EU users. Marco's 9 Dec note says capacity in us-west-2 is tight until January, so move it in stages and keep the rest where it is.`;

const OTHER_CHATS = {
  'offset-budget': {
    title: 'Preview: Offset budget options', pinned: true, project: null, model: 'claude-sonnet-5.5', effort: 'High', thought: 4, tokensIn: 1020, tokensOut: 262,
    thoughtText: 'Two FAQ answers: how the Kleen Chat preview works, and where the carbon numbers come from. Keep both short and avoid any promise about carbon credit pricing.',
    user: 'Draft two FAQ answers about how Kleen Chat works.',
    text: `**How does Kleen Chat work?**
Kleen Chat is a preview in this browser. Replies are scripted and connectors and files are simulated. No subscription is charged.

**Where do the carbon numbers come from?**
Every scripted reply shows CO2, energy and water from the real Kleen engine, with a low to high range. Replies that use Kleen data show their sources too. Open Details under a reply to see the estimate and range.

Both answers use short sentences and avoid promises about carbon credit pricing.`,
    tools: [], sources: ['credits', 'method'],
  },
  'water-notes': {
    title: 'Preview: Data center water notes', project: 'carbon-q4', model: 'claude-sonnet-5.5', effort: 'Medium', thought: 5, tokensIn: 1480, tokensOut: 234,
    thoughtText: 'Pull the water rows from the Q4 regional grid, then separate direct cooling water from indirect grid water. Keep the framing practical for the report.',
    user: 'Pull together what we know about data center water use for the report.',
    text: `Here is a tight summary you can lift into the report.

- **Two kinds of water.** Direct water is used on site for cooling. Indirect water is used upstream to make the electricity a data center draws.
- **Indirect water dominates.** For most regions in the file, indirect water is the larger share of the total.
- **Best regions.** Sites on grids with low water intensity, like us-west-2 and parts of the Nordics, show the lowest total water per request.
- **Report angle.** Show water in mL per request next to 500 mL bottles, and keep the low to high range.

If you want, I can turn this into a methods box with the formulas.`,
    tools: [toolFile()], sources: ['file-grid', 'method'],
  },
  'exec-summary': {
    title: 'Preview: Executive summary draft', project: 'carbon-q4', model: 'gpt-6.3-astra', effort: 'High', thought: 7, tokensIn: 1620, tokensOut: 196,
    thoughtText: 'Keep it to three sentences. Lead with the growth number, name the three drivers, then give one recommendation with the rough size of the effect.',
    user: 'Give me a three sentence executive summary of the Q4 footprint.',
    text: `**Executive summary**

Q4 AI use rose 18% over Q3, driven by a shift to larger models, longer outputs and 11% of traffic moving to us-east-1. Energy and CO2 both grew about 20%, while water grew 23% because the us-east-1 grid is more water intensive. Moving the us-east-1 slice to us-west-2 in stages would cut its water and carbon by roughly 30% with little user impact.

Each figure carries a low to high range in the full project file.`,
    tools: [toolProjectFiles()], sources: ['file-grid'],
  },
  'chart-colors': {
    title: 'Preview: Chart color pass', project: 'carbon-q4', model: 'gpt-6.2-sol', effort: 'Low', thought: 3, tokensIn: 720, tokensOut: 208,
    thoughtText: 'Recommend colors from the Kleen palette only. Flat fills, hairline ranges, one strong accent per chart, no gradients.',
    user: 'Suggest colors for the footprint charts that match the Kleen look.',
    text: `Keep the charts flat and quiet, and let one color carry the point.

- **Background:** \`#08090A\`. No gradients, and no grid lines heavier than \`#1C2024\`.
- **Main series:** bright green \`#3AE374\`. Use mint \`#A6FAC2\` for a second series or a covered slice.
- **Ranges:** draw low to high as a thin hairline in \`#2B3036\` with a mid tick in \`#9BA1A8\`.
- **Labels:** Inter for titles, the Kleen serif for numbers so figures line up.
- **Avoid:** more than three colors in one chart. If a fourth category exists, group it as "Other".`,
    tools: [], sources: ['brand'],
  },
  'pricing-faq': {
    title: 'Preview: Pricing FAQ pass', project: 'launch-week', model: 'claude-sonnet-5.5', effort: 'Medium', thought: 4, tokensIn: 1180, tokensOut: 226,
    thoughtText: 'Two FAQ answers: how the Kleen Chat preview works, and where the carbon numbers come from. Keep both short and avoid any promise about carbon credit pricing.',
    user: 'Draft two FAQ answers about how Kleen Chat works.',
    text: `**How does Kleen Chat work?**
Kleen Chat is a preview in this browser. Replies are scripted and connectors and files are simulated. No subscription is charged.

**Where do the carbon numbers come from?**
Every scripted reply shows CO2, energy and water from the real Kleen engine, with a low to high range. Replies that use Kleen data show their sources too. Open Details under a reply to see the estimate and range.

Both answers use short sentences and avoid promises about carbon credit pricing.`,
    tools: [], sources: ['pricing'],
  },
  'slack-checklist': {
    title: 'Preview: Slack launch checklist', project: 'launch-week', model: 'claude-sonnet-5.5', effort: 'Medium', thought: 4, tokensIn: 940, tokensOut: 214,
    thoughtText: 'Read the pinned notes in Slack #launch, then turn them into a short checklist with times and owners left out on purpose. Keep every line short.',
    user: 'Build a short launch-day checklist for Slack #launch.',
    text: `### Launch day checklist for Slack #launch
- **09:00** Post the landing page link and pin it.
- **09:30** Share the pricing FAQ and ask the team to keep questions in one thread.
- **12:00** Post one short sign-up update with a number and a source.
- **16:00** Close the day with what worked, what broke and the first fix.

Keep each post short, and put the carbon cost line under any AI estimates you share.`,
    tools: [{ ...toolSlack('launch', 6), results: [{ who: 'Priya Nair', when: '2 Dec', text: 'Launch is Tuesday. Pin the landing link at 09:00.' }, { who: 'Marco Ruiz', when: '2 Dec', text: 'Keep pricing questions in one thread so we can turn them into FAQ lines.' }] }],
    sources: ['slack'],
  },
  'personal-weekend': {
    title: 'Preview: Weekend footprint check', project: 'personal-offsets', model: 'mistral-large-4', effort: 'Low', thought: 3, tokensIn: 420, tokensOut: 152,
    thoughtText: 'Quick back of the envelope. Use about 0.5 Wh per reply on a small model, then scale to a week and note that the model choice matters most.',
    user: 'How much energy does my weekly chat use add up to?',
    text: `Small, but not zero.

About ten replies a day at \`0.5 Wh\` each is roughly **35 Wh per week**. That is about 0.1 mL of water and 0.04 g CO2 per day.

The choice that matters most is the model: a smaller model for quick questions cuts energy per reply by about ten times. The \`/forecast\` skill can estimate a prompt before you send it.`,
    tools: [], sources: ['method'],
  },
};

let chatSeq = 0;
function makeMsg(role, text, meta = {}) {
  return { id: 'm' + (++msgSeq), role, text, at: Date.now(), ...(role === 'user' ? { attachments: meta.attachments || [] } : { meta }) };
}
let msgSeq = 0;
function assistantMeta(model, effort, opts = {}) {
  return {
    model, effort: effort || 'High', thought: opts.thought || 4, thoughtText: opts.thoughtText || '', tools: opts.tools || [], sources: opts.sources || [],
    tokensIn: opts.tokensIn || 600, tokensOut: opts.tokensOut || 120, status: opts.status || 'complete', streaming: opts.streaming || null, canonical: opts.canonical || '', feedback: null, reasoningOpen: false, copied: false, stopped: false, style: opts.style || null,
  };
}

function seedChats() {
  const chats = [];
  const q4m1 = { id: 'm-q4-1', role: 'user', text: 'Review our Q4 AI footprint and pull anything from Slack #ops that explains the jump from Q3.' };
  const q4m2 = { id: 'm-q4-2', role: 'assistant', text: Q4_T1, meta: assistantMeta('claude-sonnet-5.5', 'High', {
    thought: 6, tokensIn: 2860, tokensOut: 572, canonical: Q4_T1,
    thoughtText: 'I need the Q4 numbers from the project file first, then the Slack thread that explains the jump. Steps: read q4-regional-grid.csv for Q3 and Q4 totals, read Slack #ops for messages about Q4, compare the mix by model and region, then check the water and carbon drivers against Kleen\'s method.',
    tools: [{ ...toolSlack('ops', 18), status: 'done' }, { ...toolFile(), status: 'done' }],
    sources: ['slack', 'file-grid', 'method'],
  }) };
  const q4m3 = { id: 'm-q4-3', role: 'user', text: 'Which region drove most of that increase, and is it worth moving the traffic?' };
  const q4m4 = { id: 'm-q4-4', role: 'assistant', text: Q4_T2, meta: assistantMeta('claude-sonnet-5.5', 'High', {
    thought: 7, tokensIn: 3720, tokensOut: 286, canonical: Q4_T2, status: 'complete',
    thoughtText: 'Check which region grew most in the file, then read Slack #ops for capacity notes. The answer needs both the size of the effect and a practical recommendation.',
    tools: [{ ...toolSlack('ops', 18, 'Reading Slack #ops'), status: 'done' }],
    sources: ['slack', 'file-grid', 'method'],
    streaming: null,
  }) };
  chats.push({ id: 'q4-review', title: 'Preview: Q4 footprint review', project: 'carbon-q4', pinned: true, model: 'claude-sonnet-5.5', effort: 'High', messages: [q4m1, q4m2, q4m3, q4m4] });
  for (const id of ['offset-budget', 'water-notes', 'exec-summary', 'chart-colors', 'pricing-faq', 'slack-checklist', 'personal-weekend']) {
    const c = OTHER_CHATS[id];
    const tools = (c.tools || []).map((t) => ({ ...t, status: t.failed ? 'running' : 'done' }));
    chats.push({
      id, title: c.title, project: c.project || null, pinned: !!c.pinned, model: c.model, effort: c.effort, messages: [
        { id: 'm-' + id + '-1', role: 'user', text: c.user },
        { id: 'm-' + id + '-2', role: 'assistant', text: c.text, meta: assistantMeta(c.model, c.effort, {
          thought: c.thought, thoughtText: c.thoughtText, tools, sources: c.sources, tokensIn: c.tokensIn, tokensOut: c.tokensOut, canonical: c.text,
        }) },
      ],
    });
  }
  const seededAt = Date.now();
  chats.forEach((c) => c.messages.forEach((m) => { if (typeof m.at !== 'number') m.at = seededAt; }));
  return chats;
}

/* ============================================================ saved history */
function parseSavedProjects(saved) {
  if (!saved || !Array.isArray(saved.projects)) return null;
  const list = saved.projects.filter((p) => p && typeof p === 'object' && typeof p.id === 'string' && typeof p.name === 'string').map((p) => ({
    id: p.id, name: p.name.slice(0, 80), desc: typeof p.desc === 'string' ? p.desc.slice(0, 240) : '',
    updated: typeof p.updated === 'string' ? p.updated.slice(0, 80) : 'Saved in this browser', instructions: typeof p.instructions === 'string' ? p.instructions.slice(0, 600) : '',
    files: Array.isArray(p.files) ? p.files.filter((f) => f && typeof f.id === 'string' && typeof f.name === 'string').map((f) => ({ id: f.id, name: f.name.slice(0, 160), size: typeof f.size === 'string' ? f.size.slice(0, 24) : '' })) : [],
  }));
  return list.length ? list : null;
}
function loadSavedChats() {
  const saved = readJsonKey(CHAT_STORE_KEY);
  if (!saved || !Array.isArray(saved.chats)) return null;
  if (!saved.chats.length) return { chats: [], projects: parseSavedProjects(saved), activeChat: null };
  const chats = [];
  for (const c of saved.chats) {
    if (!c || typeof c !== 'object' || typeof c.id !== 'string' || !Array.isArray(c.messages)) continue;
    const messages = [];
    for (const m of c.messages) {
      if (!m || typeof m !== 'object' || (m.role !== 'user' && m.role !== 'assistant') || typeof m.text !== 'string') continue;
      const at = typeof m.at === 'number' && isFinite(m.at) ? m.at : Date.now();
      if (m.role === 'assistant' && m.meta && typeof m.meta === 'object') {
        const meta = { ...m.meta, status: 'complete', streaming: null, tools: Array.isArray(m.meta.tools) ? m.meta.tools.map((t) => ({ ...t, status: t.failed ? 'failed' : 'done' })) : [] };
        messages.push({ ...m, at, meta });
      } else {
        messages.push({ ...m, at, attachments: Array.isArray(m.attachments) ? m.attachments : [] });
      }
    }
    chats.push({ ...c, title: typeof c.title === 'string' && c.title ? c.title : 'Chat', pinned: !!c.pinned, archived: !!c.archived, project: typeof c.project === 'string' && c.project ? c.project : null, messages });
  }
  if (!chats.length) return null;
  return { chats, projects: parseSavedProjects(saved), activeChat: chats.some((c) => c.id === saved.activeChat && !c.archived) ? saved.activeChat : (chats.find((c) => !c.archived) || {}).id || null };
}
const savedHistory = loadSavedChats();
let persistTimer = 0;
function persistNow() {
  if (persistTimer) { clearTimeout(persistTimer); persistTimer = 0; }
  safeSet('local', CHAT_STORE_KEY, JSON.stringify({ v: 1, activeChat: state.activeChat, chats: state.chats, projects: state.projects, savedAt: Date.now() }));
}
function schedulePersist() {
  if (persistTimer) return;
  persistTimer = setTimeout(persistNow, 60);
}

/* ============================================================ state */
const state = {
  view: 'chat',
  activeChat: savedHistory ? savedHistory.activeChat : 'q4-review',
  chats: savedHistory ? savedHistory.chats : seedChats(),
  projects: savedHistory && savedHistory.projects ? savedHistory.projects : PROJECTS.map((p) => ({ ...p, files: p.files.slice() })),
  settings: loadChatSettings(),
  settingsOpen: false,
  settingsTab: 'account',
  settingsOpener: null,
  settingsClearConfirm: false,
  exportNote: '',
  clearNote: '',
  convo: { chatId: null, view: 'root' },
  skills: SKILLS.map((s) => ({ ...s, enabled: true })),
  connectors: CONNECTORS_SEED.map((c) => ({ ...c, pending: false })),
  uploads: [],
  composer: { text: '', chips: [], webSearch: false, model: 'claude-sonnet-5.5', effort: 'High', listening: false },
  search: '',
  collapsed: {},
  focusProject: null,
  drawerOpen: false,
  rail: loadRailState(),
  pop: null,
  pick: null,
  mentionOff: false,
  plusOpen: { skills: false, connectors: false, projects: false },
  modelQuery: '',
  modelActive: 0,
  searchActive: 0,
  searchResults: [],
  showNewProject: false,
  busy: {},
};

const running = new Map();
const chatViewEl = $('chat-view'), threadEl = $('thread'), greetingEl = $('greeting'), startersEl = $('starters');
const panelViewEl = $('panel-view'), crumbsEl = $('crumbs'), sidebarEl = $('sidebar'), inputEl = $('input'), chipsEl = $('chips');
const sendBtn = $('send-btn'), modelBtn = $('model-btn'), effortBtn = $('effort-btn'), micBtn = $('mic-btn'), plusBtn = $('plus-btn');
let composerErrEl = null;
function showComposerError(msg, retry) {
  const wrap = document.querySelector ? document.querySelector('.composer-wrap') : null;
  if (!wrap) return;
  if (!composerErrEl) {
    composerErrEl = document.createElement('div');
    composerErrEl.id = 'composer-error';
    composerErrEl.className = 'composer-error';
    composerErrEl.setAttribute('role', 'alert');
    wrap.insertBefore(composerErrEl, wrap.firstChild);
  }
  if (!msg) { composerErrEl.hidden = true; composerErrEl.innerHTML = ''; return; }
  composerErrEl.innerHTML = esc(msg) + (retry ? ' <button type="button" class="btn btn-secondary btn-sm" data-act="chat-retry">Retry</button>' : '');
  composerErrEl.hidden = false;
}
const composerEl = $('composer'), listenBar = $('listen-bar'), fileInput = $('file-input');
const backdropEl = $('nav-backdrop'), navOpenBtn = $('nav-open');

/* ============================================================ sidebar rail and tooltips */
let railTipEl = null;
let railTipCurrent = null;
let railTipsBound = false;
function hideRailTip() {
  if (railTipEl) railTipEl.hidden = true;
  if (railTipCurrent) { railTipCurrent.removeAttribute('aria-describedby'); railTipCurrent = null; }
}
function showRailTip(el) {
  if (!railTipEl || !el || window.innerWidth < 980 || !state.rail) return;
  if (!el.closest || !el.closest('.sidebar')) return;
  const label = el.getAttribute('data-tip');
  if (!label) return;
  if (railTipCurrent && railTipCurrent !== el) railTipCurrent.removeAttribute('aria-describedby');
  railTipCurrent = el;
  railTipEl.textContent = label;
  railTipEl.hidden = false;
  const r = el.getBoundingClientRect();
  const t = railTipEl.getBoundingClientRect();
  let left = r.right + 10;
  if (left + t.width > window.innerWidth - 6) left = Math.max(6, window.innerWidth - t.width - 6);
  let top = r.top + (r.height - t.height) / 2;
  top = Math.max(6, Math.min(window.innerHeight - t.height - 6, top));
  railTipEl.style.left = `${Math.round(left)}px`;
  railTipEl.style.top = `${Math.round(top)}px`;
  el.setAttribute('aria-describedby', 'rail-tip');
}
function applyRailUi() {
  const mobile = window.innerWidth < 980;
  const appEl = $('app');
  if (appEl) appEl.classList.toggle('is-rail', !!state.rail && !mobile);
  const toggle = $('side-toggle');
  if (toggle) {
    const name = mobile ? 'Collapse sidebar' : (state.rail ? 'Expand sidebar' : 'Collapse sidebar');
    toggle.setAttribute('aria-label', name);
    toggle.setAttribute('aria-expanded', String(mobile ? state.drawerOpen : !state.rail));
    if (state.rail && !mobile) toggle.setAttribute('data-tip', name);
    else toggle.removeAttribute('data-tip');
  }
  if (navOpenBtn) {
    navOpenBtn.setAttribute('aria-label', state.drawerOpen ? 'Collapse sidebar' : 'Expand sidebar');
    navOpenBtn.setAttribute('aria-expanded', String(state.drawerOpen));
  }
  hideRailTip();
}
function toggleRail() {
  state.rail = !state.rail;
  saveRailState();
  applyRailUi();
  announce(state.rail ? 'Sidebar collapsed.' : 'Sidebar expanded.');
}
function expandRailForSearch() {
  if (window.innerWidth < 980 || !state.rail) return false;
  state.rail = false;
  saveRailState();
  applyRailUi();
  announce('Sidebar expanded.');
  return true;
}
function initRailTips() {
  if (railTipsBound) return;
  railTipsBound = true;
  railTipEl = document.createElement('div');
  railTipEl.id = 'rail-tip';
  railTipEl.className = 'rail-tip';
  railTipEl.setAttribute('role', 'tooltip');
  railTipEl.hidden = true;
  document.body.appendChild(railTipEl);
  document.addEventListener('mouseover', (e) => {
    const el = e.target.closest && e.target.closest('.sidebar [data-tip]');
    if (el) showRailTip(el);
  });
  document.addEventListener('mouseout', (e) => {
    const el = e.target.closest && e.target.closest('.sidebar [data-tip]');
    if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) hideRailTip();
  });
  document.addEventListener('focusin', (e) => {
    const t = e.target;
    const el = t.closest && t.closest('.sidebar [data-tip]');
    if (el) showRailTip(el);
    else if (!(t.closest && t.closest('.sidebar'))) hideRailTip();
  });
  document.addEventListener('focusout', (e) => {
    const el = e.target.closest && e.target.closest('.sidebar [data-tip]');
    if (el) hideRailTip();
  });
  if (sidebarEl) {
    sidebarEl.addEventListener('scroll', hideRailTip, true);
    sidebarEl.addEventListener('pointerdown', (e) => {
      const inp = e.target.closest && e.target.closest('#side-search');
      if (!inp || window.innerWidth < 980 || !state.rail) return;
      expandRailForSearch();
      inp.focus();
    });
    sidebarEl.addEventListener('keydown', (e) => {
      if (!e.target || e.target.id !== 'side-search' || window.innerWidth < 980 || !state.rail) return;
      const printable = e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
      if (e.key === 'Enter' || e.key === 'Backspace' || e.key === 'Delete' || printable) {
        if (expandRailForSearch()) e.target.focus();
      }
    });
  }
  window.addEventListener('resize', hideRailTip);
}

/* ============================================================ carbon and number helpers */
/* Real Kleen engine: same estimator and data as the app and the landing demos. */
let engineInstance = null;
let engineReady = null;
function beginEngineLoad() {
  if (!engineReady) {
    engineReady = loadEngine().then((engine) => { engineInstance = engine; return engine; }).catch(() => { engineReady = null; return null; });
  }
  return engineReady;
}
beginEngineLoad();
function engineCarbon(modelId, inTok, outTok) {
  if (!engineInstance) return null;
  try {
    const id = MODEL_BY_ID[modelId] ? modelId : 'claude-sonnet-5.5';
    const res = engineInstance.estimate([{ model: id, provider: providerForModel(id), inputTokens: inTok, outputTokens: outTok, date: READ_DATE }]);
    const s = summarize(res);
    const part = (k) => ({
      mid: s[k].raw && s[k].raw.mid ? s[k].raw.mid : String(s[k].mid || '').replace(/^mid\s+/, ''),
      range: s[k].raw && s[k].raw.range ? s[k].raw.range : s[k].range,
    });
    const co2 = part('co2'), energy = part('energy'), water = part('water');
    return {
      co2Mid: co2.mid, co2Range: co2.range, energyMid: energy.mid, energyRange: energy.range,
      waterMid: water.mid, waterRange: water.range, source: 'Kleen engine', regions: s.regions,
    };
  } catch (err) { return null; }
}
/* Uncertainty factors from the Kleen engine (data/model-energy.json), applied around each mid value. */
const RANGE_FACTORS = { model: [0.5, 1.8], pue: [0.97, 1.05], carbon: [0.85, 1.2], water: [0.5, 1.8] };
function carbonFor(modelId, inTok, outTok) {
  const m = MODEL_BY_ID[modelId] || MODEL_BY_ID['claude-sonnet-5.5'];
  const r = RATES[m.id] || RATES['claude-sonnet-5.5'];
  const energy = (inTok / 1000) * r[0] + (outTok / 1000) * r[1];
  const water = (inTok / 1000) * r[2] + (outTok / 1000) * r[3];
  const co2 = (inTok / 1000) * r[4] + (outTok / 1000) * r[5];
  const eLo = energy * RANGE_FACTORS.model[0] * RANGE_FACTORS.pue[0], eHi = energy * RANGE_FACTORS.model[1] * RANGE_FACTORS.pue[1];
  const cLo = co2 * RANGE_FACTORS.model[0] * RANGE_FACTORS.pue[0] * RANGE_FACTORS.carbon[0], cHi = co2 * RANGE_FACTORS.model[1] * RANGE_FACTORS.pue[1] * RANGE_FACTORS.carbon[1];
  // Grid water intensity drives the indirect share, which is most of the total. The range uses that factor from the engine.
  const wLo = water * RANGE_FACTORS.model[0] * RANGE_FACTORS.pue[0] * RANGE_FACTORS.water[0], wHi = water * RANGE_FACTORS.model[1] * RANGE_FACTORS.pue[1] * RANGE_FACTORS.water[1];
  return { energy, water, co2, bottles: water / BOTTLE_ML, miles: co2 / PILOT_G_PER_MI, range: { energy: [eLo, eHi], water: [wLo, wHi], co2: [cLo, cHi] } };
}
function sig(v, n = 3) {
  if (!Number.isFinite(v)) return '0';
  if (v === 0) return '0';
  const abs = Math.abs(v);
  if (abs < 0.00001) return v.toExponential(1);
  const p = Math.floor(Math.log10(abs));
  const d = Math.max(0, Math.min(8, n - 1 - p));
  return String(Number(v.toFixed(d)));
}
function staticCarbonSummary(modelId, inTok, outTok) {
  const c = carbonFor(modelId, inTok, outTok);
  const r = c.range;
  return {
    co2Mid: sig(c.co2, 3) + ' g', co2Range: sig(r.co2[0], 2) + ' to ' + sig(r.co2[1], 2) + ' g',
    energyMid: sig(c.energy, 3) + ' Wh', energyRange: sig(r.energy[0], 2) + ' to ' + sig(r.energy[1], 2) + ' Wh',
    waterMid: sig(c.water, 3) + ' mL', waterRange: sig(r.water[0], 2) + ' to ' + sig(r.water[1], 2) + ' mL', source: 'Local estimate',
  };
}
function carbonSummaryFor(msg) {
  const m = msg.meta || {};
  return m.carbon || staticCarbonSummary(m.model, m.tokensIn, m.tokensOut);
}
function hydrateCarbon() {
  if (!engineInstance) return;
  let changed = false;
  for (const chat of state.chats) {
    for (const msg of chat.messages) {
      if (msg.role !== 'assistant' || !msg.meta) continue;
      const c = engineCarbon(msg.meta.model, msg.meta.tokensIn, msg.meta.tokensOut);
      if (c && (!msg.meta.carbon || msg.meta.carbon.co2Mid !== c.co2Mid || msg.meta.carbon.source !== c.source)) {
        msg.meta.carbon = c;
        changed = true;
      }
    }
  }
  if (!changed) return;
  if (state.view === 'chat') {
    const top = chatViewEl.scrollTop;
    renderThread({ scroll: false });
    chatViewEl.scrollTop = top;
  }
  schedulePersist();
}
const fmtClock = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const fmtMsgTime = (ms) => { try { return new Date(ms).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); } catch (err) { return ''; } };

/* ============================================================ tiny markdown renderer */
function mdInline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
function md(src) {
  const lines = String(src || '').split('\n');
  const out = [];
  let i = 0;
  const cells = (line) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (/^\|/.test(line.trim()) && i + 1 < lines.length && /^\|?\s*:?-{2,}/.test(lines[i + 1].trim())) {
      const head = cells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i].trim())) { rows.push(cells(lines[i])); i++; }
      out.push('<div class="tbl-wrap" tabindex="0" role="group" aria-label="Reply table"><table><caption class="sr-only">Table in reply</caption><thead><tr>' + head.map((c) => `<th scope="col">${mdInline(c)}</th>`).join('') + '</tr></thead><tbody>' + rows.map((r) => '<tr>' + r.map((c) => `<td>${mdInline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^\|/.test(line.trim())) { out.push(`<p>${mdInline(line.trim())}</p>`); i++; continue; }
    if (/^###\s+/.test(line)) { out.push(`<h2>${mdInline(line.replace(/^###\s+/, ''))}</h2>`); i++; continue; }
    if (/^-\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^-\s+/.test(lines[i])) { items.push(`<li>${mdInline(lines[i].replace(/^-\s+/, ''))}</li>`); i++; }
      out.push('<ul>' + items.join('') + '</ul>');
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^###\s+/.test(lines[i]) && !/^-\s+/.test(lines[i]) && !/^\|/.test(lines[i].trim())) { para.push(lines[i]); i++; }
    out.push(`<p>${mdInline(para.join(' '))}</p>`);
  }
  return out.join('');
}
function mdStream(src) {
  let html = md(src);
  if (!html) return '';
  const re = /<\/(p|li|h2|td|th)>/g;
  let m, last = null;
  while ((m = re.exec(html))) last = m;
  if (!last) return html + '<span class="caret" aria-hidden="true"></span>';
  const at = last.index + last[0].length - 1;
  return html.slice(0, at) + '<span class="caret" aria-hidden="true"></span>' + html.slice(at);
}

/* ============================================================ popover manager
   Every popover is anchored to the button that opened it. It opens above for composer controls and below for top level triggers, then flips to stay in view. */
function placePop(panel, trigger, side) {
  if (!trigger || !trigger.isConnected) return;
  const r = trigger.getBoundingClientRect();
  const vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const margin = 8, gap = 8;
  const pw = panel.offsetWidth, ph = panel.offsetHeight;
  let left = r.left;
  if (left + pw > vw - margin) left = r.right - pw;
  left = Math.max(margin, Math.min(vw - margin - pw, left));
  let top;
  if (side === 'top') {
    top = r.top - gap - ph;
    if (top < margin) top = Math.min(vh - margin - ph, r.bottom + gap);
    panel.classList.add('up');
  } else {
    top = r.bottom + gap;
    if (top + ph > vh - margin) top = Math.max(margin, r.top - gap - ph);
    panel.classList.remove('up');
  }
  top = Math.max(margin, Math.min(vh - margin - ph, top));
  panel.style.left = Math.round(left) + 'px';
  panel.style.top = Math.round(top) + 'px';
}
function showPop(name, trigger, side = 'bottom') {
  if (state.pop && state.pop.name === name) return;
  hidePop(false);
  const panel = $(name + '-pop');
  if (!panel) return;
  state.pop = { name, trigger, panel, side };
  panel.hidden = false;
  if (trigger && trigger.hasAttribute('aria-expanded')) trigger.setAttribute('aria-expanded', 'true');
  placePop(panel, trigger, side);
}
function hidePop(focusTrigger = false) {
  const p = state.pop;
  if (!p) return;
  p.panel.hidden = true;
  state.pop = null;
  if (p.trigger && p.trigger.isConnected && p.trigger.hasAttribute('aria-expanded')) p.trigger.setAttribute('aria-expanded', 'false');
  if (focusTrigger && p.trigger && p.trigger.isConnected) p.trigger.focus();
}
function repositionPop() {
  if (state.pop) placePop(state.pop.panel, state.pop.trigger, state.pop.side);
}
function togglePop(name, trigger, side, render) {
  if (state.pop && state.pop.name === name) { hidePop(true); return false; }
  if (render) render();
  showPop(name, trigger, side);
  return true;
}

/* ============================================================ chat helpers */
const currentChat = () => state.chats.find((c) => c.id === state.activeChat) || null;
const projectById = (id) => state.projects.find((p) => p.id === id) || null;
const chatById = (id) => state.chats.find((c) => c.id === id) || null;
const findMsg = (chatId, msgId) => { const c = chatById(chatId); return c ? c.messages.find((m) => m.id === msgId) : null; };
const connectorById = (id) => state.connectors.find((c) => c.id === id) || null;
const isConnected = (id) => { const c = connectorById(id); return !!(c && c.connected); };
const activeRun = (chatId) => running.has(chatId);
const modelName = (id) => (MODEL_BY_ID[id] || MODEL_BY_ID['claude-sonnet-5.5']).name;

/* ============================================================ sidebar render */
function chatRow(c, icon, indent) {
  const cur = state.view === 'chat' && state.activeChat === c.id;
  const proj = c.project ? projectById(c.project) : null;
  const open = state.pop && state.pop.name === 'convo' && state.convo.chatId === c.id;
  const label = esc(c.title) + (proj ? ', project ' + esc(proj.name) : '');
  return `<div class="chat-row-wrap${cur ? ' is-current' : ''}" data-chat-row="${esc(c.id)}">
    <button type="button" class="chat-row" data-act="chat" data-id="${esc(c.id)}"${indent ? ' data-indent="1"' : ''}${cur ? ' aria-current="page"' : ''} aria-label="${label}" data-tip="${esc(c.title)}">${ico(icon)}<span class="chat-row-txt"><span class="chat-title">${esc(c.title)}</span>${proj ? `<span class="chat-proj">${ico('folder')}<span>${esc(proj.name)}</span></span>` : ''}</span></button>
    <button type="button" class="convo-btn" data-act="convo-menu" data-id="${esc(c.id)}" aria-label="Conversation options" aria-haspopup="menu" aria-expanded="${open}" aria-controls="convo-pop" data-tip="Conversation options">${ico('more')}</button>
  </div>`;
}
function groupHead(id, name, count, icon = 'folder') {
  const open = !state.collapsed[id];
  return `<button type="button" class="group-head" data-act="toggle-group" data-group="${esc(id)}" aria-expanded="${open}" aria-controls="grp-${esc(id)}" aria-label="${esc(name)}" data-tip="${esc(name)}">${ico(icon, 'g-ico')}<span class="group-name">${esc(name)}</span><span class="side-count">${count}</span>${ico('chevron-down', 'chev')}</button>`;
}
function renderSidebar() {
  const liveChats = state.chats.filter((c) => !c.archived);
  const pinned = liveChats.filter((c) => c.pinned);
  const recents = liveChats.filter((c) => !c.pinned && !c.project);
  const projGroups = state.projects.map((p) => ({ p, chats: liveChats.filter((c) => c.project === p.id && !c.pinned) })).filter((g) => g.chats.length > 0 || state.focusProject === g.p.id);
  const archivedCount = state.chats.filter((c) => c.archived).length;
  const connectedCount = state.connectors.filter((c) => c.connected).length;
  const fileCount = (p) => p.files.length;

  const pinnedHtml = pinned.length ? `<div class="side-group">
      <p class="side-label">Pinned <span class="count">${pinned.length}</span></p>
      <div class="side-list">${pinned.map((c) => chatRow(c, 'pin')).join('')}</div>
    </div>` : '';

  const groupHtml = (g) => {
    const open = !state.collapsed[g.p.id];
    return `<div class="side-group">
      ${groupHead(g.p.id, g.p.name, g.chats.length)}
      <div class="side-list" id="grp-${esc(g.p.id)}"${open ? '' : ' hidden'}>${g.chats.map((c) => chatRow(c, 'chat', 1)).join('')}</div>
    </div>`;
  };

  const recentsHtml = recents.length ? `<div class="side-group">
      <p class="side-label">Recents <span class="count">${recents.length}</span></p>
      <div class="side-list">${recents.map((c) => chatRow(c, 'chat')).join('')}</div>
    </div>` : '';
  const noChatsHtml = !pinned.length && !projGroups.length && !recents.length ? '<p class="side-empty side-empty-chats">No chats yet. Start one with New chat.</p>' : '';

  const wsActive = state.view !== 'chat';
  sidebarEl.innerHTML = `
    <div class="side-head">
      <button type="button" class="icon-btn side-toggle" id="side-toggle" data-act="toggle-sidebar" aria-controls="sidebar" aria-label="${state.rail ? 'Expand sidebar' : 'Collapse sidebar'}" aria-expanded="${state.rail ? 'false' : 'true'}">${ico('panel')}</button>
    </div>
    <div class="side-scroll" id="side-scroll">
      <button type="button" class="btn btn-primary new-chat" id="new-chat" data-act="new-chat" aria-label="New chat" data-tip="New chat">${ico('plus')}<span class="new-chat-label">New chat</span></button>
      <div class="side-search">
        <span class="search-ico" aria-hidden="true">${ico('search')}</span>
        <input id="side-search" type="search" inputmode="search" enterkeyhint="search" placeholder="Search" aria-label="Search chats, projects, skills and apps" data-tip="Search" autocomplete="off" spellcheck="false" value="${esc(state.search)}" aria-controls="search-pop">
      </div>
      <nav aria-label="Chats">
        ${pinnedHtml}
        ${projGroups.map(groupHtml).join('')}
        ${recentsHtml}
        ${noChatsHtml}
      </nav>
      <div class="side-sep"></div>
      <nav aria-label="Workspace" class="side-group">
        <p class="side-label">Workspace</p>
        <button type="button" class="side-row" data-act="panel" data-panel="projects" aria-label="Projects" data-tip="Projects"${state.view === 'projects' ? ' aria-current="page"' : ''}>${ico('folder')}<span class="row-label">Projects</span><span class="side-count">${state.projects.length}</span></button>
        <button type="button" class="side-row" data-act="panel" data-panel="skills" aria-label="Skills" data-tip="Skills"${state.view === 'skills' ? ' aria-current="page"' : ''}>${ico('spark')}<span class="row-label">Skills</span><span class="side-count">${state.skills.length}</span></button>
        <button type="button" class="side-row" data-act="panel" data-panel="integrations" aria-label="Integrations" data-tip="Integrations"${state.view === 'integrations' ? ' aria-current="page"' : ''}>${ico('plug')}<span class="row-label">Integrations</span><span class="side-count">${connectedCount}</span></button>
        <button type="button" class="side-row" data-act="panel" data-panel="archived" aria-label="Archived" data-tip="Archived"${state.view === 'archived' ? ' aria-current="page"' : ''}>${ico('archive')}<span class="row-label">Archived</span><span class="side-count">${archivedCount}</span></button>
      </nav>
      <div class="side-sep"></div>
      <nav aria-label="Kleen app" class="side-group">
        <p class="side-label">Kleen app</p>
        <a class="side-row" href="/kleen/#/" aria-label="Estimator" data-tip="Estimator">${ico('gauge')}<span class="row-label">Estimator</span>${ico('external', 'ext')}</a>
        <a class="side-row" href="/kleen/#/dashboard" aria-label="Dashboard" data-tip="Dashboard">${ico('layers')}<span class="row-label">Dashboard</span>${ico('external', 'ext')}</a>
        <a class="side-row" href="/kleen/#/wrapped/2026" aria-label="Wrapped 2026" data-tip="Wrapped 2026">${ico('calendar')}<span class="row-label">Wrapped 2026</span>${ico('external', 'ext')}</a>
      </nav>
    </div>`;
}

/* ============================================================ topbar */
function renderCrumbs() {
  let html = '';
  if (state.view === 'chat') {
    const c = currentChat();
    if (!c) { html = `<span class="crumb-sec">Chat</span><span class="crumb-cur">New chat</span>`; }
    else {
      const p = c.project ? projectById(c.project) : null;
      html = (p ? `<button type="button" class="crumb-proj" data-act="panel" data-panel="projects" data-focus="${esc(p.id)}" title="Open project ${esc(p.name)}">${ico('folder')}<span>${esc(p.name)}</span></button><span class="crumb-sep" aria-hidden="true">/</span>` : '') + `<span class="crumb-cur">${esc(c.title)}</span>`;
    }
  } else {
    const label = state.view === 'projects' ? 'Projects' : state.view === 'skills' ? 'Skills' : state.view === 'archived' ? 'Archived' : 'Integrations';
    html = `<span class="crumb-sec">Workspace</span><span class="crumb-sep" aria-hidden="true">/</span><span class="crumb-cur">${label}</span>`;
  }
  crumbsEl.innerHTML = html;
  crumbsEl.setAttribute('aria-label', 'Current location');
}

/* ============================================================ greeting and starters */
const STARTERS = [
  { label: 'Estimate a request', icon: 'gauge', prompt: 'Estimate the footprint of a 1,500 token support reply on GPT-6.3 Astra.' },
  { label: 'Summarize Slack #ops', icon: 'hash', prompt: 'Summarize what Slack #ops said about the Q4 numbers this week.' },
  { label: 'Compare two models', icon: 'layers', prompt: 'Compare GPT-6.3 Astra with Claude Sonnet 5.5 for a 2,000 token summary.' },
  { label: 'Draft the Q4 summary', icon: 'file', prompt: 'Draft a short Q4 summary for the leadership channel from the project files.' },
];
function renderGreeting() {
  greetingEl.innerHTML = `<div class="greet-top"><span class="mark" aria-hidden="true"></span><span>Kleen Chat</span></div>
    <h2>What are we working on?</h2>
    <p class="greet-sub">Kleen Chat preview: replies are scripted, connectors and files are simulated, and history stays in this browser. Add preview context with <kbd>@</kbd> and run a skill with <kbd>/</kbd>.</p>`;
  startersEl.innerHTML = STARTERS.map((s, i) => `<button type="button" class="starter" data-act="starter" data-idx="${i}">${ico(s.icon)}<span>${esc(s.label)}</span></button>`).join('');
  startersEl.hidden = false;
}

/* ============================================================ message render */
function renderReason(msg, streaming) {
  const m = msg.meta;
  const open = !!m.reasoningOpen;
  const secs = Math.max(1, Math.round(m.thought));
  const label = streaming ? 'Thinking' : `Thought for ${secs}s`;
  const live = streaming ? ' is-live' : '';
  return `<div class="reason${live}">
    <button type="button" class="reason-toggle" data-act="reason-toggle" data-msg="${esc(msg.id)}" aria-expanded="${open}" aria-controls="reason-${esc(msg.id)}">
      <span class="reason-ico">${ico(streaming ? 'spinner' : 'spark')}</span>
      <span class="reason-label">${label}</span>
      ${streaming ? `<span class="reason-time" data-reason-time>${fmtClock(m.streaming ? m.streaming.elapsed : 0)}</span>` : ''}
      ${ico('chevron-down', 'chev' + (open ? ' is-open' : ''))}
    </button>
    <div class="reason-body" id="reason-${esc(msg.id)}"${open ? '' : ' hidden'}><p>${esc(m.thoughtText)}</p></div>
  </div>`;
}
function renderTool(tool, msgId, running) {
  const failed = !!tool.failed;
  const st = running ? 'running' : (failed ? 'failed' : 'done');
  const title = running ? (tool.titleRun || tool.title) : tool.title;
  const meta = running ? (tool.metaRun || tool.meta) : tool.meta;
  const canOpen = !running && tool.results && tool.results.length > 0;
  const status = running ? `${ico('spinner')}<span>Working</span>` : (failed ? `${ico('x')}<span>Preview off</span>` : `${ico('check')}<span>Done</span>`);
  const inner = `<span class="tool-tile">${ico(tool.icon)}</span>
    <span class="tool-main"><span class="tool-title">${esc(title)}</span><span class="tool-meta">${esc(meta)}</span></span>
    <span class="tool-status">${status}</span>
    ${canOpen ? ico('chevron-down', 'chev' + (tool.open ? ' is-open' : '')) : ''}`;
  const cls = `tool-card${running ? ' is-running' : ''}${failed && !running ? ' is-failed' : ''}`;
  const head = canOpen
    ? `<button type="button" class="tool-head" data-act="tool-toggle" data-msg="${esc(msgId)}" data-tool="${esc(tool.id)}" aria-expanded="${!!tool.open}" aria-controls="tool-${esc(msgId)}-${esc(tool.id)}">${inner}</button>`
    : `<div class="tool-head">${inner}</div>`;
  const body = canOpen ? `<div class="tool-body" id="tool-${esc(msgId)}-${esc(tool.id)}"${tool.open ? '' : ' hidden'}>${tool.results.map((r) => `<div class="tool-res"><strong>${esc(r.who)}</strong><span>${esc(r.when)}</span><p>${esc(r.text)}</p></div>`).join('')}</div>` : '';
  return `<div class="${cls}" data-tool-card="${esc(tool.id)}">${head}${body}</div>`;
}
function renderSources(msg) {
  if (!msg.meta.sources || !msg.meta.sources.length) return '';
  return `<div class="sources" aria-label="Sources"><span class="sources-label">Sources</span>${msg.meta.sources.map((id) => {
    const s = SOURCES[id];
    if (!s) return '';
    return `<button type="button" class="src-chip" data-act="source-chip" data-msg="${esc(msg.id)}" data-src="${esc(id)}" aria-haspopup="dialog" aria-expanded="false" aria-controls="source-pop">${ico(s.icon)}<span>${esc(s.label)}</span></button>`;
  }).join('')}</div>`;
}
function renderCarbonLine(msg) {
  const c = carbonSummaryFor(msg);
  return `<div class="carbon-line">
    <span class="carbon-lead">${ico('leaf', 'carbon-ico')}<span class="carbon-main">Carbon <strong>${esc(c.co2Mid)} CO2e</strong><span class="carbon-extra"> · ${esc(c.energyMid)} · ${esc(c.waterMid)}</span></span></span>
    <button type="button" class="link-btn" data-act="carbon-details" data-msg="${esc(msg.id)}" aria-haspopup="dialog" aria-expanded="false" aria-controls="carbon-pop">Details</button>
  </div>`;
}
function renderActions(msg) {
  const m = msg.meta;
  const retrying = m.status === 'generating';
  const copyLabel = m.copied ? `${ico('check')}<span>Copied</span>` : `${ico('copy')}<span>Copy</span>`;
  return `<div class="msg-actions">
    <button type="button" class="act-btn${m.copied ? ' is-done' : ''}" data-act="copy" data-msg="${esc(msg.id)}"${retrying ? ' disabled' : ''} aria-label="Copy reply">${copyLabel}</button>
    <button type="button" class="act-btn" data-act="retry" data-msg="${esc(msg.id)}"${retrying ? ' disabled' : ''}>${ico('retry')}<span>Retry</span></button>
    <button type="button" class="act-btn icon-only" data-act="feedback" data-msg="${esc(msg.id)}" data-vote="up" aria-label="Good reply" aria-pressed="${m.feedback === 'up'}">${ico('thumb-up')}</button>
    <button type="button" class="act-btn icon-only" data-act="feedback" data-msg="${esc(msg.id)}" data-vote="down" aria-label="Bad reply" aria-pressed="${m.feedback === 'down'}">${ico('thumb-down')}</button>
    ${m.stopped ? '<span class="stopped-tag">Stopped early</span>' : ''}
  </div>`;
}
function renderUserMessage(msg) {
  const chips = (msg.attachments && msg.attachments.length)
    ? `<div class="msg-chips">${msg.attachments.map((a) => `<span class="msg-chip">${ico(a.icon || 'file')}<span>${esc(a.label)}</span></span>`).join('')}</div>` : '';
  const time = state.settings.showTimestamps && typeof msg.at === 'number' ? `<time class="msg-time msg-time-user" datetime="${new Date(msg.at).toISOString()}">${esc(fmtMsgTime(msg.at))}</time>` : '';
  return `<article class="msg msg-user" data-msg="${esc(msg.id)}"><div class="bubble">${chips}<p class="user-text">${esc(msg.text)}</p>${time}</div></article>`;
}
function renderAssistantMessage(msg) {
  const m = msg.meta;
  const streaming = m.status === 'generating' && m.streaming;
  const target = m.canonical || msg.text;
  const shown = streaming ? target.slice(0, m.streaming.shown) : msg.text;
  const p = MODEL_BY_ID[m.model];
  let toolsHtml;
  if (streaming) {
    const tools = m.streaming.retryTools || m.tools;
    toolsHtml = `<div data-stream-tools>${(tools || []).map((t) => renderTool(t, msg.id, !m.streaming.toolDone)).join('')}</div>`;
  } else {
    toolsHtml = (m.tools || []).map((t) => renderTool(t, msg.id, false)).join('');
  }
  let bodyHtml;
  if (streaming) {
    const timing = (running.get(state.activeChat) || {}).timing || {};
    const started = m.streaming.elapsed >= (timing.streamStartAt || 0) && m.streaming.shown > 0;
    bodyHtml = `<div class="md" data-stream-body>${started ? mdStream(shown) : ''}</div>`;
  } else {
    bodyHtml = `<div class="md">${md(msg.text)}</div>`;
  }
  const time = state.settings.showTimestamps && typeof msg.at === 'number' ? `<time class="msg-time" datetime="${new Date(msg.at).toISOString()}">${esc(fmtMsgTime(msg.at))}</time>` : '';
  return `<article class="msg msg-assistant" data-msg="${esc(msg.id)}" aria-label="Kleen Chat reply">
    <div class="msg-head">
      <span class="msg-ava" aria-hidden="true"><span class="mark"></span></span>
      <span class="msg-who">Kleen Chat</span>
      <span class="msg-model">${esc(modelName(m.model))}${p ? ' · ' + esc(p.providerLabel) : ''} · ${esc(m.effort)} effort${m.style ? ' · ' + esc(styleById(m.style).name) + ' style' : ''}</span>
      ${time}
    </div>
    ${renderReason(msg, streaming)}
    ${toolsHtml}
    ${bodyHtml}
    ${streaming ? '' : renderSources(msg) + renderActions(msg) + renderCarbonLine(msg)}
  </article>`;
}
function renderMessage(msg) {
  return msg.role === 'user' ? renderUserMessage(msg) : renderAssistantMessage(msg);
}
function scrollChatToEnd() {
  requestAnimationFrame(() => { chatViewEl.scrollTop = chatViewEl.scrollHeight; });
}
function renderThread(opts = {}) {
  const c = currentChat();
  if (!c) return;
  threadEl.innerHTML = c.messages.map(renderMessage).join('');
  if (opts.scroll !== false) scrollChatToEnd();
}

/* ============================================================ composer render */
function chipIcon(chip) { return chip.icon || 'file'; }
function renderChips() {
  const chips = state.composer.chips;
  chipsEl.innerHTML = chips.map((c, i) => `<span class="chip" data-type="${esc(c.type)}">${ico(chipIcon(c))}<span class="chip-label">${esc(c.label)}</span><button type="button" class="chip-x" data-act="chip-remove" data-idx="${i}" aria-label="Remove ${esc(c.label)}">${ico('x')}</button></span>`).join('');
  chipsEl.hidden = chips.length === 0;
}
function autoGrow() {
  inputEl.style.height = 'auto';
  const max = window.innerWidth <= 560 ? 140 : 190;
  const h = Math.min(inputEl.scrollHeight, max);
  inputEl.style.height = Math.max(26, h) + 'px';
  inputEl.style.overflowY = inputEl.scrollHeight > max ? 'auto' : 'hidden';
}
function updateComposerControls() {
  const c = currentChat();
  const gen = !!(c && running.has(c.id));
  modelBtn.querySelector('#model-name').textContent = modelName(state.composer.model);
  modelBtn.setAttribute('aria-label', 'Model: ' + modelName(state.composer.model));
  const eff = state.composer.effort;
  document.querySelectorAll('#effort-seg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.effort === eff)));
  effortBtn.setAttribute('aria-label', 'Reasoning effort: ' + eff);
  $('effort-btn-label').textContent = eff;
  micBtn.setAttribute('aria-pressed', String(state.composer.listening));
  listenBar.hidden = !state.composer.listening;
  const hasText = inputEl.value.trim().length > 0;
  if (gen) {
    sendBtn.disabled = false;
    sendBtn.classList.add('is-stop');
    sendBtn.setAttribute('aria-label', 'Stop generating');
    sendBtn.innerHTML = ico('stop');
  } else {
    sendBtn.classList.remove('is-stop');
    sendBtn.disabled = !hasText;
    sendBtn.setAttribute('aria-label', 'Send message');
    sendBtn.innerHTML = ico('arrow-up');
  }
}
function setComposerText(text) {
  inputEl.value = text;
  state.composer.text = text;
  autoGrow();
  updateComposerControls();
}
function clearComposer() {
  setComposerText('');
  state.composer.chips = [];
  state.composer.webSearch = false;
  renderChips();
  updateComposerControls();
}
function addChip(chip, opts = {}) {
  const chips = state.composer.chips;
  if (chip.type === 'project') {
    state.composer.chips = chips.filter((c) => c.type !== 'project');
  } else if (chips.some((c) => c.type === chip.type && c.id === chip.id)) {
    if (opts.announce !== false) announce(chip.label + ' is already added');
    return false;
  }
  state.composer.chips.push(chip);
  renderChips();
  autoGrow();
  if (opts.announce !== false) announce('Added ' + chip.label);
  return true;
}
function removeChipAt(idx) {
  const chip = state.composer.chips[idx];
  if (!chip) return;
  state.composer.chips.splice(idx, 1);
  if (chip.type === 'web') state.composer.webSearch = false;
  renderChips();
  autoGrow();
  updateComposerControls();
  inputEl.focus();
  announce('Removed ' + chip.label);
}
function setWebSearch(on) {
  state.composer.webSearch = !!on;
  const others = state.composer.chips.filter((c) => c.type !== 'web');
  state.composer.chips = on ? [...others, { type: 'web', id: 'web', label: 'Web search', icon: 'globe' }] : others;
  renderChips();
  autoGrow();
}
function skillChip(s) { return { type: 'skill', id: s.id, icon: s.icon, label: s.cmd + ' ' + s.name }; }
function projectChip(pid) { const p = projectById(pid); return p ? { type: 'project', id: p.id, icon: 'folder', label: p.name } : null; }
function connectorChip(c) { return { type: 'connector', id: c.id, icon: c.icon, label: c.name }; }

/* ============================================================ view render */
function renderChat() {
  const c = currentChat();
  if (!c) {
    chatViewEl.classList.add('is-new');
    chatViewEl.classList.remove('is-thread');
    greetingEl.hidden = false;
    threadEl.hidden = true;
    threadEl.innerHTML = '';
    startersEl.hidden = false;
    chatViewEl.scrollTop = 0;
  } else {
    chatViewEl.classList.remove('is-new');
    chatViewEl.classList.add('is-thread');
    greetingEl.hidden = true;
    startersEl.hidden = true;
    threadEl.hidden = false;
    renderThread();
  }
  renderComposerControls();
  autoGrow();
}
function renderComposerControls() { renderChips(); updateComposerControls(); }
function renderTopbar() {
  renderCrumbs();
  applyRailUi();
}
function renderAll() {
  hideRailTip();
  schedulePersist();
  hidePop(false);
  closePick();
  renderSidebar();
  renderTopbar();
  updateStyleLabel();
  if (state.view === 'chat') {
    panelViewEl.hidden = true;
    panelViewEl.innerHTML = '';
    chatViewEl.hidden = false;
    renderChat();
  } else {
    chatViewEl.hidden = true;
    panelViewEl.hidden = false;
    renderPanel();
  }
}

/* ============================================================ panels: Projects, Skills, Integrations */
function renderPanel() {
  if (state.view === 'projects') renderProjects();
  else if (state.view === 'skills') renderSkills();
  else if (state.view === 'archived') renderArchived();
  else if (state.view === 'integrations') renderIntegrations();
  if (state.focusProject) {
    const id = state.focusProject;
    const card = panelViewEl.querySelector(`[data-project="${id}"]`);
    if (card) requestAnimationFrame(() => card.scrollIntoView({ block: 'start', behavior: 'auto' }));
  }
}
function panelHeader(eyebrow, title, lede, actions = '') {
  return `<div class="panel-head">
    <div class="panel-head-txt">
      <p class="eyebrow"><span class="mark" aria-hidden="true"></span>${eyebrow}</p>
      <h2>${title}</h2>
      <p class="panel-lede">${lede}</p>
    </div>
    ${actions ? `<div class="panel-actions">${actions}</div>` : ''}
  </div>`;
}
function renderProjects() {
  const cards = state.projects.map((p) => {
    const chats = state.chats.filter((c) => c.project === p.id && !c.archived);
    const target = state.focusProject === p.id ? ' is-target' : '';
    const chatsHtml = chats.length ? chats.map((c) => `<button type="button" class="chat-row" data-act="chat" data-id="${esc(c.id)}" title="${esc(c.title)}">${ico(c.pinned ? 'pin' : 'chat')}<span class="chat-title">${esc(c.title)}</span>${c.pinned ? '<span class="side-count">Pinned</span>' : ''}</button>`).join('') : '<p class="proj-empty">No chats yet. Start one from the button above.</p>';
    const filesHtml = p.files.length ? p.files.map((f) => `<button type="button" class="file-row" data-act="use-file" data-id="${esc(f.id)}" data-label="${esc(f.name)}" aria-label="Attach ${esc(f.name)} to a chat" title="Attach to a chat">${ico('file')}<span class="file-name">${esc(f.name)}</span><span class="file-size">${esc(f.size)}</span>${ico('plus', 'file-add')}</button>`).join('') : '<p class="proj-empty">No files yet.</p>';
    const meta = `${chats.length} ${chats.length === 1 ? 'chat' : 'chats'} · ${p.files.length} ${p.files.length === 1 ? 'file' : 'files'} · ${esc(p.updated)}`;
    return `<section class="project-card${target}" data-project="${esc(p.id)}" aria-label="${esc(p.name)}">
      <div class="proj-head">
        <span class="proj-ico" aria-hidden="true">${ico('folder')}</span>
        <div class="proj-title"><h2>${esc(p.name)}</h2><p>${esc(p.desc || 'No description yet.')}</p></div>
        <span class="proj-meta">${meta}</span>
        <button type="button" class="btn btn-secondary btn-sm" data-act="project-chat" data-id="${esc(p.id)}">${ico('plus')}<span>New chat</span></button>
      </div>
      <div class="proj-grid">
        <div class="proj-col">
          <p class="proj-col-label">Chats <span class="side-count">${chats.length}</span></p>
          <div class="side-list">${chatsHtml}</div>
          <div class="proj-instr"><p class="proj-col-label">Project instructions</p><p>${esc(p.instructions || 'No instructions yet.')}</p></div>
        </div>
        <div class="proj-col">
          <p class="proj-col-label">Files <span class="side-count">${p.files.length}</span></p>
          <div>${filesHtml}</div>
        </div>
      </div>
    </section>`;
  }).join('');
  const form = state.showNewProject ? `<form class="newproj" id="newproj-form">
      <label class="sr-only" for="newproj-name">Project name</label>
      <input id="newproj-name" type="text" placeholder="Project name" maxlength="60" autocomplete="off" required>
      <button type="submit" class="btn btn-primary btn-sm">Create project</button>
      <button type="button" class="btn btn-quiet btn-sm" data-act="project-new-cancel">Cancel</button>
    </form>` : '';
  panelViewEl.innerHTML = `<div class="panel-wrap">
    ${panelHeader('Workspace', 'Projects', 'Group chats, files and instructions. Mention a project with @ or add one from the + menu to bring its context into a chat.', `<button type="button" class="btn btn-secondary" data-act="project-new">${ico('plus')}<span>New project</span></button>`)}
    ${form}
    ${cards}
    <p class="panel-note">${ico('info')}<span>Preview: preview projects, files and instructions are preview data in this browser. Click a file to add its name as a chip. File content is not read.</span></p>
  </div>`;
}
function renderSkills() {
  const rows = state.skills.map((s) => `<div class="skill-row">
      <span class="tile" aria-hidden="true">${ico(s.icon)}</span>
      <div class="skill-txt">
        <div class="skill-name-line"><span class="skill-name">${esc(s.name)}</span><span class="skill-cmd">${esc(s.cmd)}</span><span class="skill-tag">${esc(s.tag)}</span></div>
        <p class="skill-desc">${esc(s.desc)}</p>
      </div>
      <button type="button" class="btn btn-secondary btn-sm" data-act="use-skill" data-id="${esc(s.id)}" aria-label="Use skill ${esc(s.name)} in a chat">${ico('plus')}<span>Use skill</span></button>
    </div>`).join('');
  panelViewEl.innerHTML = `<div class="panel-wrap">
    ${panelHeader('Workspace', 'Skills', 'Reusable playbooks Kleen Chat can run. Turn one on from the + menu, with / in the composer, or add it here.', `<button type="button" class="btn btn-plain" data-act="back-chat">${ico('chat')}<span>Back to chat</span></button>`)}
    <div class="skill-list">${rows}</div>
    <p class="panel-note">${ico('info')}<span>Skill chips show in the composer before you send. Remove a chip with its x, or type / in the composer to pick a skill by name.</span></p>
  </div>`;
}
function renderIntegrations() {
  const connected = state.connectors.filter((c) => c.connected);
  const available = state.connectors.filter((c) => !c.connected);
  const row = (c) => {
    const status = c.pending ? `<span class="status-pill busy">${ico('spinner')}<span>Saving preview</span></span>` : c.connected ? '<span class="status-pill on"><span class="dot"></span>Preview on</span>' : '<span class="status-pill off"><span class="dot"></span>Preview off</span>';
    const action = c.connected
      ? `<button type="button" class="btn btn-danger-quiet btn-sm" data-act="conn-toggle" data-id="${esc(c.id)}"${c.pending ? ' disabled' : ''}>Remove preview</button>`
      : `<button type="button" class="btn btn-secondary btn-sm" data-act="conn-toggle" data-id="${esc(c.id)}"${c.pending ? ' disabled' : ''}>${c.pending ? 'Saving preview…' : 'Turn on preview'}</button>`;
    return `<div class="conn-row">
      <span class="tile" aria-hidden="true">${ico(c.icon)}</span>
      <div class="conn-txt">
        <div class="conn-name-line"><span class="conn-name">${esc(c.name)}</span>${status}</div>
        <p class="conn-desc">${esc(c.desc)}</p>
        ${c.meta ? `<p class="conn-meta">${esc(c.meta)}</p>` : ''}
      </div>
      <div class="conn-actions">${action}</div>
    </div>`;
  };
  panelViewEl.innerHTML = `<div class="panel-wrap">
    ${panelHeader('Workspace', 'Integrations preview', 'These integrations are simulated in this browser. Turn on a preview to add preview records to @ mentions and the + menu. No accounts are linked and no app is contacted.')}
    <h2 class="conn-group-label">Saved previews <span class="side-count">${connected.length}</span></h2>
    <div class="conn-list">${connected.length ? connected.map(row).join('') : '<div class="conn-row"><p class="conn-desc">No integration previews are on yet. Turn one on below to add preview records to @ mentions.</p></div>'}</div>
    <h2 class="conn-group-label">Available previews <span class="side-count">${available.length}</span></h2>
    <div class="conn-list">${available.length ? available.map(row).join('') : '<div class="conn-row"><p class="conn-desc">Every preview in this preview is on.</p></div>'}</div>
    <p class="panel-note">${ico('info')}<span>Preview: integrations are simulated in this browser. No accounts are linked and no data leaves this page.</span></p>
  </div>`;
}
function renderArchived() {
  const rows = state.chats.filter((c) => c.archived);
  const list = rows.length ? rows.map((c) => {
    const p = c.project ? projectById(c.project) : null;
    return `<div class="arch-row">
      <span class="tile" aria-hidden="true">${ico('chat')}</span>
      <div class="arch-txt"><span class="arch-title">${esc(c.title)}</span><span class="arch-meta">${p ? esc(p.name) + ' · ' : ''}Archived in this browser</span></div>
      <button type="button" class="btn btn-plain btn-sm" data-act="convo-unarchive" data-id="${esc(c.id)}">${ico('archive')}<span>Unarchive</span></button>
    </div>`;
  }).join('') : '<div class="arch-empty"><p>No archived chats.</p><p>Archive a chat from its Conversation options menu and it will wait here.</p></div>';
  panelViewEl.innerHTML = `<div class="panel-wrap">
    ${panelHeader('Workspace', 'Archived', 'Archived chats stay in this browser and out of the sidebar. Unarchive a chat to put it back.', `<button type="button" class="btn btn-plain" data-act="back-chat">${ico('chat')}<span>Back to chat</span></button>`)}
    <div class="arch-list">${list}</div>
    <p class="panel-note">${ico('info')}<span>Archived chats are stored in this browser only, like the rest of Kleen Chat.</span></p>
  </div>`;
}

/* ============================================================ navigation actions */
function closeDrawer(focus = false) {
  if (!state.drawerOpen) return;
  state.drawerOpen = false;
  document.body.classList.remove('nav-open');
  backdropEl.hidden = true;
  $('main-wrap').inert = false;
  if (focus) navOpenBtn.focus();
  applyRailUi();
}
function drawerFocusables() {
  return [...sidebarEl.querySelectorAll('a[href], button:not([disabled]), input:not([disabled])')].filter((el) => {
    if (el.closest('[hidden]')) return false;
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && el.getClientRects().length > 0;
  });
}
function focusDrawerStart() {
  if (!state.drawerOpen) return;
  const active = document.activeElement;
  if (active && active !== document.body && active !== sidebarEl && sidebarEl.contains(active)) return;
  const items = drawerFocusables();
  if (items.length) items[0].focus();
  else {
    sidebarEl.setAttribute('tabindex', '-1');
    sidebarEl.focus({ preventScroll: true });
  }
}
function openDrawer() {
  if (window.innerWidth >= 980) return;
  state.drawerOpen = true;
  document.body.classList.add('nav-open');
  backdropEl.hidden = false;
  $('main-wrap').inert = true;
  applyRailUi();
  focusDrawerStart();
  requestAnimationFrame(focusDrawerStart);
}
function openChat(id) {
  const c = chatById(id);
  if (!c) return;
  hidePop(false); closePick();
  state.view = 'chat';
  state.activeChat = id;
  state.focusProject = null;
  closeDrawer(false);
  renderAll();
  scrollChatToEnd();
}
function openPanel(panel) {
  hidePop(false); closePick();
  state.view = panel;
  state.focusProject = null;
  closeDrawer(false);
  renderAll();
  panelViewEl.scrollTop = 0;
  panelViewEl.focus({ preventScroll: true });
}
function backToChat() {
  hidePop(false); closePick();
  state.view = 'chat';
  state.focusProject = null;
  renderAll();
  scrollChatToEnd();
}
function newChat(opts = {}) {
  const prev = currentChat();
  const keepProject = state.settings.startInProject && prev && prev.project ? prev.project : null;
  hidePop(false); closePick();
  closeDrawer(false);
  state.view = 'chat';
  state.activeChat = null;
  state.focusProject = null;
  clearComposer();
  if (keepProject) {
    const chip = projectChip(keepProject);
    if (chip) state.composer.chips = [chip];
  }
  renderAll();
  if (!opts.noFocus) inputEl.focus();
}

/* ============================================================ plus menu */
function renderPlusMenu() {
  const connected = state.connectors.filter((c) => c.connected);
  const proj = state.composer.chips.find((c) => c.type === 'project');
  const activeConnectors = new Set(state.composer.chips.filter((c) => c.type === 'connector').map((c) => c.id));
  const skillsHtml = state.skills.map((s) => `<button type="button" class="sub-row" data-act="plus-skill" data-id="${esc(s.id)}">${ico(s.icon)}<span class="sub-txt"><span class="sub-name">${esc(s.name)}</span><span class="sub-desc">${esc(s.desc)}</span></span><span class="sub-right mono">${esc(s.cmd)}</span></button>`).join('') + `<button type="button" class="sub-row more" data-act="plus-manage" data-panel="skills">${ico('chevron-right')}<span>See all skills</span></button>`;
  const connHtml = connected.length ? connected.map((c) => `<button type="button" class="sub-row" role="checkbox" aria-checked="${activeConnectors.has(c.id)}" data-act="plus-connector" data-id="${esc(c.id)}">${ico(c.icon)}<span class="sub-txt"><span class="sub-name">${esc(c.name)}</span><span class="sub-desc">On</span></span><span class="sub-right">${activeConnectors.has(c.id) ? ico('check') : ''}</span></button>`).join('') + `<button type="button" class="sub-row more" data-act="plus-manage" data-panel="integrations">${ico('chevron-right')}<span>Open preview connectors</span></button>` : `<p class="side-empty">No preview connectors on.</p><button type="button" class="sub-row more" data-act="plus-manage" data-panel="integrations">${ico('chevron-right')}<span>Open preview connectors</span></button>`;
  const projHtml = state.projects.map((p) => {
    const cnt = state.chats.filter((c) => c.project === p.id && !c.archived).length;
    return `<button type="button" class="sub-row" role="checkbox" aria-checked="${!!proj && proj.id === p.id}" data-act="plus-project" data-id="${esc(p.id)}">${ico('folder')}<span class="sub-txt"><span class="sub-name">${esc(p.name)}</span><span class="sub-desc">${cnt} ${cnt === 1 ? 'chat' : 'chats'} · ${p.files.length} ${p.files.length === 1 ? 'file' : 'files'}</span></span><span class="sub-right">${proj && proj.id === p.id ? ico('check') : ''}</span></button>`;
  }).join('') + `<button type="button" class="sub-row more" data-act="plus-manage" data-panel="projects">${ico('chevron-right')}<span>See all projects</span></button>`;
  const op = state.plusOpen;
  const sec = (key, label, icon, hint, body) => `<button type="button" class="menu-row" data-act="plus-section" data-section="${key}" aria-expanded="${!!op[key]}" aria-controls="plus-${key}">${ico(icon)}<span>${label}</span><span class="row-hint">${hint}</span>${ico('chevron-down', 'chev')}</button><div class="menu-sub" id="plus-${key}"${op[key] ? '' : ' hidden'}>${body()}</div>`;
  $('plus-pop').innerHTML = `<p class="pop-label">Add to message</p>
    <button type="button" class="menu-row" data-act="plus-attach">${ico('paperclip')}<span>Attach files</span><span class="row-hint">Name chip only, content not read</span></button>
    ${sec('skills', 'Skills', 'spark', state.skills.length + ' preview skills', () => skillsHtml)}
    ${sec('connectors', 'Connectors', 'plug', connected.length + ' on', () => connHtml)}
    ${sec('projects', 'Projects', 'folder', state.projects.length + ' preview projects', () => projHtml)}
    <div class="menu-sep"></div>
    <button type="button" class="menu-row" role="switch" aria-checked="${state.composer.webSearch}" data-act="plus-web">${ico('globe')}<span>Web search</span><span class="row-hint">Preview only, no live search</span><span class="switch" aria-hidden="true"></span></button>`;
}
function openPlusMenu() {
  const opened = togglePop('plus', plusBtn, 'top', renderPlusMenu);
  if (opened) { const first = $('plus-pop').querySelector('.menu-row'); if (first) first.focus(); }
}

/* ============================================================ model picker */
function modelListHtml() {
  return MODELS.map((g) => `<div class="model-group" data-group="${esc(g.id)}">
      <div class="pick-label">${esc(g.label)}</div>
      ${g.models.map((m) => `<button type="button" class="model-opt" role="option" data-act="pick-model" data-id="${esc(m.id)}" data-search="${esc((m.name + ' ' + g.label + ' ' + m.note).toLowerCase())}" aria-selected="${state.composer.model === m.id}">
        <span class="mo-txt"><span class="mo-name">${esc(m.name)}</span><span class="mo-note">${esc(m.note)}</span></span>
        ${ico('check', 'mo-check')}
      </button>`).join('')}
    </div>`).join('');
}
function modelFooterHtml() {
  return `<div class="pop-foot note">All 24 model choices are available in this preview. No plan charge is applied.</div>`;
}
function renderModelPop() {
  state.modelQuery = '';
  const pop = $('model-pop');
  pop.innerHTML = `<div class="model-search"><label class="sr-only" for="model-search">Search models</label><input id="model-search" type="search" inputmode="search" enterkeyhint="search" placeholder="Search models or providers" autocomplete="off" spellcheck="false"></div>
    <div class="pop-list" id="model-list" role="listbox" aria-label="Models">${modelListHtml()}<p class="model-empty" id="model-empty" hidden>No models match that search.</p></div>
    <div id="model-foot">${modelFooterHtml()}</div>`;
  state.modelActive = -1;
  setModelActive(0, false);
}
function visibleModelOpts() {
  const pop = $('model-pop');
  if (!pop) return [];
  return [...pop.querySelectorAll('.model-opt')].filter((o) => !o.hidden);
}
function filterModels(q) {
  state.modelQuery = q || '';
  const pop = $('model-pop');
  if (!pop) return;
  const need = state.modelQuery.trim().toLowerCase();
  const list = pop.querySelectorAll('.model-group');
  let any = false;
  list.forEach((grp) => {
    let shown = 0;
    grp.querySelectorAll('.model-opt').forEach((o) => {
      const hit = !need || o.dataset.search.includes(need);
      o.hidden = !hit;
      if (hit) shown++;
    });
    grp.hidden = shown === 0;
    if (shown) any = true;
  });
  $('model-empty').hidden = any;
  const vis = visibleModelOpts();
  state.modelActive = -1;
  if (vis.length) setModelActive(0, false);
}
function setModelActive(idx, scroll = true) {
  const pop = $('model-pop');
  if (!pop) return;
  const vis = visibleModelOpts();
  if (!vis.length) return;
  state.modelActive = (idx + vis.length) % vis.length;
  pop.querySelectorAll('.model-opt.is-active').forEach((o) => o.classList.remove('is-active'));
  const el = vis[state.modelActive];
  el.classList.add('is-active');
  if (scroll) el.scrollIntoView({ block: 'nearest' });
}
function openModelPop() {
  const opened = togglePop('model', modelBtn, 'top', renderModelPop);
  if (opened) {
    if (window.innerWidth < 700) { /* keep panel above composer */ }
    const s = $('model-search'); if (s) s.focus({ preventScroll: true });
  }
}

/* ============================================================ effort popover */
function renderEffortPop() {
  $('effort-pop').innerHTML = `<p class="pop-label" id="effort-pop-label">Reasoning effort</p><div role="listbox" aria-labelledby="effort-pop-label">${EFFORTS.map((e) => `<button type="button" class="effort-opt" role="option" data-act="effort" data-effort="${e.id}" data-from-pop="1" aria-selected="${state.composer.effort === e.id}">
      <span class="eo-txt"><span class="eo-name">${e.id}</span><span class="eo-desc">${e.desc}</span></span>${ico('check', 'mo-check')}
    </button>`).join('')}</div>`;
}
function setEffort(effort) {
  if (!EFFORT_ORDER.includes(effort)) return;
  state.composer.effort = effort;
  updateComposerControls();
  updateStartersMeta();
  announce('Reasoning effort set to ' + effort);
}
function updateStartersMeta() {}

/* ============================================================ account popover */
function renderAccountPop() {
  const email = CHAT_IDENTITY.email || 'Signed in on this browser';
  $('account-pop').innerHTML = `<div class="acc-head">
      <span class="avatar avatar-lg" aria-hidden="true">${esc(IDENTITY_INITIAL)}</span>
      <span class="acc-id"><strong>${esc(CHAT_IDENTITY.name)}</strong><small>${esc(email)}</small></span>
    </div>
    <hr class="hairline">
    <div class="acc-plan">
      <div class="acc-plan-txt"><span class="pop-label" style="padding:0">Preview</span><strong>${esc(CHAT_PLAN.name)}</strong><small>${esc(CHAT_PLAN.priceLabel)} · scripted replies with carbon from the real Kleen engine</small></div>
    </div>
    <div class="acc-carbon">${ico('leaf')}<span>Preview in this browser. No subscription is charged.</span></div>
    <hr class="hairline">
    <div class="acc-links">
      <a href="/kleen/mockup/">Kleen landing page</a>
      <a href="/kleen/mockup/method/">Method</a>
    </div>
    <button type="button" class="acc-settings" data-act="open-settings">${ico('sliders')}<span>Settings</span></button>
    <button type="button" class="chat-signout" data-act="chat-signout">Sign out</button>`;
}

/* ============================================================ carbon and source popovers */
function renderCarbonPop(msg) {
  const c = carbonSummaryFor(msg);
  const src = esc(c.source || 'Kleen engine');
  $('carbon-pop').innerHTML = `<div class="cp-head">${ico('leaf')}<span class="cp-title">Carbon cost of this reply</span></div>
    <div class="cp-rows">
      <div class="cp-row"><span class="cp-k">CO2<small>Range ${esc(c.co2Range)} · ${src}</small></span><span class="cp-v mono">${esc(c.co2Mid)} CO2e</span></div>
      <div class="cp-row"><span class="cp-k">Energy<small>Range ${esc(c.energyRange)} · model tokens x PUE</small></span><span class="cp-v mono">${esc(c.energyMid)}</span></div>
      <div class="cp-row"><span class="cp-k">Water<small>Range ${esc(c.waterRange)} · direct and grid water</small></span><span class="cp-v mono">${esc(c.waterMid)}</span></div>
    </div>
    <div class="cp-note">${ico('leaf')}<span>Carbon figures come from the real Kleen engine for this scripted reply. Preview only: no subscription is charged and no carbon credit is retired.</span></div>
    <a class="cp-link" href="/kleen/mockup/method/" target="_blank" rel="noopener">How Kleen estimates this</a>`;
}
function renderSourcePop(srcId) {
  const s = SOURCES[srcId];
  if (!s) return;
  const acts = (s.actions || []).map((a) => {
    if (a.href) return `<a class="btn btn-secondary btn-sm" href="${esc(a.href)}" target="_blank" rel="noopener">${esc(a.label)}${ico('external')}</a>`;
    if (a.panel) return `<button type="button" class="btn btn-secondary btn-sm" data-act="src-action" data-panel="${esc(a.panel)}"${a.focus ? ` data-focus="${esc(a.focus)}"` : ''}>${esc(a.label)}</button>`;
    if (a.chat) return `<button type="button" class="btn btn-secondary btn-sm" data-act="src-action" data-chat="${esc(a.chat)}">${esc(a.label)}</button>`;
    return '';
  }).join('');
  $('source-pop').innerHTML = `<p class="sp-kind">${esc(s.kind)}</p>
    <p class="sp-title">${ico(s.icon)}<span>${esc(s.title)}</span></p>
    <div class="sp-body">${s.body}</div>
    ${acts ? `<div class="sp-actions">${acts}</div>` : ''}`;
}

/* ============================================================ mention and slash picker */
function buildMentionItems(trigger, query) {
  const q = (query || '').toLowerCase();
  if (trigger === '/') {
    const skills = state.skills.map((s) => ({ group: 'Skills', type: 'skill', id: s.id, label: s.cmd + '  ' + s.name, name: s.cmd + ' ' + s.name, sub: s.desc, icon: s.icon, keywords: (s.name + ' ' + s.cmd + ' ' + s.desc).toLowerCase(), cmd: true }));
    const cmds = COMMANDS.map((c) => ({ group: 'Commands', type: 'command', id: c.id, label: c.cmd + '  ' + c.label, name: c.cmd + ' ' + c.label, sub: c.desc, icon: c.icon, keywords: (c.cmd + ' ' + c.label + ' ' + c.desc).toLowerCase(), cmd: true }));
    const score = (it) => {
      if (!q) return 0;
      const c = it.cmd ? it.label.trim().split(/\s+/)[0].slice(1).toLowerCase() : '';
      if (c.startsWith(q)) return 0;
      if (c.includes(q)) return 1;
      const words = (it.name + ' ' + it.keywords).toLowerCase().split(/[^a-z0-9]+/);
      if (words.some((w) => w.startsWith(q))) return 2;
      if (it.keywords.includes(q)) return 3;
      return -1;
    };
    return [...skills, ...cmds].map((it, i) => ({ it, i, s: score(it) })).filter((x) => x.s >= 0).sort((a, b) => a.s - b.s || a.i - b.i).map((x) => x.it);
  }
  const items = [];
  state.uploads.forEach((u) => items.push({ group: 'Files', type: 'file', id: u.id, label: u.label, sub: 'Uploaded in this browser', icon: 'file', keywords: u.label.toLowerCase() }));
  state.projects.forEach((p) => p.files.forEach((f) => items.push({ group: 'Files', type: 'file', id: f.id, label: f.name, sub: p.name + ' · ' + f.size, icon: 'file', keywords: (f.name + ' ' + p.name + ' file').toLowerCase() })));
  state.chats.filter((c) => !c.archived).forEach((c) => {
    const proj = projectById(c.project);
    items.push({ group: 'Chats', type: 'chat', id: c.id, label: c.title, sub: proj ? proj.name : (c.pinned ? 'Pinned' : 'Recent'), icon: 'chat', keywords: (c.title + ' chat').toLowerCase() });
  });
  state.projects.forEach((p) => {
    const chats = state.chats.filter((c) => c.project === p.id && !c.archived).length;
    const files = p.files.length;
    items.push({ group: 'Projects', type: 'project', id: p.id, label: p.name, sub: `${chats} ${chats === 1 ? 'chat' : 'chats'} · ${files} ${files === 1 ? 'file' : 'files'}`, icon: 'folder', keywords: (p.name + ' project ' + p.desc).toLowerCase() });
  });
  state.connectors.filter((c) => c.connected).forEach((c) => {
    (CONNECTOR_RECORDS[c.id] || []).forEach((r) => items.push({ group: 'Connected records', type: 'record', id: r.id, label: r.label, sub: r.sub, icon: r.icon, connector: c.id, keywords: (r.keywords + ' ' + c.name).toLowerCase() }));
  });
  state.skills.forEach((s) => items.push({ group: 'Skills', type: 'skill', id: s.id, label: s.cmd, sub: s.name + ' · ' + s.desc, icon: s.icon, keywords: (s.name + ' ' + s.cmd + ' ' + s.desc + ' ' + s.tag).toLowerCase() }));
  return items.filter((it) => !q || (it.label + ' ' + it.sub + ' ' + (it.keywords || '')).toLowerCase().includes(q));
}
function renderPick() {
  const pick = state.pick;
  const panel = $('mention-pop');
  if (!pick) { panel.hidden = true; return; }
  const groups = [];
  pick.items.forEach((it, idx) => {
    let g = groups.find((x) => x.name === it.group);
    if (!g) { g = { name: it.group, items: [] }; groups.push(g); }
    g.items.push({ it, idx });
  });
  const body = groups.length ? groups.map((g) => `<div class="pick-label">${esc(g.name)}</div>${g.items.map(({ it, idx }) => `<button type="button" class="pick-row${idx === pick.active ? ' is-active' : ''}" id="pick-${idx}" role="option" aria-selected="${idx === pick.active}" data-act="pick-item" data-idx="${idx}" tabindex="-1">
      <span class="pick-ico">${ico(it.icon)}</span>
      <span class="pick-txt"><span class="pick-name">${esc(it.label)}</span><span class="pick-sub">${esc(it.sub)}</span></span>
      ${it.type === 'command' ? '<span class="pick-key">Enter</span>' : '<span class="pick-key">+</span>'}
    </button>`).join('')}`).join('') : `<p class="pick-empty">No matches. Keep typing, or press Esc to close.</p>`;
  panel.innerHTML = body + (groups.length ? `<div class="pick-foot"><span><span class="mono">↑↓</span> move</span><span><span class="mono">Enter</span> add</span><span><span class="mono">Esc</span> close</span></div>` : '');
  panel.setAttribute('aria-label', pick.trigger === '/' ? 'Skills and commands' : 'Mentions');
  panel.setAttribute('aria-activedescendant', pick.items.length ? 'pick-' + pick.active : '');
}
function openPick(pick) {
  hidePop(false);
  state.pick = pick;
  const panel = $('mention-pop');
  renderPick();
  panel.hidden = false;
  placePop(panel, composerEl, 'top');
  inputEl.setAttribute('aria-controls', 'mention-pop');
  if (pick.items.length) announce('Suggestions: ' + pick.items.length + '. ' + pick.items[0].label + '. Use arrow keys to move, Enter to add, Escape to close.');
  const activeEl = panel.querySelector('.pick-row.is-active');
  if (activeEl) activeEl.scrollIntoView({ block: 'nearest' });
}
function closePick() {
  state.pick = null;
  const panel = $('mention-pop');
  if (panel) panel.hidden = true;
}
function refreshPick(items) {
  const pick = state.pick;
  if (!pick) return;
  pick.items = items;
  pick.active = 0;
  renderPick();
  const panel = $('mention-pop');
  placePop(panel, composerEl, 'top');
  if (items.length) announce(items.length + ' suggestions. ' + items[0].label + '. Use arrow keys to move, Enter to add, Escape to close.');
  else announce('No suggestions.');
}
function setPickActive(idx) {
  const pick = state.pick;
  if (!pick || !pick.items.length) return;
  pick.active = (idx + pick.items.length) % pick.items.length;
  const panel = $('mention-pop');
  panel.querySelectorAll('.pick-row').forEach((r) => {
    const on = Number(r.dataset.idx) === pick.active;
    r.classList.toggle('is-active', on);
    r.setAttribute('aria-selected', String(on));
    if (on) r.scrollIntoView({ block: 'nearest' });
  });
  panel.setAttribute('aria-activedescendant', 'pick-' + pick.active);
  const active = pick.items[pick.active];
  if (active) announce((pick.active + 1) + ' of ' + pick.items.length + ': ' + active.label + '. ' + active.sub);
}
function detectTrigger() {
  if (state.mentionOff) return null;
  const pos = inputEl.selectionStart;
  if (pos !== inputEl.selectionEnd) return null;
  const before = inputEl.value.slice(0, pos);
  const m = before.match(/(^|\s)([@/])([^\s@/]*)$/);
  if (!m) return null;
  const start = pos - m[3].length - 1;
  return { trigger: m[2], query: m[3], start, end: pos };
}
function syncPickFromInput() {
  const det = detectTrigger();
  if (!det) { if (state.pick) closePick(); return; }
  const items = buildMentionItems(det.trigger, det.query);
  if (!state.pick || state.pick.trigger !== det.trigger || state.pick.start !== det.start) {
    openPick({ trigger: det.trigger, query: det.query, start: det.start, end: det.end, items, active: 0 });
  } else {
    const same = state.pick.items.length === items.length && state.pick.items.every((it, i) => it.id === items[i].id && it.type === items[i].type);
    state.pick.query = det.query;
    state.pick.end = det.end;
    if (!same) refreshPick(items);
  }
}
function acceptPick(idx) {
  const pick = state.pick;
  if (!pick) return;
  const it = pick.items[idx];
  if (!it) return;
  const pos = inputEl.selectionStart;
  const v = inputEl.value;
  const before = v.slice(0, pick.start);
  const after = v.slice(pos);
  closePick();
  if (it.type === 'command') {
    if (it.id === 'new') { newChat(); return; }
    if (it.id === 'clear') { clearComposer(); state.mentionOff = false; inputEl.focus(); return; }
    if (it.id === 'projects' || it.id === 'integrations') {
      inputEl.value = v.slice(0, pick.start) + v.slice(pos);
      state.composer.text = inputEl.value; autoGrow(); updateComposerControls();
      openPanel(it.id); return;
    }
    return;
  }
  inputEl.value = before + after;
  state.composer.text = inputEl.value;
  const caret = before.length;
  inputEl.selectionStart = inputEl.selectionEnd = caret;
  let label = it.label;
  if (it.type === 'skill') label = it.name || (it.label + ' ' + (SKILL_BY_ID[it.id] ? SKILL_BY_ID[it.id].name : ''));
  else if (it.type === 'chat') label = 'Chat: ' + it.label;
  const chip = { type: it.type, id: it.id, label, icon: it.icon };
  if (it.connector) chip.connector = it.connector;
  addChip(chip);
  autoGrow();
  updateComposerControls();
  inputEl.focus();
}

/* ============================================================ search */
function searchEverything(q) {
  const need = q.trim().toLowerCase();
  if (!need) return [];
  const hit = (s) => String(s || '').toLowerCase().includes(need);
  const out = [];
  state.chats.filter((c) => !c.archived && (hit(c.title) || hit(projectById(c.project)?.name))).slice(0, 4).forEach((c) => out.push({ kind: 'chat', id: c.id, icon: c.pinned ? 'pin' : 'chat', group: 'Chats', name: c.title, sub: c.project ? projectById(c.project).name : 'No project' }));
  state.projects.filter((p) => hit(p.name) || hit(p.desc)).slice(0, 3).forEach((p) => out.push({ kind: 'panel', id: 'projects', icon: 'folder', group: 'Projects', name: p.name, sub: p.desc }));
  state.skills.filter((s) => hit(s.name) || hit(s.cmd) || hit(s.desc)).slice(0, 3).forEach((s) => out.push({ kind: 'panel', id: 'skills', icon: s.icon, group: 'Skills', name: s.cmd + ' ' + s.name, sub: s.desc }));
  state.connectors.filter((c) => hit(c.name) || hit(c.desc)).slice(0, 3).forEach((c) => out.push({ kind: 'panel', id: 'integrations', icon: c.icon, group: 'Integration previews', name: c.name, sub: c.connected ? 'Preview on' : 'Preview off' }));
  return out;
}
function renderSearchPop() {
  const panel = $('search-pop');
  const res = state.searchResults;
  if (!res.length) { panel.innerHTML = `<p class="pick-empty">No matches for "${esc(state.search.trim())}". Try a chat, project, skill or app name.</p>`; return; }
  const groups = [];
  res.forEach((r, idx) => { let g = groups.find((x) => x.name === r.group); if (!g) { g = { name: r.group, items: [] }; groups.push(g); } g.items.push({ r, idx }); });
  panel.innerHTML = groups.map((g) => `<div class="pick-label">${esc(g.name)}</div>${g.items.map(({ r, idx }) => `<button type="button" class="search-row${idx === state.searchActive ? ' is-active' : ''}" data-act="search-item" data-idx="${idx}">
      <span class="pick-ico">${ico(r.icon)}</span>
      <span class="sr-txt"><span class="sr-name">${esc(r.name)}</span><span class="sr-sub">${esc(r.sub || '')}</span></span>
    </button>`).join('')}`).join('');
}
function onSearchInput(val) {
  state.search = val;
  const input = $('side-search');
  if (!val.trim()) { state.searchResults = []; hidePop(false); return; }
  state.searchResults = searchEverything(val);
  state.searchActive = 0;
  const panel = $('search-pop');
  renderSearchPop();
  if (!state.pop || state.pop.name !== 'search') showPop('search', input, 'bottom');
  else placePop(panel, input, 'bottom');
}
function moveSearchActive(dir) {
  const res = state.searchResults;
  if (!res.length) return;
  state.searchActive = (state.searchActive + dir + res.length) % res.length;
  renderSearchPop();
  const r = state.searchResults[state.searchActive];
  if (r) announce((state.searchActive + 1) + ' of ' + state.searchResults.length + ': ' + r.name + '. ' + (r.sub || ''));
  const el = $('search-pop').querySelector('.search-row.is-active');
  if (el) el.scrollIntoView({ block: 'nearest' });
}
function goSearchItem(idx) {
  const r = state.searchResults[idx];
  if (!r) return;
  state.search = '';
  hidePop(false);
  if (r.kind === 'chat') openChat(r.id);
  else openPanel(r.id);
}

/* ============================================================ sidebar group toggle */
function toggleGroup(btn) {
  const id = btn.dataset.group;
  const list = document.getElementById('grp-' + id);
  const open = btn.getAttribute('aria-expanded') !== 'true';
  btn.setAttribute('aria-expanded', String(open));
  if (list) list.hidden = !open;
  state.collapsed[id] = !open;
}

/* ============================================================ generation engine */
function startRun(chatId, msgId, timing) {
  const msg = findMsg(chatId, msgId);
  if (!msg || !msg.meta) return;
  if (running.has(chatId)) { clearInterval(running.get(chatId).timer); running.delete(chatId); }
  msg.meta.status = 'generating';
  if (!msg.meta.streaming) msg.meta.streaming = { active: true, elapsed: 0, shown: 0, toolDone: false };
  else { msg.meta.streaming.active = true; msg.meta.streaming.elapsed = 0; msg.meta.streaming.shown = 0; msg.meta.streaming.toolDone = false; }
  const run = { chatId, msgId, t0: performance.now(), timing, timer: 0, toolDone: false };
  running.set(chatId, run);
  run.timer = setInterval(() => tickRun(run), 100);
  updateComposerControls();
}
function tickRun(run) {
  const msg = findMsg(run.chatId, run.msgId);
  if (!msg || !msg.meta || msg.meta.status !== 'generating' || !msg.meta.streaming) { clearInterval(run.timer); running.delete(run.chatId); return; }
  const el = performance.now() - run.t0;
  const st = msg.meta.streaming;
  const t = run.timing;
  const target = msg.meta.canonical || msg.text;
  st.elapsed = el;
  const toolDone = el >= t.toolDoneAt;
  const sStart = t.streamStartAt, sEnd = t.streamEndAt;
  let frac = el <= sStart ? 0 : (el >= sEnd ? 1 : (el - sStart) / (sEnd - sStart));
  st.shown = frac >= 1 ? target.length : Math.floor(frac * target.length);
  st.toolDone = toolDone;
  if (el >= t.finishAt) { finalizeRun(run, false); return; }
  paintStreaming(run.chatId, msg, toolDone !== run.toolDone);
  run.toolDone = toolDone;
}
function paintStreaming(chatId, msg, toolsChanged) {
  if (state.view !== 'chat' || state.activeChat !== chatId) return;
  if (state.drawerOpen) return;
  const el = threadEl.querySelector(`[data-msg="${msg.id}"]`);
  if (!el) return;
  const st = msg.meta.streaming;
  if (!st) return;
  const near = chatViewEl.scrollHeight - chatViewEl.scrollTop - chatViewEl.clientHeight < 160;
  const timeEl = el.querySelector('[data-reason-time]');
  if (timeEl) timeEl.textContent = fmtClock(st.elapsed);
  if (toolsChanged) {
    const tw = el.querySelector('[data-stream-tools]');
    const run = running.get(chatId);
    if (tw && run) {
      const tools = msg.meta.streaming.retryTools || msg.meta.tools;
      tw.innerHTML = (tools || []).map((t) => renderTool(t, msg.id, !st.toolDone)).join('');
    }
  }
  const body = el.querySelector('[data-stream-body]');
  if (body) {
    const run = running.get(chatId);
    const timing = run ? run.timing : {};
    const target = msg.meta.canonical || msg.text;
    if (st.elapsed >= (timing.streamStartAt || 0) && st.shown > 0) body.innerHTML = mdStream(target.slice(0, st.shown));
    else body.innerHTML = '';
  }
  if (near) chatViewEl.scrollTop = chatViewEl.scrollHeight;
}
function finalizeRun(run, stopped) {
  const msg = findMsg(run.chatId, run.msgId);
  const chat = chatById(run.chatId);
  clearInterval(run.timer);
  running.delete(run.chatId);
  if (!msg || !msg.meta) return;
  const m = msg.meta;
  const st = m.streaming || { shown: 0, elapsed: 0 };
  const target = m.canonical || msg.text;
  const elapsed = st.elapsed || 0;
  const partial = target.slice(0, st.shown || 0);
  if (stopped) {
    msg.text = (st.shown > 0) ? partial : 'Stopped before the reply started.';
    m.stopped = true;
  } else {
    msg.text = target;
    m.stopped = false;
  }
  m.canonical = target;
  m.status = 'complete';
  m.streaming = null;
  m.thinking = m.thinking || '';
  if (!run.timing.keepThought) m.thought = Math.max(1, Math.round(elapsed / 1000));
  (m.tools || []).forEach((t) => { if (!t.failed) t.status = 'done'; });
  m.feedback = null;
  const c = (chat || {}).id;
  if (state.view === 'chat' && state.activeChat === c) {
    renderThread({ scroll: false });
    if (!stopped) {
      const near = chatViewEl.scrollHeight - chatViewEl.scrollTop - chatViewEl.clientHeight < 220;
      if (near) scrollChatToEnd();
    }
    updateComposerControls();
    announce(stopped ? 'Reply stopped' : 'Reply complete');
  } else {
    updateComposerControls();
  }
  schedulePersist();
}
function stopGenerating(chatId) {
  const run = running.get(chatId);
  if (!run) return;
  finalizeRun(run, true);
  updateComposerControls();
}

/* ============================================================ reply drafts (mock model output) */
const SLACK_SUMMARY = `**Preview data from the Slack preview.**

Here is what **Slack #ops** said about the Q4 numbers this week.

- **Priya Nair (4 Dec):** Q4 numbers are in. Output tokens per request grew after the summarizer launch.
- **Marco Ruiz (9 Dec):** 11% of traffic moved to us-east-1 for capacity. Grid factor there is higher.
- **Priya Nair (11 Dec):** The board deck needs ranges, not single numbers.

**What it means:** the jump from Q3 is a mix of longer outputs and a region shift. Priya wants the deck to show a low to high range for each figure.`;
const SLACK_OFF = `The Slack preview is off in this preview, and no Slack account is linked. Open **Integrations** from the sidebar or the + menu and turn on the Slack preview, then ask again.

The preview Q4 numbers in the project file are still available if you want a summary from those.`;
const SLACK_CHECKLIST = `**Preview data from the Slack preview.**

### Launch day checklist for Slack #launch
- **09:00** Post the landing page link and pin it.
- **09:30** Share the pricing FAQ and ask the team to keep questions in one thread.
- **12:00** Post one short sign-up update with a number and a source.
- **16:00** Close the day with what worked, what broke and the first fix.

Keep each post short, and put the carbon cost line under any AI estimates you share.`;
const Q4_DRAFT = `**Preview data from preview project files.**

**Draft for the leadership channel**

Q4 AI use rose **18%** over Q3, driven by larger models, longer outputs and 11% of traffic moving to us-east-1. Energy and CO2 both grew about **20%**, and water grew **23%** because the us-east-1 grid is more water intensive. Moving that slice to us-west-2 in stages would cut its water and carbon by roughly 30%.

Figures are mid values from the Q4 regional grid. Ranges and sources are in the Carbon report Q4 project.`;
const PRICING_REPLY = OTHER_CHATS['pricing-faq'].text;
const REGION_REPLY = `**Preview data from preview project files and Slack data.**\n\nThe rise is concentrated in **us-east-1**. It drove about **62%** of the water increase while carrying about a third of traffic.

- **Water:** about 0.9 mL of the 1.4 mL rise per request is indirect water from the grid.
- **Carbon:** us-east-1 has a higher grid carbon factor, so CO2 rose with energy.
- **Move it?** On paper yes. Shifting that 11% slice to us-west-2 would cut its water and carbon by roughly 30%. Capacity there is tight until January, so move it in stages.`;

function findModelInPrompt(p) {
  const ids = Object.keys(MODEL_BY_ID);
  for (const id of ids) {
    const m = MODEL_BY_ID[id];
    if (p.includes(m.name.toLowerCase()) || p.includes(id.toLowerCase())) return m;
  }
  return null;
}
function draftReply(prompt, opts) {
  const p = prompt.toLowerCase();
  const sel = MODEL_BY_ID[state.composer.model] || MODEL_BY_ID['claude-sonnet-5.5'];
  const effort = state.composer.effort;
  const web = state.composer.webSearch;
  const wantSlack = /slack|#ops|#launch|#carbon/.test(p);
  const mentionWaterOrRegion = /water|region|us-east|us-west|grid/.test(p);
  let text = '', tools = [], sources = [], thoughtText = '', thought = 5;
  const mk = (t) => ({ status: 'running', open: false, ...t });

  if (/summar/.test(p) && /slack|#ops|#launch|#carbon/.test(p)) {
    thought = 5;
    thoughtText = 'The user wants a short brief from Slack. Check whether Slack is connected, read the recent messages in #ops, then group them by person and date.';
    if (!isConnected('slack')) {
      tools = [mk(toolSlackOff())]; sources = []; text = SLACK_OFF;
    } else {
      tools = [mk(toolSlack('ops', 18))]; sources = ['slack']; text = SLACK_SUMMARY;
    }
  } else if (wantSlack && /checklist|launch day|launch-day/.test(p)) {
    thought = 4;
    thoughtText = 'Read the pinned notes in Slack #launch, then shape a short checklist with times. Keep each line short and add the carbon line reminder at the end.';
    if (!isConnected('slack')) { tools = [mk(toolSlackOff())]; text = SLACK_OFF; }
    else { tools = [mk({ ...toolSlack('launch', 6), results: [{ who: 'Priya Nair', when: '2 Dec', text: 'Launch is Tuesday. Pin the landing link at 09:00.' }, { who: 'Marco Ruiz', when: '2 Dec', text: 'Keep pricing questions in one thread so we can turn them into FAQ lines.' }] })]; sources = ['slack']; text = SLACK_CHECKLIST; }
  } else if (/(compare|versus|\bvs\b)/.test(p)) {
    thought = 6;
    thoughtText = 'Find two models in the prompt or fall back to the current model and GPT-6.3 Astra. Pull the Kleen engine rates for 1,600 input and 400 output tokens, then build a small table.';
    let a = findModelInPrompt(p);
    let b = null;
    const found = Object.values(MODEL_BY_ID).filter((m) => p.includes(m.name.toLowerCase()));
    if (found.length >= 2) { a = found[0]; b = found[1]; }
    else { a = a || sel; b = a.id === 'gpt-6.3-astra' ? MODEL_BY_ID['claude-sonnet-5.5'] : MODEL_BY_ID['gpt-6.3-astra']; }
    const ca = carbonFor(a.id, 1600, 400), cb = carbonFor(b.id, 1600, 400);
    const light = ca.energy <= cb.energy ? { m: a, c: ca } : { m: b, c: cb };
    const heavy = light.m === a ? { m: b, c: cb } : { m: a, c: ca };
    text = `Here is the side by side for a **1,600 token input and 400 token output** request, using Kleen's model energy table.

| Model | Energy | Water | CO2 |
| --- | --- | --- | --- |
| ${a.name} | ${sig(ca.energy, 3)} Wh | ${sig(ca.water, 3)} mL | ${sig(ca.co2, 3)} g |
| ${b.name} | ${sig(cb.energy, 3)} Wh | ${sig(cb.water, 3)} mL | ${sig(cb.co2, 3)} g |

**Read it this way:** ${light.m.name} is the lighter pick for everyday work. ${heavy.m.name} uses more energy and water per reply and is worth it when the task needs deeper reasoning. Both models are available in this preview. No plan charge applies, and the carbon line comes from the real engine.`;
    tools = [mk(toolModelTable())]; sources = ['model-data', 'method'];
  } else if (/(estimate|footprint|how much)/.test(p) || (/(energy|water|co2|carbon)/.test(p) && /(request|reply|token|prompt|footprint|estimate)/.test(p))) {
    thought = 5;
    const inM = p.match(/([\d,]+)\s*(?:input(?:\s+tokens?)?|tokens?\s+in)\b/i);
    const outM = p.match(/([\d,]+)\s*(?:output(?:\s+tokens?)?|tokens?\s+out)\b/i);
    const inTok = inM ? Math.min(1000000000, Math.max(1, parseInt(inM[1].replace(/,/g, ''), 10) || 1500)) : 1500;
    const outTok = outM ? Math.min(1000000000, Math.max(1, parseInt(outM[1].replace(/,/g, ''), 10) || 350)) : 350;
    const inLabel = inTok.toLocaleString('en-US');
    const outLabel = outTok.toLocaleString('en-US');
    thoughtText = 'Work out which model the prompt names, then estimate ' + inLabel + ' input and ' + outLabel + ' output tokens with Kleen engine rates for energy, water and CO2.';
    const m = findModelInPrompt(p) || sel;
    const c = carbonFor(m.id, inTok, outTok);
    text = `For a request of **${inLabel} input tokens and ${outLabel} output tokens** on **${m.name}**, Kleen estimates:

| Metric | Estimate |
| --- | --- |
| Energy | ${sig(c.energy, 3)} Wh |
| Water | ${sig(c.water, 3)} mL (about ${sig(c.bottles, 2)} of a 500 mL bottle) |
| CO2 | ${sig(c.co2, 3)} g CO2e (about ${sig(c.miles, 2)} mi in a 2026 Honda Pilot) |

Preview only: no subscription is charged. The table shows mid values for a preview request, not for this reply. Use Details under this reply to see this reply's own footprint and low to high range from the real engine.`;
    tools = [mk(toolModelTable())]; sources = ['model-data', 'method'];
  } else if (/(q4|quarter)/.test(p) && /(summary|draft|brief|leadership)/.test(p)) {
    thought = 6;
    thoughtText = 'Pull the Q4 totals from the Carbon report Q4 project files and keep the summary to three or four sentences. Lead with the growth number, then the drivers, then one action.';
    text = Q4_DRAFT; tools = [mk(toolProjectFiles())]; sources = ['file-grid', 'method'];
  } else if (/offset|credit/.test(p)) {
    thought = 4;
    thoughtText = 'Answer with what works today and what is planned. Kleen Chat is a preview, connectors are simulated, and Kleen does not sell or retire carbon credits in this release. Keep budget advice careful.';
    text = OTHER_CHATS['offset-budget'].text; sources = ['credits', 'method'];
  } else if (/pricing|billing|\bplan\b|subscription|how.*pay|price/.test(p)) {
    thought = 4;
    thoughtText = 'Two short FAQ answers: how the Chat preview works, and where the carbon numbers come from. Use Kleen Chat preview details and do not promise carbon credit pricing.';
    text = PRICING_REPLY; sources = ['pricing'];
  } else if (mentionWaterOrRegion) {
    thought = 5;
    thoughtText = 'Check which region grew most in the file, then read Slack #ops for capacity notes. Give the size of the effect and a practical recommendation.';
    if (wantSlack && !isConnected('slack')) { tools = [mk(toolSlackOff())]; text = SLACK_OFF; sources = []; }
    else { tools = [mk(toolSlack('ops', 18))]; sources = ['slack', 'file-grid', 'method']; text = REGION_REPLY; }
  } else {
    thought = 3;
    thoughtText = 'This is a preview, so there is no live model to call. Reply with a short note that explains what a live reply would use: the chosen model, reasoning effort, preview web results and any context chips.';
    const chips = state.composer.chips.filter((c) => c.type !== 'web');
    const ctx = chips.length ? 'the context you added (' + chips.map((c) => c.label).join(', ') + ')' : 'your prompt and the chat history';
    const style = (opts && opts.style) || state.settings.style;
    if (style === 'concise') {
      text = `**Preview reply.** No live model runs here, so this reply is scripted. If live, **${sel.name}** would answer with ${ctx} at **${effort}** reasoning effort${web ? ' and preview web results on' : ''}.`;
    } else if (style === 'formal') {
      text = `**Preview reply.** No live model is available in this browser, so the following reply is scripted.\n\nWere Kleen Chat live, **${sel.name}** would respond using ${ctx} at **${effort}** reasoning effort${web ? ', with preview web results enabled' : ''}.\n\nYou may add preview files, chats, projects and records with **@**, or run a skill such as /forecast with **/**.`;
    } else if (style === 'comprehensive') {
      text = `**Preview reply.** No live model runs here, so this reply is scripted.\n\nIf this were live, **${sel.name}** would answer with ${ctx} at **${effort}** reasoning effort${web ? ' and preview web results on' : ''}.\n\n- Try a starter prompt to see a fuller scripted reply.\n- Use **@** to add preview files, chats, projects and records.\n- Use **/** to run a skill like /forecast.\n\n**More detail.** The scripted reply keeps the same preview rules: no subscription is charged, connectors and files are simulated, and every carbon figure comes from the real Kleen engine.\n\n- **Model:** ${sel.name}.\n- **Effort:** ${effort}.\n- **Context:** ${ctx}.`;
    } else {
      text = `**Preview reply.** No live model runs here, so this reply is scripted.\n\nIf this were live, **${sel.name}** would answer with ${ctx} at **${effort}** reasoning effort${web ? ' and preview web results on' : ''}.\n\n- Try a starter prompt to see a fuller scripted reply.\n- Use **@** to add preview files, chats, projects and records.\n- Use **/** to run a skill like /forecast.`;
    }
    tools = []; sources = [];
  }
  if (web) { tools = [mk(toolWeb()), ...tools]; sources = [...sources, 'web']; }
  return { text, tools, sources, thoughtText, thought, model: sel.id, effort, style: (opts && opts.style) || state.settings.style };
}
function estimateTokens(chat, prompt, replyText) {
  const history = chat ? chat.messages.reduce((n, m) => n + Math.ceil((m.text || '').length / 4), 0) : 0;
  const chipWeights = { file: 480, chat: 320, project: 240, record: 180, skill: 80, connector: 90, web: 60 };
  const chipTokens = state.composer.chips.reduce((n, c) => n + (chipWeights[c.type] || 60), 0);
  const tokensIn = Math.min(12000, 160 + history + chipTokens + Math.ceil(prompt.length / 4));
  const tokensOut = Math.max(24, Math.ceil(replyText.length / 4));
  return { tokensIn, tokensOut };
}

/* ============================================================ send, stop, retry */
function titleFrom(text) {
  const t = text.replace(/\s+/g, ' ').trim();
  if (t.length <= 42) return t;
  return t.slice(0, 40).replace(/\s+\S*$/, '') + '…';
}
function sendMessage(rawText) {
  const text = (rawText == null ? inputEl.value : rawText).trim();
  if (!text || text.length > 10000) return;
  const c = currentChat();
  if (c && running.has(c.id)) { stopGenerating(c.id); return; }
  // Snapshot composer state for this send.
  const snap = { chips: state.composer.chips.map((x) => ({ ...x })), model: state.composer.model, effort: state.composer.effort, webSearch: state.composer.webSearch };
  let chat = c;
  const projChip = snap.chips.find((x) => x.type === 'project');
  if (!chat) {
    chat = { id: 'chat-' + (++chatSeq) + '-' + Date.now().toString(36), title: titleFrom(text), project: projChip ? projChip.id : null, pinned: false, model: snap.model, effort: snap.effort, messages: [] };
    state.chats.unshift(chat);
    state.activeChat = chat.id;
    hidePop(false); closePick();
    closeDrawer(false);
  }
  chat.model = snap.model; chat.effort = snap.effort;
  const attachments = snap.chips.map((x) => ({ type: x.type, label: x.label, icon: x.icon }));
  const sentAt = Date.now();
  chat.messages.push({ id: 'm' + sentAt.toString(36) + '-' + (++msgSeq), role: 'user', text, attachments, at: sentAt });
  // Build the mock reply.
  const draft = draftReply(text, { style: state.settings.style });
  const tok = estimateTokens(chat, text, draft.text);
  const amsg = { id: 'm' + sentAt.toString(36) + '-' + (++msgSeq), role: 'assistant', text: draft.text, at: sentAt, meta: assistantMeta(snap.model, snap.effort, {
    thought: draft.thought, thoughtText: draft.thoughtText, tools: draft.tools, sources: draft.sources, tokensIn: tok.tokensIn, tokensOut: tok.tokensOut, canonical: draft.text, style: state.settings.style,
  }) };
  amsg.meta.status = 'generating';
  amsg.meta.streaming = { active: true, elapsed: 0, shown: 0, toolDone: false };
  chat.messages.push(amsg);
  persistNow();
  // Attach carbon numbers from the real Kleen engine for this reply.
  const attachCarbon = () => {
    if (amsg.meta.carbon) return;
    const c = engineCarbon(snap.model, tok.tokensIn, tok.tokensOut);
    if (!c) return;
    amsg.meta.carbon = c;
    schedulePersist();
    if (state.view === 'chat' && state.activeChat === chat.id && amsg.meta.status !== 'generating') {
      renderThread({ scroll: false });
    }
  };
  if (engineInstance) attachCarbon();
  else beginEngineLoad().then((eng) => { if (eng) { attachCarbon(); hydrateCarbon(); } });
  // Clear composer (keep model and effort).
  setComposerText('');
  state.composer.chips = [];
  state.composer.webSearch = false;
  // Switch to thread view.
  state.view = 'chat';
  closeDrawer(false);
  renderAll();
  updateStartersMeta();
  scrollChatToEnd();
  const len = draft.text.length;
  const streamStartAt = 1300;
  const streamEndAt = streamStartAt + Math.max(1800, Math.min(5600, len * 7));
  startRun(chat.id, amsg.id, { toolDoneAt: 1000, streamStartAt, streamEndAt, finishAt: streamEndAt + 350 });
  announce('Message sent. Kleen Chat is replying.');
}
let sendLock = false;
let lastSendAt = 0;
async function submitPrompt(rawText) {
  const raw = rawText == null ? inputEl.value : rawText;
  const text = String(raw || '').trim();
  if (!text) return;
  if (text.length > 10000) {
    showComposerError('Keep each message at 10,000 characters or fewer. Your message is still in the box.', false);
    inputEl.focus();
    return;
  }
  if (sendLock) return;
  sendLock = true;
  try {
    let online = !(typeof navigator !== 'undefined' && navigator.onLine === false);
    if (online) {
      try { await fetchWithTimeout(new URL('../data/model-energy.json?ping=' + Date.now(), import.meta.url), { cache: 'no-store' }, 2500); }
      catch (e) { online = false; }
    }
    if (!online) {
      showComposerError('You are offline or the connection is too slow to send. Your message is kept in the box. Check your connection, then press Retry.', true);
      inputEl.focus();
      return;
    }
    if (!engineInstance) {
      const eng = await beginEngineLoad();
      if (!eng) {
        showComposerError('Kleen could not load its data files. Check your connection, then press Retry. Your message is kept in the box.', true);
        inputEl.focus();
        return;
      }
    }
    showComposerError('', false);
    lastSendAt = performance.now();
    sendMessage(text);
  } finally { sendLock = false; }
}
function sendOrStop() {
  const c = currentChat();
  if (c && running.has(c.id)) { stopGenerating(c.id); return; }
  if (!inputEl.value.trim()) return;
  return submitPrompt();
}
function regenerate(chatId, msgId) {
  if (running.has(chatId)) { announce('A reply is already in progress'); return; }
  const msg = findMsg(chatId, msgId);
  if (!msg || !msg.meta) return;
  const m = msg.meta;
  const target = m.canonical || msg.text;
  m.canonical = target;
  m.status = 'generating';
  m.copied = false;
  m.stopped = false;
  m.streaming = { active: true, elapsed: 0, shown: 0, toolDone: false, retryTools: [{ id: 't-ctx', kind: 'kleen', icon: 'spark', title: 'Read chat context', titleRun: 'Reading chat context', meta: 'Messages, files and attached sources', metaRun: 'Collecting the thread and context', status: 'running', open: false, results: [{ who: 'Context', when: 'Thread', text: 'Earlier messages, the prompt and any chips used for the reply.' }] }] };
  if (state.view !== 'chat' || state.activeChat !== chatId) { /* still run in background */ }
  renderSidebar();
  if (state.view === 'chat' && state.activeChat === chatId) {
    renderThread({ scroll: false });
    updateComposerControls();
  }
  const len = target.length;
  const streamStartAt = 1300;
  const streamEndAt = streamStartAt + Math.max(1500, Math.min(4200, len * 5));
  startRun(chatId, msg.id, { toolDoneAt: 1000, streamStartAt, streamEndAt, finishAt: streamEndAt + 350, keepThought: true });
  announce('Retrying the reply');
}

/* ============================================================ copy */
async function copyReply(chatId, msgId, btn) {
  const msg = findMsg(chatId, msgId);
  if (!msg) return;
  const text = msg.text;
  let ok = false;
  try { if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(text); ok = true; } } catch (err) { ok = false; }
  if (!ok) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      ok = document.execCommand('copy');
      ta.remove();
    } catch (err) { ok = false; }
  }
  announce(ok ? 'Reply copied' : 'Could not copy the reply');
  if (!btn) return;
  const prev = btn.innerHTML;
  btn.classList.add('is-done');
  btn.innerHTML = ico('check') + '<span>Copied</span>';
  window.setTimeout(() => {
    if (!btn.isConnected) return;
    btn.classList.remove('is-done');
    btn.innerHTML = prev;
  }, 1600);
}

/* ============================================================ connector actions */
function toggleConnector(id) {
  const c = connectorById(id);
  if (!c || c.pending || state.busy[id]) return;
  state.busy[id] = true;
  if (c.connected) {
    c.connected = false; c.pending = false; c.meta = '';
    state.composer.chips = state.composer.chips.filter((x) => !(x.type === 'connector' && x.id === id) && !(x.type === 'record' && x.connector === id));
    renderChips(); updateComposerControls();
    delete state.busy[id];
    renderAll();
    announce(c.name + ' preview turned off');
    return;
  }
  c.pending = true;
  renderAll();
  window.setTimeout(() => {
    delete state.busy[id];
    const cc = connectorById(id);
    if (!cc) return;
    cc.pending = false; cc.connected = true; cc.meta = 'Preview saved in this browser only. No account is linked.';
    if (state.view === 'integrations') renderAll(); else renderSidebar();
    announce(cc.name + ' preview turned on');
  }, 650);
}

/* ============================================================ project actions */
function createProject(name) {
  const p = createProjectRecord(name);
  if (!p) return;
  const id = p.id;
  state.showNewProject = false;
  state.focusProject = id;
  renderAll();
  const card = panelViewEl.querySelector(`[data-project="${id}"]`);
  if (card) card.scrollIntoView({ block: 'nearest' });
  announce('Project created: ' + p.name);
}
function useFile(fileName) {
  addChip({ type: 'file', id: 'pf-' + fileName, icon: 'file', label: fileName });
  state.view = 'chat';
  state.focusProject = null;
  renderAll();
  inputEl.focus();
}
function startProjectChat(pid) {
  const p = projectById(pid);
  if (!p) return;
  hidePop(false); closePick(); closeDrawer(false);
  state.view = 'chat';
  state.activeChat = null;
  state.focusProject = null;
  clearComposer();
  state.composer.chips = [];
  state.composer.webSearch = false;
  const chip = projectChip(pid);
  if (chip) state.composer.chips = [chip];
  renderAll();
  renderChips();
  inputEl.focus();
  announce('New chat in ' + p.name);
}

/* ============================================================ drawer */
function trapDrawer(e) {
  if (e.key !== 'Tab' || !state.drawerOpen) return;
  const items = drawerFocusables();
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if (!sidebarEl.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
}
function closeDrawerAndMaybeFocus() { closeDrawer(false); navOpenBtn.focus(); }

/* ============================================================ project records */
function createProjectRecord(name) {
  const clean = String(name || '').trim().slice(0, 80);
  if (!clean) return null;
  const id = 'proj-' + (++chatSeq) + '-' + Date.now().toString(36);
  const p = { id, name: clean, desc: '', updated: 'Created in this browser', instructions: '', files: [] };
  state.projects.push(p);
  state.collapsed[id] = false;
  return p;
}

/* ============================================================ conversation menu */
function focusConvoPop() {
  const panel = $('convo-pop');
  if (!panel || panel.hidden) return;
  const target = panel.querySelector('input, [role="menuitem"], [role="menuitemradio"]');
  if (target) target.focus();
}
function renderConvoMenu() {
  const panel = $('convo-pop');
  const c = chatById(state.convo.chatId);
  if (!panel || !c) { hidePop(false); return; }
  const id = esc(c.id);
  const view = state.convo.view || 'root';
  let html = '';
  if (view === 'delete') {
    html = `<p class="convo-confirm">Delete "${esc(c.title)}"?<span>This removes it from this browser.</span></p>
      <button type="button" class="menu-row convo-item convo-danger" role="menuitem" data-act="convo-delete-confirm" data-id="${id}">${ico('trash')}<span>Delete chat</span></button>
      <button type="button" class="menu-row convo-item" role="menuitem" data-act="convo-back" data-id="${id}" data-view="root">${ico('x')}<span>Cancel</span></button>`;
  } else if (view === 'project') {
    const cur = c.project ? projectById(c.project) : null;
    const rows = state.projects.map((p) => `<button type="button" class="menu-row convo-item" role="menuitemradio" aria-checked="${c.project === p.id}" data-act="convo-set-project" data-id="${id}" data-pid="${esc(p.id)}">${ico('folder')}<span>${esc(p.name)}</span>${c.project === p.id ? ico('check') : ''}</button>`).join('');
    html = `<p class="pop-label">Add to project</p>${rows || '<p class="side-empty">No projects yet.</p>'}
      ${cur ? `<button type="button" class="menu-row convo-item convo-danger" role="menuitem" data-act="convo-remove-project" data-id="${id}">${ico('x')}<span>Remove from project</span></button>` : ''}
      <div class="menu-sep"></div>
      <button type="button" class="menu-row convo-item" role="menuitem" data-act="convo-new-project" data-id="${id}">${ico('folder-plus')}<span>New project</span></button>
      <button type="button" class="menu-row convo-item convo-back" role="menuitem" data-act="convo-back" data-id="${id}" data-view="root"><span>Back</span></button>
      <p class="pop-foot convo-foot">Projects and filings stay in this browser only.</p>`;
  } else if (view === 'newproject') {
    html = `<form class="convo-newproj" id="convo-newproj-form" data-id="${id}">
        <label class="sr-only" for="convo-newproj-name">Project name</label>
        <input id="convo-newproj-name" type="text" maxlength="60" placeholder="Project name" autocomplete="off" required>
        <div class="convo-form-actions"><button type="submit" class="btn btn-primary btn-sm">Create and add</button><button type="button" class="btn btn-quiet btn-sm" data-act="convo-back" data-id="${id}" data-view="project">Cancel</button></div>
      </form>`;
  } else {
    html = `<button type="button" class="menu-row convo-item" role="menuitem" data-act="convo-archive" data-id="${id}">${ico('archive')}<span>${c.archived ? 'Unarchive' : 'Archive'}</span></button>
      <button type="button" class="menu-row convo-item convo-danger" role="menuitem" data-act="convo-delete-start" data-id="${id}">${ico('trash')}<span>Delete</span></button>
      <button type="button" class="menu-row convo-item" role="menuitem" data-act="convo-project-start" data-id="${id}">${ico('folder')}<span>Add to project</span><span class="row-hint">${c.project && projectById(c.project) ? esc(projectById(c.project).name) : ''}</span></button>
      <p class="pop-foot convo-foot">Saved in this browser only.</p>`;
  }
  panel.innerHTML = html;
  if (state.pop && state.pop.name === 'convo') placePop(panel, state.pop.trigger, state.pop.side);
}
function setConvoView(view) {
  state.convo.view = view;
  renderConvoMenu();
  focusConvoPop();
}
function openConvoMenu(chatId, btn) {
  if (!chatById(chatId) || !btn) return;
  if (state.pop && state.pop.name === 'convo') hidePop(false);
  state.convo = { chatId, view: 'root' };
  showPop('convo', btn, 'bottom');
  renderConvoMenu();
  focusConvoPop();
}
function focusConvoTrigger(chatId) {
  let btn = null;
  try {
    const safe = window.CSS && CSS.escape ? CSS.escape(chatId) : String(chatId).replace(/["\\]/g, '\\$&');
    btn = document.querySelector(`#sidebar .convo-btn[data-id="${safe}"]`) || document.querySelector(`#sidebar .chat-row[data-id="${safe}"]`);
  } catch (err) { btn = null; }
  if (btn && btn.getClientRects().length) btn.focus({ preventScroll: true });
  else { const n = $('new-chat'); if (n) n.focus({ preventScroll: true }); }
}
function archiveChat(chatId, archived) {
  const c = chatById(chatId);
  if (!c) return;
  const wasActive = state.view === 'chat' && state.activeChat === chatId;
  hidePop(false);
  c.archived = !!archived;
  if (archived && wasActive) state.activeChat = null;
  if (!archived) {
    if (c.project) state.collapsed[c.project] = false;
    state.view = state.view === 'archived' ? 'archived' : state.view;
  }
  persistNow();
  renderAll();
  if (state.view === 'archived') {
    const next = panelViewEl.querySelector('[data-act="convo-unarchive"]');
    if (next) next.focus({ preventScroll: true });
    else panelViewEl.focus({ preventScroll: true });
  } else if (archived && wasActive) {
    inputEl.focus();
  } else {
    focusConvoTrigger(chatId);
  }
  announce(archived ? 'Chat archived. Find it under Archived in the sidebar.' : 'Chat unarchived');
}
function deleteChatConfirmed(chatId) {
  const c = chatById(chatId);
  if (!c) return;
  hidePop(false);
  if (running.has(chatId)) stopGenerating(chatId);
  state.chats = state.chats.filter((x) => x.id !== chatId);
  if (state.activeChat === chatId) state.activeChat = null;
  if (!state.chats.filter((x) => !x.archived).length) { state.view = 'chat'; state.activeChat = null; }
  persistNow();
  renderAll();
  if (state.view === 'chat' && !state.activeChat) inputEl.focus();
  else if (state.view === 'chat') { focusConvoTrigger(chatId); }
  else panelViewEl.focus({ preventScroll: true });
  announce('Chat deleted from this browser');
}
function setChatProject(chatId, pid) {
  const c = chatById(chatId);
  if (!c) return;
  const p = pid ? projectById(pid) : null;
  if (pid && !p) return;
  hidePop(false);
  c.project = p ? p.id : null;
  if (p) state.collapsed[p.id] = false;
  persistNow();
  renderAll();
  if (state.view === 'archived') panelViewEl.focus({ preventScroll: true });
  else focusConvoTrigger(chatId);
  announce(p ? 'Added to project ' + p.name : 'Removed from project');
}

/* ============================================================ settings modal */
const SETTINGS_TABS = [
  { id: 'account', label: 'Account', icon: 'user' },
  { id: 'appearance', label: 'Appearance', icon: 'sun' },
  { id: 'behavior', label: 'Behavior', icon: 'sliders' },
  { id: 'customize', label: 'Customize', icon: 'spark' },
  { id: 'data', label: 'Data Controls', icon: 'database' },
];
let applyingThemePref = false;
function applyThemePref(pref, opts = {}) {
  const mode = ['dark', 'light', 'system'].includes(pref) ? pref : 'dark';
  state.settings.theme = mode;
  if (opts.persist !== false) saveChatSettings();
  const systemLight = !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches);
  const resolved = mode === 'system' ? (systemLight ? 'light' : 'dark') : mode;
  applyingThemePref = true;
  try {
    if (window.kleenTheme && typeof window.kleenTheme.set === 'function') window.kleenTheme.set(resolved);
    else {
      if (resolved === 'light') document.documentElement.dataset.theme = 'light'; else document.documentElement.removeAttribute('data-theme');
      try { localStorage.setItem('kleen.theme.v1', resolved); } catch (err) { /* blocked */ }
    }
  } finally { applyingThemePref = false; }
}
function updateComposerHelp() {
  const el = $('composer-help');
  if (el) el.textContent = state.settings.enterToSend
    ? 'Type at sign for context and slash for skills. Press Enter to send. Press Shift and Enter for a new line.'
    : 'Type at sign for context and slash for skills. Press Enter for a new line. Press Control or Command and Enter to send.';
  const inp = $('input');
  if (inp) inp.setAttribute('enterkeyhint', state.settings.enterToSend ? 'send' : 'enter');
}
function updateStyleLabel() {
  const el = $('composer-style');
  if (el) el.textContent = 'Style: ' + styleById(state.settings.style).name;
}
function renderSettingsPane() {
  const tab = state.settingsTab;
  if (tab === 'appearance') {
    const theme = state.settings.theme;
    const choices = [['dark', 'Dark', 'moon'], ['light', 'Light', 'sun'], ['system', 'System', 'monitor']];
    return `<h3>Appearance</h3>
      <p class="settings-sub">Choose how Kleen Chat looks on this browser.</p>
      <div class="theme-choices" role="group" aria-label="Theme">${choices.map(([id, label, icon]) => `<button type="button" class="theme-choice" data-act="settings-theme" data-theme="${id}" aria-pressed="${theme === id}">${ico(icon)}<span>${label}</span></button>`).join('')}</div>
      <p class="settings-note">System follows your device setting. The choice is saved in this browser.</p>`;
  }
  if (tab === 'behavior') {
    const row = (key, label, desc) => `<button type="button" class="behavior-row" role="switch" aria-checked="${!!state.settings[key]}" data-act="settings-toggle" data-key="${key}"><span class="behavior-txt"><span class="behavior-name">${label}</span><span class="behavior-desc">${desc}</span></span><span class="switch" aria-hidden="true"></span></button>`;
    return `<h3>Behavior</h3>
      <p class="settings-sub">Small changes to how the composer and chat list work.</p>
      <div class="behavior-list">
        ${row('enterToSend', 'Enter to send', 'Press Enter to send a message. When off, Enter adds a new line and Ctrl or Cmd + Enter sends.')}
        ${row('showTimestamps', 'Show timestamps', 'Show the local time each message was added in this browser.')}
        ${row('startInProject', 'Start new chats in the current project', 'New chats keep the project of the chat you are in.')}
      </div>`;
  }
  if (tab === 'customize') {
    const active = styleById(state.settings.style);
    return `<div class="settings-custom-head"><h3>Customize</h3><span class="settings-active-style">Active style: <strong>${esc(active.name)}</strong></span></div>
      <p class="settings-sub">Choose the tone for new replies.</p>
      <div class="style-grid" role="group" aria-label="Reply style">${CHAT_STYLES.map((st) => `<button type="button" class="style-card" data-act="settings-style" data-style="${st.id}" aria-pressed="${active.id === st.id}"><span class="style-card-top"><span class="style-name">${st.name}</span>${active.id === st.id ? ico('check') : ''}</span><span class="style-desc">${st.desc}</span></button>`).join('')}</div>
      <p class="settings-note">Style shapes new replies. Scripted examples stay as written. Saved in this browser.</p>`;
  }
  if (tab === 'data') {
    const total = state.chats.length;
    const archived = state.chats.filter((c) => c.archived).length;
    return `<h3>Data Controls</h3>
      <p class="settings-sub">Chats, projects and settings stay in this browser only.</p>
      <div class="data-row"><div class="data-txt"><strong>Export chats</strong><span class="data-desc">Download ${total} ${total === 1 ? 'chat' : 'chats'} and ${state.projects.length} ${state.projects.length === 1 ? 'project' : 'projects'} as a JSON file.</span></div><button type="button" class="btn btn-plain btn-sm" data-act="settings-export">${ico('download')}<span>Export chats</span></button></div>
      ${state.exportNote ? `<p class="settings-note settings-status" role="status">${esc(state.exportNote)}</p>` : ''}
      <div class="data-row"><div class="data-txt"><strong>Clear all chats</strong><span class="data-desc">Remove every chat from this browser, including ${archived} archived ${archived === 1 ? 'chat' : 'chats'}.</span></div><button type="button" class="btn btn-danger-quiet btn-sm" data-act="settings-clear-start"${total ? '' : ' disabled'}>Clear all chats</button></div>
      ${state.settingsClearConfirm ? `<div class="clear-confirm"><p>Clear all ${total} ${total === 1 ? 'chat' : 'chats'}? This cannot be undone.</p><div class="clear-actions"><button type="button" class="btn btn-danger-quiet btn-sm" data-act="settings-clear-confirm">Clear all chats</button><button type="button" class="btn btn-quiet btn-sm" data-act="settings-clear-cancel">Cancel</button></div></div>` : ''}
      ${state.clearNote ? `<p class="settings-note settings-status" role="status">${esc(state.clearNote)}</p>` : ''}`;
  }
  return `<h3>Account</h3>
    <p class="settings-sub">Signed in to Kleen Chat preview on this browser.</p>
    <div class="settings-account"><span class="avatar avatar-lg" aria-hidden="true">${esc(IDENTITY_INITIAL)}</span><div class="settings-account-txt"><strong>${esc(CHAT_IDENTITY.name)}</strong><span>${esc(CHAT_IDENTITY.email || 'No email in this browser preview')}</span></div></div>
    <div class="settings-plan-row"><span class="settings-plan-k">Plan</span><span class="plan-chip">${esc(CHAT_IDENTITY.plan)}</span></div>
    <p class="settings-note">${esc(CHAT_PLAN.name)} · ${esc(CHAT_PLAN.priceLabel)}. No subscription is charged.</p>
    <div class="settings-actions"><button type="button" class="btn btn-plain btn-sm" data-act="chat-signout">Sign out</button></div>`;
}
function renderSettings() {
  const tabsEl = $('settings-tabs'), paneEl = $('settings-pane');
  if (!tabsEl || !paneEl) return;
  tabsEl.innerHTML = SETTINGS_TABS.map((t) => `<button type="button" class="settings-tab" id="settings-tab-${t.id}" role="tab" aria-selected="${state.settingsTab === t.id}" aria-controls="settings-pane" tabindex="${state.settingsTab === t.id ? '0' : '-1'}" data-act="settings-tab" data-tab="${t.id}">${ico(t.icon)}<span>${t.label}</span></button>`).join('');
  paneEl.innerHTML = renderSettingsPane();
  paneEl.setAttribute('aria-labelledby', 'settings-tab-' + state.settingsTab);
}
function focusSettings(sel) {
  const el = sel ? document.querySelector(sel) : null;
  if (el && el.getClientRects().length) el.focus({ preventScroll: true });
  else { const tab = $('settings-tabs') && $('settings-tabs').querySelector('[aria-selected="true"]'); if (tab) tab.focus({ preventScroll: true }); }
}
function openSettings(tab = 'account', opener = null) {
  hidePop(false); closePick();
  state.settingsTab = SETTINGS_TABS.some((t) => t.id === tab) ? tab : 'account';
  state.settingsClearConfirm = false; state.exportNote = ''; state.clearNote = '';
  state.settingsOpener = opener || document.activeElement;
  state.settingsOpen = true;
  const layer = $('settings-layer');
  if (!layer) return;
  layer.hidden = false;
  const sb = $('sidebar'), mw = $('main-wrap');
  if (sb) sb.inert = true;
  if (mw) mw.inert = true;
  renderSettings();
  focusSettings('#settings-tabs [aria-selected="true"]');
  announce('Settings opened');
}
function closeSettings() {
  if (!state.settingsOpen) return;
  state.settingsOpen = false;
  state.settingsClearConfirm = false;
  const layer = $('settings-layer');
  if (layer) layer.hidden = true;
  const sb = $('sidebar'), mw = $('main-wrap');
  if (sb) sb.inert = false;
  if (mw) mw.inert = false;
  const op = state.settingsOpener;
  state.settingsOpener = null;
  if (op && op.isConnected && !op.closest('[hidden]')) op.focus({ preventScroll: true });
  else { const chip = $('chat-account-chip'); if (chip) chip.focus({ preventScroll: true }); }
  announce('Settings closed');
}
function settingsFocusables() {
  const modal = $('settings-modal');
  if (!modal) return [];
  return [...modal.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')].filter((el) => {
    if (el.closest('[hidden]')) return false;
    const cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && el.getClientRects().length > 0;
  });
}
function trapSettings(e) {
  if (e.key !== 'Tab' || !state.settingsOpen) return;
  const items = settingsFocusables();
  if (!items.length) { e.preventDefault(); $('settings-modal').focus(); return; }
  const first = items[0], last = items[items.length - 1];
  const active = document.activeElement;
  if (!items.includes(active)) { e.preventDefault(); first.focus(); }
  else if (e.shiftKey && active === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
}
function exportChats() {
  const payload = { exportedAt: new Date().toISOString(), browserOnly: true, chats: state.chats, projects: state.projects };
  try {
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'kleen-chat-export.json';
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1200);
    state.exportNote = `Exported ${state.chats.length} ${state.chats.length === 1 ? 'chat' : 'chats'} as JSON.`;
    announce('Chats exported as JSON');
  } catch (err) {
    state.exportNote = 'Could not create the export in this browser.';
    announce('Could not export chats');
  }
  renderSettings();
  focusSettings('[data-act="settings-export"]');
}

/* ============================================================ events: click */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act;
  const chatId = state.activeChat;
  switch (act) {
    case 'nav-open': if (state.drawerOpen) closeDrawer(true); else openDrawer(); return;
    case 'toggle-sidebar':
      if (window.innerWidth < 980) closeDrawer(true);
      else toggleRail();
      return;
    case 'nav-close': closeDrawerAndMaybeFocus(); return;
    case 'nav-backdrop': closeDrawerAndMaybeFocus(); return;
    case 'back-chat': backToChat(); return;
    case 'new-chat': newChat(); return;
    case 'chat': openChat(el.dataset.id); return;
    case 'panel': {
      const focus = el.dataset.focus || null;
      hidePop(false);
      state.focusProject = focus;
      state.view = el.dataset.panel;
      closeDrawer(false);
      renderAll();
      panelViewEl.scrollTop = 0;
      panelViewEl.focus({ preventScroll: true });
      return;
    }
    case 'toggle-group': toggleGroup(el); return;
    case 'open-settings': {
      const fromPop = !!(el.closest && el.closest('#account-pop'));
      openSettings(el.dataset.tab || 'account', fromPop ? $('chat-account-chip') : el);
      return;
    }
    case 'convo-menu': openConvoMenu(el.dataset.id, el); return;
    case 'convo-archive': archiveChat(el.dataset.id, true); return;
    case 'convo-delete-start': setConvoView('delete'); return;
    case 'convo-delete-confirm': deleteChatConfirmed(el.dataset.id); return;
    case 'convo-project-start': setConvoView('project'); return;
    case 'convo-set-project': setChatProject(el.dataset.id, el.dataset.pid); return;
    case 'convo-remove-project': setChatProject(el.dataset.id, null); return;
    case 'convo-new-project': setConvoView('newproject'); return;
    case 'convo-back': setConvoView(el.dataset.view || 'root'); return;
    case 'convo-unarchive': archiveChat(el.dataset.id, false); return;
    case 'settings-close': case 'settings-backdrop': closeSettings(); return;
    case 'settings-tab':
      state.settingsTab = SETTINGS_TABS.some((t) => t.id === el.dataset.tab) ? el.dataset.tab : 'account';
      state.settingsClearConfirm = false; state.exportNote = ''; state.clearNote = '';
      renderSettings(); focusSettings('#settings-tabs [aria-selected="true"]');
      announce((SETTINGS_TABS.find((t) => t.id === state.settingsTab) || SETTINGS_TABS[0]).label + ' settings');
      return;
    case 'settings-theme':
      applyThemePref(el.dataset.theme);
      renderSettings(); focusSettings(`.theme-choice[data-theme="${el.dataset.theme}"]`);
      announce('Theme set to ' + el.dataset.theme);
      return;
    case 'settings-toggle': {
      const key = el.dataset.key;
      if (!['enterToSend', 'showTimestamps', 'startInProject'].includes(key)) return;
      state.settings[key] = !state.settings[key];
      saveChatSettings();
      el.setAttribute('aria-checked', String(!!state.settings[key]));
      if (key === 'enterToSend') updateComposerHelp();
      if (key === 'showTimestamps' && state.view === 'chat' && currentChat()) renderThread({ scroll: false });
      announce((key === 'enterToSend' ? 'Enter to send ' : key === 'showTimestamps' ? 'Timestamps ' : 'Start new chats in the current project ') + (state.settings[key] ? 'on' : 'off'));
      return;
    }
    case 'settings-style': {
      const styleId = el.dataset.style;
      if (!CHAT_STYLES.some((s) => s.id === styleId)) return;
      state.settings.style = styleId;
      saveChatSettings();
      updateStyleLabel();
      renderSettings(); focusSettings(`.style-card[data-style="${styleId}"]`);
      announce('Reply style set to ' + styleById(styleId).name);
      return;
    }
    case 'settings-export': exportChats(); return;
    case 'settings-clear-start':
      state.settingsClearConfirm = true; state.clearNote = '';
      renderSettings(); focusSettings('[data-act="settings-clear-confirm"]');
      return;
    case 'settings-clear-cancel':
      state.settingsClearConfirm = false;
      renderSettings(); focusSettings('[data-act="settings-clear-start"]');
      return;
    case 'settings-clear-confirm':
      state.chats = [];
      state.activeChat = null;
      state.view = 'chat';
      state.settingsClearConfirm = false;
      state.exportNote = '';
      state.clearNote = 'All chats cleared from this browser.';
      persistNow();
      renderAll();
      renderSettings(); focusSettings('#settings-tabs [aria-selected="true"]');
      announce('All chats cleared from this browser');
      return;
    case 'account-chip': {
      const btn = $('chat-account-chip');
      const opened = togglePop('account', btn, 'bottom', renderAccountPop);
      if (opened) { const first = $('account-pop').querySelector('a, button'); if (first) first.focus(); }
      return;
    }
    case 'chat-signout': {
      hidePop(false);
      try {
        const raw = readJsonKey('kleen.account.v1');
        if (raw && typeof raw === 'object') {
          raw.signedIn = false;
          raw.chatPlan = '';
          delete raw.mockSeen;
          safeSet('local', 'kleen.account.v1', JSON.stringify(raw));
        }
        safeRemove('local', 'kleen.mock.account.v1');
      } catch (err) { /* blocked */ }
      window.location.replace('./');
      return;
    }
    case 'plus-toggle': openPlusMenu(); return;
    case 'plus-section': {
      const key = el.dataset.section;
      state.plusOpen[key] = !state.plusOpen[key];
      renderPlusMenu();
      placePop($('plus-pop'), plusBtn, 'top');
      const nb = $('plus-pop').querySelector(`[data-section="${key}"]`);
      if (nb) nb.focus();
      return;
    }
    case 'plus-attach': hidePop(false); fileInput.click(); return;
    case 'plus-skill': {
      const s = SKILL_BY_ID[el.dataset.id];
      hidePop(false);
      if (s) addChip(skillChip(s));
      inputEl.focus();
      return;
    }
    case 'plus-connector': {
      const c = connectorById(el.dataset.id);
      if (!c) return;
      const has = state.composer.chips.some((x) => x.type === 'connector' && x.id === c.id);
      if (has) { state.composer.chips = state.composer.chips.filter((x) => !(x.type === 'connector' && x.id === c.id)); announce('Removed ' + c.name); removeChipVisual(); }
      else addChip(connectorChip(c), { announce: true });
      renderPlusMenu();
      placePop($('plus-pop'), plusBtn, 'top');
      const nb = $('plus-pop').querySelector(`[data-id="${c.id}"][data-act="plus-connector"]`);
      if (nb) nb.focus();
      return;
    }
    case 'plus-project': {
      const p = projectById(el.dataset.id);
      if (!p) return;
      const has = state.composer.chips.some((x) => x.type === 'project' && x.id === p.id);
      state.composer.chips = state.composer.chips.filter((x) => x.type !== 'project');
      if (!has) state.composer.chips.push(projectChip(p.id));
      renderChips(); updateComposerControls();
      hidePop(false);
      announce(has ? 'Removed project ' + p.name : 'Project set to ' + p.name);
      inputEl.focus();
      return;
    }
    case 'plus-web': setWebSearch(!state.composer.webSearch); renderPlusMenu(); placePop($('plus-pop'), plusBtn, 'top'); { const nb = $('plus-pop').querySelector('[data-act="plus-web"]'); if (nb) nb.focus(); } updateComposerControls(); announce('Web search ' + (state.composer.webSearch ? 'on' : 'off')); return;
    case 'plus-manage': { const panel = el.dataset.panel; hidePop(false); openPanel(panel); return; }
    case 'model-btn': openModelPop(); return;
    case 'pick-model': {
      const id = el.dataset.id;
      if (MODEL_BY_ID[id]) {
        state.composer.model = id;
        updateComposerControls();
        announce('Model set to ' + modelName(id));
      }
      hidePop(true);
      return;
    }
    case 'effort': {
      setEffort(el.dataset.effort);
      if (el.dataset.fromPop) { hidePop(true); return; }
      return;
    }
    case 'effort-btn': {
      const opened = togglePop('effort', effortBtn, 'top', renderEffortPop);
      if (opened) { const cur = $('effort-pop').querySelector('[aria-selected="true"]') || $('effort-pop').querySelector('.effort-opt'); if (cur) cur.focus(); }
      return;
    }
    case 'mic': {
      state.composer.listening = !state.composer.listening;
      updateComposerControls();
      autoGrow();
      announce(state.composer.listening ? 'Voice input is a preview stand-in. No speech is recorded.' : 'Voice input stopped');
      return;
    }
    case 'send': {
      const now = performance.now();
      if (now - lastSendAt < 650) return;
      if (running.has(chatId)) { if (now - lastSendAt < 650) return; stopGenerating(chatId); return; }
      lastSendAt = now;
      sendOrStop(); return;
    }
    case 'chat-retry': submitPrompt(inputEl.value); return;
    case 'starter': {
      const s = STARTERS[Number(el.dataset.idx)];
      if (!s) return;
      if (currentChat() && running.has(state.activeChat)) { stopGenerating(state.activeChat); }
      submitPrompt(s.prompt);
      return;
    }
    case 'chip-remove': removeChipAt(Number(el.dataset.idx)); return;
    case 'reason-toggle': {
      const msg = findMsg(chatId, el.dataset.msg);
      if (!msg || !msg.meta) return;
      const open = el.getAttribute('aria-expanded') !== 'true';
      msg.meta.reasoningOpen = open;
      el.setAttribute('aria-expanded', String(open));
      el.querySelector('.chev').classList.toggle('is-open', open);
      const body = document.getElementById(el.getAttribute('aria-controls'));
      if (body) body.hidden = !open;
      return;
    }
    case 'tool-toggle': {
      const body = document.getElementById(el.getAttribute('aria-controls'));
      const open = el.getAttribute('aria-expanded') !== 'true';
      const msg = findMsg(chatId, el.dataset.msg);
      const tool = msg && msg.meta ? (msg.meta.tools || []).find((t) => t.id === el.dataset.tool) : null;
      if (tool) tool.open = open;
      el.setAttribute('aria-expanded', String(open));
      el.querySelector('.chev').classList.toggle('is-open', open);
      if (body) body.hidden = !open;
      return;
    }
    case 'copy': copyReply(chatId, el.dataset.msg, el); return;
    case 'retry': regenerate(chatId, el.dataset.msg); return;
    case 'feedback': {
      const msg = findMsg(chatId, el.dataset.msg);
      if (!msg || !msg.meta) return;
      const vote = el.dataset.vote;
      const next = msg.meta.feedback === vote ? null : vote;
      msg.meta.feedback = next;
      const up = el.parentElement.querySelector('[data-vote="up"]');
      const down = el.parentElement.querySelector('[data-vote="down"]');
      if (up) up.setAttribute('aria-pressed', String(next === 'up'));
      if (down) down.setAttribute('aria-pressed', String(next === 'down'));
      announce(next ? 'Feedback saved' : 'Feedback removed');
      return;
    }
    case 'carbon-details': {
      const msg = findMsg(chatId, el.dataset.msg);
      if (!msg) return;
      const opened = togglePop('carbon', el, 'top', () => renderCarbonPop(msg));
      if (opened) { const link = $('carbon-pop').querySelector('.cp-link'); if (link) link.focus({ preventScroll: true }); }
      return;
    }
    case 'source-chip': {
      const srcId = el.dataset.src;
      const opened = togglePop('source', el, 'top', () => renderSourcePop(srcId));
      if (opened) { const b = $('source-pop').querySelector('button, a'); if (b) b.focus({ preventScroll: true }); }
      return;
    }
    case 'src-action': {
      hidePop(false);
      if (el.dataset.chat) openChat(el.dataset.chat);
      else if (el.dataset.panel) { state.focusProject = el.dataset.focus || null; state.view = el.dataset.panel; closeDrawer(false); renderAll(); panelViewEl.scrollTop = 0; panelViewEl.focus({ preventScroll: true }); }
      return;
    }
    case 'pick-item': acceptPick(Number(el.dataset.idx)); return;
    case 'search-item': goSearchItem(Number(el.dataset.idx)); return;
    case 'project-new': { state.showNewProject = true; renderPanel(); const inp = $('newproj-name'); if (inp) inp.focus(); return; }
    case 'project-new-cancel': { state.showNewProject = false; renderPanel(); return; }
    case 'project-chat': startProjectChat(el.dataset.id); return;
    case 'use-file': useFile(el.dataset.label); return;
    case 'use-skill': {
      const s = SKILL_BY_ID[el.dataset.id];
      if (!s) return;
      hidePop(false); closePick(); closeDrawer(false);
      state.view = 'chat';
      state.focusProject = null;
      addChip(skillChip(s));
      renderAll();
      inputEl.focus();
      return;
    }
    case 'conn-toggle': toggleConnector(el.dataset.id); return;
    default: return;
  }
});
function removeChipVisual() { renderChips(); autoGrow(); updateComposerControls(); }

/* ============================================================ events: pressed state for keyboard users */
document.addEventListener('keydown', (e) => {
  if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
    const el = e.target.closest && e.target.closest('button, [role="button"]');
    if (el) el.classList.add('is-pressed');
  }
});
document.addEventListener('keyup', (e) => {
  if (e.key === ' ' || e.key === 'Enter') document.querySelectorAll('.is-pressed').forEach((el) => el.classList.remove('is-pressed'));
});
document.addEventListener('focusout', () => {
  document.querySelectorAll('.is-pressed').forEach((el) => el.classList.remove('is-pressed'));
});

/* ============================================================ events: pointer down closes popovers */
document.addEventListener('pointerdown', (e) => {
  const t = e.target;
  if (state.pop) {
    const p = state.pop;
    if (!p.panel.contains(t) && !(p.trigger && p.trigger.contains(t))) hidePop(false);
  }
  if (state.pick) {
    const panel = $('mention-pop');
    if (!panel.contains(t) && t !== inputEl) { closePick(); state.mentionOff = true; }
  }
}, true);

/* ============================================================ events: input */
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'input') {
    state.composer.text = t.value;
    state.mentionOff = false;
    autoGrow();
    updateComposerControls();
    syncPickFromInput();
    return;
  }
  if (t.id === 'mention-pop' && state.pick) {
    if (e.key === 'ArrowDown') { e.preventDefault(); setPickActive(state.pick.active + 1); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); setPickActive(state.pick.active - 1); return; }
    if (e.key === 'Enter') { e.preventDefault(); if (state.pick.items.length) acceptPick(state.pick.active); return; }
    if (e.key === 'Tab') { closePick(); return; }
  }
  if (t.id === 'side-search') { onSearchInput(t.value); return; }
  if (t.id === 'model-search') { filterModels(t.value); return; }
});
document.addEventListener('submit', (e) => {
  if (e.target && e.target.id === 'newproj-form') {
    e.preventDefault();
    const inp = $('newproj-name');
    if (inp && inp.value.trim()) createProject(inp.value);
    else if (inp) inp.focus();
    return;
  }
  if (e.target && e.target.id === 'convo-newproj-form') {
    e.preventDefault();
    const inp = $('convo-newproj-name');
    const name = inp ? inp.value.trim() : '';
    if (!name) { if (inp) inp.focus(); return; }
    const chatId = e.target.dataset.id;
    const p = createProjectRecord(name);
    const c = chatById(chatId);
    if (!p || !c) return;
    c.project = p.id;
    hidePop(false);
    persistNow();
    renderAll();
    focusConvoTrigger(chatId);
    announce('New project created and chat added: ' + p.name);
  }
});
fileInput.addEventListener('change', () => {
  const files = [...(fileInput.files || [])];
  if (!files.length) return;
  files.forEach((f, i) => {
    const id = 'up-' + Date.now() + '-' + i;
    state.uploads.push({ id, label: f.name });
    state.composer.chips.push({ type: 'file', id, icon: 'file', label: f.name });
  });
  fileInput.value = '';
  renderChips(); autoGrow(); updateComposerControls();
  inputEl.focus();
  announce(files.length === 1 ? 'Added file name ' + files[0].name + '. File content is not read.' : 'Added ' + files.length + ' file names. File content is not read.');
});

/* ============================================================ events: keyboard */
document.addEventListener('keydown', (e) => {
  const t = e.target;
  if (state.settingsOpen) {
    if (e.key === 'Escape') { e.preventDefault(); closeSettings(); return; }
    if (e.key === 'Tab') { trapSettings(e); return; }
    if (t.closest && t.closest('.settings-tab') && ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'].includes(e.key)) {
      e.preventDefault();
      const idx = Math.max(0, SETTINGS_TABS.findIndex((x) => x.id === state.settingsTab));
      let next = idx;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (idx + 1) % SETTINGS_TABS.length;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (idx - 1 + SETTINGS_TABS.length) % SETTINGS_TABS.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = SETTINGS_TABS.length - 1;
      state.settingsTab = SETTINGS_TABS[next].id;
      state.settingsClearConfirm = false; state.exportNote = ''; state.clearNote = '';
      renderSettings(); focusSettings('#settings-tabs [aria-selected="true"]');
      return;
    }
    return;
  }
  if (t.closest && t.closest('#convo-pop') && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
    const items = [...$('convo-pop').querySelectorAll('[role="menuitem"], [role="menuitemradio"]')];
    const active = t.closest('[role]');
    const i = items.indexOf(active);
    if (items.length) {
      e.preventDefault();
      let n = 0;
      if (e.key === 'ArrowDown') n = i < 0 ? 0 : (i + 1) % items.length;
      else if (e.key === 'ArrowUp') n = i <= 0 ? items.length - 1 : i - 1;
      else if (e.key === 'End') n = items.length - 1;
      items[n].focus();
    }
    return;
  }
  if (t.closest && t.closest('#convo-pop') && e.key === 'Tab') { hidePop(false); return; }
  if (e.key === 'Escape') {
    if (state.pick) { e.preventDefault(); closePick(); state.mentionOff = true; return; }
    if (state.pop) {
      const name = state.pop.name;
      e.preventDefault();
      if (name === 'mention') hidePop(false);
      else hidePop(true);
      return;
    }
    if (state.drawerOpen) { e.preventDefault(); closeDrawer(true); return; }
  }
  if (t.id === 'input') {
    if (state.pick) {
      if (e.key === 'ArrowDown') { e.preventDefault(); setPickActive(state.pick.active + 1); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); setPickActive(state.pick.active - 1); return; }
      if (e.key === 'Enter' || e.key === 'Tab') { if (state.pick.items.length) { e.preventDefault(); acceptPick(state.pick.active); return; } }
    }
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
      if (!state.settings.enterToSend && !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      if (e.repeat) return;
      sendOrStop();
      return;
    }
    if (e.key === 'Backspace' && !inputEl.value && state.composer.chips.length) {
      e.preventDefault();
      removeChipAt(state.composer.chips.length - 1);
      return;
    }
    return;
  }
  if (t.id === 'side-search') {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveSearchActive(1); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); moveSearchActive(-1); return; }
    if (e.key === 'Enter') { e.preventDefault(); if (state.searchResults.length) goSearchItem(state.searchActive); return; }
    if (e.key === 'Tab') { hidePop(false); return; }
  }
  if (t.id === 'model-search') {
    if (e.key === 'ArrowDown') { e.preventDefault(); setModelActive(state.modelActive + 1); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); setModelActive(state.modelActive - 1); return; }
    if (e.key === 'Enter') { e.preventDefault(); const vis = visibleModelOpts(); const o = vis[state.modelActive]; if (o) o.click(); return; }
    if (e.key === 'Tab') { hidePop(true); return; }
  }
  if (e.key === 'Tab') trapDrawer(e);
});

/* ============================================================ events: resize and scroll */
let resizeRaf = 0;
window.addEventListener('resize', () => {
  if (resizeRaf) return;
  resizeRaf = requestAnimationFrame(() => {
    resizeRaf = 0;
    if (window.innerWidth >= 980 && state.drawerOpen) closeDrawer(false);
    applyRailUi();
    repositionPop();
    autoGrow();
    closePick();
  });
});
document.addEventListener('scroll', (e) => {
  if (!state.pop) return;
  const p = state.pop;
  if (p.panel.contains(e.target)) return;
  if (p.trigger && !p.trigger.isConnected) { hidePop(false); return; }
  repositionPop();
}, true);

/* ============================================================ boot */
applyThemePref(state.settings.theme, { persist: false });
updateComposerHelp();
updateStyleLabel();
window.addEventListener('kleentheme', (e) => {
  if (applyingThemePref) return;
  const t = e.detail && e.detail.theme === 'light' ? 'light' : 'dark';
  if (state.settings && state.settings.theme !== t) {
    state.settings.theme = t;
    saveChatSettings();
    if (state.settingsOpen) renderSettings();
  }
});
if (window.matchMedia) {
  const mq = window.matchMedia('(prefers-color-scheme: light)');
  const onSystemTheme = () => { if (state.settings && state.settings.theme === 'system') applyThemePref('system', { persist: false }); };
  if (mq.addEventListener) mq.addEventListener('change', onSystemTheme);
  else if (mq.addListener) mq.addListener(onSystemTheme);
}
hydrateIcons();
initRailTips();
(() => {
  const planEl = $('chat-account-plan');
  if (planEl) planEl.textContent = CHAT_PLAN.name;
  const av = $('chat-account-initial');
  if (av) av.textContent = IDENTITY_INITIAL;
  const chip = $('chat-account-chip');
  if (chip) chip.setAttribute('aria-label', `Account menu, ${CHAT_PLAN.name}`);
})();
renderGreeting();
renderAll();
engineReady.then(() => { hydrateCarbon(); });
window.addEventListener('pagehide', persistNow);
window.addEventListener('beforeunload', persistNow);
})();
