import Technologies from "../../components/sections/Technologies";
import { projects } from "../../data/projects";
import DesktopAboutMe from "./sections/DesktopAboutMe";
import DesktopGitHubActivity from "./sections/DesktopGitHubActivity";
import DesktopHero from "./sections/DesktopHero";
import DesktopProjectHub from "./sections/DesktopProjectHub";

/**
 * Desktop home page composition (viewports >= 768px).
 */
export default function DesktopHome() {
  return (
    <>
      <DesktopHero />
      <DesktopAboutMe />
      <DesktopProjectHub projects={projects} />
      <Technologies />
      <DesktopGitHubActivity />
    </>
  );
}
