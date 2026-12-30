import { useEffect, type MouseEvent, type ReactNode } from "react";
import { useLocation } from "react-router";
import { navigateToSection } from "../../../src/lib/sectionNavigation";
import FloatingContact from "../../components/interactive/FloatingContact";
import Footer from "../../components/layout/Footer";
import DesktopNavbar from "./DesktopNavbar";

/**
 * Desktop application shell: top navbar, scroll-spy, reveal observer, footer, and floating contact.
 */
export default function DesktopShell({ children }: { children: ReactNode }) {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const links = document.querySelectorAll<HTMLAnchorElement>("[data-nav-section]");
    const sections = ["main", "about-me", "projects", "connect"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    let frame: number | null = null;

    function updateActiveSection() {
      frame = null;
      const readingLine = window.innerHeight * 0.4;
      let activeId = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= readingLine && bounds.bottom > readingLine;
      })?.id;
      if (
        activeId !== "main" &&
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      ) {
        activeId = sections.at(-1)?.id;
      }
      links.forEach((link) => {
        if (link.dataset.navSection === activeId) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    }

    function scheduleUpdate() {
      if (frame === null) frame = requestAnimationFrame(updateActiveSection);
    }
    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealItems.forEach((item) => item.classList.add("active"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [location.pathname]);

  function navigateToHomeSection(event: MouseEvent<HTMLAnchorElement>, sectionId: string) {
    navigateToSection(event.nativeEvent, event.currentTarget, sectionId);
    if (event.nativeEvent.defaultPrevented) event.preventDefault();
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed left-2 top-2 z-[60] rounded-full bg-foreground px-3 py-1 text-background focus:not-sr-only"
      >
        Skip to content
      </a>
      <DesktopNavbar onNavigateToSection={navigateToHomeSection} />
      <main id="main-content" tabIndex={-1} className={isHomePage ? "relative z-10" : undefined}>
        {children}
      </main>
      <Footer transparentBackground={isHomePage} />
      <FloatingContact />
    </>
  );
}
