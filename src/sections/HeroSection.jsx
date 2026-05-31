import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import FadeUp from "../components/motion/FadeUp";

const HERO_CHIPS = [
  "AIML Graduate",
  "B.Tech CSE",
  "GenAI Hackathon Top 10",
  "SIH Top 10",
  "Startup Challenge Winner",
  "Technical Research Lead",
];

const HERO_HEADLINE = "Building AI products, intelligent systems, and startup experiments through relentless iteration.";
const HERO_SUBHEADLINE =
  "First-year Computer Science student, AIML graduate, Technical Research Lead, and hackathon builder focused on transforming ideas into working products.";

function scrollToProjects() {
  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function openCommandPalette() {
  window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }));
}

export default function HeroSection() {
  return (
    <section className="section-anchor hero-shell relative flex min-h-[calc(100vh-var(--dock-height)-16px)] flex-col justify-center overflow-hidden pb-18 pt-10 md:pb-26 md:pt-6" id="hero">
      <div className="hero-glow pointer-events-none absolute inset-x-0 top-8 h-72 opacity-70 blur-3xl" aria-hidden="true" />

      <div className="relative z-10 max-w-[920px]">
        <FadeUp delay={0.02}>
          <div className="hero-identifier mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-[11px] text-ink-faint backdrop-blur-sm md:mb-8">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="mono-label text-[10px] tracking-[0.12em] text-ink-faint md:text-[11px]">AI-Native Builder</span>
          </div>
        </FadeUp>

        <FadeUp delay={0.08}>
          <h1 className="max-w-[820px] text-[48px] font-medium leading-[1.06] tracking-[-0.045em] text-ink sm:text-[60px] md:text-[80px]">
            Aaryan Kuchekar
          </h1>
        </FadeUp>

        <FadeUp delay={0.14}>
          <p className="mt-6 max-w-[780px] text-[18px] leading-[1.55] tracking-[-0.02em] text-ink-muted sm:text-[19px] md:mt-7 md:text-[20px] md:leading-[1.5]">
            {HERO_HEADLINE}
          </p>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="mt-5 max-w-[760px] text-[15px] leading-[1.75] text-ink-muted md:mt-6 md:text-[16px] md:leading-[1.72]">
            {HERO_SUBHEADLINE}
          </p>
        </FadeUp>

        <FadeUp delay={0.26}>
          <ul className="mt-10 flex max-w-[880px] flex-wrap gap-3 md:mt-12" aria-label="Hero credentials">
            {HERO_CHIPS.map((chip) => (
              <li
                className="interactive-chip rounded-[6px] border border-hairline bg-surface-1 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted hover:bg-surface-2 md:text-[11px]"
                key={chip}
              >
                {chip}
              </li>
            ))}
          </ul>
        </FadeUp>

        <FadeUp delay={0.32}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5 md:mt-12">
            <Button
              className="hero-primary-button h-11 w-fit gap-2 rounded-[10px] border border-accent bg-accent-subtle px-5 text-[14px] font-medium text-accent hover:bg-[rgba(124,111,247,0.18)]"
              onClick={scrollToProjects}
              type="button"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </Button>

            <button
              className="hero-command-trigger focus-ring interactive-button inline-flex h-11 w-fit items-center gap-3 rounded-[10px] border border-hairline bg-surface-1 px-4 text-left transition-colors hover:bg-surface-2"
              onClick={openCommandPalette}
              type="button"
            >
              <span className="text-[12px] text-ink-faint transition-colors">Press</span>
              <span className="inline-flex items-center gap-1 rounded-[6px] border border-white/[0.05] bg-surface-3 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink-muted">
                <Sparkles className="h-3 w-3 text-accent" />
                ⌘K
              </span>
            </button>
          </div>
        </FadeUp>
      </div>

      <FadeUp className="pointer-events-none absolute bottom-8 left-0 right-0 md:bottom-10" delay={0.38}>
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-ink-faint md:text-[13px]">
          <span className="text-accent">#open-to-work</span> · Mumbai · Responds within 24h
        </p>
      </FadeUp>
    </section>
  );
}
