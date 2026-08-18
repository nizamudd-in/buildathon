import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import RegistrationForm from "./components/RegistrationForm";
import RegistrationSummary from "./components/RegistrationSummary";
import { initRegisterAnimation } from "../../animations/register";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { createRegistration, ApiError } from "../../lib/api";
import EcellLogo from "../../components/global/EcellLogo";
import { event } from "../../data/event";
import "./RegisterPage.css";

export default function RegisterPage() {
  const [step, setStep] = useState("form"); // "form" | "summary"
  const [registration, setRegistration] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [proceeding, setProceeding] = useState(false);
  const [formError, setFormError] = useState("");

  const navigate = useNavigate();
  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);
  const characterRef = useRef(null);
  const webRef = useRef(null);
  const panelRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () =>
      initRegisterAnimation(
        {
          section: sectionRef.current,
          background: backgroundRef.current,
          character: characterRef.current,
          web: webRef.current,
          panel: panelRef.current,
        },
        { reducedMotion }
      ),
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  async function handleFormSubmit(payload) {
    if (submitting) return; // guard against double-submit
    setSubmitting(true);
    setFormError("");
    try {
      const created = await createRegistration(payload);
      setRegistration(created);
      setStep("summary");
    } catch (err) {
      setFormError(
        err instanceof ApiError ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleProceedToPayment() {
    if (!registration || proceeding) return;
    setProceeding(true);
    navigate(`/register/payment?id=${registration.id}`);
  }

  return (
    <section className="register-page" ref={sectionRef} aria-label="Team registration">
      <div className="register-bg" ref={backgroundRef} aria-hidden="true">
        <div className="register-bg__gradient" />
        <div className="vignette" />
      </div>

      <svg
        className="register-web"
        ref={webRef}
        viewBox="0 0 1200 800"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="regWebGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d71920" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#d71920" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M1000,120 L1100,120 M1000,120 L1150,260 M1000,120 L980,280 M1000,120 L850,180"
          stroke="#d71920"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <ellipse cx="1000" cy="120" rx="180" ry="130" stroke="#d71920" strokeOpacity="0.15" strokeWidth="1" />
        <circle cx="1000" cy="120" r="4" fill="url(#regWebGlow)" />
        <circle cx="1150" cy="260" r="3" fill="url(#regWebGlow)" />
      </svg>

      <div className="register-character" ref={characterRef} aria-hidden="true">
        <img
          src="/images/spiderman/powers-swinging.png"
          alt=""
          className="register-character__img"
          loading="eager"
        />
      </div>

      <div className="register-content">
        <header className="register-header">
          <Link to="/" className="register-header__brand-link">
            <EcellLogo size="medium" />
          </Link>
          <p className="register-header__eyebrow text-technical">{event.organization} PRESENTS</p>
          <h1 className="register-header__title text-display">ASSEMBLE YOUR TEAM</h1>
          <p className="register-header__subheading">
            Register your team for {event.name} {event.year}.
          </p>
        </header>

        <div className="register-panel" ref={panelRef}>
          <div className="reg-fee-badge">
            <span className="reg-fee-badge__label text-technical">REGISTRATION FEE</span>
            <span className="reg-fee-badge__amount">
              ₹{event.registrationFee} <span className="reg-fee-badge__unit">/ TEAM</span>
            </span>
          </div>

          {formError && <p className="register-form-error" role="alert">{formError}</p>}

          <div style={{ display: step === "form" ? "block" : "none" }}>
            <RegistrationForm onSubmit={handleFormSubmit} submitting={submitting} />
          </div>

          {step === "summary" && registration && (
            <RegistrationSummary
              registration={registration}
              onProceed={handleProceedToPayment}
              onBack={() => setStep("form")}
              proceeding={proceeding}
            />
          )}
        </div>
      </div>
    </section>
  );
}
