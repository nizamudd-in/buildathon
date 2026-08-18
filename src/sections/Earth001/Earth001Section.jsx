import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { initEarth001Animation } from "../../animations/earth001";
import { teamRoles } from "../../data/event";
import "./Earth001Section.css";

export default function Earth001Section({ onPlaceholderAction }) {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const headingRef = useRef(null);
  const earthTitleRef = useRef(null);
  const characterRef = useRef(null);
  const cardRefs = useRef([]);
  const lineRefs = useRef([]);
  const hudRefs = useRef([]);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () =>
      initEarth001Animation(
        {
          section: sectionRef.current,
          bgLayer: bgRef.current,
          heading: headingRef.current,
          earthTitle: earthTitleRef.current,
          teamCards: cardRefs.current.filter(Boolean),
          networkLines: lineRefs.current.filter(Boolean),
          hudLabels: hudRefs.current.filter(Boolean),
          character: characterRef.current,
        },
        { reducedMotion }
      ),
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="earth001" className="earth001" ref={sectionRef} aria-label="Earth-001 / Team">
      {/* ---- Cyberpunk environment background ---- */}
      <div className="earth001-bg" ref={bgRef} aria-hidden="true">
        <div className="earth001-bg__grid" />
        <div className="earth001-bg__neon-blue" />
        <div className="earth001-bg__neon-purple" />
        <div className="earth001-bg__glow-crimson" />
        <div className="vignette" />
      </div>

      {/* ---- SVG network overlay ---- */}
      <svg
        className="earth001-network"
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="cyanGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#63c8d6" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#63c8d6" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="purpleGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ab47bc" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ab47bc" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* network connecting lines */}
        {[
          "M250,380 L520,460",
          "M520,460 L800,280",
          "M520,460 L680,620",
          "M800,280 L1150,350",
          "M680,620 L1050,680",
          "M250,380 L400,220",
          "M800,280 L680,620",
        ].map((d, i) => (
          <path
            key={d}
            ref={(el) => (lineRefs.current[i] = el)}
            d={d}
            stroke={i % 2 === 0 ? "#63c8d6" : "#ab47bc"}
            strokeOpacity="0.45"
            strokeWidth="1.5"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        ))}

        {/* node circles */}
        {[
          [250, 380, "cyan"], [520, 460, "cyan"], [800, 280, "purple"],
          [680, 620, "purple"], [1150, 350, "cyan"], [1050, 680, "purple"]
        ].map(([cx, cy, color], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="6"
            fill={color === "cyan" ? "url(#cyanGlow)" : "url(#purpleGlow)"}
          />
        ))}
      </svg>

      {/* ---- Earth-001 Title integrated in background environment ---- */}
      <div className="earth001-title-wrap" ref={earthTitleRef} aria-hidden="true">
        <span className="earth001-title text-display">EARTH-001</span>
      </div>

      {/* ---- Content overlay ---- */}
      <div className="earth001-content">
        {/* Top-left heading */}
        <header className="earth001-header" ref={headingRef}>
          <p className="earth001-label text-technical" aria-hidden="true">
            // 03 — ASSEMBLE YOUR TEAM
          </p>
          <h2 className="earth001-heading text-display">
            NO HERO BUILDS ALONE.
            <br />
            <span>ASSEMBLE YOUR TEAM.</span>
          </h2>
        </header>

        {/* Floating team cards grid */}
        <div className="earth001-team-grid">
          {teamRoles.map((role, index) => (
            <div
              key={role.id}
              className={`earth001-card earth001-card--${role.id}`}
              ref={(el) => (cardRefs.current[index] = el)}
            >
              <div className="earth001-card__header">
                <span className="earth001-card__icon">{role.icon}</span>
                <span className="earth001-card__tag text-technical">{role.label}</span>
              </div>
              <p className="earth001-card__sub text-technical">{role.sublabel}</p>
              <div className="earth001-card__avatar">
                <span className="earth001-card__placeholder-avatar" />
              </div>
              <button
                type="button"
                className="earth001-card__btn text-technical"
                onClick={() => onPlaceholderAction?.(`FIND A ${role.label} TEAMMATE`)}
              >
                + JOIN ROLE
              </button>
            </div>
          ))}
        </div>

        {/* Floating HUD tags */}
        <div className="earth001-hud-tags" aria-hidden="true">
          <span className="hud-tag text-technical" ref={(el) => (hudRefs.current[0] = el)}>
            // SQUAD_CAPACITY: 4 MAX
          </span>
          <span className="hud-tag text-technical" ref={(el) => (hudRefs.current[1] = el)}>
            // CROSS_DOMAIN_BONUS: ACTIVE
          </span>
          <span className="hud-tag text-technical" ref={(el) => (hudRefs.current[2] = el)}>
            // MATCHMAKING: OPEN
          </span>
        </div>
      </div>

      {/* ---- Character ---- */}
      <div className="earth001-character" ref={characterRef} aria-hidden="true">
        <img
          src="/images/spiderman/earth001-dynamic.png"
          alt=""
          className="earth001-character__img"
          loading="lazy"
        />
      </div>
    </section>
  );
}
