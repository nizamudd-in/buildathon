import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Prizes section entrance animation.
 * Staggers 1st, 2nd, 3rd place panels with cinematic scale and glow.
 */
export function initPrizesAnimation(refs, { reducedMotion = false } = {}) {
  const { section, header, cards, feeCard } = refs;

  const ctx = gsap.context(() => {
    if (reducedMotion) {
      gsap.set([header, cards, feeCard], { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: {
        trigger: section,
        start: "top 75%",
        toggleActions: "play none none none",
      },
    });

    tl.fromTo(header, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo(
        cards,
        { opacity: 0, y: 50, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.15, ease: "back.out(1.2)" },
        "-=0.3"
      )
      .fromTo(
        feeCard,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.2"
      );
  }, section);

  return () => ctx.revert();
}
