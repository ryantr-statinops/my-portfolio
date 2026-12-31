const contacts = [
  { label: "Email", value: "trankhang2856@gmail.com", href: "mailto:trankhang2856@gmail.com", external: false },
  { label: "LinkedIn", value: "Connect on LinkedIn", href: "https://www.linkedin.com/in/ryan-tr/", external: true },
  { label: "GitHub", value: "ryantr-statinops", href: "https://github.com/ryantr-statinops", external: true },
  { label: "Phone", value: "0987 357 707", href: "tel:+84987357707", external: false },
] as const;

/**
 * Mobile Footer & Connect section (< 768px): contact cards + Back to top.
 */
export default function MobileFooter() {
  return (
    <footer id="connect" aria-labelledby="connect-title" className="relative w-full px-4 pt-10 pb-12 border-t border-border scroll-mt-16">
      <div className="space-y-6 reveal">
        <div>
          <h2 id="connect-title" className="font-serif text-3xl font-medium tracking-tight text-foreground">
            Let’s connect
          </h2>
          <p className="mt-2 text-sm text-muted leading-relaxed">
            Have an ambitious idea, a research question, or a shared curiosity in quantitative finance, backend systems, and applied AI? Let’s exchange notes and build together.
          </p>
        </div>

        <ul aria-label="Contact channels" className="grid grid-cols-1 gap-3">
          {contacts.map((contact) => (
            <li key={contact.label}>
              <a
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noopener noreferrer" : undefined}
                className="flex min-h-12 items-center justify-between rounded-sm border border-border bg-background/80 p-4 transition-all active:scale-[0.98] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <div className="min-w-0">
                  <span className="block font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                    {contact.label}
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-foreground [overflow-wrap:anywhere]">
                    {contact.value}
                  </span>
                </div>
                {contact.external && (
                  <>
                    <span aria-hidden="true" className="text-muted">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </>
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="pt-6 flex items-center justify-between gap-4 border-t border-border/40">
          <p className="text-xs text-muted">© 2026 Ryan Tran</p>
          <button
            id="scroll-to-top"
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
              })
            }
            aria-label="Scroll to top"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-sm px-3 py-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-muted transition-transform active:scale-95 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
          >
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
