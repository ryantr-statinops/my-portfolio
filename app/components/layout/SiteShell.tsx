import { lazy, Suspense, type ReactNode } from "react";
import { useViewport } from "../../context/ViewportContext";
import DesktopShell from "../../views/desktop/DesktopShell";

const MobileShell = lazy(() => import("../../views/mobile/MobileShell"));

/**
 * Viewport-aware application shell: prerenders DesktopShell for static HTML/no-JS fallback,
 * and lazily switches to MobileShell on client viewports < 768px.
 */
export default function SiteShell({ children }: { children: ReactNode }) {
  const { isMobile, ready } = useViewport();
  const desktop = <DesktopShell>{children}</DesktopShell>;

  if (!ready || !isMobile) return desktop;
  return <Suspense fallback={desktop}><MobileShell>{children}</MobileShell></Suspense>;
}
