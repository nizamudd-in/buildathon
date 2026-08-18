import { gsap } from "gsap";

/**
 * VIDEO_FINISHED → TRANSITIONING → HERO (docs: user-supplied intro-video spec, §5).
 *
 * The Hero SECTION's own reveal (opacity/visibility/hit-testing) and the
 * Hero BACKGROUND layer's reveal (opacity + scale-settle) both live here —
 * they finish before hero.js's entrance timeline ever starts, so hero.js
 * never has to re-animate the same properties (see hero.js's comment on why
 * its own timeline starts at `character`, not `background`).
 */
export function playIntroTransition({ video, heroSection, heroBackground }, { onComplete } = {}) {
  let tl;
  const ctx = gsap.context(() => {
    tl = gsap.timeline({
      defaults: { ease: "power3.inOut" },
      onComplete: () => onComplete?.(),
    });

    tl.set(heroSection, { visibility: "visible", pointerEvents: "auto" })
      .to(video, { scale: 1.03, opacity: 0, duration: 1.1 }, 0)
      .fromTo(heroSection, { opacity: 0 }, { opacity: 1, duration: 1.1 }, 0)
      .fromTo(
        heroBackground,
        { opacity: 0, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 1.1 },
        0
      );
  });

  return () => ctx.revert();
}

/**
 * Fallback used when the video errors out or prefers-reduced-motion is set —
 * a short plain crossfade from whatever's currently on screen (loading
 * screen, or nothing) straight to the revealed Hero. No video-specific
 * steps, no long cinematic hold.
 */
export function playFallbackTransition(
  { container, heroSection, heroBackground },
  { onComplete, reducedMotion = false } = {}
) {
  let tl;
  const duration = reducedMotion ? 0.3 : 0.6;
  const ctx = gsap.context(() => {
    tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => onComplete?.(),
    });

    tl.set(heroSection, { visibility: "visible", pointerEvents: "auto" })
      .set(heroBackground, { opacity: 1, scale: 1 })
      .to(container, { opacity: 0, duration }, 0)
      .fromTo(heroSection, { opacity: 0 }, { opacity: 1, duration }, 0);
  });

  return () => ctx.revert();
}

/** Quick, GSAP-owned reveal for the video element once playback actually starts. */
export function revealVideo(videoEl) {
  return gsap.to(videoEl, { opacity: 1, duration: 0.2, ease: "power1.out" });
}
