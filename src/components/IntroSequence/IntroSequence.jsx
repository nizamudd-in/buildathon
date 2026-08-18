import { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import LoadingScreen from "./LoadingScreen";
import IntroVideo from "./IntroVideo";
import {
  playIntroTransition,
  playFallbackTransition,
  revealVideo,
} from "../../animations/introSequence";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import "./IntroSequence.css";

// LOADING -> PLAYING_VIDEO -> TRANSITIONING -> HERO
// (VIDEO_READY/VIDEO_FINISHED are transient — folded into the transitions
// below rather than kept as their own render states, since nothing ever
// needs to render differently for them specifically.)
const MIN_LOADING_MS = 5000; // Guarantee at least one full cycle of all 10 Spider-Man loading symbols (10 x 500ms)
const VIDEO_READY_TIMEOUT_MS = 12000; // safety net for longer loading sequence

export default function IntroSequence({ heroSectionRef, heroBackgroundRef, onHeroReady }) {
  const [phase, setPhase] = useState("LOADING");
  const [progress, setProgress] = useState(0);

  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const startedRef = useRef(false);
  const videoReadyRef = useRef(false);
  const minTimeElapsedRef = useRef(false);
  const transitionCleanupRef = useRef(null);

  // Lock scroll for the whole intro; restore once Hero takes over. Runs once
  // on mount (StrictMode's double-invoke just re-sets the same value twice,
  // which is harmless) and again whenever `phase` reaches HERO.
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase === "HERO") document.body.style.overflow = "";
  }, [phase]);

  const runTransition = useCallback(
    (kind) => {
      setPhase("TRANSITIONING");
      const onComplete = () => {
        setPhase("HERO");
        onHeroReady?.();
      };
      transitionCleanupRef.current =
        kind === "video"
          ? playIntroTransition(
              {
                video: videoRef.current,
                heroSection: heroSectionRef.current,
                heroBackground: heroBackgroundRef.current,
              },
              { onComplete }
            )
          : playFallbackTransition(
              {
                container: containerRef.current,
                heroSection: heroSectionRef.current,
                heroBackground: heroBackgroundRef.current,
              },
              { onComplete, reducedMotion }
            );
    },
    [heroSectionRef, heroBackgroundRef, onHeroReady, reducedMotion]
  );

  const attemptStart = useCallback(() => {
    if (startedRef.current) return;
    if (!minTimeElapsedRef.current) return;

    if (reducedMotion) {
      startedRef.current = true;
      runTransition("fallback");
      return;
    }

    if (!videoReadyRef.current) return; // video not buffered yet — stay on the loading screen

    startedRef.current = true;
    setPhase("PLAYING_VIDEO");
    const el = videoRef.current;
    if (!el) {
      runTransition("fallback");
      return;
    }
    revealVideo(el);
    el.play().catch((err) => {
      console.error("[IntroSequence] video play() was rejected:", err);
      runTransition("fallback");
    });
  }, [reducedMotion, runTransition]);

  // Minimum loading beat.
  useEffect(() => {
    const t = setTimeout(() => {
      minTimeElapsedRef.current = true;
      attemptStart();
    }, MIN_LOADING_MS);
    return () => clearTimeout(t);
  }, [attemptStart]);

  // Safety net: if the video never fires canplaythrough/error, don't strand the user.
  useEffect(() => {
    if (reducedMotion) return undefined;
    const t = setTimeout(() => {
      if (!startedRef.current) {
        console.error("[IntroSequence] video did not become ready in time — falling back");
        startedRef.current = true;
        runTransition("fallback");
      }
    }, VIDEO_READY_TIMEOUT_MS);
    return () => clearTimeout(t);
  }, [reducedMotion, runTransition]);

  // Kill any in-flight transition if this component is torn down early.
  useEffect(() => () => transitionCleanupRef.current?.(), []);

  const handleVideoCanPlayThrough = useCallback(() => {
    videoReadyRef.current = true;
    setProgress(100);
    attemptStart();
  }, [attemptStart]);

  const handleVideoEnded = useCallback(() => {
    runTransition("video");
  }, [runTransition]);

  const handleVideoError = useCallback(
    (event) => {
      console.error("[IntroSequence] intro video failed to load/play:", event?.nativeEvent ?? event);
      if (phase === "TRANSITIONING") return; // already resolving — ignore late/duplicate errors
      startedRef.current = true;
      gsap.killTweensOf(videoRef.current);
      runTransition("fallback");
    },
    [phase, runTransition]
  );

  if (phase === "HERO") return null;

  return (
    <div className="intro-sequence" ref={containerRef}>
      {!reducedMotion && (
        <IntroVideo
          ref={videoRef}
          onProgress={setProgress}
          onCanPlayThrough={handleVideoCanPlayThrough}
          onEnded={handleVideoEnded}
          onError={handleVideoError}
        />
      )}
      {/* Stays mounted through TRANSITIONING too: in the fallback path (video
          error / reduced motion) it's the container's own GSAP opacity fade
          that hides it, and unmounting it early would cut that fade short. */}
      <LoadingScreen progress={progress} visible={phase === "LOADING"} />
    </div>
  );
}
