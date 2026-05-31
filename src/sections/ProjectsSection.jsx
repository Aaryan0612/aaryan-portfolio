import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import FadeUp from "../components/motion/FadeUp";
import { Badge } from "../components/ui/badge";
import { cn } from "../lib/cn";
import { projectLab, projects } from "../data/projects";
import { PORTFOLIO_EVENT_FOCUS_LAB, PORTFOLIO_EVENT_OPEN_PROJECT } from "../lib/portfolioEvents";

const STATUS_CONFIG = {
  "In Progress": {
    dot: "bg-accent",
    text: "text-accent",
    label: "In Progress",
  },
  "Hackathon Build": {
    dot: "bg-[var(--status-prototype)]",
    text: "text-[var(--status-prototype)]",
    label: "Hackathon Build",
  },
  Prototype: {
    dot: "bg-ink-faint",
    text: "text-ink-muted",
    label: "Prototype",
  },
};

const LAB_STATUS_CONFIG = {
  Validating: {
    text: "text-accent",
    border: "border-l-accent/40",
  },
  "In Development": {
    text: "text-[var(--status-prototype)]",
    border: "border-l-[var(--status-prototype)]/40",
  },
  Exploring: {
    text: "text-ink-muted",
    border: "border-l-white/12",
  },
};

function SectionRule({ left, right, className = "" }) {
  return (
    <div className={cn("mb-6 flex items-center justify-between border-b border-hairline pb-4", className)}>
      <span className="font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-ink-faint">{left}</span>
      {right ? <span className="hidden font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-ink-faint md:block">{right}</span> : null}
    </div>
  );
}

function StatusPill({ status }) {
  const config = STATUS_CONFIG[status] ?? STATUS_CONFIG.Prototype;

  return (
    <div className="mb-4 flex items-center gap-3">
      <span aria-label={config.label} className={cn("interactive-dot h-2 w-2 rounded-full", config.dot)} />
      <span className={cn("font-mono text-[11px] font-medium uppercase tracking-[0.12em]", config.text)}>{config.label}</span>
    </div>
  );
}

function PreviewPanel({ project, wide = false }) {
  return (
    <div
      className={cn(
        "rounded-[12px] border border-hairline bg-surface-2 interactive-media",
        wide ? "aspect-[4/3] p-6 md:p-8" : "aspect-video p-5"
      )}
    >
      <div className="flex h-full flex-col justify-between">
        <div>
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">Stack Snapshot</span>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.slice(0, wide ? 4 : 3).map((item) => (
              <Badge className="text-[10px]" key={item}>
                {item}
              </Badge>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">Key Learning</p>
          <p className="mt-2 text-[13px] leading-[1.65] text-ink-muted">{project.keyLearning}</p>
        </div>
      </div>
    </div>
  );
}

