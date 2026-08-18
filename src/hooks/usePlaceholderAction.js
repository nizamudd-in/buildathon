import { useCallback, useEffect, useRef, useState } from "react";

/**
 * For CTAs that are real, functional elements but have no destination yet
 * (registration URL is still TBD per docs/06-CONTENT.md). Triggering one
 * announces a status message instead of navigating to a fabricated URL.
 */
export function usePlaceholderAction() {
  const [message, setMessage] = useState("");
  const timeoutRef = useRef(null);

  const trigger = useCallback((text) => {
    setMessage(text);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setMessage(""), 3500);
  }, []);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  return { message, trigger };
}
