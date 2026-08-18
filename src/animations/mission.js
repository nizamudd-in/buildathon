import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Mission section entrance + scroll animation.
 * Entry order: background → giant01 → web elements → heading → lines → CTA
 * Scroll: pinned section with scrubbed parallax.
 */
export function initMissionAnimation(refs, { reducedMotion = false } = {}) {
  const {
    section,
    background,
    giant01,
    webElements,
    heading,
    line1,
    line2,
    cta,
    character,
    particles,
  } = refs;

  const ctx = gsap.context(() => {
    // ---- entrance timeline ----
    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });

    if (reducedMotion) {
      tl.set(
        [background, giant01, heading, line1, line2, cta, character],
        { opacity: 1, scale: 1, y: 0, x: 0 }
      );
      return;
    }

    tl.fromTo(background, { opacity: 0 }, { opacity: 1, duration: 0.8 })
      .fromTo(
        giant01,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 1.2, ease: "expo.out" },
        "-=0.4"
      )
      .fromTo(
        webElements,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.9, stagger: 0.06 },
        "-=0.7"
      )
      .fromTo(
        character,
        { opacity: 0, x: 40, scale: 1.05 },
        { opacity: 1, x: 0, scale: 1, duration: 1.0, ease: "power2.out" },
        "-=0.6"
      )
      .fromTo(heading, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.5")
      .fromTo(
        line1,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" },
        "-=0.3"
      )
      .fromTo(
        line2,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      )
      .fromTo(cta, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2");

    // ---- scroll parallax ----
    const pin = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=100%",
      pin: true,
      pinSpacing: true,
    });

    gsap.to(giant01, {
      scale: 1.12,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=100%",
        scrub: 1.5,
      },
    });

    gsap.to(background, {
      yPercent: 8,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=100%",
        scrub: 2,
      },
    });

    gsap.to(character, {
      y: -40,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=100%",
        scrub: 1,
      },
    });

    gsap.to(particles, {
      y: -20,
      opacity: 0.6,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=100%",
        scrub: 2,
      },
    });

    return () => pin.kill();
  }, section);

  return () => ctx.revert();
}
