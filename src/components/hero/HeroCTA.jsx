import { Link } from "react-router-dom";

export default function HeroCTA({ ctaRef, label, to }) {
  return (
    <Link ref={ctaRef} to={to} className="hero-cta">
      <span className="text-technical">{label}</span>
      <span className="hero-cta__arrow" aria-hidden="true">
        →
      </span>
    </Link>
  );
}
