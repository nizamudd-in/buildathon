import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { initPowersAnimation } from "../../animations/powers";
import { tracks } from "../../data/event";
import "./PowersSection.css";

/** Single track card */
function TrackCard({ track, cardRef }) {
  return (
    <article className="track-card" ref={cardRef} tabIndex={0}>
      <div className="track-card__inner">
        {/* top accent line */}
        <div className="track-card__accent" style={{ "--accent": track.accent }} />

        {/* icon area */}
        <div className="track-card__icon-wrap">
          <span className="track-card__icon" role="img" aria-label={track.title}>
            {track.icon}
          </span>
        </div>

        {/* metadata */}
        <div className="track-card__meta">
          <h3 className="track-card__title text-display">{track.title}</h3>
          <p className="track-card__category text-technical">({track.category})</p>
        </div>

        {/* description */}
        <p className="track-card__desc text-body">{track.description}</p>

        {/* CTA */}
        <button type="button" className="track-card__read text-technical">
          READ MORE
        </button>

        {/* corner decoration */}
        <span className="track-card__corner track-card__corner--tl" aria-hidden="true" />
        <span className="track-card__corner track-card__corner--br" aria-hidden="true" />
      </div>
    </article>
  );
}

export default function PowersSection({ onPlaceholderAction }) {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const characterRef = useRef(null);
  const cardRefs = useRef([]);
  const networkRef = useRef(null);
  const lineRefs = useRef([]);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () =>
      initPowersAnimation(
        {
          section: sectionRef.current,
          networkLines: lineRefs.current.filter(Boolean),
          header: headerRef.current,
          cards: cardRefs.current.filter(Boolean),
          character: characterRef.current,
        },
        { reducedMotion }
      ),
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="powers" className="powers" ref={sectionRef} aria-label="What's Your Power?">
      {/* ---- background ---- */}
      <div className="powers-bg" aria-hidden="true">
        <div className="powers-bg__base" />
        <div className="powers-bg__glow" />
        <div className="vignette" />
      </div>

      {/* ---- SVG network ---- */}
      <svg
        className="powers-network"
        ref={networkRef}
        viewBox="0 0 1440 900"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        {/* background network lines — draw animated */}
        {[
          "M720,450 L1400,80",
          "M720,450 L1400,820",
          "M720,450 L40,80",
          "M720,450 L40,820",
          "M720,450 L720,20",
          "M720,450 L720,880",
          "M720,450 L1200,450",
          "M720,450 L240,450",
          "M720,450 L1100,200",
          "M720,450 L340,700",
        ].map((d, i) => (
          <path
            key={d}
            ref={(el) => (lineRefs.current[i] = el)}
            d={d}
            stroke="#d71920"
            strokeOpacity="0.12"
            strokeWidth="1"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset="1"
          />
        ))}
        {/* nodes */}
        {[
          [720, 450], [1400, 80], [1400, 820], [40, 80], [40, 820],
          [1200, 450], [240, 450], [1100, 200],
        ].map(([cx, cy]) => (
          <circle
            key={`${cx}-${cy}`}
            cx={cx}
            cy={cy}
            r={cx === 720 && cy === 450 ? 5 : 3}
            fill="#d71920"
            fillOpacity={cx === 720 && cy === 450 ? 0.7 : 0.35}
          />
        ))}
        {/* subtle grid */}
        <line x1="0" y1="450" x2="1440" y2="450" stroke="#333" strokeOpacity="0.15" strokeWidth="0.5" />
        <line x1="720" y1="0" x2="720" y2="900" stroke="#333" strokeOpacity="0.15" strokeWidth="0.5" />
      </svg>

      {/* ---- section content ---- */}
      <div className="powers-inner">
        {/* header */}
        <header className="powers-header" ref={headerRef}>
          <p className="powers-label text-technical" aria-hidden="true">
            // 02 — WHAT&apos;S YOUR POWER?
          </p>
          <h2 className="powers-heading text-display">WHAT&apos;S YOUR POWER?</h2>
        </header>

        {/* track grid */}
        <div className="powers-grid" role="list">
          {tracks.map((track, i) => (
            <TrackCard
              key={track.id}
              track={track}
              cardRef={(el) => (cardRefs.current[i] = el)}
            />
          ))}
        </div>
      </div>

      {/* ---- Spider-Man foreground character ---- */}
      <div className="powers-character" ref={characterRef} aria-hidden="true">
        <img
          src="/images/spiderman/powers-swinging.png"
          alt=""
          className="powers-character__img"
          loading="lazy"
        />
      </div>
    </section>
  );
}
