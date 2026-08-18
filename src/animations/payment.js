import { gsap } from "gsap";

/**
 * Payment page entrance.
 * Order: background → panel → QR → UPI ID → payment CTA → UTR form.
 */
export function initPaymentAnimation(refs, { reducedMotion = false } = {}) {
  const { section, background, panel, qr, upiId, payCta, utrForm } = refs;

  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    const all = [background, panel, qr, upiId, payCta, utrForm].filter(Boolean);

    if (reducedMotion) {
      tl.set(all, { opacity: 1, scale: 1, y: 0 });
      return;
    }

    tl.fromTo(background, { opacity: 0 }, { opacity: 1, duration: 0.7 })
      .fromTo(panel, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6 }, "-=0.4")
      .fromTo(
        qr,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.6)" },
        "-=0.3"
      )
      .fromTo(upiId, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.3")
      .fromTo(payCta, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.25")
      .fromTo(utrForm, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4 }, "-=0.2");
  }, section);

  return () => ctx.revert();
}
