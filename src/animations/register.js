import { gsap } from "gsap";

/**
 * Registration page entrance.
 * Order: background → Spider-Man visual → web/network → panel →
 * form fields (staggered) → fee badge → CTA.
 */
export function initRegisterAnimation(refs, { reducedMotion = false } = {}) {
  const { section, background, character, web, panel } = refs;

  const ctx = gsap.context(() => {
    const staggerTargets = panel
      ? panel.querySelectorAll(".reg-form__group, .reg-fee-badge, .reg-submit-cta, .reg-summary")
      : [];

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    if (reducedMotion) {
      tl.set([background, character, web, panel, ...staggerTargets], {
        opacity: 1,
        scale: 1,
        x: 0,
        y: 0,
      });
      return;
    }

    tl.fromTo(background, { opacity: 0 }, { opacity: 1, duration: 0.8 })
      .fromTo(
        character,
        { opacity: 0, x: 50, scale: 1.05 },
        { opacity: 1, x: 0, scale: 1, duration: 1, ease: "power2.out" },
        "-=0.5"
      )
      .fromTo(web, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.9 }, "-=0.7")
      .fromTo(panel, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7 }, "-=0.5")
      .fromTo(
        staggerTargets,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 },
        "-=0.35"
      );
  }, section);

  return () => ctx.revert();
}
