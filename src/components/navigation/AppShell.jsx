import { useLenis } from "../../hooks/useLenis";
import { useCommandHotkeys } from "../../hooks/useCommandHotkeys";
import CommandPalette from "../command/CommandPalette";
import FadeUp from "../motion/FadeUp";
import SkipToContent from "./SkipToContent";
import DockNav from "./DockNav";
import HeroSection from "../../sections/HeroSection";
import AboutSection from "../../sections/AboutSection";
import ProjectsSection from "../../sections/ProjectsSection";
import HackathonsSection from "../../sections/HackathonsSection";
import CreativeSection from "../../sections/CreativeSection";
import ContactSection from "../../sections/ContactSection";

export default function AppShell() {
  useLenis();
  useCommandHotkeys();

  return (
    <>
      <SkipToContent />
      <div className="min-h-screen bg-canvas text-ink">
        <DockNav />
        <CommandPalette />
        <main className="app-container" id="main-content">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <HackathonsSection />
          <CreativeSection />
          <ContactSection />
        </main>
      </div>
    </>
  );
}
