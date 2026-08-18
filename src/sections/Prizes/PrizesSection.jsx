import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { initPrizesAnimation } from "../../animations/prizes";
import { prizes, event, formatPrize } from "../../data/event";
import "./PrizesSection.css";

export default function PrizesSection({ onPlaceholderAction }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const cardRefs = useRef([]);
  const feeRef = useRef(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () =>
      initPrizesAnimation(
        {
          section: sectionRef.current,
          header: headerRef.current,
          cards: cardRefs.current.filter(Boolean),
          feeCard: feeRef.current,
        },
        { reducedMotion }
      ),
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="prizes" className="prizes" ref={sectionRef} aria-label="Prizes and Pool">
      {/* ---- Background ---- */}
      <div className="prizes-bg" aria-hidden="true">
        <div className="prizes-bg__gradient" />
        <div className="prizes-bg__glow" />
        <div className="vignette" />
      </div>

      {/* ---- Content ---- */}
      <div className="prizes-inner">
        <header className="prizes-header" ref={headerRef}>
          <p className="prizes-label text-technical" aria-hidden="true">
            // 06 — REWARDS & BOUNTIES
          </p>
          <h2 className="prizes-heading text-display">PRIZES</h2>
        </header>

        {/* Reward cards */}
        <div className="prizes-grid">
          {prizes.map((prize, idx) => (
            <div
              key={prize.position}
              className={`prize-card prize-card--rank-${prize.rank}`}
              ref={(el) => (cardRefs.current[idx] = el)}
            >
              <div className="prize-card__badge text-technical">// {prize.position} PLACE</div>
              <div className="prize-card__amount text-display">
                {formatPrize(prize.amount)}
              </div>
              <p className="prize-card__label text-technical">{prize.label}</p>

              {/* HUD corner decorations */}
              <span className="prize-card__hud prize-card__hud--tl" aria-hidden="true" />
              <span className="prize-card__hud prize-card__hud--br" aria-hidden="true" />
            </div>
          ))}
        </div>

        {/* Registration fee notice banner */}
        <div className="prizes-fee-banner" ref={feeRef}>
          <div className="prizes-fee-banner__info">
            <h3 className="prizes-fee-title text-display">REGISTER YOUR TEAM</h3>
            <p className="prizes-fee-amount text-technical">
              REGISTRATION FEE: <span className="highlight">₹{event.registrationFee} / TEAM</span>
            </p>
          </div>
          <button
            type="button"
            className="prizes-cta text-technical"
            onClick={() => onPlaceholderAction?.(`REGISTER TEAM — ₹${event.registrationFee} / TEAM`)}
          >
            CLAIM YOUR SPOT →
          </button>
        </div>
      </div>
    </section>
  );
}
