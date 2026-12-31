import { useEffect } from "react";

/**
 * Observes `.reveal` elements inside `#main-content`, including nodes mounted after
 * viewport-based route/shell transitions, and marks them `.active` when intersecting.
 */
export function useRevealObserver(triggerKey: string) {
  useEffect(() => {
    const items = new Set<HTMLElement>();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = reducedMotion
      ? null
      : new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("active");
                io?.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08 },
        );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
        if (items.has(el)) return;
        items.add(el);
        if (reducedMotion) {
          el.classList.add("active");
        } else {
          io?.observe(el);
        }
      });
    };

    scan();

    const root = document.getElementById("main-content") ?? document.body;
    let debounceTimer: number | null = null;
    const scheduleScan = (mutations: MutationRecord[]) => {
      if (!mutations.some((m) => m.addedNodes.length > 0)) return;
      if (debounceTimer !== null) window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        debounceTimer = null;
        scan();
      }, 60);
    };

    const mo = new MutationObserver(scheduleScan);
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      if (debounceTimer !== null) window.clearTimeout(debounceTimer);
      mo.disconnect();
      io?.disconnect();
    };
  }, [triggerKey]);
}
