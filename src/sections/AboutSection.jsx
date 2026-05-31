import FadeUp from "../components/motion/FadeUp";

const STORY_CHAPTERS = [
  {
    chapter: "Chapter 01",
    title: "Curiosity",
    lines: [
      "Before college.",
      "Before hackathons.",
      "Before startups.",
      "I was fascinated by systems.",
      "Not just software.",
      "Everything.",
      "Why some things scaled.",
      "Why others broke.",
      "Why some people built things while everyone else consumed them.",
    ],
  },
  {
    chapter: "Chapter 02",
    title: "Discovery",
    lines: [
      "The AI & ML diploma changed everything.",
      "It was the first time I looked behind the interface.",
      "Models.",
      "Data.",
      "Logic.",
      "Systems.",
      "It also taught me something important:",
      "Using technology and building technology are completely different skills.",
    ],
  },
  {
    chapter: "Chapter 03",
    title: "Responsibility",
    lines: [
      "My family invested heavily in my education.",
      "That changed how I viewed learning.",
      "Education stopped feeling optional.",
      "Every year represented sacrifice.",
      "The question became:",
      "\"What am I building with this opportunity?\"",
    ],
  },
  {
    chapter: "Chapter 04",
    title: "Building",
    lines: [
      "Projects.",
      "Hackathons.",
      "Leadership.",
      "Research.",
      "Startup experiments.",
      "Client work.",
      "Less collecting.",
      "More shipping.",
      "Less tutorials.",
      "More reality.",
    ],
  },
];

export default function AboutSection() {
  return (
    <section className="section-anchor section-shell border-b border-white/[0.04]" id="about">
      <div className="grid gap-14 md:grid-cols-[minmax(320px,0.9fr)_minmax(0,1.1fr)] md:gap-16">
        <div className="md:sticky md:top-[calc(var(--dock-height)+40px)] md:self-start">
          <FadeUp delay={0.02}>
            <span className="mono-label mb-5 block text-[11px] tracking-[0.1em] text-ink-faint">OPERATING PROFILE · STORY</span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <div className="overflow-hidden rounded-[24px] border border-white/[0.08] bg-surface-1 shadow-[0_18px_44px_rgba(0,0,0,0.18)]">
              <img alt="Portrait of Aaryan Kuchekar" className="block h-auto w-full" src="/PosterV01.png" />
            </div>
          </FadeUp>
        </div>

        <div className="min-w-0 space-y-10">
          {STORY_CHAPTERS.map((chapter, index) => (
            <FadeUp delay={0.08 + index * 0.06} key={chapter.chapter}>
              <article className="rounded-[22px] border border-hairline bg-surface-1 p-7 md:p-9">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">{chapter.chapter}</span>
                <h2 className="mt-4 text-[34px] font-medium leading-[1.08] tracking-[-0.04em] text-ink md:text-[42px]">
                  {chapter.title}
                </h2>
                <div className="mt-7 space-y-3 text-[18px] leading-[1.7] tracking-[-0.015em] text-ink-muted md:text-[20px]">
                  {chapter.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </article>
            </FadeUp>
          ))}

          <FadeUp delay={0.34}>
            <article className="rounded-[22px] border border-accent/18 bg-[rgba(124,111,247,0.08)] p-7 md:p-9">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent">Chapter 05</span>
              <h2 className="mt-4 text-[34px] font-medium leading-[1.08] tracking-[-0.04em] text-ink md:text-[42px]">
                Commit Pending...
              </h2>
              <p className="mt-7 text-[18px] leading-[1.7] tracking-[-0.015em] text-ink-muted md:text-[20px]">
                Still under active development.
              </p>
              <p className="mt-10 font-mono text-[18px] font-medium tracking-[0.02em] text-accent md:text-[22px]">
                Future Commit Pending...
                <span className="ml-1 inline-block animate-pulse">_</span>
              </p>
            </article>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
