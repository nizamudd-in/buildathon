import { useState, useRef, useEffect, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import { initJudgesAnimation } from "../../animations/judges";
import { judges as judgeData } from "../../data/event";
import "./JudgesSection.css";

// Elegant "ANNOUNCING SOON" judge card placeholders (requirement #11)
const defaultJudgePlaceholders = [
  { id: "j1", name: "ANNOUNCING SOON", role: "AI & ML Industry Expert", track: "MIND TRACK" },
  { id: "j2", name: "ANNOUNCING SOON", role: "Venture Capital Partner", track: "FINTECH TRACK" },
  { id: "j3", name: "ANNOUNCING SOON", role: "Principal Tech Architect", track: "SOFTWARE TRACK" },
  { id: "j4", name: "ANNOUNCING SOON", role: "E-CELL BIET Advisor / Founder", track: "OPEN INNOVATION" },
];

export default function JudgesSection({ onPlaceholderAction }) {
  const displayJudges = judgeData.length > 0 ? judgeData : defaultJudgePlaceholders;
  const [activeIndex, setActiveIndex] = useState(0);

  const trackRef = useRef(null);
  const cardRefs = useRef([]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : displayJudges.length - 1));
  }, [displayJudges.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev < displayJudges.length - 1 ? prev + 1 : 0));
  }, [displayJudges.length]);

  // Keyboard navigation support: ArrowLeft / ArrowRight
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  useGSAP(() => {
    initJudgesAnimation({
      carouselTrack: trackRef.current,
      cards: cardRefs.current.filter(Boolean),
      activeIndex,
    });
  }, { dependencies: [activeIndex] });

  return (
    <section id="judges" className="judges-container">
      <div className="judges-top">
        <header className="judges-header">
          <p className="judges-label text-technical" aria-hidden="true">
            // 05 — JUDGE SELECTION
          </p>
          <h3 className="judges-title text-display">JUDGE SELECTION</h3>
        </header>
        <div className="judges-controls">
          <button
            type="button"
            className="judges-arrow-btn"
            onClick={handlePrev}
            aria-label="Previous Judge"
          >
            ←
          </button>
          <button
            type="button"
            className="judges-arrow-btn"
            onClick={handleNext}
            aria-label="Next Judge"
          >
            →
          </button>
        </div>
      </div>

      <div className="judges-carousel" ref={trackRef}>
        <div className="judges-track">
          {displayJudges.map((judge, idx) => (
            <div
              key={judge.id}
              className={`judge-card ${idx === activeIndex ? "judge-card--active" : ""}`}
              ref={(el) => (cardRefs.current[idx] = el)}
              onClick={() => setActiveIndex(idx)}
            >
              <div className="judge-card__portrait">
                <div className="judge-card__avatar-placeholder">
                  <span className="judge-card__icon text-technical">✦</span>
                </div>
                <div className="judge-card__overlay" />
              </div>
              <div className="judge-card__info">
                <h4 className="judge-card__name text-display">{judge.name}</h4>
                <p className="judge-card__role text-technical">{judge.role}</p>
                <span className="judge-card__track text-technical">{judge.track}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
