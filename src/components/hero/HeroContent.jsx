export default function HeroContent({ eyebrowRef, titleRef, eyebrow, title }) {
  return (
    <div className="hero-content">
      <p ref={eyebrowRef} className="hero-content__eyebrow text-technical">
        {eyebrow}
      </p>
      <h1 className="hero-content__title-mask">
        <span ref={titleRef} className="hero-content__title text-display">
          {title}
        </span>
      </h1>
    </div>
  );
}
