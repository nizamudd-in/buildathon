import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { event } from "../../data/event";
import "./FinalCTASection.css";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTASection({ onPlaceholderAction }) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const characterRef = useRef(null);

  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion) {
        gsap.set([contentRef.current, characterRef.current], { opacity: 1, y: 0, scale: 1 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        contentRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      ).fromTo(
        characterRef.current,
        { opacity: 0, scale: 1.08, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.5"
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  return (
    <section id="final-cta" className="final-cta" ref={sectionRef} aria-label="Final Registration CTA">
      {/* ---- Background ---- */}
      <div className="final-cta-bg" aria-hidden="true">
        <div className="final-cta-bg__gradient" />
        <div className="final-cta-bg__glow" />
        <div className="vignette" />
      </div>

      {/* ---- Content ---- */}
      <div className="final-cta-inner">
        <div className="final-cta-content" ref={contentRef}>
          <p className="final-cta-label text-technical" aria-hidden="true">
            // ARE YOU READY?
          </p>
          <h2 className="final-cta-heading text-display">
            BUILD THE FUTURE.
            <br />
            JOIN THE BUILTATHON.
          </h2>

          <p className="final-cta-sub text-body">
            48 Hours. Infinite Possibilities. Assembles your team and make your impact.
          </p>

          <div className="final-cta-action-wrap">
            <button
              type="button"
              className="final-cta-btn text-technical"
              onClick={() => onPlaceholderAction?.(`REGISTER TEAM — ₹${event.registrationFee} / TEAM`)}
            >
              REGISTER NOW — ₹{event.registrationFee} / TEAM
              <span className="final-cta-btn__arrow" aria-hidden="true">→</span>
            </button>
          </div>

          <div className="final-cta-meta text-technical" aria-hidden="true">
            <span>E-CELL BIET</span> · <span>BUILTATHON {event.year}</span> · <span>₹{event.registrationFee} PER TEAM</span>
          </div>
        </div>
      </div>

      {/* ---- Spider-Man character (No Way Home pose) ---- */}
      <div className="final-cta-character" ref={characterRef} aria-hidden="true">
        <img
          src="/images/spiderman/finalcta-no-way-home.png"
          alt=""
          className="final-cta-character__img"
          loading="lazy"
        />
      </div>
    </section>
  );
}
