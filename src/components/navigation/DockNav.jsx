import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
  const [hoveredIndex, setHoveredIndex] = useState(-1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  function getDockScale(index) {
    if (hoveredIndex === -1) return 1;
    const distance = Math.abs(hoveredIndex - index);
    if (distance === 0) return 1.25;
    if (distance === 1) return 1.12;
    if (distance === 2) return 1.05;
    return 1;
  }

  return (
    <>
      <nav
        aria-label="Main"
        className="fixed left-1/2 top-4 z-50 hidden w-[min(calc(100%-32px),1030px)] -translate-x-1/2 rounded-[var(--radius-pill)] border border-white/8 bg-[rgba(17,17,19,0.86)] px-4 py-3 backdrop-blur-[14px] md:block"
      >
        <div className="flex items-center gap-4 lg:gap-6">
          <div className="hidden shrink-0 items-center gap-4 lg:flex">
            <DockMonogram />
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">Aaryan Kuchekar</span>
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-between gap-2 lg:justify-start lg:gap-5 xl:gap-8">
            {NAV_ITEMS.map((item, index) => {
              const isActive = activeSection === item.id;

              return (
                <motion.a
                  key={item.id}
                  href={item.anchor}
                  aria-current={isActive ? "page" : undefined}
                  onHoverStart={() => setHoveredIndex(index)}
                  onHoverEnd={() => setHoveredIndex(-1)}
                  animate={{ scale: getDockScale(index) }}
                  transition={{ type: "spring", stiffness: 340, damping: 26, mass: 0.75 }}
                  className={cn(
                    "focus-ring group relative rounded-full px-3 py-2 text-[14px] font-medium tracking-[-0.01em] transition-all duration-200 ease-out lg:text-[15px] xl:text-[16px]",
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
                </motion.a>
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

      <div className="fixed inset-x-4 top-4 z-50 md:hidden">
        <div className="rounded-[999px] border border-white/8 bg-[rgba(17,17,19,0.9)] px-5 py-4 shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-[16px]">
          <div className="flex items-center justify-between gap-4">
            <DockMonogram />
            <button
              aria-expanded={mobileMenuOpen}
              aria-label="Open navigation menu"
              className="focus-ring rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-white/[0.06]"
              onClick={() => setMobileMenuOpen(true)}
              type="button"
            >
              Menu
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[70] md:hidden"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-[rgba(10,10,11,0.66)] backdrop-blur-[18px]" onClick={() => setMobileMenuOpen(false)} />

            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-x-0 bottom-0 top-0 flex flex-col bg-[rgba(12,12,14,0.96)] px-6 pb-8 pt-6"
              exit={{ opacity: 0, y: 18 }}
              initial={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <DockMonogram />
                  <span className="text-[15px] font-semibold tracking-[-0.02em] text-ink">Navigation</span>
                </div>

                <button
                  aria-label="Close navigation menu"
                  className="focus-ring rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2.5 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-white/[0.06]"
                  onClick={() => setMobileMenuOpen(false)}
                  type="button"
                >
                  Close
                </button>
              </div>

              <div className="mt-8 flex flex-1 flex-col justify-center gap-3">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeSection === item.id;

                  return (
                    <motion.a
                      key={item.id}
                      href={item.anchor}
                      animate={{ opacity: 1, y: 0 }}
                      className={cn(
                        "focus-ring rounded-[22px] border px-5 py-5 text-[30px] font-medium leading-none tracking-[-0.04em] transition-colors",
                        isActive
                          ? "border-[rgba(124,111,247,0.24)] bg-[rgba(124,111,247,0.09)] text-accent shadow-[0_0_28px_rgba(124,111,247,0.08)]"
                          : "border-white/[0.08] bg-white/[0.02] text-ink hover:bg-white/[0.04]"
                      )}
                      initial={{ opacity: 0, y: 12 }}
                      onClick={() => setMobileMenuOpen(false)}
                      transition={{ duration: 0.18, delay: index * 0.03, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {item.label}
                    </motion.a>
                  );
                })}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <button
                  className="focus-ring rounded-[18px] border border-white/[0.08] bg-white/[0.03] px-4 py-4 text-left"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    open();
                  }}
                  type="button"
                >
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">Quick Action</span>
                  <span className="mt-2 block text-[18px] font-medium tracking-[-0.02em] text-ink">Command Palette</span>
                </button>

                <div className="rounded-[18px] border border-white/[0.08] bg-white/[0.03] px-4 py-4">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">Current Section</span>
                  <span className="mt-2 block text-[18px] font-medium tracking-[-0.02em] text-ink">
                    {NAV_ITEMS.find((item) => item.id === activeSection)?.label ?? "Home"}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
