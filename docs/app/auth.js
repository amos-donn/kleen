// Local-only credential hash for the browser account.
// The password itself is never stored. Only this one-way hash stays in localStorage.
export async function hashPassword(email, password) {
  const text = `kleen:${String(email || '').trim().toLowerCase()}:${String(password || '')}`;
  try {
    if (globalThis.crypto && globalThis.crypto.subtle) {
      const buf = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (e) { /* fall through */ }
  // Fallback for a non-secure context. Weak, local preview only.
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return 'fnv' + (h >>> 0).toString(16).padStart(8, '0');
}
