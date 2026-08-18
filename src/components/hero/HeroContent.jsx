import EcellLogo from "../global/EcellLogo";

export default function HeroContent({ eyebrowRef, titleRef, eyebrow, title }) {
  return (
    <div className="hero-content">
      <div ref={eyebrowRef} className="hero-content__badge">
        <EcellLogo size="small" />
        <span className="hero-content__eyebrow text-technical">
          PRESENTS
        </span>
      </div>
      <h1 className="hero-content__title-mask">
        <span ref={titleRef} className="hero-content__title text-display">
          {title} <span className="hero-content__year">2026</span>
        </span>
      </h1>
    </div>
  );
}
