import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero entrance timeline, played once the video→Hero transition
 * (animations/introSequence.js) has already finished. That transition owns
 * revealing the Hero SECTION and its BACKGROUND layer (opacity + scale) as
 * part of the video crossfade, so this timeline intentionally does NOT
 * re-animate `background` — starting a second opacity tween on an element
 * the transition already settled would just double up on the same
 * property. It starts at `character` instead, then proceeds through
 * web/network → text → CTA → nav, per the requested entrance order.
 */
export function initHeroAnimation(refs, { reducedMotion = false } = {}) {
  const {
    section,
    background,
    character,
    web,
    webPrimary,
    webNodes,
    content,
    eyebrow,
    title,
    year,
    tagline,
    cta,
    onNavReveal,
  } = refs;

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (reducedMotion) {
      // Reduced motion: keep content visibility and basic fades only —
      // no scale/offset/parallax or stroke-draw (docs/03-ANIMATION.md §49).
      tl.to(character, { opacity: 1, duration: 0.4 })
        .to(web, { opacity: 1, duration: 0.4 }, "<")
        .set(webPrimary, { strokeDashoffset: 0 })
        .set(webNodes, { opacity: 1, scale: 1 })
        .to([eyebrow, title, year, tagline, cta], { opacity: 1, y: 0, duration: 0.4 }, "<")
        .set(title, { yPercent: 0 })
        .call(() => onNavReveal?.());
      return;
    }

    tl.fromTo(
      character,
      { opacity: 0, scale: 1.08, x: 30, y: 20 },
      { opacity: 1, scale: 1, x: 0, y: 0, duration: 1.1 }
    )
      .fromTo(web, { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.7")
      .fromTo(
        webPrimary,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.4, stagger: 0.08, ease: "power2.inOut" },
        "-=0.4"
      )
      .fromTo(
        webNodes,
        { opacity: 0, scale: 0.4 },
        { opacity: 1, scale: 1, duration: 0.6, stagger: 0.08, ease: "back.out(2)" },
        "-=0.8"
      )
      .fromTo(eyebrow, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.9")
      .fromTo(
        title,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.9, ease: "expo.out" },
        "-=0.35"
      )
      .fromTo(year, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.55")
      .fromTo(tagline, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.4")
      .fromTo(cta, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
      .call(() => onNavReveal?.(), null, "-=0.1");

    gsap.to(background, {
      yPercent: 6,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1 },
    });
    gsap.to(character, {
      yPercent: 12,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1 },
    });
    gsap.to(web, {
      yPercent: 16,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1 },
    });
    // subtle counter-parallax on the whole text block — a single `y` (px)
    // tween on the wrapper, never the same GSAP property (`yPercent`) the
    // title's own mask-reveal tween owns, so the two can't fight over it.
    gsap.to(content, {
      y: -24,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 1 },
    });
  }, section);

  return () => ctx.revert();
}
