import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Animate a Spider-Man character element into view.
 * Uses transform only — no top/left/width/height.
 */
export function animateCharacterEnter(el, opts = {}) {
  if (!el) return;
  const {
    fromX = 40,
    fromY = 30,
    fromScale = 1.06,
    fromOpacity = 0,
    duration = 1.2,
    ease = "power3.out",
    delay = 0,
  } = opts;

  return gsap.fromTo(
    el,
    { opacity: fromOpacity, scale: fromScale, x: fromX, y: fromY },
    { opacity: 1, scale: 1, x: 0, y: 0, duration, ease, delay }
  );
}

/**
 * Animate a character element out.
 */
export function animateCharacterExit(el, opts = {}) {
  if (!el) return;
  const {
    toX = -30,
    toY = -20,
    toScale = 0.95,
    duration = 0.8,
    ease = "power2.inOut",
  } = opts;

  return gsap.to(el, {
    opacity: 0,
    scale: toScale,
    x: toX,
    y: toY,
    duration,
    ease,
  });
}

/**
 * Attach a scroll-linked parallax to the character.
 * Uses `y` (px) only — never `yPercent` to avoid fighting other tweens.
 */
export function animateCharacterParallax(el, triggerEl, opts = {}) {
  if (!el || !triggerEl) return;
  const { yAmount = 60, xAmount = 0, scrub = 1.5 } = opts;

  const tween = gsap.to(el, {
    y: yAmount,
    x: xAmount,
    ease: "none",
    scrollTrigger: {
      trigger: triggerEl,
      start: "top top",
      end: "bottom top",
      scrub,
    },
  });

  return () => tween.scrollTrigger?.kill();
}

/**
 * Extremely subtle mouse-driven parallax.
 * xRange / yRange are ± pixel values.
 * Returns a cleanup function.
 */
export function animateCharacterFloat(el, opts = {}) {
  if (!el) return () => {};
  const { xRange = 12, yRange = 8 } = opts;

  // skip on touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return () => {};
  }

  const quick = {
    x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power2.out" }),
    y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power2.out" }),
  };

  function onMove(e) {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const nx = (e.clientX - cx) / cx; // -1 → +1
    const ny = (e.clientY - cy) / cy;
    quick.x(nx * xRange);
    quick.y(ny * yRange);
  }

  window.addEventListener("mousemove", onMove, { passive: true });
  return () => window.removeEventListener("mousemove", onMove);
}

/**
 * Subtle idle float — tiny vertical oscillation.
 * Returns a GSAP tween you can .kill() in cleanup.
 */
export function animateCharacterIdle(el, opts = {}) {
  if (!el) return null;
  const { yAmount = 8, duration = 4 } = opts;

  return gsap.to(el, {
    y: `+=${yAmount}`,
    duration,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });
}
