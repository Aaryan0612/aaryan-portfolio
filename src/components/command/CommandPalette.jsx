import { useEffect, useMemo, useRef, useState } from "react";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import { getCommandGroups, rankCommandMatch } from "../../constants/navigation";
import { useCommand } from "../../context/CommandContext";
import { useReducedMotionSafe } from "../../hooks/useReducedMotionSafe";
import { cn } from "../../lib/cn";

function Kbd({ children }) {
  return (
    <kbd className="rounded-[4px] border border-white/8 bg-surface-1 px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
      {children}
    </kbd>
  );
}

export default function CommandPalette() {
  const { isOpen, close } = useCommand();
  const reducedMotion = useReducedMotionSafe();
  const [query, setQuery] = useState("");
  const containerRef = useRef(null);
  const groups = useMemo(() => getCommandGroups(), []);

  useEffect(() => {
    if (!isOpen) return;

    window.__lenis?.stop?.();

    return () => {
      window.__lenis?.start?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setQuery("");
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    function onPointerDown(event) {
      if (!containerRef.current?.contains(event.target)) {
        close();
      }
    }

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [close, isOpen]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-[rgba(10,10,11,0.7)] px-4 pt-28 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            ref={containerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.98 }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="w-full max-w-[840px] overflow-hidden rounded-[12px] border border-white/12 bg-surface-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
          >
            <Command
              label="Command palette"
              className="overflow-hidden"
              shouldFilter={true}
              filter={(value, search, keywords) => {
                const [type = "navigation", ...labelParts] = value.split("::");
                const label = labelParts.join("::");
                return rankCommandMatch(label, search, keywords, type);
              }}
            >
              <div className="flex h-14 items-center gap-3 border-b border-hairline px-4">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 15 15"
                  className="h-4 w-4 shrink-0 text-ink-faint"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M11 11L14 14" />
                  <circle cx="6.5" cy="6.5" r="5" />
                </svg>
                <Command.Input
                  autoFocus
                  value={query}
                  onValueChange={setQuery}
                  placeholder="Search projects, creative work, skills, or commands..."
                  className="w-full border-none bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-faint"
                />
                <button type="button" aria-label="Close command palette" onClick={close}>
                  <Kbd>esc</Kbd>
                </button>
              </div>

              <Command.List className="max-h-[430px] overflow-y-auto px-4 py-3">
                <Command.Empty className="px-2 py-8 text-center text-sm text-ink-muted">
                  No results found.
                </Command.Empty>

                {groups
                  .filter((group) => group.label !== "Hidden" || query.trim())
                  .map((group) => (
                  <Command.Group key={group.label} heading={group.label} className="mb-5">
                    <div className="mono-label px-2 pb-2 text-ink-faint">{group.label}</div>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const Icon = item.icon;

                        return (
                          <Command.Item
                            key={item.id}
                            value={`${item.type}::${item.searchText ?? item.label}`}
                            keywords={item.keywords ?? []}
                            onSelect={() => {
                              item.action();
                              close();
                            }}
                            className={cn(
                              "group flex min-h-13 cursor-pointer items-center justify-between rounded-[8px] px-4 py-3 text-ink outline-none transition-colors",
                              "data-[selected=true]:bg-[rgba(124,111,247,0.10)] data-[selected=true]:text-accent"
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <Icon
                                size={16}
                                strokeWidth={1.8}
                                className="text-ink-faint transition-colors group-data-[selected=true]:text-accent"
                              />
                              <div>
                                <span className="text-[14px] font-medium">{item.label}</span>
                                {item.description ? (
                                  <p className="mt-1 text-[12px] leading-[1.5] text-ink-faint group-data-[selected=true]:text-ink-muted">
                                    {item.description}
                                  </p>
                                ) : null}
                              </div>
                            </div>
                            {item.shortcut ? (
                              <span className="font-mono text-[12px] text-ink-faint group-data-[selected=true]:text-accent">
                                {item.shortcut}
                              </span>
                            ) : null}
                          </Command.Item>
                        );
                      })}
                    </div>
                  </Command.Group>
                ))}
              </Command.List>

              <div className="flex items-center justify-between border-t border-hairline bg-surface-1 px-4 py-3">
                <div className="flex items-center gap-3 font-mono text-[12px] text-ink-muted">
                  <span className="flex items-center gap-1">
                    <Kbd>↑</Kbd>
                    <Kbd>↓</Kbd>
                    <span>to navigate</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Kbd>↵</Kbd>
                    <span>to select</span>
                  </span>
                </div>
                <span className="font-mono text-[12px] text-ink-faint">Aaryan Kuchekar</span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
