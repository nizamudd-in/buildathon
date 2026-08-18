import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Timeline animation:
 * Central path draws, stage nodes activate on scroll.
 */
export function initTimelineAnimation(refs, { reducedMotion = false } = {}) {
  const { section, linePath, nodes, stageCards } = refs;

  const ctx = gsap.context(() => {
    if (reducedMotion) {
      if (linePath) gsap.set(linePath, { strokeDashoffset: 0 });
      if (nodes?.length) nodes.forEach((n) => n && gsap.set(n, { opacity: 1, scale: 1 }));
      if (stageCards?.length) stageCards.forEach((c) => c && gsap.set(c, { opacity: 1, y: 0 }));
      return;
    }

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        end: "bottom 80%",
        scrub: 0.8,
      },
    });

    // Draw central line
    if (linePath) {
      tl.fromTo(
        linePath,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1, ease: "none" }
      );
    }

    // Activate nodes & cards sequentially
    if (nodes?.length && stageCards?.length) {
      nodes.forEach((node, i) => {
        const card = stageCards[i];
        if (node && card) {
          tl.fromTo(
            node,
            { scale: 0.7, opacity: 0.4 },
            { scale: 1.25, opacity: 1, duration: 0.3 },
            i * 0.3
          ).fromTo(
            card,
            { opacity: 0.4, y: 15 },
            { opacity: 1, y: 0, duration: 0.3 },
            "<"
          );
        }
      });
    }
  }, section);

  return () => ctx.revert();
}
