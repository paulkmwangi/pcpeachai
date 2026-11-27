type Props = { eyebrow?: string; title: string; description?: string; centered?: boolean };
export function SectionHeading({ eyebrow, title, description, centered = false }: Props) {
  return (
    <div className={`max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="mb-3 text-xs font-extrabold uppercase tracking-[.2em] text-brand-600">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>}
    </div>
  );
}
