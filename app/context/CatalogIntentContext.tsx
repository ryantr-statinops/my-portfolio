import { createContext, useCallback, useContext, useEffect, useState, type Dispatch, type ReactNode, type RefObject, type SetStateAction } from "react";

type CatalogIntentContextValue = {
  searchNonce: number;
  requestCatalogSearch: () => void;
};

const CatalogIntentContext = createContext<CatalogIntentContextValue>({
  searchNonce: 0,
  requestCatalogSearch: () => {},
});

/**
 * Coordinates cross-component catalog intents (such as navbar search trigger)
 * without DOM querySelector hacks.
 */
export function CatalogIntentProvider({ children }: { children: ReactNode }) {
  const [searchNonce, setSearchNonce] = useState(0);
  const requestCatalogSearch = useCallback(() => {
    setSearchNonce((prev) => prev + 1);
  }, []);

  return (
    <CatalogIntentContext.Provider value={{ searchNonce, requestCatalogSearch }}>
      {children}
    </CatalogIntentContext.Provider>
  );
}

export function useCatalogIntent(): CatalogIntentContextValue {
  return useContext(CatalogIntentContext);
}

/**
 * Expands the catalog explorer, scrolls to `#projects`, and focuses the search
 * input whenever a catalog search intent is triggered.
 */
export function useCatalogSearchEffect(
  setIsExpanded: Dispatch<SetStateAction<boolean>>,
  inputRef: RefObject<HTMLInputElement | null>,
) {
  const { searchNonce } = useCatalogIntent();

  useEffect(() => {
    if (searchNonce === 0) return;
    setIsExpanded(true);
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      projectsSection.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    }
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [searchNonce, setIsExpanded, inputRef]);
}
