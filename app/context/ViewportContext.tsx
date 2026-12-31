import { createContext, useContext, type ReactNode } from "react";
import { useIsMobile } from "../hooks/useIsMobile";

type ViewportContextValue = {
  isMobile: boolean;
  ready: boolean;
};

const ViewportContext = createContext<ViewportContextValue>({
  isMobile: false,
  ready: false,
});

/**
 * Shares a single matchMedia subscription across SiteShell and route views.
 */
export function ViewportProvider({ children }: { children: ReactNode }) {
  const viewport = useIsMobile();
  return <ViewportContext.Provider value={viewport}>{children}</ViewportContext.Provider>;
}

export function useViewport(): ViewportContextValue {
  return useContext(ViewportContext);
}
