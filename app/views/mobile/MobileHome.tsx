import Technologies from "../../components/sections/Technologies";
import { projects } from "../../data/projects";
import MobileAboutSection from "./sections/MobileAboutSection";
import MobileActivitySection from "./sections/MobileActivitySection";
import MobileFooter from "./sections/MobileFooter";
import MobileHeroSection from "./sections/MobileHeroSection";
import MobileProjectsSection from "./sections/MobileProjectsSection";

/**
 * Mobile home page composition (< 768px): full-scroll narrative with mobile-tuned animations.
 */
export default function MobileHome() {
  return (
    <>
      <MobileHeroSection />
      <MobileAboutSection />
      <MobileProjectsSection projects={projects} />
      <Technologies />
      <MobileActivitySection />
      <MobileFooter />
    </>
  );
}
