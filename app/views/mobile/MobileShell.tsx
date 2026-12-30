import type { ReactNode } from "react";
import { Link } from "react-router";
import ThemeToggle from "../../components/shared/ThemeToggle";
import { MobileTabProvider, useMobileTab, type MobileTabId } from "./MobileTabContext";

const tabs: readonly { id: MobileTabId; label: string; icon: ReactNode }[] = [
  {
    id: "home",
    label: "Home",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: "projects",
    label: "Projects",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect width="7" height="7" x="3" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="3" rx="1" />
        <rect width="7" height="7" x="14" y="14" rx="1" />
        <rect width="7" height="7" x="3" y="14" rx="1" />
      </svg>
    ),
  },
  {
    id: "about",
    label: "About",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="4" />
        <path d="M20 21a8 8 0 0 0-16 0" />
      </svg>
    ),
  },
  {
    id: "connect",
    label: "Connect",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

function MobileShellFrame({ children }: { children: ReactNode }) {
  const { activeTab, setActiveTab } = useMobileTab();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed left-2 top-2 z-[60] rounded-full bg-foreground px-3 py-1 text-background focus:not-sr-only"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md transition-colors">
        <div className="mx-auto flex w-full items-center justify-between px-4 py-2.5">
          <Link
            to="/"
            onClick={() => setActiveTab("home")}
            className="inline-flex min-h-11 min-w-11 items-center font-serif text-xl font-semibold uppercase tracking-[0.14em] text-foreground transition-opacity hover:opacity-70"
            aria-label="Ryan Tran — Home"
          >
            RT
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              aria-label="Search catalog"
              title="Search catalog"
              onClick={() => {
                setActiveTab("projects");
                window.setTimeout(() => {
                  document.getElementById("project-catalog-search")?.focus({ preventScroll: true });
                }, 80);
              }}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors active:scale-95"
            >
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            <ThemeToggle
              id="navbar-theme-toggle"
              className="flex !min-h-0 h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors active:scale-95"
            />
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} className="relative z-10 pb-24">
        {children}
      </main>

      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)]"
      >
        <div role="tablist" aria-label="Portfolio sections" className="grid grid-cols-4">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                data-mobile-tab={tab.id}
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`flex min-h-14 flex-col items-center justify-center gap-1 px-2 py-2 transition-colors cursor-pointer ${
                  isActive ? "text-foreground" : "text-muted hover:text-foreground"
                }`}
              >
                <span className={`transition-transform duration-150 ${isActive ? "scale-105" : ""}`}>
                  {tab.icon}
                </span>
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em]">
                  {tab.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-0.5 w-5 rounded-full transition-opacity ${
                    isActive ? "bg-foreground opacity-100" : "opacity-0"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

/**
 * Mobile application shell (< 768px): compact top bar + fixed bottom tab bar.
 */
export default function MobileShell({ children }: { children: ReactNode }) {
  return (
    <MobileTabProvider>
      <MobileShellFrame>{children}</MobileShellFrame>
    </MobileTabProvider>
  );
}
