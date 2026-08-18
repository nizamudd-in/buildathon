import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { initTimelineAnimation } from "../../animations/timeline";
import { timeline } from "../../data/event";
import JudgesSection from "../Judges/JudgesSection";
import "./TimelineSection.css";

export default function TimelineSection({ onPlaceholderAction }) {
  const sectionRef = useRef(null);
  const linePathRef = useRef(null);
  const nodeRefs = useRef([]);
  const stageCardRefs = useRef([]);
  const characterRef = useRef(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () =>
      initTimelineAnimation(
        {
          section: sectionRef.current,
          linePath: linePathRef.current,
          nodes: nodeRefs.current.filter(Boolean),
          stageCards: stageCardRefs.current.filter(Boolean),
        },
        { reducedMotion }
      ),
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="timeline" className="timeline" ref={sectionRef} aria-label="Timeline and Judges">
      {/* ---- Background ---- */}
      <div className="timeline-bg" aria-hidden="true">
        <div className="timeline-bg__gradient" />
        <div className="vignette" />

        {/* Decorative Code Snippets */}
        <pre className="timeline-code timeline-code--left text-technical">
{`const mission = {
  status: "ACTIVE",
  phase: "04_TIMELINE",
  event: "BUILTATHON_2026",
  org: "E-CELL_BIET"
};`}
        </pre>
        <pre className="timeline-code timeline-code--right text-technical">
{`function executeSequence() {
  await registration();
  await buildPhase(48);
  await pitchJudges();
}`}
        </pre>
      </div>

      {/* ---- Content ---- */}
      <div className="timeline-inner">
        <header className="timeline-header">
          <p className="timeline-label text-technical" aria-hidden="true">
            // 04 — MISSION TIMELINE
          </p>
          <h2 className="timeline-heading text-display">TIMELINE</h2>
        </header>

        {/* ---- Vertical Timeline ---- */}
        <div className="timeline-tree">
          {/* SVG line overlay */}
          <svg className="timeline-line-svg" viewBox="0 0 4 300" preserveAspectRatio="none" aria-hidden="true">
            <line
              ref={linePathRef}
              x1="2"
              y1="0"
              x2="2"
              y2="300"
              stroke="#d71920"
              strokeWidth="4"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset="1"
            />
          </svg>

          {/* Stages list */}
          <div className="timeline-stages">
            {timeline.map((stage, idx) => (
              <div
                key={stage.id}
                className={`timeline-stage timeline-stage--${stage.status}`}
                ref={(el) => (stageCardRefs.current[idx] = el)}
              >
                <div
                  className="timeline-node"
                  ref={(el) => (nodeRefs.current[idx] = el)}
                  aria-hidden="true"
                >
                  <span className="timeline-node__inner" />
                </div>
                <div className="timeline-stage__info">
                  <h3 className="timeline-stage__title text-display">{stage.label}</h3>
                  <p className="timeline-stage__sub text-technical">{stage.sublabel}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ---- Judge Selection Carousel Subsection ---- */}
        <JudgesSection onPlaceholderAction={onPlaceholderAction} />
      </div>

      {/* ---- Secondary Spider-Man character (Peter Parker) ---- */}
      <div className="timeline-character" ref={characterRef} aria-hidden="true">
        <img
          src="/images/spiderman/timeline-peter.png"
          alt=""
          className="timeline-character__img"
          loading="lazy"
        />
      </div>
    </section>
  );
}
