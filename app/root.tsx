import { isRouteErrorResponse, Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import type { Route } from "./+types/root";
import { CatalogIntentProvider } from "./context/CatalogIntentContext";
import { ViewportProvider } from "./context/ViewportContext";
import SiteShell from "./components/layout/SiteShell";
import stylesheet from "../src/styles/global.css?url";
if (import.meta.env.DEV && typeof window !== "undefined") {
  void import("react-grab");
}

const siteBase = import.meta.env.BASE_URL;

export const links: Route.LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
  { rel: "icon", type: "image/webp", href: `${siteBase}images/avt.webp` },
  { rel: "sitemap", href: `${siteBase}sitemap-index.xml` },
];

export function meta(_args: Route.MetaArgs) {
  return [
    { title: "Ryan Tran — Portfolio" },
    { name: "description", content: "Applied Statistics student — Quantitative Finance & System Architecture" },
    { name: "robots", content: "index, follow" },
    { property: "og:type", content: "website" },
    { property: "og:title", content: "Ryan Tran — Portfolio" },
    { property: "og:description", content: "Applied Statistics student — Quantitative Finance & System Architecture" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#080808" media="(prefers-color-scheme: dark)" />
        <Meta />
        <Links />
        <script dangerouslySetInnerHTML={{ __html: `(() => { const saved = localStorage.getItem("theme"); const theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"); document.documentElement.classList.toggle("dark", theme === "dark"); })();` }} />
      </head>
      <body className="bg-background text-foreground selection:bg-primary/30 transition-colors duration-300 leading-relaxed antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <ViewportProvider>
      <CatalogIntentProvider>
        <SiteShell>
          <Outlet />
        </SiteShell>
      </CatalogIntentProvider>
    </ViewportProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-serif text-4xl font-medium tracking-tight text-foreground">{message}</h1>
      <p className="mt-3 text-base text-muted">{details}</p>
      {stack && (
        <pre className="mt-6 w-full overflow-x-auto rounded-sm border border-border bg-surface p-4 text-xs text-foreground">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
