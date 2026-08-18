export default function HeroMeta({ yearRef, taglineRef, year, tagline }) {
  return (
    <div className="hero-meta">
      <span ref={yearRef} className="hero-meta__year text-display">
        {year}
      </span>
      <p ref={taglineRef} className="hero-meta__tagline text-body">
        {tagline}
      </p>
    </div>
  );
}
