import FadeUp from "../components/motion/FadeUp";

const ABOUT_PARAGRAPHS = [
  "I'm Aaryan — a first-year B.Tech CSE student at ITM Skills University with a diploma in Artificial Intelligence and Machine Learning from Father Agnel Polytechnic. I got into AIML before it was the obvious choice, because I wanted to understand how intelligent systems actually work, not just use them.",
  "Most of my projects started from something real. GlucoTrack came from watching my mother manually track blood sugar readings over months — a frustrating, error-prone process that a well-designed system could fix. That's the kind of problem I want to work on: not impressive-sounding demos, but software that removes real friction from real people's lives.",
  "Right now I'm Head of Technical Research at ITM's RnD Club, exploring emerging technologies and supporting innovation programs. I'm compounding fast — across AI systems, frontend engineering, product thinking, and design execution.",
];

const CONTEXT_SIGNALS = [
  "Head of Technical Research · RnD Club · 2026",
  "B.Tech CSE · ITM Skills University",
  "Diploma AIML · Father Agnel Polytechnic",
];

const SKILL_CLUSTERS = [
  {
    title: "Frontend Engineering",
    items: ["React", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "AI-Assisted Dev",
    items: ["Python", "FastAPI", "LLM integration"],
  },
  {
    title: "Product Thinking",
    items: ["problem framing", "user research", "feature prioritisation"],
  },
  {
    title: "UI + Brand Systems",
    items: ["Figma", "campaign design", "multilingual creative"],
    highlighted: true,
  },
  {
    title: "Systems Curiosity",
    items: ["architecture thinking", "API design", "data pipelines"],
  },
  {
    title: "Startup Execution",
    items: ["rapid prototyping", "hackathon delivery", "team coordination"],
  },
];

export default function AboutSection() {
  return (
    <section className="section-anchor section-shell about-shell border-b border-white/[0.04]" id="about">
      <div className="grid gap-14 md:grid-cols-[minmax(0,58%)_minmax(320px,38%)] md:gap-[4%]">
        <div className="min-w-0">
          <FadeUp delay={0.02}>
            <span className="mono-label mb-4 block text-[11px] tracking-[0.1em] text-ink-faint">OPERATING PROFILE · ABOUT</span>
          </FadeUp>

          <FadeUp delay={0.08}>
            <h2 className="max-w-[760px] text-[38px] font-medium leading-[1.18] tracking-[-0.035em] text-ink md:text-[32px] md:leading-[1.2] lg:text-[38px]">
              Building at the intersection of AI, product thinking, and real-world problems.
            </h2>
          </FadeUp>

          <div className="mt-10 space-y-8 md:mt-12">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <FadeUp delay={0.14 + index * 0.06} key={paragraph}>
                <p className="max-w-[760px] text-[16px] leading-[1.75] tracking-[-0.01em] text-ink-muted">
                  {paragraph}
                </p>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.34}>
            <ul className="mt-10 flex max-w-[840px] flex-wrap gap-3 md:mt-12" aria-label="About context signals">
              {CONTEXT_SIGNALS.map((signal) => (
                <li
                  className="interactive-chip rounded-[6px] border border-hairline bg-surface-1 px-3 py-1.5 font-mono text-[12px] font-medium tracking-[0.02em] text-ink-muted hover:bg-surface-2"
                  key={signal}
                >
                  {signal}
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>

        <div className="min-w-0 pt-4 md:pt-[148px]">
          <FadeUp delay={0.12}>
            <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
              {SKILL_CLUSTERS.map((cluster) => (
                <article
                  className={[
                    cluster.highlighted
                      ? "interactive-card rounded-[12px] border border-hairline bg-accent-subtle p-4 hover:shadow-[0_0_28px_rgba(124,111,247,0.14)]"
                      : "interactive-card rounded-[12px] border border-hairline bg-surface-1 p-4 hover:bg-surface-2",
                  ].join(" ")}
                  key={cluster.title}
                >
                  <h3 className="text-[12px] font-medium leading-[1.4] tracking-[-0.01em] text-ink">{cluster.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {cluster.items.map((item) => (
                      <li className="font-mono text-[11px] font-medium text-ink-faint" key={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
