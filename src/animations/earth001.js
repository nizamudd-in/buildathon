import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Earth-001 animation:
 * Cyberpunk reveal -> city lights / text -> team cards -> network lines -> character.
 */
export function initEarth001Animation(refs, { reducedMotion = false } = {}) {
  const {
    section,
    bgLayer,
    heading,
    earthTitle,
    teamCards,
    networkLines,
    hudLabels,
    character,
  } = refs;

  const ctx = gsap.context(() => {
    if (reducedMotion) {
      gsap.set([heading, earthTitle, teamCards, hudLabels, character], { opacity: 1, y: 0, x: 0 });
      if (networkLines?.length) {
        networkLines.forEach((el) => el && gsap.set(el, { strokeDashoffset: 0 }));
      }
      return;
    }

    const tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: {
        trigger: section,
        start: "top 70%",
        toggleActions: "play none none none",
      },
    });

    // 1. Environment reveal
    tl.fromTo(bgLayer, { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1, duration: 1 })
      // 2. EARTH-001 title glow reveal
      .fromTo(
        earthTitle,
        { opacity: 0, scale: 0.9, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: "back.out(1.4)" },
        "-=0.5"
      )
      // 3. Heading
      .fromTo(
        heading,
        { opacity: 0, x: -40 },
        { opacity: 1, x: 0, duration: 0.7 },
        "-=0.5"
      )
      // 4. Team cards stagger
      .fromTo(
        teamCards,
        { opacity: 0, y: 30, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1 },
        "-=0.3"
      )
      // 5. Network lines connecting cards
      .fromTo(
        networkLines,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.1, stagger: 0.08, ease: "power2.inOut" },
        "-=0.4"
      )
      // 6. HUD labels
      .fromTo(
        hudLabels,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, stagger: 0.05 },
        "-=0.6"
      )
      // 7. Character entry
      .fromTo(
        character,
        { opacity: 0, scale: 1.1, y: 40 },
        { opacity: 1, scale: 1, y: 0, duration: 0.9 },
        "-=0.8"
      );

    // Scroll parallax pinning / movement
    const pin = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "+=80%",
      pin: true,
      pinSpacing: true,
    });

    gsap.to(earthTitle, {
      y: -30,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=80%",
        scrub: 1.5,
      },
    });

    gsap.to(character, {
      y: -50,
      x: -20,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "+=80%",
        scrub: 1,
      },
    });

    return () => pin.kill();
  }, section);

  return () => ctx.revert();
}
