import FadeUp from "../components/motion/FadeUp";
import { liveStatus } from "../data/status";

const STATUS_ITEMS = [
  { label: "Building", value: liveStatus.building },
  { label: "Learning", value: liveStatus.learning },
  { label: "Current Obsession", value: liveStatus.obsession },
  { label: "Status", value: liveStatus.status },
  { label: "Last Updated", value: liveStatus.lastUpdated },
];

export default function StatusStripSection() {
  return (
    <section className="border-b border-white/[0.04] py-12 md:py-14" aria-label="Operating mode">
      <FadeUp delay={0.02}>
        <div className="rounded-[18px] border border-hairline bg-surface-1 p-5 md:p-6">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">Operating Mode</p>
          <div className="mt-5 grid gap-4 md:grid-cols-5">
            {STATUS_ITEMS.map((item) => (
              <div className="min-w-0" key={item.label}>
                <p className="font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink-faint">{item.label}</p>
                <p className="mt-2 text-[15px] font-medium leading-[1.45] tracking-[-0.015em] text-ink md:text-[16px]">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeUp>
    </section>
  );
}
