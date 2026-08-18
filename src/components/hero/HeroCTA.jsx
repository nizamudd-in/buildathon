export default function HeroCTA({ ctaRef, label, onClick }) {
  return (
    <button ref={ctaRef} type="button" className="hero-cta" onClick={onClick}>
      <span className="text-technical">{label}</span>
      <span className="hero-cta__arrow" aria-hidden="true">
        →
      </span>
    </button>
  );
}
