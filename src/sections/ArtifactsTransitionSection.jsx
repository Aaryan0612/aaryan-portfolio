import FadeUp from "../components/motion/FadeUp";

const TRANSITION_LINES = [
  "Some lessons become projects.",
  "Some projects become competitions.",
  "A few leave evidence.",
];

export default function ArtifactsTransitionSection() {
  return (
    <section aria-label="Artifacts transition" className="border-b border-white/[0.04] py-16 md:py-24">
      <div className="mx-auto max-w-[900px]">
        <div className="space-y-5 text-center md:space-y-6">
          {TRANSITION_LINES.map((line, index) => (
            <FadeUp delay={0.04 + index * 0.06} key={line}>
              <p className="text-[28px] font-medium leading-[1.18] tracking-[-0.035em] text-ink-muted md:text-[42px]">
                {line}
              </p>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
