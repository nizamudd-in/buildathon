import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Powers / Tracks section animation.
 * Network draws → header → cards stagger in.
 */
export function initPowersAnimation(refs, { reducedMotion = false } = {}) {
  const { section, networkLines, header, cards, character } = refs;

  const ctx = gsap.context(() => {
    if (reducedMotion) {
      gsap.set([header, cards, character], { opacity: 1, y: 0, x: 0 });
      if (networkLines?.length) {
        networkLines.forEach((el) => el && gsap.set(el, { strokeDashoffset: 0 }));
      }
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

    // draw network lines
    if (networkLines?.length) {
      tl.fromTo(
        networkLines,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.2, stagger: 0.1, ease: "power2.inOut" }
      );
    }

    // header reveals
    tl.fromTo(header, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.7")

    // cards stagger in with slight upward movement
    .fromTo(
      cards,
      { opacity: 0, y: 40, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: { amount: 0.5, from: "start" } },
      "-=0.4"
    )

    // character slides in from edge
    .fromTo(
      character,
      { opacity: 0, x: 60 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" },
      "-=0.6"
    );
  }, section);

  return () => ctx.revert();
}
