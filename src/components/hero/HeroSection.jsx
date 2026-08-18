import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import HeroBackground from "./HeroBackground";
import HeroCharacter from "./HeroCharacter";
import HeroWeb from "./HeroWeb";
import HeroContent from "./HeroContent";
import HeroMeta from "./HeroMeta";
import HeroCTA from "./HeroCTA";
import { initHeroAnimation } from "../../animations/hero";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { hero } from "../../data/event";
import "./HeroSection.css";

/**
 * `sectionRef` and `backgroundRef` are created by the parent (App) and
 * shared with IntroSequence, which animates them directly as part of the
 * video→Hero cinematic transition before this component's own entrance
 * timeline ever runs. See animations/introSequence.js and animations/hero.js.
 */
export default function HeroSection({
  sectionRef,
  backgroundRef,
  ready,
  onPlaceholderAction,
  onNavReveal,
}) {
  const characterRef = useRef(null);
  const webRootRef = useRef(null);
  const webPrimaryRefs = useRef([]);
  const webNodeRefs = useRef([]);
  const contentRef = useRef(null);
  const eyebrowRef = useRef(null);
  const titleRef = useRef(null);
  const yearRef = useRef(null);
  const taglineRef = useRef(null);
  const ctaRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (!ready) return undefined;
      return initHeroAnimation(
        {
          section: sectionRef.current,
          background: backgroundRef.current,
          character: characterRef.current,
          web: webRootRef.current,
          webPrimary: webPrimaryRefs.current,
          webNodes: webNodeRefs.current,
          content: contentRef.current,
          eyebrow: eyebrowRef.current,
          title: titleRef.current,
          year: yearRef.current,
          tagline: taglineRef.current,
          cta: ctaRef.current,
          onNavReveal,
        },
        { reducedMotion }
      );
    },
    { dependencies: [ready], scope: sectionRef }
  );

  return (
    <section id="hero" className="hero" ref={sectionRef} aria-label="Hero">
      <HeroBackground ref={backgroundRef} />
      <HeroWeb rootRef={webRootRef} primaryRefs={webPrimaryRefs} nodeRefs={webNodeRefs} />
      <HeroCharacter ref={characterRef} />

      <div className="hero__content-wrap">
        {/* Positioning/centering transform lives on the wrap above; GSAP's
            parallax `y` is applied only to this inner element so the two
            transforms never fight over the same inline style. */}
        <div className="hero__content-parallax" ref={contentRef}>
          <HeroContent
            eyebrowRef={eyebrowRef}
            titleRef={titleRef}
            eyebrow={hero.eyebrow}
            title={hero.title}
          />
          <HeroMeta
            yearRef={yearRef}
            taglineRef={taglineRef}
            year={hero.year}
            tagline={hero.tagline}
          />
          <HeroCTA
            ctaRef={ctaRef}
            label={hero.primaryCTA}
            onClick={() => onPlaceholderAction(`${hero.primaryCTA} opens soon`)}
          />
        </div>
      </div>
    </section>
  );
}
