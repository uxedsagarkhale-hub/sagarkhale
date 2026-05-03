import HeroSection from "@/components/hero/HeroSection";
import MarqueeStrip from "@/components/marquee/MarqueeStrip";
import CapabilitiesSection from "@/components/about/CapabilitiesSection";
import ToolsSection from "@/components/about/ToolsSection";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import ExperienceSection from "@/components/about/ExperienceSection";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <MarqueeStrip />
      <ProjectsGrid />
      <ExperienceSection />
      <CapabilitiesSection />
      <ToolsSection />
      <Footer />
    </>
  );
}
