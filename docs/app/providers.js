// Provider calls for Kleen. Each function sends the key only to its own provider.
// No key is logged, stored here, or put in a URL.
const TIMEOUT_MS = 10000;

export class ProviderError extends Error {
  constructor(kind, message) {
    super(message);
    this.kind = kind; // 'auth' | 'rate' | 'network' | 'bad'
  }
}

async function request(url, options) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  let res;
  try {
    res = await fetch(url, { ...options, signal: ctrl.signal, mode: 'cors', credentials: 'omit' });
  } catch (e) {
    throw new ProviderError('network', 'Could not reach the provider from this browser. Kleen has no server, so the request goes straight from this browser, and some providers block browser calls. Use manual entry instead.');
  } finally {
    clearTimeout(timer);
  }
  if (res.status === 401 || res.status === 403) {
    throw new ProviderError('auth', 'The provider rejected this key. It may be invalid, or it may need admin access with usage read.');
  }
  if (res.status === 429) {
    throw new ProviderError('rate', 'The provider is rate-limiting. Try again in a minute.');
  }
  if (res.status === 404) {
    throw new ProviderError('auth', 'The provider rejected this key or its admin endpoint. It may be invalid, or it may need admin access with usage read.');
  }
  if (!res.ok) {
    throw new ProviderError('network', 'The provider answered with an error. Kleen has no server, so the request comes straight from this browser. Use manual entry instead.');
  }
  try {
    return await res.json();
  } catch (e) {
    throw new ProviderError('network', 'The provider answered, but not with JSON the browser can read. Use manual entry instead.');
  }
}

const toDay = (unixSec) => new Date(unixSec * 1000).toISOString().slice(0, 10);
const unixOf = (iso) => Math.floor(new Date(`${iso}T00:00:00Z`).getTime() / 1000);
const addDay = (iso) => {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString().slice(0, 10);
};

// ---------- OpenAI Admin API ----------
export async function fetchOpenAI(key, fromISO, toISO) {
  const start = unixOf(fromISO);
  const end = unixOf(addDay(toISO));
  const headers = { Authorization: `Bearer ${key}`, Accept: 'application/json' };

  async function paginate(path, params) {
    const buckets = [];
    let page = null;
    for (let i = 0; i < 20; i++) {
      const q = new URLSearchParams(params);
      q.set('limit', '31');
      if (page) q.set('page', page);
      const url = `https://api.openai.com/v1${path}?${q.toString()}`;
      const data = await request(url, { headers });
      for (const b of data.data || []) buckets.push(b);
      if (!data.has_more || !data.next_page) break;
      page = data.next_page;
    }
    return buckets;
  }

  const usage = await paginate('/organization/usage/completions', {
    start_time: start, end_time: end, bucket_width: '1d', 'group_by[]': 'model',
  });
  let costs = [];
  try {
    costs = await paginate('/organization/costs', { start_time: start, end_time: end, bucket_width: '1d' });
  } catch (e) {
    if (e.kind === 'auth') throw e;
    costs = [];
  }

  const spendByDay = new Map();
  for (const b of costs) {
    const day = toDay(b.start_time);
    let sum = 0;
    for (const r of b.results || []) if (r.amount && typeof r.amount.value === 'number') sum += r.amount.value;
    spendByDay.set(day, (spendByDay.get(day) || 0) + sum);
  }

  const rows = [];
  for (const b of usage) {
    const day = toDay(b.start_time);
    for (const r of b.results || []) {
      const inputTokens = Number(r.input_tokens) || 0;
      const outputTokens = Number(r.output_tokens) || 0;
      if (!inputTokens && !outputTokens) continue;
      rows.push({
        provider: 'openai',
        model: r.model || 'unknown',
        day,
        inputTokens,
        outputTokens,
        requests: typeof r.num_model_requests === 'number' ? r.num_model_requests : undefined,
        source: 'key',
      });
    }
  }

  // attach spend pro rata by tokens per day
  const tokensByDay = new Map();
  for (const r of rows) tokensByDay.set(r.day, (tokensByDay.get(r.day) || 0) + r.inputTokens + r.outputTokens);
  for (const r of rows) {
    const sp = spendByDay.get(r.day);
    const tot = tokensByDay.get(r.day);
    if (typeof sp === 'number' && tot > 0) r.spendUSD = sp * ((r.inputTokens + r.outputTokens) / tot);
  }
  // days with spend but no tokens: keep spend as a zero-token marker row? No: spend needs a token row to reach the engine.
  return { rows, type: 'admin' };
}

