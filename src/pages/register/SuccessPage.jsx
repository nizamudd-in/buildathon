import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useGSAP } from "@gsap/react";
import { initSuccessAnimation } from "../../animations/success";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { getRegistration } from "../../lib/api";
import { event } from "../../data/event";
import "./SuccessPage.css";

export default function SuccessPage() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();

  const [registration, setRegistration] = useState(null);
  const [loadState, setLoadState] = useState("loading"); // loading | ready | redirecting

  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);
  const webRef = useRef(null);
  const webPrimaryRefs = useRef([]);
  const glowRef = useRef(null);
  const headingRef = useRef(null);
  const regIdRef = useRef(null);
  const detailsRef = useRef(null);
  const emailLineRef = useRef(null);
  const ctaRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const fetchRegistration = useCallback(async () => {
    if (!id) {
      navigate("/register", { replace: true });
      return;
    }
    try {
      const data = await getRegistration(id);
      // This page only ever shows a confirmed state — anything else means
      // the user landed here before the organizer verified payment, so send
      // them back to the payment page where the real (pending/rejected)
      // status is shown instead of a fabricated success screen.
      if (data.registrationStatus === "confirmed" && data.paymentStatus === "paid") {
        setRegistration(data);
        setLoadState("ready");
      } else {
        setLoadState("redirecting");
        navigate(`/register/payment?id=${id}`, { replace: true });
      }
    } catch {
      navigate("/register", { replace: true });
    }
  }, [id, navigate]);

  useEffect(() => {
    fetchRegistration();
  }, [fetchRegistration]);

  useGSAP(
    () => {
      if (loadState !== "ready") return undefined;
      return initSuccessAnimation(
        {
          section: sectionRef.current,
          background: backgroundRef.current,
          web: webRef.current,
          webPrimary: webPrimaryRefs.current,
          glow: glowRef.current,
          heading: headingRef.current,
          regId: regIdRef.current,
          details: detailsRef.current,
          emailLine: emailLineRef.current,
          cta: ctaRef.current,
        },
        { reducedMotion }
      );
    },
    { scope: sectionRef, dependencies: [loadState, reducedMotion] }
  );

  if (loadState !== "ready" || !registration) {
    return (
      <section className="success-page success-page--loading" aria-busy="true">
        <p className="text-technical">LOADING…</p>
      </section>
    );
  }

  return (
    <section className="success-page" ref={sectionRef}>
      <div className="success-bg" ref={backgroundRef} aria-hidden="true" />
      <div className="success-glow" ref={glowRef} aria-hidden="true" />

      <svg className="success-web" ref={webRef} viewBox="0 0 1200 1200" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="successWebGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff2a32" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff2a32" stopOpacity="0" />
          </radialGradient>
        </defs>
        {[
          "M600,600 L1120,600",
          "M600,600 L854.23,1098.96",
          "M600,600 L137.13,878.12",
          "M600,600 L144.03,292.44",
          "M600,600 L1041.68,355.17",
          "M600,600 L367.61,162.94",
        ].map((d, i) => (
          <path
            key={d}
            ref={(el) => (webPrimaryRefs.current[i] = el)}
            d={d}
            stroke="#d71920"
            strokeOpacity="0.35"
            strokeWidth="1.5"
            pathLength="1"
            strokeDasharray="1"
          />
        ))}
        <circle cx="600" cy="600" r="6" fill="url(#successWebGlow)" />
      </svg>

      <div className="success-content">
        <h1 className="success-heading text-display" ref={headingRef}>
          REGISTRATION CONFIRMED
        </h1>
        <p className="success-brand text-technical">
          {event.name} {event.year}
        </p>

        <div className="success-regid" ref={regIdRef}>
          <span className="text-technical">REGISTRATION ID</span>
          <span className="success-regid__value">{registration.registrationNumber}</span>
        </div>

        <div className="success-details" ref={detailsRef}>
          <div className="reg-summary__row">
            <span className="reg-summary__label text-technical">TEAM</span>
            <span className="reg-summary__value">{registration.teamName}</span>
          </div>
          <div className="reg-summary__row">
            <span className="reg-summary__label text-technical">PAYMENT</span>
            <span className="reg-summary__value success-details__paid">
              ₹{registration.amount} — PAID
            </span>
          </div>
          <div className="reg-summary__row">
            <span className="reg-summary__label text-technical">PAYMENT METHOD</span>
            <span className="reg-summary__value">{registration.paymentMethod}</span>
          </div>
        </div>

        <p className="success-email" ref={emailLineRef}>
          CONFIRMATION EMAIL
          <br />
          Sent to {registration.leaderEmailMasked}
        </p>

        <Link to="/" className="reg-submit-cta success-cta" ref={ctaRef}>
          <span className="text-technical">← BACK TO BUILTATHON</span>
        </Link>
      </div>
    </section>
  );
}
