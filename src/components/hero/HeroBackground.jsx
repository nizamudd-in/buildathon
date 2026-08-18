import { forwardRef, useState } from "react";

const HeroBackground = forwardRef(function HeroBackground(_, ref) {
  const [imageOk, setImageOk] = useState(true);

  return (
    <div className="hero-bg" ref={ref}>
      <div className="hero-bg__gradient" aria-hidden="true" />
      {imageOk && (
        <img
          className="hero-bg__image"
          src="/images/hero/hero-background.webp"
          alt=""
          onError={() => setImageOk(false)}
        />
      )}
      <div className="hero-bg__glow" aria-hidden="true" />
      <div className="vignette" aria-hidden="true" />
    </div>
  );
});

export default HeroBackground;
