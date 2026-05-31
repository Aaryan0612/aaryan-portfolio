import FadeUp from "../components/motion/FadeUp";
import { cn } from "../lib/cn";
import { hackathons } from "../data/hackathons";

function HackathonBadge({ children, accent = false }) {
  return (
    <span
      className={cn(
        "rounded-[8px] border px-2.5 py-1 font-mono text-[12px] font-medium tracking-[0.02em]",
        accent
          ? "border-accent/20 bg-accent text-[var(--canvas)]"
          : "border-white/[0.08] bg-surface-2 text-ink-muted"
      )}
    >
      {children}
    </span>
  );
}

function HackathonCard({ item, delay }) {
  return (
    <FadeUp delay={delay}>
      <article
        className={cn(
          "relative overflow-hidden rounded-[16px] border border-white/[0.08] bg-surface-1 p-7 md:p-9",
          item.highlight && "before:absolute before:bottom-0 before:left-0 before:top-0 before:w-[2px] before:bg-accent before:content-['']"
        )}
      >
        <div className="grid gap-8 md:grid-cols-[minmax(0,55%)_minmax(260px,40%)]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-3">
              <h3 className="text-[24px] font-medium leading-[1.25] tracking-[-0.03em] text-ink md:text-[20px]">
                {item.name}
              </h3>
              <span className="text-[14px] text-ink-faint md:text-[16px]">{item.year}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <HackathonBadge accent={item.highlight}>{item.result}</HackathonBadge>
              <HackathonBadge>{item.role}</HackathonBadge>
              <HackathonBadge>{item.teamSize}</HackathonBadge>
            </div>
          </div>

          <div className="min-w-0 space-y-4 text-[14px] leading-[1.65] text-ink-muted md:text-[15px]">
            <div>
              <span className="mb-1 block font-medium text-ink">Problem:</span>
              <p>{item.problem}</p>
            </div>
            <div>
              <span className="mb-1 block font-medium text-ink">Built:</span>
              <p>{item.built}</p>
            </div>
            <div>
              <span className="mb-1 block font-medium text-ink">Learning:</span>
              <p>{item.learning}</p>
            </div>
          </div>
        </div>
      </article>
    </FadeUp>
  );
}

export default function HackathonsSection() {
  return (
    <section className="section-anchor section-shell border-b border-white/[0.04]" id="hackathons">
      <FadeUp delay={0.02}>
        <header className="mb-8 md:mb-10">
          <h2 className="font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-ink-faint">PROOF OF WORK</h2>
          <p className="mt-4 max-w-[880px] text-[18px] leading-[1.55] tracking-[-0.02em] text-ink-muted md:text-[16px]">
            3 competitions. 2 Top-10 finishes. Real problems. Built under pressure.
          </p>
        </header>
      </FadeUp>

      <div className="space-y-4">
        {hackathons.map((item, index) => (
          <HackathonCard delay={0.08 + index * 0.06} item={item} key={item.id} />
        ))}
      </div>
    </section>
  );
}
