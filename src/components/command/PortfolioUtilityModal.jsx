import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { skills } from "../../data/skills";
import { status } from "../../data/status";
import {
  PORTFOLIO_EVENT_OPEN_SKILL,
  PORTFOLIO_EVENT_OPEN_STATUS,
  PORTFOLIO_EVENT_OPEN_WHO,
} from "../../lib/portfolioEvents";

function scrollToAnchor(anchor) {
  document.querySelector(anchor)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function UtilityModalFrame({ children, onClose, title, eyebrow }) {
  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      animate={{ opacity: 1 }}
      aria-modal="true"
      className="fixed inset-0 z-[85] flex items-start justify-center bg-[rgba(10,10,11,0.42)] px-4 pb-8 pt-24 backdrop-blur-xl"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="w-full max-w-2xl overflow-hidden rounded-[24px] border border-white/10 bg-surface-3 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        onClick={(event) => event.stopPropagation()}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-start justify-between gap-6 border-b border-white/10 p-6 md:p-8">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent">{eyebrow}</p>
            <h3 className="mt-3 text-[28px] font-medium leading-[1.08] tracking-[-0.04em] text-ink md:text-[36px]">{title}</h3>
          </div>

          <button
            aria-label="Close utility modal"
            className="focus-ring shrink-0 rounded-full border border-white/10 bg-white/[0.04] p-2 text-ink-faint transition-colors hover:bg-white/[0.08] hover:text-ink"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="bg-surface-1 p-6 md:p-8">{children}</div>
      </motion.div>
    </motion.div>
  );
}

function StatusView() {
  const rows = [
    { label: "Current Build", value: status.currentBuild },
    { label: "Current Obsession", value: status.currentObsession },
    { label: "Learning", value: status.learning },
    { label: "Status", value: status.status },
    { label: "Last Updated", value: status.updated },
  ];

  return (
    <div className="space-y-4">
      {rows.map((row) => (
        <div className="rounded-[16px] border border-white/[0.08] bg-surface-2 px-5 py-4" key={row.label}>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">{row.label}</p>
          <p className="mt-2 text-[18px] font-medium tracking-[-0.02em] text-ink">{row.value}</p>
        </div>
      ))}
    </div>
  );
}

function SkillView({ onClose, skill }) {
  return (
    <div className="space-y-5">
      <p className="text-[16px] leading-[1.75] text-ink-muted">{skill.summary}</p>

      <div className="rounded-[18px] border border-white/[0.08] bg-surface-2 p-5">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">Evidence In Portfolio</p>
        <ul className="mt-4 space-y-2 text-[15px] leading-[1.7] text-ink">
          {skill.evidence.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <button
        className="focus-ring inline-flex items-center gap-2 rounded-[10px] border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:bg-white/[0.06]"
        onClick={() => {
          onClose();
          window.setTimeout(() => {
            scrollToAnchor(skill.anchor);
          }, 120);
        }}
        type="button"
      >
        Jump To Evidence
        <ArrowUpRight className="h-4 w-4" />
      </button>
    </div>
  );
}

function WhoView() {
  return (
    <div className="space-y-4 rounded-[18px] border border-accent/16 bg-[rgba(124,111,247,0.07)] p-5">
      <p className="text-[22px] font-medium tracking-[-0.03em] text-ink">Version 0.1</p>
      <div>
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent">Known bugs</p>
        <p className="mt-2 text-[15px] leading-[1.75] text-ink-muted">
          Overthinking
          <br />
          Perfectionism
        </p>
      </div>
      <div>
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent">Patch notes</p>
        <p className="mt-2 text-[15px] leading-[1.75] text-ink-muted">Learning faster than before.</p>
      </div>
      <div>
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent">Current status</p>
        <p className="mt-2 text-[15px] leading-[1.75] text-ink-muted">Still shipping.</p>
      </div>
    </div>
  );
}

export default function PortfolioUtilityModal() {
  const [modalState, setModalState] = useState({ type: "", payload: "" });

  useEffect(() => {
    function handleStatus(event) {
      setModalState({ type: "status", payload: event.detail?.view ?? "status" });
    }

    function handleSkill(event) {
      setModalState({ type: "skill", payload: event.detail?.id ?? "" });
    }

    function handleWho() {
      setModalState({ type: "who", payload: "" });
    }

    window.addEventListener(PORTFOLIO_EVENT_OPEN_STATUS, handleStatus);
    window.addEventListener(PORTFOLIO_EVENT_OPEN_SKILL, handleSkill);
    window.addEventListener(PORTFOLIO_EVENT_OPEN_WHO, handleWho);

    return () => {
      window.removeEventListener(PORTFOLIO_EVENT_OPEN_STATUS, handleStatus);
      window.removeEventListener(PORTFOLIO_EVENT_OPEN_SKILL, handleSkill);
      window.removeEventListener(PORTFOLIO_EVENT_OPEN_WHO, handleWho);
    };
  }, []);

  const activeSkill = useMemo(() => skills.find((skill) => skill.id === modalState.payload), [modalState.payload]);

  function closeModal() {
    setModalState({ type: "", payload: "" });
  }

  return (
    <AnimatePresence>
      {modalState.type === "status" ? (
        <UtilityModalFrame eyebrow="Portfolio Status" onClose={closeModal} title="Current Operating Snapshot">
          <StatusView />
        </UtilityModalFrame>
      ) : null}

      {modalState.type === "skill" && activeSkill ? (
        <UtilityModalFrame eyebrow="Skill Detail" onClose={closeModal} title={activeSkill.title}>
          <SkillView onClose={closeModal} skill={activeSkill} />
        </UtilityModalFrame>
      ) : null}

      {modalState.type === "who" ? (
        <UtilityModalFrame eyebrow="Identity Check" onClose={closeModal} title="Still under active development.">
          <WhoView />
        </UtilityModalFrame>
      ) : null}
    </AnimatePresence>
  );
}
