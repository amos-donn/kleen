// Shared rule for the Kleen Chat sample workload. The build uses it for the
// static preview line and the browser uses it for scripted replies.
export const CHAT_SAMPLE_MODEL = 'gpt-6.3-astra';
export const CHAT_SAMPLE_TEXT = 'Draft a launch note for the dashboard.';
export const CHAT_DEFAULT_EFFORT = 'medium';
export const CHAT_EFFORT_TURNS = { low: 280, medium: 420, high: 700 };
const CHAT_MAX_INPUT_TOKENS = 4000;

export function chatInputTokens(text, ctxSize = 0) {
  const words = String(text || '').split(/\s+/).filter(Boolean).length;
  return Math.min(CHAT_MAX_INPUT_TOKENS, Math.max(1, Math.round(words * 1.33) + ctxSize * 40));
}

export function chatOutputTokens(effort = CHAT_DEFAULT_EFFORT) {
  return CHAT_EFFORT_TURNS[effort] || CHAT_EFFORT_TURNS[CHAT_DEFAULT_EFFORT];
}