function ProjectDetailModal({ project, onClose }) {
  const links = Object.entries(project.links).filter(([, value]) => value);

  return (
    <motion.div
      animate={{ opacity: 1 }}
      aria-modal="true"
      className="fixed inset-0 z-[70] flex items-start justify-center bg-[rgba(10,10,11,0.42)] px-4 pb-8 pt-24 backdrop-blur-xl"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="max-h-[calc(100vh-7rem)] w-full max-w-5xl overflow-hidden rounded-[20px] border border-white/10 bg-surface-3 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        onClick={(event) => event.stopPropagation()}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-h-[calc(100vh-7rem)] overflow-y-auto">
          <div className="flex items-start justify-between gap-6 border-b border-white/10 p-6 md:p-8">
            <div className="min-w-0">
              <StatusPill status={project.status} />
              <h3 className="text-[32px] font-medium leading-[1.1] tracking-[-0.04em] text-ink md:text-[48px]">
                {project.detailTitle ?? project.title}
              </h3>
              <p className="mt-4 max-w-[760px] text-[16px] leading-[1.75] text-ink-muted">{project.summary}</p>
            </div>

            <button
              aria-label="Close project detail"
              className="focus-ring shrink-0 rounded-full border border-white/10 bg-white/[0.04] p-2 text-ink-faint transition-colors hover:bg-white/[0.08] hover:text-ink"
              onClick={onClose}
              type="button"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-8 bg-surface-1 p-6 md:grid-cols-[minmax(0,1fr)_220px] md:p-8">
            <div>
              <h4 className="font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-ink-faint">Technologies</h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <Badge className="text-[11px]" key={item}>
                    {item}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">Project Type</span>
                <span className="mt-1 block text-[14px] text-ink">{project.status}</span>
              </div>
              <div>
                <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">Focus</span>
                <span className="mt-1 block text-[14px] text-ink">{project.tags.join(" · ")}</span>
              </div>

              {links.length ? (
                <div className="flex flex-col gap-3">
                  {links.map(([label, value]) => (
                    <a
                      className="focus-ring inline-flex items-center justify-center gap-2 rounded-[10px] bg-white px-4 py-2 text-[13px] font-medium text-black transition-colors hover:bg-white/90"
                      href={value}
                      key={label}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {label === "live" ? "Visit Live Site" : label.toUpperCase()}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          <div className="bg-surface-1 px-6 pb-6 md:px-8 md:pb-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h4 className="font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-ink-faint">Project Detail</h4>
                <p className="mt-4 text-[16px] leading-[1.8] text-ink-muted">{project.keyLearning}</p>
              </div>
              <div>
                <h4 className="font-mono text-[12px] font-medium uppercase tracking-[0.16em] text-ink-faint">Implementation Focus</h4>
                <p className="mt-4 text-[16px] leading-[1.8] text-ink-muted">
                  This build is represented through its real project summary and the strongest verified lesson from the work. No additional traction claims, fake metrics, or invented adoption numbers are shown.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ClickableCard({ children, className, onOpen }) {
  return (
    <article
      className={cn("cursor-pointer", className)}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen();
        }
      }}
      role="button"
      tabIndex={0}
    >
      {children}
    </article>
  );
}

function FeaturedPrimaryCard({ project, onOpen }) {
  return (
    <ClickableCard className="interactive-card-featured rounded-[16px] border border-white/[0.1] bg-surface-1 p-8 hover:bg-surface-[rgba(17,17,19,0.96)] md:p-12" onOpen={onOpen}>
      <div className="flex flex-col gap-8 md:flex-row">
        <div className="flex min-w-0 flex-1 flex-col justify-between md:w-[60%]">
          <div>
            <StatusPill status={project.status} />
            <h3 className="text-[42px] font-medium leading-[1.08] tracking-[-0.04em] text-ink md:text-[48px]">
              {project.title}
            </h3>
            <p className="mt-4 max-w-[620px] text-[16px] leading-[1.75] text-ink-muted">{project.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge className="text-[11px]" key={tag} variant={tag === "saas" ? "accent" : "default"}>
                  {tag.replace("-", " ")}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              {project.stack.map((item, index) => (
                <span className="font-mono text-[12px] font-medium text-ink-faint" key={item}>
                  {index === 0 ? item : `· ${item}`}
                </span>
              ))}
            </div>

            <button
              aria-label={`Open ${project.title} detail`}
              className="focus-ring interactive-button inline-flex w-fit items-center gap-2 rounded-[10px] border border-hairline bg-surface-2 px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink-muted transition-colors hover:bg-surface-3 hover:text-ink"
              onClick={(event) => {
                event.stopPropagation();
                onOpen();
              }}
              type="button"
            >
              Inspect Build
              <ChevronDown className="interactive-arrow h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="md:w-[40%]">
          <PreviewPanel project={project} wide />
        </div>
      </div>
    </ClickableCard>
  );
}

function FeaturedSecondaryCard({ project, onOpen }) {
  const isHackathonHighlight = project.id === "hypermind";
  const statusTextClass = isHackathonHighlight ? "text-[#F5A623]" : "text-accent";
  const dotClass = isHackathonHighlight ? "bg-[#F5A623]" : "bg-accent";

  return (
    <ClickableCard className="interactive-card-featured flex h-full flex-col rounded-[16px] border border-hairline bg-surface-1 p-7 hover:bg-surface-2" onOpen={onOpen}>
      <div className="mb-4 flex items-center gap-3">
        <span aria-hidden="true" className={cn("interactive-dot h-2 w-2 rounded-full", dotClass)} />
        <span className={cn("font-mono text-[11px] font-medium uppercase tracking-[0.12em]", statusTextClass)}>
          {project.featuredStatus ?? project.status}
        </span>
      </div>
      <h3 className="text-[32px] font-medium leading-[1.12] tracking-[-0.03em] text-ink">{project.title}</h3>
      <p className="mt-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent">
        {project.featuredAccent ?? project.tags.join(" · ").replace(/-/g, " ")}
      </p>
      <p className="mt-4 flex-grow text-[15px] leading-[1.72] text-ink-muted">{project.summary}</p>
      <div className="mt-6">
        <PreviewPanel project={project} />
      </div>
      <button
        aria-label={`Open ${project.title} detail`}
        className="focus-ring interactive-button mt-6 inline-flex w-fit items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink-faint transition-colors hover:text-ink"
        onClick={(event) => {
          event.stopPropagation();
          onOpen();
        }}
        type="button"
      >
        Inspect Build
        <ChevronDown className="interactive-arrow h-4 w-4" />
      </button>
    </ClickableCard>
  );
}

function StandardProjectCard({ project, onOpen }) {
  return (
    <ClickableCard className="interactive-card flex h-full flex-col rounded-[12px] border border-hairline bg-surface-1 p-6 hover:bg-surface-2" onOpen={onOpen}>
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">{project.status}</span>
      <h4 className="mt-2 text-[20px] font-medium leading-[1.35] tracking-[-0.02em] text-ink">{project.title}</h4>
      <p className="mt-2 flex-grow text-[14px] leading-[1.65] text-ink-muted">{project.summary}</p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {project.stack.slice(0, 3).map((item, index) => (
          <span className="font-mono text-[12px] font-medium text-ink-faint" key={item}>
            {index === 0 ? item : `· ${item}`}
          </span>
        ))}
      </div>
      <button
        aria-label={`Open ${project.title} detail`}
        className="focus-ring interactive-button mt-6 inline-flex w-fit items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-ink-faint transition-colors hover:text-ink"
        onClick={(event) => {
          event.stopPropagation();
          onOpen();
        }}
        type="button"
      >
        Inspect Build
        <ChevronDown className="interactive-arrow h-4 w-4" />
      </button>
    </ClickableCard>
  );
}

export default function ProjectsSection() {
  const [modalProjectId, setModalProjectId] = useState("");
  const [highlightedLabId, setHighlightedLabId] = useState("");
  const orderedProjects = [...projects].sort((a, b) => a.order - b.order);
  const primaryProject = orderedProjects[0];
  const secondaryFeatured = orderedProjects.slice(1, 3);
  const standardProjects = orderedProjects.slice(3);
  const modalProject = projects.find((project) => project.id === modalProjectId);

  useEffect(() => {
    if (!modalProjectId) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeydown(event) {
      if (event.key === "Escape") {
        setModalProjectId("");
      }
    }

    window.addEventListener("keydown", handleKeydown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeydown);
    };
  }, [modalProjectId]);

  useEffect(() => {
    function handleOpenProject(event) {
      const projectId = event.detail?.id;

      if (!projectId || !projects.some((project) => project.id === projectId)) {
        return;
      }

      setModalProjectId(projectId);
    }

    function handleFocusLab(event) {
      const projectId = event.detail?.id;

      if (!projectId || !projectLab.some((project) => project.id === projectId)) {
        return;
      }

      setHighlightedLabId(projectId);
      window.setTimeout(() => {
        setHighlightedLabId((current) => (current === projectId ? "" : current));
      }, 1800);
    }

    window.addEventListener(PORTFOLIO_EVENT_OPEN_PROJECT, handleOpenProject);
    window.addEventListener(PORTFOLIO_EVENT_FOCUS_LAB, handleFocusLab);

    return () => {
      window.removeEventListener(PORTFOLIO_EVENT_OPEN_PROJECT, handleOpenProject);
      window.removeEventListener(PORTFOLIO_EVENT_FOCUS_LAB, handleFocusLab);
    };
  }, []);

  return (
    <section className={cn("section-anchor section-shell border-b border-white/[0.04]", modalProjectId && "projects-modal-open")} id="projects">
      <FadeUp delay={0.02}>
        <SectionRule left="FEATURED WORK" right="FEATURED WORK" />
      </FadeUp>

      {primaryProject ? (
        <FadeUp delay={0.08}>
          <div className="space-y-6">
            <FeaturedPrimaryCard
              onOpen={() => setModalProjectId(primaryProject.id)}
              project={primaryProject}
            />

            {secondaryFeatured.length ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {secondaryFeatured.map((project) => (
                  <FeaturedSecondaryCard
                    key={project.id}
                    onOpen={() => setModalProjectId(project.id)}
                    project={project}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </FadeUp>
      ) : null}

      <FadeUp delay={0.14}>
        <SectionRule className="mt-12" left="SELECTED BUILDS" right="SELECTED BUILDS" />
      </FadeUp>

      <FadeUp delay={0.2}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {standardProjects.map((project) => (
            <StandardProjectCard
              key={project.id}
              onOpen={() => setModalProjectId(project.id)}
              project={project}
            />
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.26}>
        <div className="mt-12">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-[12px] font-medium uppercase tracking-[0.18em] text-ink-faint">CURRENTLY BUILDING</span>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {projectLab.map((item) => {
              const config = LAB_STATUS_CONFIG[item.status];

              return (
                <article
                  className={cn(
                    "interactive-card rounded-[8px] border border-hairline border-l-2 bg-surface-1 p-4 hover:bg-surface-2",
                    config.border,
                    highlightedLabId === item.id && "border-white/[0.18] bg-white/[0.03] shadow-[0_0_0_1px_rgba(124,111,247,0.18),0_0_24px_rgba(124,111,247,0.12)]"
                  )}
                  id={`lab-${item.id}`}
                  key={item.id}
                >
                  <span className={cn("font-mono text-[10px] font-medium uppercase tracking-[0.12em]", config.text)}>
                    {item.status}
                  </span>
                  <h4 className="mt-2 text-[16px] font-medium leading-[1.35] text-ink">{item.title}</h4>
                </article>
              );
            })}
          </div>
        </div>
      </FadeUp>

      <AnimatePresence>
        {modalProject ? <ProjectDetailModal key={modalProject.id} onClose={() => setModalProjectId("")} project={modalProject} /> : null}
      </AnimatePresence>
    </section>
  );
}
