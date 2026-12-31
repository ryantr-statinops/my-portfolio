import { lazy, Suspense } from "react";
import type { Route } from "./+types/home";
import { SITE } from "../../src/lib/constants";
import { useViewport } from "../context/ViewportContext";
import DesktopHome from "../views/desktop/DesktopHome";

const MobileHome = lazy(() => import("../views/mobile/MobileHome"));

const canonical = `${SITE.site}${SITE.base}/`;

export function meta({ matches }: Route.MetaArgs) {
  const inherited = matches
    .flatMap((match) => match?.meta ?? [])
    .filter((tag) => !("title" in tag) && !("name" in tag && tag.name === "description"));

  return [
    ...inherited,
    { title: SITE.title },
    { name: "description", content: SITE.description },
    { tagName: "link", rel: "canonical", href: canonical },
    { property: "og:url", content: canonical },
    { property: "og:image", content: `${SITE.site}${SITE.base}/images/avt.webp` },
    { name: "twitter:image", content: `${SITE.site}${SITE.base}/images/avt.webp` },
  ];
}

export default function Home() {
  const { isMobile, ready } = useViewport();
  const desktop = <DesktopHome />;

  if (!ready || !isMobile) return desktop;
  return <Suspense fallback={desktop}><MobileHome /></Suspense>;
}
