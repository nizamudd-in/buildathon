import { useState } from "react";
import { isValidUtr } from "../../../lib/validators";

export default function UtrForm({ formRef, onSubmit, submitting, error }) {
  const [utr, setUtr] = useState("");
  const [localError, setLocalError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (submitting) return;
    const trimmed = utr.trim();
    if (!isValidUtr(trimmed)) {
      setLocalError("Enter the UTR / transaction ID from your payment.");
      return;
    }
    setLocalError("");
    onSubmit(trimmed);
  }

  return (
    <div className="utr-form" ref={formRef}>
      <p className="utr-form__heading text-technical">ALREADY PAID?</p>
      <form onSubmit={handleSubmit} noValidate>
        <label className="reg-field">
          <span className="reg-field__label text-technical">ENTER UTR / TRANSACTION ID</span>
          <input
            className="reg-field__input"
            type="text"
            value={utr}
            onChange={(e) => setUtr(e.target.value)}
            placeholder="e.g. 405612345678"
            autoComplete="off"
            aria-invalid={!!(localError || error)}
          />
        </label>
        {(localError || error) && (
          <p className="reg-field__error" role="alert">
            {localError || error}
          </p>
        )}
        <button type="submit" className="reg-submit-cta" disabled={submitting}>
          <span className="text-technical">
            {submitting ? "SUBMITTING…" : "SUBMIT PAYMENT DETAILS →"}
          </span>
        </button>
      </form>
    </div>
  );
}
