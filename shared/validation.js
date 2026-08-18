// Plain ESM, no Node- or browser-specific APIs — imported directly by both
// the Vite frontend (src/lib/validators.js) and the Express backend
// (server/utils/validators.js) so the two never drift apart.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Indian mobile numbers: optional +91/91/0 prefix, then a 10-digit number starting 6-9.
const INDIAN_PHONE_RE = /^(?:\+?91[-\s]?|0)?([6-9]\d{9})$/;

export function isValidEmail(value) {
  return typeof value === "string" && EMAIL_RE.test(value.trim());
}

export function isValidIndianPhone(value) {
  return typeof value === "string" && INDIAN_PHONE_RE.test(value.trim());
}

export function normalizePhone(value) {
  const match = typeof value === "string" ? value.trim().match(INDIAN_PHONE_RE) : null;
  return match ? match[1] : (value ?? "").trim();
}

/**
 * UTR / UPI transaction reference numbers vary a lot between banks and apps
 * (12-22 digits, sometimes alphanumeric). We only reject the obviously
 * invalid — empty, whitespace-only, or absurdly short/long — rather than
 * enforcing one bank's specific format.
 */
export function isValidUtr(value) {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  return trimmed.length >= 4 && trimmed.length <= 64;
}
