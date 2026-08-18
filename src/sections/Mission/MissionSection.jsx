import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { initMissionAnimation } from "../../animations/mission";
import "./MissionSection.css";

export default function MissionSection({ onPlaceholderAction }) {
  const sectionRef = useRef(null);
  const backgroundRef = useRef(null);
  const giant01Ref = useRef(null);
  const webEl1Ref = useRef(null);
  const webEl2Ref = useRef(null);
  const headingRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const ctaRef = useRef(null);
  const characterRef = useRef(null);
  const particlesRef = useRef(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () =>
      initMissionAnimation(
        {
          section: sectionRef.current,
          background: backgroundRef.current,
          giant01: giant01Ref.current,
          webElements: [webEl1Ref.current, webEl2Ref.current].filter(Boolean),
          heading: headingRef.current,
          line1: line1Ref.current,
          line2: line2Ref.current,
          cta: ctaRef.current,
          character: characterRef.current,
          particles: particlesRef.current,
        },
        { reducedMotion }
      ),
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="mission" className="mission" ref={sectionRef} aria-label="The Mission">
      {/* ---- background ---- */}
      <div className="mission-bg" ref={backgroundRef} aria-hidden="true">
        <div className="mission-bg__gradient" />
        <div className="mission-bg__glow mission-bg__glow--left" />
        <div className="mission-bg__glow mission-bg__glow--center" />
        <div className="vignette" />
      </div>

      {/* ---- particles ---- */}
      <div className="mission-particles" ref={particlesRef} aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span
            key={i}
            className="mission-particle"
            style={{
              left: `${(i * 37 + 11) % 100}%`,
              top: `${(i * 53 + 7) % 100}%`,
              animationDelay: `${(i * 0.4) % 3}s`,
            }}
          />
        ))}
      </div>

      {/* ---- HUD web lines ---- */}
      <svg
        className="mission-web"
        ref={webEl1Ref}
        viewBox="0 0 1200 800"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="mwGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d71920" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#d71920" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* outer rings */}
        <path
          d="M600,400 L1100,400 M600,400 L950,680 M600,400 L300,700 M600,400 L100,400 M600,400 L260,130 M600,400 L900,120"
          stroke="#d71920"
          strokeOpacity="0.15"
          strokeWidth="1"
        />
        <path
          d="M600,400 L1050,400 M600,400 L880,640 M600,400 L350,650 M600,400 L150,400"
          stroke="#d71920"
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />
        {/* ring */}
        <ellipse cx="600" cy="400" rx="350" ry="250" stroke="#d71920" strokeOpacity="0.12" strokeWidth="1" />
        <ellipse cx="600" cy="400" rx="220" ry="155" stroke="#d71920" strokeOpacity="0.18" strokeWidth="1" />
        {/* nodes */}
        <circle cx="600" cy="400" r="5" fill="#d71920" fillOpacity="0.7" />
        <circle cx="950" cy="400" r="4" fill="url(#mwGlow)" />
        <circle cx="880" cy="640" r="3" fill="url(#mwGlow)" />
        <circle cx="350" cy="650" r="3" fill="url(#mwGlow)" />
        {/* HUD tick marks */}
        <line x1="1080" y1="390" x2="1080" y2="410" stroke="#d71920" strokeOpacity="0.4" strokeWidth="1" />
        <line x1="120" y1="390" x2="120" y2="410" stroke="#d71920" strokeOpacity="0.4" strokeWidth="1" />
      </svg>

      {/* ---- HUD corner lines ---- */}
      <svg
        className="mission-hud"
        ref={webEl2Ref}
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
      >
        {/* top-left corner */}
        <path d="M20,20 L80,20 M20,20 L20,80" stroke="#d71920" strokeOpacity="0.5" strokeWidth="1.5" />
        {/* top-right corner */}
        <path d="M1420,20 L1360,20 M1420,20 L1420,80" stroke="#d71920" strokeOpacity="0.5" strokeWidth="1.5" />
        {/* bottom-left corner */}
        <path d="M20,880 L80,880 M20,880 L20,820" stroke="#d71920" strokeOpacity="0.5" strokeWidth="1.5" />
        {/* bottom-right corner */}
        <path d="M1420,880 L1360,880 M1420,880 L1420,820" stroke="#d71920" strokeOpacity="0.5" strokeWidth="1.5" />
        {/* side HUD marks */}
        <line x1="14" y1="440" x2="26" y2="440" stroke="#d71920" strokeOpacity="0.4" strokeWidth="1" />
        <line x1="14" y1="460" x2="22" y2="460" stroke="#d71920" strokeOpacity="0.3" strokeWidth="1" />
        <line x1="1414" y1="440" x2="1426" y2="440" stroke="#d71920" strokeOpacity="0.4" strokeWidth="1" />
        <line x1="1418" y1="460" x2="1426" y2="460" stroke="#d71920" strokeOpacity="0.3" strokeWidth="1" />
        {/* diamond accent */}
        <path d="M1400,850 L1410,860 L1420,850 L1410,840 Z" fill="#d71920" fillOpacity="0.5" />
      </svg>

      {/* ---- giant 01 ---- */}
      <div className="mission-giant01" ref={giant01Ref} aria-hidden="true">
        <span className="mission-giant01__text">01</span>
      </div>

      {/* ---- Spider-Man character (Mission) ---- */}
      <div className="mission-character" ref={characterRef} aria-hidden="true">
        <img
          src="/images/spiderman/mission-spider-emblem.png"
          alt=""
          className="mission-character__img"
          loading="lazy"
        />
      </div>

      {/* ---- main content ---- */}
      <div className="mission-content">
        {/* section label */}
        <p className="mission-label text-technical" aria-hidden="true">
          // 01 — THE MISSION
        </p>

        {/* heading */}
        <h2 className="mission-heading text-display" ref={headingRef}>
          THE MISSION
        </h2>

        {/* two statement lines */}
        <div className="mission-statements">
          <p className="mission-line mission-line--left text-display" ref={line1Ref}>
            You saw the problem.
          </p>
          <p className="mission-line mission-line--right text-display" ref={line2Ref}>
            Now build the solution.
          </p>
        </div>

        {/* CTA */}
        <div className="mission-cta-wrap" ref={ctaRef}>
          <button
            type="button"
            className="mission-cta text-technical"
            onClick={() => onPlaceholderAction?.("ACCEPT MISSION — registration opens soon")}
          >
            ACCEPT MISSION
            <span className="mission-cta__arrow" aria-hidden="true">→</span>
          </button>

          {/* tiny mission metadata */}
          <span className="mission-cta-meta text-technical" aria-hidden="true">
            E-CELL BIET · BUILTATHON 2026
          </span>
        </div>
      </div>
    </section>
  );
}
