import { useEffect, useState } from "react";

const MOBILE_QUERY = "(max-width: 767px)";

/**
 * Tracks whether the viewport is mobile (< 768px) using matchMedia.
 * Returns `ready: false` during prerender/initial pass so callers can avoid hydration mismatch.
 */
export function useIsMobile(): { isMobile: boolean; ready: boolean } {
  const [state, setState] = useState<{ isMobile: boolean; ready: boolean }>({
    isMobile: false,
    ready: false,
  });

  useEffect(() => {
    const media = window.matchMedia(MOBILE_QUERY);
    const sync = () => setState({ isMobile: media.matches, ready: true });
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return state;
}
