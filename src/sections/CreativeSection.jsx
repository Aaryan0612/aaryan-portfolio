import { useState } from "react";
import FadeUp from "../components/motion/FadeUp";
import { cn } from "../lib/cn";
import { creativeFilters, creativeGallery, featuredCreativeWork } from "../data/creative";

function FilterButton({ active, children, onClick }) {
  return (
    <button
      aria-pressed={active}
      className={cn(
        "focus-ring rounded-full border px-4 py-1.5 font-mono text-[12px] font-medium tracking-[0.02em] transition-colors",
        "interactive-chip",
        active
          ? "border-accent/20 bg-accent-subtle text-accent"
          : "border-hairline bg-surface-2 text-ink-muted hover:border-accent/40 hover:text-ink"
      )}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function GalleryCard({ item }) {
  return (
    <article
      className={cn(
        "interactive-card group relative overflow-hidden rounded-[12px] border border-hairline bg-surface-1",
        item.layout === "tall" && "aspect-square md:row-span-2 md:aspect-auto",
        item.layout === "panorama" && "aspect-[16/10] md:col-span-2 md:aspect-[16/9]",
        item.layout === "wide" && "aspect-[4/3]"
      )}
    >
      <img
        alt={item.alt}
        className="interactive-media h-full w-full object-cover opacity-[0.84] group-hover:opacity-100"
        decoding="async"
        loading="lazy"
        src={item.image}
      />
      <div className="interactive-overlay absolute inset-0 bg-[linear-gradient(180deg,rgba(10,10,11,0.04)_0%,rgba(10,10,11,0.68)_100%)] opacity-90 group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">{item.category}</span>
        <p className="interactive-title-reveal mt-2 text-[15px] font-medium leading-[1.4] tracking-[-0.01em] text-ink">{item.title}</p>
      </div>
    </article>
  );
}

export default function CreativeSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleGallery =
    activeFilter === "All"
      ? creativeGallery
      : creativeGallery.filter((item) => item.category === activeFilter);

  return (
    <section className="section-anchor section-shell border-b border-white/[0.04]" id="creative">
      <FadeUp delay={0.02}>
        <header className="mb-10 flex flex-col gap-3 md:mb-12">
          <h2 className="mono-label text-[11px] tracking-[0.1em] text-ink-faint">VISUAL SYSTEMS</h2>
          <p className="max-w-[760px] text-[18px] leading-[1.55] tracking-[-0.02em] text-ink-muted md:text-[16px]">
            Design execution, brand systems, and marketing campaigns built for real businesses.
          </p>
        </header>
      </FadeUp>

      <FadeUp delay={0.08}>
        <article className="interactive-card-featured rounded-[24px] border border-white/[0.1] bg-surface-1 p-8 md:p-8">
          <div className="flex flex-col gap-8 md:flex-row md:gap-7">
            <div className="flex min-w-0 flex-col justify-center gap-6 md:w-[52%]">
              <div className="flex w-fit items-center overflow-hidden rounded-full border border-hairline">
                <span className="bg-surface-1 px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted">
                  {featuredCreativeWork.labels[0]}
                </span>
                <span className="bg-accent-subtle px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-accent">
                  {featuredCreativeWork.labels[1]}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-[30px] font-medium leading-[1.18] tracking-[-0.035em] text-ink md:text-[24px]">
                  {featuredCreativeWork.title}
                </h3>
                <p className="max-w-[620px] text-[16px] leading-[1.75] tracking-[-0.01em] text-ink-muted md:text-[14px]">
                  {featuredCreativeWork.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {featuredCreativeWork.deliverables.map((item) => (
                  <span
                    className="interactive-chip rounded-[6px] border border-hairline bg-surface-2 px-2.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.02em] text-ink hover:bg-surface-3"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="space-y-2 pt-2">
                <h4 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">What This Proves</h4>
                <p className="text-[14px] leading-[1.65] text-ink-muted md:text-[13px]">{featuredCreativeWork.proof}</p>
              </div>

              <div className="border-t border-white/[0.05] pt-4">
                <span className="font-mono text-[11px] font-medium tracking-[0.02em] text-ink-faint">
                  {featuredCreativeWork.tools.join(" · ")}
                </span>
              </div>
            </div>

            <div className="grid min-h-[300px] w-full grid-cols-2 grid-rows-2 gap-2 md:w-[44%]">
              {featuredCreativeWork.images.map((image, index) => (
                <div className="relative overflow-hidden rounded-[10px] bg-surface-2" key={image.id}>
                  <img
                    alt={image.alt}
                    className="interactive-media h-full w-full object-cover opacity-[0.84] hover:opacity-100"
                    decoding="async"
                    loading={index === 0 ? "eager" : "lazy"}
                    src={image.src}
                  />
                </div>
              ))}
            </div>
          </div>
        </article>
      </FadeUp>

      <FadeUp delay={0.12}>
        <div className="mt-10 flex flex-wrap items-center gap-3 md:mt-12">
          {creativeFilters.map((filter) => (
            <FilterButton active={filter === activeFilter} key={filter} onClick={() => setActiveFilter(filter)}>
              {filter}
            </FilterButton>
          ))}
        </div>
      </FadeUp>

      <FadeUp delay={0.16}>
        <div className="mt-8 grid grid-cols-1 gap-6 md:mt-10 md:grid-cols-3">
          {visibleGallery.map((item) => (
            <GalleryCard item={item} key={item.id} />
          ))}
        </div>
      </FadeUp>
    </section>
  );
}
