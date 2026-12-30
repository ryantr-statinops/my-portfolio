import { projects } from "../../data/projects";
import { useMobileTab } from "./MobileTabContext";
import MobileAboutTab from "./sections/MobileAboutTab";
import MobileConnectTab from "./sections/MobileConnectTab";
import MobileHomeTab from "./sections/MobileHomeTab";
import MobileProjectsTab from "./sections/MobileProjectsTab";

/**
 * Mobile home page composition (< 768px), switched by bottom tab bar.
 */
export default function MobileHome() {
  const { activeTab } = useMobileTab();

  switch (activeTab) {
    case "home":
      return <MobileHomeTab projects={projects} />;
    case "projects":
      return <MobileProjectsTab projects={projects} />;
    case "about":
      return <MobileAboutTab />;
    case "connect":
      return <MobileConnectTab />;
  }
}
