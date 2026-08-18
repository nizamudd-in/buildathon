import { event } from "../data/event.js";

/**
 * Builds the UPI deep link with URLSearchParams so the payee/amount/currency
 * are always correctly encoded — pa/am/cu come from the central event config
 * only, never from anything user-editable.
 */
export function buildUpiUri() {
  const params = new URLSearchParams({
    pa: event.paymentUpiId,
    pn: event.name,
    am: String(event.registrationFee),
    cu: event.currency,
  });
  return `upi://pay?${params.toString()}`;
}
