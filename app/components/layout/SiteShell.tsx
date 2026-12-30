import type { ReactNode } from "react";
import { useIsMobile } from "../../hooks/useIsMobile";
import DesktopShell from "../../views/desktop/DesktopShell";
import MobileShell from "../../views/mobile/MobileShell";

/**
 * Viewport-aware application shell: switches between MobileShell (< 768px) and DesktopShell (>= 768px)
 * after client mount to avoid prerender hydration mismatches.
 */
export default function SiteShell({ children }: { children: ReactNode }) {
  const { isMobile, ready } = useIsMobile();

  if (!ready) {
    return (
      <main id="main-content" tabIndex={-1} className="min-h-screen">
        {children}
      </main>
    );
  }

  return isMobile ? <MobileShell>{children}</MobileShell> : <DesktopShell>{children}</DesktopShell>;
}
