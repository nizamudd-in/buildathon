import { gsap } from "gsap";

/**
 * Success page entrance.
 * Order: dark background → web draws → crimson glow expands →
 * "REGISTRATION CONFIRMED" → registration ID → payment status → email line.
 */
export function initSuccessAnimation(refs, { reducedMotion = false } = {}) {
  const { section, background, web, webPrimary, glow, heading, regId, details, emailLine, cta } =
    refs;

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    const all = [background, web, glow, heading, regId, details, emailLine, cta].filter(Boolean);

    if (reducedMotion) {
      tl.set(all, { opacity: 1, scale: 1, y: 0 });
      if (webPrimary?.length) tl.set(webPrimary, { strokeDashoffset: 0 });
      return;
    }

    tl.to(background, { opacity: 1, duration: 0.8 })
      .fromTo(web, { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.4")
      .fromTo(
        webPrimary,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.2, stagger: 0.06, ease: "power2.inOut" },
        "-=0.3"
      )
      .fromTo(glow, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 1 }, "-=0.9")
      .fromTo(heading, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
      .fromTo(regId, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
      .fromTo(details, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, "-=0.25")
      .fromTo(emailLine, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.2")
      .fromTo(cta, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.15");
  }, section);

  return () => ctx.revert();
}
