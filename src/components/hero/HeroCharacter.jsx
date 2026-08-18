import { forwardRef, useState } from "react";

/**
 * Renders the approved Spider-Man character artwork from
 * public/images/hero/hero-character.webp. No approved asset has been
 * supplied yet, so this falls back to a clearly-marked placeholder that
 * reserves the correct composition space rather than inventing artwork.
 */
const HeroCharacter = forwardRef(function HeroCharacter(_, ref) {
  const [imageOk, setImageOk] = useState(true);

  return (
    <div className="hero-character" ref={ref}>
      {imageOk ? (
        <img
          className="hero-character__image"
          src="/images/spiderman/hero-upside-down.png"
          alt="BUILTATHON hero character artwork"
          onError={() => setImageOk(false)}
        />
      ) : (
        <div
          className="hero-character__placeholder"
          role="img"
          aria-label="Hero character artwork placeholder — asset not yet supplied"
        >
          <span className="text-technical">HERO CHARACTER</span>
          <span className="text-technical hero-character__placeholder-sub">
            ASSET REQUIRED — /images/hero/hero-character.webp
          </span>
        </div>
      )}
    </div>
  );
});

export default HeroCharacter;
