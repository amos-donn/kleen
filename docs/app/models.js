// Model picker catalog. Each id is chosen to match the engine's existing
// model-energy rules (data/model-energy.json); no rates live here.
export const MODEL_LIST_NOTE = 'Model list from data/model-energy{j}json, updated 21 December 2026.';
export const MODEL_GROUPS = [
  {
    id: 'openai', label: 'OpenAI', provider: 'openai',
    models: [
      { id: 'gpt-6.3-astra', name: 'GPT-6.3 Astra' },
      { id: 'gpt-6.2-sol', name: 'GPT-6.2 Sol' },
      { id: 'gpt-6.1-terra', name: 'GPT-6.1 Terra' },
      { id: 'gpt-6-luna', name: 'GPT-6 Luna' },
      { id: 'gpt-5', name: 'GPT-5' },
      { id: 'gpt-5-mini', name: 'GPT-5 mini' },
      { id: 'gpt-oss-120b', name: 'GPT-OSS 120B' },
    ],
  },
  {
    id: 'anthropic', label: 'Anthropic', provider: 'anthropic',
    models: [
      { id: 'claude-opus-5.5', name: 'Claude Opus 5.5' },
      { id: 'claude-sonnet-5.5', name: 'Claude Sonnet 5.5' },
      { id: 'claude-haiku-5.5', name: 'Claude Haiku 5.5' },
      { id: 'claude-fable-5', name: 'Claude Fable 5' },
    ],
  },
  {
    id: 'google', label: 'Google', provider: 'google',
    models: [
      { id: 'gemini-4-neon', name: 'Gemini 4 Neon' },
      { id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash' },
    ],
  },
  {
    id: 'xai', label: 'xAI', provider: 'xai',
    models: [
      { id: 'grok-4', name: 'Grok 4' },
    ],
  },
  {
    id: 'meta', label: 'Meta', provider: 'meta',
    models: [
      { id: 'llama-4-maverick', name: 'Llama 4 Maverick' },
      { id: 'llama-4-scout', name: 'Llama 4 Scout' },
    ],
  },
  {
    id: 'mistral', label: 'Mistral', provider: 'mistral',
    models: [
      { id: 'mistral-large-4', name: 'Mistral Large 4' },
      { id: 'mistral-small-4', name: 'Mistral Small 4' },
    ],
  },
  {
    id: 'deepseek', label: 'DeepSeek', provider: 'deepseek',
    models: [
      { id: 'deepseek-v4-pro', name: 'DeepSeek V4 Pro' },
    ],
  },
  {
    id: 'alibaba', label: 'Alibaba / Qwen', provider: 'alibaba',
    models: [
      { id: 'qwen3.5-max', name: 'Qwen 3.5 Max' },
      { id: 'qwen3-coder', name: 'Qwen3 Coder' },
    ],
  },
  {
    id: 'other', label: 'Other', provider: 'auto',
    models: [
      { id: 'kimi-k2', name: 'Kimi K2' },
      { id: 'glm-5', name: 'GLM-5' },
      { id: 'minimax-m2', name: 'MiniMax M2' },
    ],
  },
];

export const CUSTOM_MODEL = { id: 'custom-rate', name: 'Custom rate', groupLabel: 'Custom', provider: 'auto' };

export const MODEL_CATALOG = MODEL_GROUPS.flatMap((g) =>
  g.models.map((m) => ({ id: m.id, name: m.name, provider: g.provider, groupLabel: g.label, groupId: g.id }))
);

export const PROVIDER_LABELS = {
  openai: 'OpenAI',
  anthropic: 'Anthropic',
  google: 'Google',
  xai: 'xAI',
  meta: 'Meta',
  mistral: 'Mistral',
  deepseek: 'DeepSeek',
  alibaba: 'Alibaba / Qwen',
  auto: 'Auto',
  openrouter: 'OpenRouter',
};

export function providerName(id) {
  return PROVIDER_LABELS[id] || id || 'Other';
}

export function findModel(id) {
  if (id === CUSTOM_MODEL.id) return CUSTOM_MODEL;
  return MODEL_CATALOG.find((m) => m.id === id) || null;
}

export function modelDisplayName(id) {
  const m = findModel(id);
  return m ? m.name : (id || '');
}

export function modelFieldLabel(m) {
  return m.id === CUSTOM_MODEL.id ? m.name : `${m.name} · ${m.groupLabel}`;
}

// One provider rule for the app, the landing demo and the API preview: the
// model's own provider, or auto route when the model has no single provider.
export function providerForModel(id) {
  const m = findModel(id);
  return m && m.provider ? m.provider : 'auto';
}
