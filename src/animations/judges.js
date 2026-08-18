import { gsap } from "gsap";

/**
 * Judges horizontal carousel animation.
 * Active card scaling (1.05) & inactive (0.95), smooth scroll shift.
 */
export function initJudgesAnimation(refs) {
  const { carouselTrack, cards, activeIndex } = refs;

  if (!cards?.length || !carouselTrack) return;

  cards.forEach((card, idx) => {
    if (!card) return;
    const isActive = idx === activeIndex;
    gsap.to(card, {
      scale: isActive ? 1.05 : 0.94,
      opacity: isActive ? 1 : 0.6,
      borderColor: isActive ? "rgba(215, 25, 32, 0.8)" : "rgba(255, 255, 255, 0.08)",
      duration: 0.4,
      ease: "power2.out",
    });
  });
}