// ---------- Anthropic Console Admin API ----------
export async function fetchAnthropic(key, fromISO, toISO) {
  const headers = {
    'x-api-key': key,
    'anthropic-version': '2023-06-01',
    Accept: 'application/json',
  };
  const startIso = `${fromISO}T00:00:00Z`;
  const endIso = `${addDay(toISO)}T00:00:00Z`;

  async function getReport(path, params) {
    const out = [];
    let page = null;
    for (let i = 0; i < 20; i++) {
      const q = new URLSearchParams(params);
      q.set('bucket_width', '1d');
      q.set('limit', '31');
      if (page) q.set('page', page);
      const data = await request(`https://api.anthropic.com/v1/organizations/${path}?${q.toString()}`, { headers });
      for (const b of data.data || []) out.push(b);
      if (!data.has_more || !data.next_page) break;
      page = data.next_page;
    }
    return out;
  }

  const usage = await getReport('usage_report/messages', {
    starting_at: startIso, ending_at: endIso, 'group_by[]': 'model',
  });
  let costs = [];
  try {
    costs = await getReport('cost_report', { starting_at: startIso, ending_at: endIso, 'group_by[]': 'model' });
  } catch (e) {
    if (e.kind === 'auth') throw e;
    costs = [];
  }

  const spendByDayModel = new Map();
  for (const b of costs) {
    const day = String(b.starting_at || '').slice(0, 10);
    for (const r of b.results || []) {
      const amount = r.amount != null ? Number(r.amount) : (r.cost != null ? Number(r.cost) : NaN);
      if (!Number.isFinite(amount)) continue;
      const k = `${day}|${r.model || ''}`;
      spendByDayModel.set(k, (spendByDayModel.get(k) || 0) + amount);
    }
  }

  const rows = [];
  for (const b of usage) {
    const day = String(b.starting_at || '').slice(0, 10);
    for (const r of b.results || []) {
      const inputTokens = (Number(r.uncached_input_tokens) || 0) + (Number(r.cache_read_input_tokens) || 0) + (Number(r.cache_creation_input_tokens) || 0);
      const outputTokens = Number(r.output_tokens) || 0;
      if (!inputTokens && !outputTokens) continue;
      const row = { provider: 'anthropic', model: r.model || 'unknown', day, inputTokens, outputTokens, source: 'key' };
      const sp = spendByDayModel.get(`${day}|${r.model || ''}`) ?? spendByDayModel.get(`${day}|`);
      if (typeof sp === 'number') row.spendUSD = sp;
      if (typeof r.requests === 'number') row.requests = r.requests;
      rows.push(row);
    }
  }
  return { rows, type: 'admin' };
}

// ---------- OpenRouter (management key only) ----------
export async function fetchOpenRouter(key, fromISO, toISO) {
  const headers = { Authorization: `Bearer ${key}`, Accept: 'application/json' };
  // Management key: activity by model and day, with spend per model.
  const data = await request(`https://openrouter.ai/api/v1/activity?date_from=${encodeURIComponent(fromISO)}&date_to=${encodeURIComponent(toISO)}`, { headers });
  const list = (data && data.data) || [];
  const rows = [];
  for (const r of list) {
    const inputTokens = Number(r.prompt_tokens) || 0;
    const outputTokens = Number(r.completion_tokens) || 0;
    if (!inputTokens && !outputTokens) continue;
    rows.push({
      provider: 'openrouter',
      model: r.model || 'unknown',
      day: String(r.date || '').slice(0, 10),
      inputTokens,
      outputTokens,
      requests: typeof r.requests === 'number' ? r.requests : undefined,
      spendUSD: typeof r.usage === 'number' ? r.usage : undefined,
      source: 'key',
    });
  }
  return { rows, type: 'management', extras: null };
}

export async function fetchProvider(id, key, fromISO, toISO) {
  if (id === 'openai') return fetchOpenAI(key, fromISO, toISO);
  if (id === 'anthropic') return fetchAnthropic(key, fromISO, toISO);
  if (id === 'openrouter') return fetchOpenRouter(key, fromISO, toISO);
  throw new ProviderError('bad', 'Unknown provider.');
}
