import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import QrPanel from "./components/QrPanel";
import UtrForm from "./components/UtrForm";
import { initPaymentAnimation } from "../../animations/payment";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { getRegistration, submitPaymentDetails, ApiError } from "../../lib/api";
import { buildUpiUri } from "../../lib/upi";
import { event } from "../../data/event";
import "./PaymentPage.css";

const POLL_INTERVAL_MS = 8000;

export default function PaymentPage() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();

  const [registration, setRegistration] = useState(null);
  const [loadState, setLoadState] = useState("loading"); // loading | ready | not-found
  const [copied, setCopied] = useState(false);
  const [utrSubmitting, setUtrSubmitting] = useState(false);
  const [utrError, setUtrError] = useState("");

  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);
  const panelRef = useRef(null);
  const qrRef = useRef(null);
  const upiIdRef = useRef(null);
  const payCtaRef = useRef(null);
  const utrFormRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const fetchRegistration = useCallback(async () => {
    if (!id) {
      setLoadState("not-found");
      return;
    }
    try {
      const data = await getRegistration(id);
      setRegistration(data);
      setLoadState("ready");
    } catch {
      setLoadState("not-found");
    }
  }, [id]);

  useEffect(() => {
    fetchRegistration();
  }, [fetchRegistration]);

  // No id, or the registration doesn't exist — nothing to pay for here.
  useEffect(() => {
    if (loadState === "not-found") navigate("/register", { replace: true });
  }, [loadState, navigate]);

  // Already confirmed — this page has nothing left to do, send them to success.
  useEffect(() => {
    if (
      registration?.registrationStatus === "confirmed" &&
      registration?.paymentStatus === "paid"
    ) {
      navigate(`/register/success?id=${registration.id}`, { replace: true });
    }
  }, [registration, navigate]);

  // Poll while a UTR has been submitted and we're waiting on the organizer,
  // so an already-open tab picks up the verification without a manual refresh.
  useEffect(() => {
    const awaitingVerification = registration?.utr && registration?.paymentStatus === "pending_verification";
    if (!awaitingVerification) return undefined;
    const interval = setInterval(fetchRegistration, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [registration, fetchRegistration]);

  useGSAP(
    () => {
      if (loadState !== "ready") return undefined;
      return initPaymentAnimation(
        {
          section: sectionRef.current,
          background: backgroundRef.current,
          panel: panelRef.current,
          qr: qrRef.current,
          upiId: upiIdRef.current,
          payCta: payCtaRef.current,
          utrForm: utrFormRef.current,
        },
        { reducedMotion }
      );
    },
    { scope: sectionRef, dependencies: [loadState, reducedMotion] }
  );

  async function handleCopyUpiId() {
    try {
      await navigator.clipboard.writeText(event.paymentUpiId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable — the UPI ID is already shown as selectable text
    }
  }

  async function handleUtrSubmit(utr) {
    setUtrSubmitting(true);
    setUtrError("");
    try {
      const updated = await submitPaymentDetails(id, utr);
      setRegistration(updated);
    } catch (err) {
      setUtrError(err instanceof ApiError ? err.message : "Could not submit payment details.");
    } finally {
      setUtrSubmitting(false);
    }
  }

  if (loadState !== "ready" || !registration) {
    return (
      <section className="payment-page payment-page--loading" aria-busy="true">
        <p className="text-technical">LOADING…</p>
      </section>
    );
  }

  const awaitingVerification =
    registration.utr && registration.paymentStatus === "pending_verification";
  const rejected = registration.paymentStatus === "rejected";

  return (
    <section className="payment-page" ref={sectionRef}>
      <div className="register-bg" ref={backgroundRef} aria-hidden="true">
        <div className="register-bg__gradient" />
        <div className="vignette" />
      </div>

      <div className="register-content">
        <header className="register-header">
          <Link to="/" className="register-header__brand text-display">
            {event.name}
          </Link>
          <h1 className="register-header__title text-display" style={{ fontSize: "clamp(28px, 4.4vw, 52px)" }}>
            COMPLETE YOUR REGISTRATION
          </h1>
          <p className="register-header__subheading">
            Pay ₹{event.registrationFee} to confirm your team registration.
          </p>
        </header>

        <div className="register-panel payment-panel" ref={panelRef}>
          {rejected ? (
            <div className="payment-rejected">
              <p className="payment-rejected__title text-display">
                PAYMENT COULD NOT BE VERIFIED
              </p>
              <p className="payment-rejected__body">Please contact the organizers.</p>
            </div>
          ) : awaitingVerification ? (
            <div className="payment-pending">
              <p className="payment-pending__title text-display">
                PAYMENT VERIFICATION PENDING
              </p>
              <p className="payment-pending__body">
                Your payment details have been submitted.
              </p>

              <div className="reg-summary__row">
                <span className="reg-summary__label text-technical">TEAM</span>
                <span className="reg-summary__value">{registration.teamName}</span>
              </div>
              <div className="reg-summary__row">
                <span className="reg-summary__label text-technical">AMOUNT</span>
                <span className="reg-summary__value">₹{registration.amount}</span>
              </div>
              <div className="reg-summary__row">
                <span className="reg-summary__label text-technical">UTR</span>
                <span className="reg-summary__value">{registration.utr}</span>
              </div>
              <div className="reg-summary__row">
                <span className="reg-summary__label text-technical">STATUS</span>
                <span className="payment-pending__status text-technical">
                  PENDING VERIFICATION
                </span>
              </div>
            </div>
          ) : (
            <>
              <div className="reg-fee-badge">
                <span className="reg-fee-badge__label text-technical">REGISTRATION FEE</span>
                <span className="reg-fee-badge__amount">₹{event.registrationFee}</span>
              </div>

              <div className="payment-upi-id" ref={upiIdRef}>
                <span className="reg-field__label text-technical">UPI ID</span>
                <div className="payment-upi-id__row">
                  <code className="payment-upi-id__value">{event.paymentUpiId}</code>
                  <button type="button" className="payment-copy-btn text-technical" onClick={handleCopyUpiId}>
                    {copied ? "COPIED ✓" : "COPY UPI ID"}
                  </button>
                </div>
              </div>

              <QrPanel qrRef={qrRef} />

              <a
                className="reg-submit-cta payment-upi-cta"
                ref={payCtaRef}
                href={buildUpiUri()}
              >
                <span className="text-technical">PAY ₹{event.registrationFee} VIA UPI</span>
              </a>

              <UtrForm
                formRef={utrFormRef}
                onSubmit={handleUtrSubmit}
                submitting={utrSubmitting}
                error={utrError}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
}
