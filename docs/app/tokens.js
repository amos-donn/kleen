// Shared token input rules for the app, the landing demo and the API preview.
// One message per problem, so every screen says the same thing.
export const TOKEN_LIMIT = 1e12;

export const TOKEN_MSG = {
  notNumber: 'Enter token counts as whole numbers.',
  negative: 'Tokens cannot be negative. Enter 0 or more.',
  zero: 'Enter at least one input or output token.',
  tooLarge: 'Token counts cannot be more than 1,000,000,000,000 (10^12).',
};

// Parse one token count. Blank counts as 0. Decimals round to the nearest whole
// number and set rounded, so the caller can show the rounded value.
export function parseTokens(raw) {
  const s = String(raw ?? '').trim();
  if (s === '') return { n: 0, rounded: false, error: null };
  const num = Number(s);
  if (!Number.isFinite(num)) return { n: 0, rounded: false, error: TOKEN_MSG.notNumber };
  if (num < 0) return { n: 0, rounded: false, error: TOKEN_MSG.negative };
  const n = Math.round(num);
  if (n > TOKEN_LIMIT) return { n: 0, rounded: false, error: TOKEN_MSG.tooLarge };
  return { n, rounded: Math.abs(num - n) > 1e-9, error: null };
}

export function roundedNote(label, raw, n) {
  return `Rounded ${String(raw).trim()} to ${Number(n).toLocaleString('en-US')} ${label} tokens.`;
}

export function checkPair(inRaw, outRaw) {
  const a = parseTokens(inRaw);
  const b = parseTokens(outRaw);
  const error = a.error || b.error || (a.n + b.n === 0 ? TOKEN_MSG.zero : null);
  const notes = [];
  if (!error) {
    if (a.rounded) notes.push(roundedNote('input', inRaw, a.n));
    if (b.rounded) notes.push(roundedNote('output', outRaw, b.n));
  }
  return { input: a.n, output: b.n, error, notes };
}
