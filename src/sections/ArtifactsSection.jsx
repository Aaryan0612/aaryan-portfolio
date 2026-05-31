import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FileBadge2, X } from "lucide-react";
import FadeUp from "../components/motion/FadeUp";
import { featuredArtifact, secondaryArtifacts } from "../data/artifacts";
import { cn } from "../lib/cn";

function ArtifactModal({ artifact, onClose }) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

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
      className="fixed inset-0 z-[80] flex items-start justify-center bg-[rgba(10,10,11,0.42)] px-4 pb-8 pt-24 backdrop-blur-xl"
      exit={{ opacity: 0 }}
      initial={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="max-h-[calc(100vh-7rem)] w-full max-w-5xl overflow-hidden rounded-[24px] border border-white/10 bg-surface-3 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        onClick={(event) => event.stopPropagation()}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-start justify-between gap-6 border-b border-white/10 p-6 md:p-8">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent">{artifact.artifactNumber}</p>
            <h3 className="mt-3 text-[30px] font-medium leading-[1.08] tracking-[-0.04em] text-ink md:text-[42px]">{artifact.title}</h3>
            <p className="mt-4 max-w-[760px] text-[15px] leading-[1.75] text-ink-muted md:text-[16px]">{artifact.description}</p>
          </div>

          <button
            aria-label="Close artifact modal"
            className="focus-ring shrink-0 rounded-full border border-white/10 bg-white/[0.04] p-2 text-ink-faint transition-colors hover:bg-white/[0.08] hover:text-ink"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[calc(100vh-14rem)] overflow-y-auto bg-surface-1 p-4 md:p-6">
          <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_250px]">
            <div className="overflow-hidden rounded-[18px] border border-white/8 bg-black">
              <iframe
                className="h-[74vh] min-h-[520px] w-full bg-white"
                src={`${artifact.file}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
                title={`${artifact.title} preview`}
              />
            </div>

            <div className="rounded-[18px] border border-white/[0.08] bg-surface-2 p-5 md:p-6">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">Organization</p>
              <p className="mt-2 text-[15px] leading-[1.7] text-ink">{artifact.organization}</p>

              <p className="mt-6 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">Issue Date</p>
              <p className="mt-2 text-[15px] leading-[1.7] text-ink">{artifact.issueDate || "Not specified"}</p>

              <p className="mt-6 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">Description</p>
              <p className="mt-2 text-[15px] leading-[1.7] text-ink-muted">{artifact.summary}</p>

              <a
                className="focus-ring mt-8 inline-flex items-center gap-2 rounded-[10px] bg-white px-4 py-2 text-[13px] font-medium text-black transition-colors hover:bg-white/90"
                href={artifact.file}
                rel="noreferrer"
                target="_blank"
              >
                Download Artifact
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ArtifactPreviewPanel({ featured = false, organization }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_45%),linear-gradient(180deg,rgba(255,255,255,0.03)_0%,rgba(255,255,255,0.01)_100%)]",
        featured ? "min-h-[320px] p-7 md:min-h-[380px] md:p-8" : "min-h-[220px] p-5"
      )}
    >
      <div className="absolute inset-x-6 top-6 h-px bg-white/[0.08]" />
      <div className="absolute inset-x-6 top-12 h-px bg-white/[0.06]" />
      <div className="absolute bottom-0 right-0 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(124,111,247,0.18),transparent_68%)] blur-2xl" />

      <div className="relative flex h-full flex-col justify-between">
        <div>
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] border border-white/[0.08] bg-white/[0.03] text-accent">
            <FileBadge2 className="h-6 w-6" />
          </div>
          <p className="mt-6 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">Certificate Preview</p>
        </div>

        <div className="space-y-3">
          <div className="h-px w-full bg-white/[0.08]" />
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">Issuer</span>
            <span className="text-right text-[14px] text-ink-muted">{organization}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedArtifactCard({ artifact, onOpen }) {
  return (
    <article
      className="interactive-card-featured cursor-pointer overflow-hidden rounded-[28px] border border-white/[0.1] bg-surface-1"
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
      <div className="grid gap-0 md:grid-cols-[minmax(0,1.2fr)_minmax(320px,0.8fr)]">
        <div className="flex flex-col justify-between p-8 md:p-10 lg:p-12">
          <div>
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-accent/25 bg-accent-subtle px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent">
                {artifact.badge}
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">{artifact.artifactNumber}</span>
            </div>
            <h3 className="mt-6 max-w-[620px] text-[36px] font-medium leading-[1.08] tracking-[-0.04em] text-ink md:text-[48px]">
              {artifact.title}
            </h3>
            <p className="mt-5 max-w-[620px] text-[18px] leading-[1.68] tracking-[-0.015em] text-ink-muted">{artifact.description}</p>
          </div>

          <div className="mt-10 border-t border-white/[0.06] pt-6">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">{artifact.organization}</p>
            <p className="mt-2 text-[15px] leading-[1.75] text-ink-muted">{artifact.issueDate}</p>
          </div>
        </div>

        <div className="p-6 md:p-8 lg:p-10">
          <ArtifactPreviewPanel featured organization={artifact.organization} />
        </div>
      </div>
    </article>
  );
}

function SecondaryArtifactCard({ artifact, onOpen }) {
  return (
    <article
      className="interactive-card cursor-pointer rounded-[22px] border border-hairline bg-surface-1 p-6 md:p-7"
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
      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink-faint">{artifact.artifactNumber}</span>
      <h3 className="mt-4 text-[28px] font-medium leading-[1.1] tracking-[-0.035em] text-ink">{artifact.title}</h3>
      <p className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent">{artifact.organization}</p>
      <p className="mt-4 text-[15px] leading-[1.72] text-ink-muted">{artifact.description}</p>
      <div className="mt-7">
        <ArtifactPreviewPanel organization={artifact.organization} />
      </div>
    </article>
  );
}

export default function ArtifactsSection() {
  const [activeArtifactId, setActiveArtifactId] = useState("");
  const activeArtifact = [featuredArtifact, ...secondaryArtifacts].find((artifact) => artifact.id === activeArtifactId);

  return (
    <section className="section-anchor section-shell border-b border-white/[0.04]" id="artifacts">
      <FadeUp delay={0.02}>
        <header className="mb-12 md:mb-14">
          <span className="mono-label text-[11px] tracking-[0.1em] text-ink-faint">PROOF OF WORK</span>
          <h2 className="mt-5 max-w-[920px] text-[42px] font-medium leading-[1.04] tracking-[-0.05em] text-ink md:text-[64px]">
            Proof that the work survived outside the laptop.
          </h2>
          <p className="mt-5 max-w-[760px] text-[18px] leading-[1.65] tracking-[-0.02em] text-ink-muted md:text-[20px]">
            Competitions, certifications, and milestones that validated the work beyond the classroom.
          </p>
        </header>
      </FadeUp>

      <FadeUp delay={0.08}>
        <FeaturedArtifactCard artifact={featuredArtifact} onOpen={() => setActiveArtifactId(featuredArtifact.id)} />
      </FadeUp>

      <div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-2 md:gap-8">
        {secondaryArtifacts.map((artifact, index) => (
          <FadeUp delay={0.14 + index * 0.06} key={artifact.id}>
            <SecondaryArtifactCard artifact={artifact} onOpen={() => setActiveArtifactId(artifact.id)} />
          </FadeUp>
        ))}
      </div>

      <AnimatePresence>
        {activeArtifact ? <ArtifactModal artifact={activeArtifact} onClose={() => setActiveArtifactId("")} /> : null}
      </AnimatePresence>
    </section>
  );
}
