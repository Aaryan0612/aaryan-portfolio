import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import FadeUp from "../components/motion/FadeUp";
import { creativeGallery, creativeShowcases, featuredCreativeWork } from "../data/creative";
import { cn } from "../lib/cn";
import { PORTFOLIO_EVENT_OPEN_CREATIVE } from "../lib/portfolioEvents";

const MEDIUM_SHOWCASES = [
  {
    id: "medium-hindi-campaign",
    title: "Campaign Localisation",
    subtitle: "Hindi campaign visual designed for attention and recall.",
    image: "/creative/befit-hindi-campaign.png",
    alt: "Hindi campaign artwork for Befit Behit",
    category: "Social",
    fullWork: "/creative-docs/befit-hindi-campaign.pdf",
  },
  {
    id: "medium-marathi-campaign",
    title: "Regional Adaptation",
    subtitle: "Marathi campaign execution with the same system logic.",
    image: "/creative/befit-marathi-campaign.png",
    alt: "Marathi campaign artwork for Befit Behit",
    category: "Social",
    fullWork: "/creative-docs/befit-marathi-campaign.pdf",
  },
];

const FULL_WIDTH_SHOWCASE = {
  id: "full-banner-variant",
  title: "Designed to land fast, read clearly, and stay memorable.",
  subtitle: "A wider promotional extension of the Befit Behit visual system.",
  category: "Brand",
  image: "/creative/befit-banner-variant.png",
  alt: "Full-width Befit Behit banner variant",
  fullWork: "/creative-docs/befit-banner-variant.pdf",
};

