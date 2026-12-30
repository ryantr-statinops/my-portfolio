import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type MobileTabId = "home" | "projects" | "about" | "connect";

type MobileTabContextValue = {
  activeTab: MobileTabId;
  setActiveTab: (tab: MobileTabId) => void;
};

const MobileTabContext = createContext<MobileTabContextValue | null>(null);

function tabFromHash(hash: string): MobileTabId | null {
  switch (hash) {
    case "#projects":
    case "#intelligence-hub":
      return "projects";
    case "#about-me":
      return "about";
    case "#connect":
      return "connect";
    case "#main":
      return "home";
    default:
      return null;
  }
}

export function MobileTabProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTabState] = useState<MobileTabId>("home");

  useEffect(() => {
    const syncFromHash = () => {
      const next = tabFromHash(window.location.hash);
      if (next) setActiveTabState(next);
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const setActiveTab = (tab: MobileTabId) => {
    setActiveTabState(tab);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <MobileTabContext.Provider value={{ activeTab, setActiveTab }}>
      {children}
    </MobileTabContext.Provider>
  );
}

export function useMobileTab(): MobileTabContextValue {
  const ctx = useContext(MobileTabContext);
  if (!ctx) {
    throw new Error("useMobileTab must be used inside MobileTabProvider");
  }
  return ctx;
}
