import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { NAV_ITEMS } from "../../constants/navigation";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useCommand } from "../../context/CommandContext";
import { cn } from "../../lib/cn";

function DockMonogram() {
  return (
    <div aria-hidden="true" className="flex items-center gap-1 text-[17px] font-semibold tracking-[-0.04em] text-ink">
      <span>AK</span>
      <span className="text-accent">.</span>
    </div>
  );
}

export default function DockNav() {
  const activeSection = useActiveSection();
  const { open } = useCommand();

  return (
    <nav
      aria-label="Main"
      className="fixed left-1/2 top-4 z-50 w-[min(calc(100%-32px),1030px)] -translate-x-1/2 rounded-[var(--radius-pill)] border border-white/8 bg-[rgba(17,17,19,0.86)] px-4 py-3 backdrop-blur-[14px]"
    >
      <div className="flex items-center gap-4 md:gap-6">
        <div className="hidden shrink-0 items-center gap-4 md:flex">
          <DockMonogram />
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">Aaryan Kuchekar</span>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-between gap-2 md:justify-start md:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <a
                key={item.id}
                href={item.anchor}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "focus-ring group relative rounded-full px-3 py-2 text-[13px] font-medium tracking-[-0.01em] transition-all duration-200 ease-out md:text-[16px]",
                  "hover:scale-[1.03]",
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="dock-active-pill"
                    className="absolute inset-0 rounded-full border border-white/[0.08] bg-[rgba(124,111,247,0.08)] shadow-[0_0_14px_rgba(124,111,247,0.1)]"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  />
                ) : null}
                <span className="absolute inset-x-3 bottom-[7px] h-px origin-left scale-x-0 bg-accent transition-transform duration-200 ease-out group-hover:scale-x-100" />
                {isActive ? (
                  <motion.span
                    className="absolute inset-x-3 bottom-[7px] h-px bg-accent"
                    layoutId="dock-active-underline"
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  />
                ) : null}
                <span className={cn("relative z-10 transition-colors duration-200", isActive ? "text-accent" : "")}>{item.label}</span>
              </a>
            );
          })}
        </div>

        <button
          type="button"
          aria-label="Open command palette"
          onClick={open}
          className="focus-ring interactive-button shrink-0 rounded-full p-1 text-ink-muted transition-colors hover:text-ink"
        >
          <Search size={18} strokeWidth={2.1} />
        </button>
      </div>
    </nav>
  );
}