function CreativeWorkModal({ work, onClose }) {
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
        className="max-h-[calc(100vh-7rem)] w-full max-w-6xl overflow-hidden rounded-[24px] border border-white/10 bg-surface-3 shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        onClick={(event) => event.stopPropagation()}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="flex items-start justify-between gap-6 border-b border-white/10 p-6 md:p-8">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-accent">{work.category}</p>
            <h3 className="mt-3 text-[30px] font-medium leading-[1.08] tracking-[-0.04em] text-ink md:text-[42px]">{work.title}</h3>
            <p className="mt-4 max-w-[760px] text-[15px] leading-[1.75] text-ink-muted md:text-[16px]">
              {work.description ?? work.subtitle ?? featuredCreativeWork.description}
            </p>
          </div>

          <button
            aria-label="Close creative work modal"
            className="focus-ring shrink-0 rounded-full border border-white/10 bg-white/[0.04] p-2 text-ink-faint transition-colors hover:bg-white/[0.08] hover:text-ink"
            onClick={onClose}
            type="button"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[calc(100vh-14rem)] overflow-y-auto bg-surface-1 p-4 md:p-6">
          <div className="overflow-hidden rounded-[18px] border border-white/8 bg-black">
            {work.fullWork ? (
              <iframe
                className="h-[78vh] min-h-[560px] w-full bg-white"
                src={`${work.fullWork}#toolbar=0&navpanes=0&scrollbar=1&view=FitH`}
                title={`${work.title} full work preview`}
              />
            ) : (
              <img alt={work.alt} className="h-auto w-full object-contain" src={work.image ?? work.src} />
            )}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              className="focus-ring inline-flex items-center gap-2 rounded-[10px] bg-white px-4 py-2 text-[13px] font-medium text-black transition-colors hover:bg-white/90"
              href={work.fullWork ?? work.image ?? work.src}
              rel="noreferrer"
              target="_blank"
            >
              Open Full Work
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ClickableCreativeCard({ children, className = "", onOpen }) {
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

export default function CreativeSection() {
  const [activeWork, setActiveWork] = useState(null);

  useEffect(() => {
    function handleOpenCreative(event) {
      const workId = event.detail?.id;
      const matchedWork = creativeShowcases.find((work) => work.id === workId);

      if (matchedWork) {
        setActiveWork(matchedWork);
      }
    }

    window.addEventListener(PORTFOLIO_EVENT_OPEN_CREATIVE, handleOpenCreative);
    return () => window.removeEventListener(PORTFOLIO_EVENT_OPEN_CREATIVE, handleOpenCreative);
  }, []);

  return (
    <section className="section-anchor section-shell border-b border-white/[0.04]" id="creative">
      <FadeUp delay={0.02}>
        <header className="mb-12 flex flex-col gap-4 md:mb-16">
          <span className="mono-label text-[11px] tracking-[0.1em] text-ink-faint">VISUAL SYSTEMS</span>
          <h2 className="max-w-[900px] text-[42px] font-medium leading-[1.04] tracking-[-0.05em] text-ink md:text-[64px]">
            Design work that behaves like a studio system, not a side gallery.
          </h2>
          <p className="max-w-[720px] text-[18px] leading-[1.65] tracking-[-0.02em] text-ink-muted md:text-[20px]">
            The creative side of the portfolio should feel like artwork, brand thinking, and campaign execution meeting in one place.
          </p>
        </header>
      </FadeUp>

      <div className="space-y-6 md:space-y-8">
        <FadeUp delay={0.08}>
          <article className="overflow-hidden rounded-[28px] border border-white/[0.08] bg-surface-1">
            <div className="grid gap-0 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <div className="flex flex-col justify-between p-8 md:p-10 lg:p-12">
                <div>
                  <div className="flex flex-wrap gap-2">
                    {featuredCreativeWork.labels.map((label) => (
                      <span
                        className="rounded-full border border-hairline bg-surface-2 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink"
                        key={label}
                      >
                        {label}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-6 text-[34px] font-medium leading-[1.08] tracking-[-0.04em] text-ink md:text-[42px]">
                    {featuredCreativeWork.title}
                  </h3>
                  <p className="mt-5 max-w-[560px] text-[17px] leading-[1.7] tracking-[-0.015em] text-ink-muted md:text-[18px]">
                    {featuredCreativeWork.description}
                  </p>
                </div>

                <div className="mt-10">
                  <div className="flex flex-wrap gap-2">
                    {featuredCreativeWork.deliverables.map((item) => (
                      <span
                        className="rounded-[8px] border border-hairline bg-surface-2 px-3 py-2 font-mono text-[11px] font-medium tracking-[0.02em] text-ink"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-8 border-t border-white/[0.06] pt-6">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">What This Proves</p>
                    <p className="mt-3 max-w-[520px] text-[15px] leading-[1.7] text-ink-muted">{featuredCreativeWork.proof}</p>
                    <p className="mt-6 font-mono text-[11px] font-medium tracking-[0.02em] text-ink-faint">
                      {featuredCreativeWork.tools.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid min-h-[520px] grid-cols-2 grid-rows-2 gap-px bg-black/20">
                {featuredCreativeWork.images.map((image) => (
                  <ClickableCreativeCard className="group relative overflow-hidden bg-surface-2" key={image.id} onOpen={() => setActiveWork(image)}>
                    <img
                      alt={image.alt}
                      className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                      loading="lazy"
                      src={image.src}
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.06)_0%,rgba(10,10,11,0.24)_100%)] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                  </ClickableCreativeCard>
                ))}
              </div>
            </div>
          </article>
        </FadeUp>

        <FadeUp delay={0.12}>
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {MEDIUM_SHOWCASES.map((item) => (
              <ClickableCreativeCard className="overflow-hidden rounded-[24px] border border-hairline bg-surface-1" key={item.id} onOpen={() => setActiveWork(item)}>
                <div className="group relative aspect-[4/3] overflow-hidden">
                  <img
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                    src={item.image}
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.04)_0%,rgba(10,10,11,0.72)_100%)]" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                    <h3 className="text-[24px] font-medium leading-[1.15] tracking-[-0.03em] text-ink md:text-[28px]">{item.title}</h3>
                    <p className="mt-3 max-w-[420px] text-[15px] leading-[1.65] text-white/72">{item.subtitle}</p>
                  </div>
                </div>
              </ClickableCreativeCard>
            ))}
          </div>
        </FadeUp>

        <FadeUp delay={0.16}>
          <ClickableCreativeCard
            className="overflow-hidden rounded-[28px] border border-hairline bg-surface-1"
            onOpen={() => setActiveWork(FULL_WIDTH_SHOWCASE)}
          >
            <div className="group relative aspect-[16/8] overflow-hidden">
              <img
                alt={FULL_WIDTH_SHOWCASE.alt}
                className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                loading="lazy"
                src={FULL_WIDTH_SHOWCASE.image}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.02)_0%,rgba(10,10,11,0.72)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-white/64">Full-Width Showcase</span>
                <h3 className="mt-3 text-[32px] font-medium leading-[1.08] tracking-[-0.04em] text-white md:text-[44px]">{FULL_WIDTH_SHOWCASE.title}</h3>
              </div>
            </div>
          </ClickableCreativeCard>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="grid gap-6 md:grid-cols-[1fr_0.88fr_1.12fr] md:grid-rows-[260px_220px]">
            <ClickableCreativeCard
              className="overflow-hidden rounded-[22px] border border-hairline bg-surface-1 md:row-span-1"
              onOpen={() => setActiveWork(creativeGallery[1])}
            >
              <div className="group relative h-full overflow-hidden">
                <img
                  alt={creativeGallery[1].alt}
                  className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  src={creativeGallery[1].image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.03)_0%,rgba(10,10,11,0.7)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-white/64">{creativeGallery[1].category}</p>
                  <p className="mt-2 text-[20px] font-medium leading-[1.25] tracking-[-0.02em] text-white">{creativeGallery[1].title}</p>
                </div>
              </div>
            </ClickableCreativeCard>

            <ClickableCreativeCard
              className="overflow-hidden rounded-[22px] border border-hairline bg-surface-1 md:row-span-2"
              onOpen={() => setActiveWork(creativeGallery[0])}
            >
              <div className="group relative h-full overflow-hidden">
                <img
                  alt={creativeGallery[0].alt}
                  className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  src={creativeGallery[0].image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.03)_0%,rgba(10,10,11,0.72)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-white/64">{creativeGallery[0].category}</p>
                  <p className="mt-2 text-[20px] font-medium leading-[1.25] tracking-[-0.02em] text-white">{creativeGallery[0].title}</p>
                </div>
              </div>
            </ClickableCreativeCard>

            <ClickableCreativeCard
              className="overflow-hidden rounded-[22px] border border-hairline bg-surface-1 md:col-span-1"
              onOpen={() => setActiveWork(creativeGallery[2])}
            >
              <div className="group relative h-full overflow-hidden">
                <img
                  alt={creativeGallery[2].alt}
                  className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  src={creativeGallery[2].image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.03)_0%,rgba(10,10,11,0.68)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-white/64">{creativeGallery[2].category}</p>
                  <p className="mt-2 text-[20px] font-medium leading-[1.25] tracking-[-0.02em] text-white">{creativeGallery[2].title}</p>
                </div>
              </div>
            </ClickableCreativeCard>

            <ClickableCreativeCard
              className="overflow-hidden rounded-[22px] border border-hairline bg-surface-1 md:col-span-2"
              onOpen={() => setActiveWork(creativeGallery[3])}
            >
              <div className="group relative h-full overflow-hidden">
                <img
                  alt={creativeGallery[3].alt}
                  className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  src={creativeGallery[3].image}
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.03)_0%,rgba(10,10,11,0.68)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-white/64">{creativeGallery[3].category}</p>
                  <p className="mt-2 text-[20px] font-medium leading-[1.25] tracking-[-0.02em] text-white">{creativeGallery[3].title}</p>
                </div>
              </div>
            </ClickableCreativeCard>
          </div>
        </FadeUp>
      </div>

      <AnimatePresence>{activeWork ? <CreativeWorkModal key={activeWork.id} onClose={() => setActiveWork(null)} work={activeWork} /> : null}</AnimatePresence>
    </section>
  );
}
