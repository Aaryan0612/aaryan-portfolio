import { useLenis } from "../../hooks/useLenis";
import { useCommandHotkeys } from "../../hooks/useCommandHotkeys";
import CommandPalette from "../command/CommandPalette";
import PortfolioUtilityModal from "../command/PortfolioUtilityModal";
import SkipToContent from "./SkipToContent";
import DockNav from "./DockNav";
import HeroSection from "../../sections/HeroSection";
import AboutSection from "../../sections/AboutSection";
import StatusStripSection from "../../sections/StatusStripSection";
import ProjectsTriggerPosterSection from "../../sections/ProjectsTriggerPosterSection";
import ProjectsSection from "../../sections/ProjectsSection";
import HackathonsSection from "../../sections/HackathonsSection";
import ArtifactsTransitionSection from "../../sections/ArtifactsTransitionSection";
import ArtifactsSection from "../../sections/ArtifactsSection";
import CreativeSection from "../../sections/CreativeSection";
import ChaiPosterSection from "../../sections/ChaiPosterSection";
import ContactSection from "../../sections/ContactSection";

export default function AppShell({ showChrome }) {
  useLenis();
  useCommandHotkeys(showChrome);

  return (
    <>
      {showChrome ? <SkipToContent /> : null}
      <div className="min-h-screen bg-canvas text-ink">
        {showChrome ? <DockNav /> : null}
        {showChrome ? <CommandPalette /> : null}
        {showChrome ? <PortfolioUtilityModal /> : null}
        <main className="app-container" id="main-content">
          <HeroSection />
          <AboutSection />
          <StatusStripSection />
          <ProjectsTriggerPosterSection />
          <ProjectsSection />
          <HackathonsSection />
          <ArtifactsTransitionSection />
          <ArtifactsSection />
          <CreativeSection />
          <ChaiPosterSection />
          <ContactSection />
        </main>
      </div>
    </>
  );
}
