import { forwardRef } from "react";
import "./IntroVideo.css";

/**
 * Purely presentational — the intro cinematic video element. All timing
 * (when it starts, how it reveals/fades) is owned by IntroSequence and
 * animations/introSequence.js; this component only forwards native media
 * events upward.
 */
const IntroVideo = forwardRef(function IntroVideo(
  { onProgress, onCanPlayThrough, onEnded, onError },
  ref
) {
  const handleProgress = (event) => {
    const el = event.currentTarget;
    if (el.duration && el.buffered.length) {
      const bufferedEnd = el.buffered.end(el.buffered.length - 1);
      onProgress?.(Math.min(100, Math.round((bufferedEnd / el.duration) * 100)));
    }
  };

  return (
    <video
      ref={ref}
      className="intro-video"
      src="/videos/intro-cinematic.mp4"
      muted
      playsInline
      preload="auto"
      loop={false}
      controls={false}
      tabIndex={-1}
      aria-hidden="true"
      onProgress={handleProgress}
      onCanPlayThrough={() => onCanPlayThrough?.()}
      onEnded={onEnded}
      onError={onError}
    />
  );
});

export default IntroVideo;
