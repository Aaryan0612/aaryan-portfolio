export default function SectionAnchor({ id, label }) {
  return (
    <section
      id={id}
      aria-label={label}
      className="section-anchor section-shell border-b border-[var(--hairline)]"
    >
      <div className="surface-1 hairline rounded-[var(--radius-xl)] p-6">
        <p className="mono-label text-ink-faint">{label}</p>
      </div>
    </section>
  );
}
