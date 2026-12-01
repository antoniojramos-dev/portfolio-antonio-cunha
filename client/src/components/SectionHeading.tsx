interface SectionHeadingProps {
  index: string;
  kicker: string;
  title: string;
  description?: string;
  id?: string;
}

export default function SectionHeading({
  index,
  kicker,
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-brand">{index}</span>
          <span aria-hidden="true" className="h-px w-10 bg-rule" />
          <span className="eyebrow">{kicker}</span>
        </div>
        <h2
          id={id}
          className="mt-4 font-display text-4xl leading-[1.02] tracking-tight text-ink sm:text-5xl lg:text-6xl"
        >
          {title}
        </h2>
      </div>
      {description ? (
        <p className="prose-ink max-w-md text-[0.95rem] lg:col-span-4 lg:justify-self-end">
          {description}
        </p>
      ) : null}
    </div>
  );
}
