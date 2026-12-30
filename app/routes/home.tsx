import type { MetaFunction } from "react-router";
import { SITE } from "../../src/lib/constants";
import { useIsMobile } from "../hooks/useIsMobile";
import DesktopHome from "../views/desktop/DesktopHome";
import MobileHome from "../views/mobile/MobileHome";

const canonical = `${SITE.site}${SITE.base}/`;

export const meta: MetaFunction = () => [
  { title: SITE.title },
  { name: "description", content: SITE.description },
  { tagName: "link", rel: "canonical", href: canonical },
  { property: "og:url", content: canonical },
  { property: "og:image", content: `${SITE.site}${SITE.base}/images/avt.webp` },
  { name: "twitter:image", content: `${SITE.site}${SITE.base}/images/avt.webp` },
];

export default function Home() {
  const { isMobile, ready } = useIsMobile();

  if (!ready) {
    return (
      <section id="main" className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="sr-only">Ryan Tran — Portfolio</h1>
      </section>
    );
  }

  return isMobile ? <MobileHome /> : <DesktopHome />;
}
