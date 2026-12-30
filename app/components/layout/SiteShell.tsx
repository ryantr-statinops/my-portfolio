import type { ReactNode } from "react";
import { useIsMobile } from "../../hooks/useIsMobile";
import DesktopShell from "../../views/desktop/DesktopShell";
import MobileShell from "../../views/mobile/MobileShell";

/**
 * Viewport-aware application shell: prerenders DesktopShell for static HTML/no-JS fallback,
 * and switches to MobileShell on client viewports < 768px.
 */
export default function SiteShell({ children }: { children: ReactNode }) {
  const { isMobile, ready } = useIsMobile();

  return ready && isMobile ? <MobileShell>{children}</MobileShell> : <DesktopShell>{children}</DesktopShell>;
}
