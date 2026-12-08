import type { MouseEvent } from "react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";

const navItems = [
  { label: "Projects", sectionId: "projects" },
  { label: "Experience", sectionId: "about-me" },
  { label: "Contact", sectionId: "connect" },
];

type Props = {
  open: boolean;
  onClose: (restoreFocus?: boolean) => void;
  onNavigateToSection: (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => void;
};

export default function MobileOverlay({ open, onClose, onNavigateToSection }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => firstLink.current?.focus(), 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !overlayRef.current) return;
      const focusable = Array.from(
        overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={overlayRef}
      id="mobile-nav-overlay"
      role="dialog"
      aria-modal={open ? "true" : undefined}
      aria-label="Mobile navigation"
      data-open={open}
      aria-hidden={!open}
      inert={!open}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className={`fixed inset-0 z-[60] bg-foreground/20 backdrop-blur-sm transition-opacity duration-300 sm:hidden ${
        open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
    >
      <div
        className={`w-full border-b border-border bg-background/95 backdrop-blur-md shadow-xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="mx-auto w-full max-w-3xl px-4 pb-6 pt-3">
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-3">
            <span className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              Navigation
            </span>
            <button
              type="button"
              data-mobile-close
              onClick={() => onClose()}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-border bg-background text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background active:scale-95 cursor-pointer"
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Editorial Index Links */}
          <nav aria-label="Mobile" className="divide-y divide-border border-y border-border">
            {navItems.map((item, index) => (
              <Link
                key={item.sectionId}
                ref={index === 0 ? firstLink : undefined}
                to={`/#${item.sectionId}`}
                data-mobile-link={item.sectionId}
                onClick={(event) => {
                  onClose(false);
                  onNavigateToSection(event, item.sectionId);
                }}
                className="group flex min-h-14 items-center justify-between py-3.5 text-foreground transition-colors hover:text-foreground/80"
              >
                <span className="font-serif text-2xl font-medium tracking-tight">{item.label}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-foreground"
                >
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </Link>
            ))}
          </nav>

          {/* Subtle Status Footer */}
          <div className="mt-4 flex items-center justify-between text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>Open to work</span>
            </span>
            <span className="font-sans text-[11px] uppercase tracking-[0.14em]">Tap outside to close</span>
          </div>
        </div>
      </div>
    </div>
  );
}
