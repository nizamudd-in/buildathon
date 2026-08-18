import { Link } from "react-router-dom";

export default function HeroCTA({ ctaRef, primaryLabel = "REGISTER YOUR TEAM", secondaryLabel = "EXPLORE THE MISSION" }) {
  return (
    <div ref={ctaRef} className="hero-cta-group">
      <Link to="/register" className="hero-cta hero-cta--primary">
        <span className="text-technical">{primaryLabel}</span>
        <span className="hero-cta__arrow" aria-hidden="true">
          →
        </span>
      </Link>
      <a href="#mission" className="hero-cta hero-cta--secondary text-technical">
        {secondaryLabel}
      </a>
    </div>
  );
}
