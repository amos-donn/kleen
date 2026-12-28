// Kleen Chat page: interactive composer demo. The reply is scripted; the carbon line uses the real Kleen engine.
import { loadEngine, READ_DATE, summarize, providerForModel } from './engine-client.js';

const CHEV = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const LEAF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5C4.5 11 10 5 20 4.5c.5 9.5-4.5 15-13 15Z"/><path d="M4.5 19.5 14 10"/></svg>';
const EFFORT_TURNS = { low: 280, medium: 420, high: 700 };
const EFFORT_LABEL = { low: 'Low', medium: 'Medium', high: 'High' };
const CTX_ITEMS = {
  'file:brief.md': 'brief.md',
  'web': 'Web search',
  'skill:summarize': '@Summarize',
  'connector:slack': '@Slack',
};

const root = document.querySelector('[data-chat-live]');
if (root) initChat(root);

function initChat(rootEl) {
  const q = (sel) => rootEl.querySelector(sel);
  const thread = q('[data-chat-thread]');
  const form = q('[data-chat-form]');
  const input = q('[data-chat-input]');
  const modelBtn = q('[data-chat-model-btn]');
  const modelMenu = q('[data-chat-model-menu]');
  const plusBtn = q('[data-chat-plus-btn]');
  const plusMenu = q('[data-chat-plus-menu]');
  const atBtn = q('[data-chat-at-btn]');
  const atMenu = q('[data-chat-at-menu]');
  const ctxBox = q('[data-chat-ctx]');
  const sendBtn = q('.chat-send');
  const projectLabel = q('[data-chat-project-label]');
  const status = document.getElementById('chat-status');
  if (!thread || !form || !input || !modelBtn || !modelMenu) return;

  const initialThread = thread.innerHTML;
  for (const link of document.querySelectorAll('a[href="#chat-live-sec"]')) {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const sec = document.getElementById('chat-live-sec');
      if (sec) sec.scrollIntoView({ block: 'start' });
      input.focus({ preventScroll: true });
      announce('Composer focused.');
    });
  }
  let modelId = modelBtn.dataset.model || 'gpt-6.3-astra';
  let effort = 'medium';
  let project = 'Launch plan';
  let busy = false;
  let seq = 0;
  const ctx = new Map();

  function announce(text) {
    if (status) status.textContent = text;
  }
  function closeMenu(menu, btn) {
    if (!menu || menu.hidden) return;
    menu.hidden = true;
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  function closeMenus(except) {
    if (except !== 'model') closeMenu(modelMenu, modelBtn);
    if (except !== 'plus') closeMenu(plusMenu, plusBtn);
    if (except !== 'at') closeMenu(atMenu, atBtn);
  }
  function optionsOf(menu) {
    return [...menu.querySelectorAll('[role="option"], [data-add-ctx], [data-mention]')];
  }
  function wireMenuKeys(menu, btn) {
    if (!menu || !btn) return;
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        openMenu(menu, btn);
        const opts = optionsOf(menu);
        const sel = opts.find((o) => o.getAttribute('aria-selected') === 'true') || opts[0];
        if (sel) sel.focus();
      }
    });
    menu.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeMenu(menu, btn); btn.focus(); return; }
      const opts = optionsOf(menu);
      const i = opts.indexOf(document.activeElement);
      let next = -1;
      if (e.key === 'ArrowDown') next = i + 1 < opts.length ? i + 1 : 0;
      else if (e.key === 'ArrowUp') next = i - 1 >= 0 ? i - 1 : opts.length - 1;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = opts.length - 1;
      if (next >= 0) { e.preventDefault(); opts[next].focus(); }
    });
  }
  function openMenu(menu, btn) {
    closeMenus(menu === modelMenu ? 'model' : menu === plusMenu ? 'plus' : 'at');
    menu.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
  }

  /* ---------- model picker ---------- */
  function pickModel(option) {
    modelId = option.dataset.modelOption;
    modelBtn.dataset.model = modelId;
    const label = modelBtn.querySelector('[data-model-label]');
    if (label) label.textContent = option.dataset.modelName;
    for (const o of optionsOf(modelMenu)) o.setAttribute('aria-selected', String(o === option));
    closeMenu(modelMenu, modelBtn);
    modelBtn.focus();
    announce(`Model set to ${option.dataset.modelName}.`);
  }
  modelBtn.addEventListener('click', () => {
    if (modelMenu.hidden) openMenu(modelMenu, modelBtn); else closeMenu(modelMenu, modelBtn);
  });
  modelMenu.addEventListener('click', (e) => {
    const option = e.target.closest('[data-model-option]');
    if (option) pickModel(option);
  });
  wireMenuKeys(modelMenu, modelBtn);

  /* ---------- reasoning effort ---------- */
  for (const btn of rootEl.querySelectorAll('[data-effort]')) {
    btn.addEventListener('click', () => {
      effort = btn.dataset.effort;
      for (const b of rootEl.querySelectorAll('[data-effort]')) b.setAttribute('aria-pressed', String(b === btn));
      announce(`Reasoning effort set to ${EFFORT_LABEL[effort]}.`);
    });
  }

  /* ---------- + menu: files, web search, skills, connectors ---------- */
  function renderCtx() {
    if (!ctxBox) return;
    ctxBox.textContent = '';
    if (!ctx.size) { ctxBox.hidden = true; return; }
    ctxBox.hidden = false;
    for (const [key, label] of ctx) {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'chat-chip';
      chip.dataset.removeCtx = key;
      chip.setAttribute('aria-label', `Remove ${label}`);
      const text = document.createElement('span');
      text.textContent = label;
      const x = document.createElement('span');
      x.className = 'chat-chip-x';
      x.setAttribute('aria-hidden', 'true');
      x.textContent = '×';
      chip.append(text, x);
      ctxBox.append(chip);
    }
    for (const item of plusMenu.querySelectorAll('[data-add-ctx]')) {
      const on = ctx.has(item.dataset.addCtx);
      item.classList.toggle('is-on', on);
      item.setAttribute('aria-pressed', String(on));
    }
  }
  if (plusBtn && plusMenu) {
    plusBtn.addEventListener('click', () => {
      if (plusMenu.hidden) {
        openMenu(plusMenu, plusBtn);
        const first = optionsOf(plusMenu)[0];
        if (first) first.focus();
      } else closeMenu(plusMenu, plusBtn);
    });
    plusMenu.addEventListener('click', (e) => {
      const item = e.target.closest('[data-add-ctx]');
      if (!item) return;
      const key = item.dataset.addCtx;
      if (ctx.has(key)) ctx.delete(key); else ctx.set(key, CTX_ITEMS[key] || key);
      renderCtx();
      closeMenu(plusMenu, plusBtn);
      plusBtn.focus();
    });
    wireMenuKeys(plusMenu, plusBtn);
  }
  if (ctxBox) {
    ctxBox.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-remove-ctx]');
      if (!chip) return;
      ctx.delete(chip.dataset.removeCtx);
      renderCtx();
      input.focus();
    });
  }

  /* ---------- @ mentions: projects, skills, connectors ---------- */
  function insertMention(text) {
    const pos = input.selectionStart ?? input.value.length;
    const before = input.value.slice(0, pos).replace(/@\w*$/, '');
    const after = input.value.slice(pos);
    const lead = before && !/\s$/.test(before) ? ' ' : '';
    const ins = `${lead}${text} `;
    input.value = before + ins + after;
    const at = before.length + ins.length;
    input.focus();
    input.setSelectionRange(at, at);
    closeMenu(atMenu, atBtn);
  }
  if (atBtn && atMenu) {
    atBtn.addEventListener('click', () => {
      if (atMenu.hidden) {
        openMenu(atMenu, atBtn);
        const first = optionsOf(atMenu)[0];
        if (first) first.focus();
      } else closeMenu(atMenu, atBtn);
    });
    atMenu.addEventListener('click', (e) => {
      const option = e.target.closest('[data-mention]');
      if (option) insertMention(option.dataset.mention);
    });
    atMenu.setAttribute('role', 'listbox');
    for (const option of optionsOf(atMenu)) option.setAttribute('role', 'option');
    wireMenuKeys(atMenu, atBtn);
    input.addEventListener('input', () => {
      const pos = input.selectionStart ?? input.value.length;
      if (/@\w*$/.test(input.value.slice(0, pos))) {
        if (atMenu.hidden) openMenu(atMenu, atBtn);
      } else if (!atMenu.hidden) closeMenu(atMenu, atBtn);
    });
    input.addEventListener('keydown', (e) => {
      if (atMenu.hidden) return;
      const opts = optionsOf(atMenu);
      if (!opts.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const i = opts.indexOf(document.activeElement);
        let next;
        if (i < 0) next = e.key === 'ArrowDown' ? 0 : opts.length - 1;
        else if (e.key === 'ArrowDown') next = i + 1 < opts.length ? i + 1 : 0;
        else next = i - 1 >= 0 ? i - 1 : opts.length - 1;
        opts[next].focus();
      } else if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        opts[0].focus();
      }
    });
  }

  /* ---------- sidebar projects + new chat ---------- */
  for (const btn of rootEl.querySelectorAll('[data-chat-project]')) {
    btn.addEventListener('click', () => {
      project = btn.dataset.chatProject;
      for (const b of rootEl.querySelectorAll('[data-chat-project]')) {
        b.classList.toggle('is-on', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      }
      if (projectLabel) projectLabel.textContent = project;
      announce(`Project set to ${project}.`);
    });
  }
  const newBtn = q('[data-chat-new]');
  if (newBtn) {
    newBtn.addEventListener('click', () => {
      seq += 1;
      busy = false;
      thread.innerHTML = initialThread;
      input.value = '';
      ctx.clear();
      renderCtx();
      closeMenus();
      if (sendBtn) sendBtn.disabled = false;
      input.focus();
      announce('New chat started.');
    });
  }

  /* ---------- messages ---------- */
  function addMsg(who, text) {
    const row = document.createElement('div');
    row.className = `chat-msg is-${who}`;
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble';
    bubble.textContent = text;
    row.append(bubble);
    thread.append(row);
    thread.scrollTop = thread.scrollHeight;
    return row;
  }
  function addReply(bubbleText, s) {
    const row = addMsg('bot', bubbleText);
    if (s) {
      const line = document.createElement('div');
      line.className = 'chat-carbon';
      const ico = document.createElement('span');
      ico.className = 'chat-carbon-ico';
      ico.setAttribute('aria-hidden', 'true');
      ico.innerHTML = LEAF;
      const main = document.createElement('span');
      main.className = 'chat-carbon-main';
      [`CO2 ${s.co2.range}`, s.energy.range, s.water.range].forEach((text, i) => {
        if (i) {
          const sep = document.createElement('span');
          sep.className = 'chat-carbon-sep';
          sep.setAttribute('aria-hidden', 'true');
          sep.textContent = '·';
          main.append(sep);
        }
        const fig = document.createElement('span');
        fig.className = 'chat-carbon-fig';
        fig.textContent = text;
        main.append(fig);
      });
      const inc = document.createElement('span');
      inc.className = 'chat-included';
      inc.textContent = 'Engine estimate';
      line.append(ico, main, inc);
      row.append(line);
    }
    thread.scrollTop = thread.scrollHeight;
    return row;
  }
  function replyText(text) {
    if (/\b(real ai|actual ai|real model|live model|are you (an? )?(ai|bot|human|model)|is this (a )?(real ai|ai|bot|model)|do you (use|run) (an? )?(ai|model)|chatgpt|llm)\b/i.test(text)) {
      return 'No. This is a scripted preview: replies come from fixed text, not a live AI model. The carbon line uses the real Kleen engine.';
    }
    if (/carbon|co2|footprint|energy|offset|water/i.test(text)) {
      return 'Every reply carries a carbon line from Kleen\'s engine, with a range and a source.';
    }
    if (/\?$/.test(text)) {
      return `This preview cannot answer that question. It uses scripted replies for ${project}; the carbon line uses the real Kleen engine.`;
    }
    return `Here is a draft for ${project}. It opens with the result and lists three next steps.`;
  }
  async function finishReply(row, userText) {
    const seqNow = seq;
    const words = userText.split(/\s+/).filter(Boolean).length;
    const inputTokens = Math.min(4000, Math.max(1, Math.round(words * 1.33) + ctx.size * 40));
    const outputTokens = EFFORT_TURNS[effort] || 420;
    let s = null;
    try {
      const engine = await loadEngine();
      const res = engine.estimate([{ model: modelId, provider: providerForModel(modelId), inputTokens, outputTokens, date: READ_DATE }]);
      s = summarize(res);
    } catch (err) {
      s = null;
    }
    if (seqNow !== seq || !row.isConnected) return;
    row.remove();
    const done = addReply(replyText(userText), s);
    if (!s) {
      const note = document.createElement('p');
      note.className = 'chat-error';
      note.textContent = 'The carbon line could not load here.';
      done.append(note);
    }
    busy = false;
    if (sendBtn) sendBtn.disabled = false;
    announce(s ? `Reply added. Carbon ${s.co2.range}.` : 'Reply added. Carbon line could not load here.');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) { input.focus(); return; }
    if (busy) return;
    busy = true;
    if (sendBtn) sendBtn.disabled = true;
    closeMenus();
    addMsg('user', text);
    input.value = '';
    ctx.clear();
    renderCtx();
    const row = document.createElement('div');
    row.className = 'chat-msg is-bot';
    row.innerHTML = '<div class="chat-bubble chat-typing" aria-label="Kleen Chat is replying"><i></i><i></i><i></i></div>';
    thread.append(row);
    thread.scrollTop = thread.scrollHeight;
    announce('Kleen Chat is replying.');
    window.setTimeout(() => finishReply(row, text), 420);
  });

  /* ---------- outside click + Escape ---------- */
  document.addEventListener('pointerdown', (e) => {
    if (!rootEl.contains(e.target)) { closeMenus(); return; }
    if (modelMenu && !modelMenu.hidden && !modelMenu.contains(e.target) && !modelBtn.contains(e.target)) closeMenu(modelMenu, modelBtn);
    if (plusMenu && !plusMenu.hidden && !plusMenu.contains(e.target) && plusBtn && !plusBtn.contains(e.target)) closeMenu(plusMenu, plusBtn);
    if (atMenu && !atMenu.hidden && !atMenu.contains(e.target) && atBtn && !atBtn.contains(e.target)) closeMenu(atMenu, atBtn);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (modelMenu.hidden === false || (plusMenu && plusMenu.hidden === false) || (atMenu && atMenu.hidden === false))) {
      closeMenus();
    }
  });

  // Keep CHEV referenced for menu labels when the model name changes.
  void CHEV;
}
