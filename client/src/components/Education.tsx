import { GraduationCap } from "lucide-react";
import { education } from "@/data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Education() {
  return (
    <section
      id="formacao"
      aria-labelledby="formacao-title"
      className="container py-20 lg:py-28"
    >
      <Reveal>
        <SectionHeading
          index="04"
          kicker="Base acadêmica"
          title="Formação"
          id="formacao-title"
          description="A graduação em Engenharia da Computação é o alicerce técnico; os projetos paralelos são onde ele vira prática."
        />
      </Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-3">
          <div className="sticky top-28 space-y-2">
            <span className="eyebrow">Linha do tempo</span>
            <p className="text-sm text-ink-soft">
              2026 → 2031 · Universidade CEUMA, São Luís (MA)
            </p>
          </div>
        </Reveal>

        <div className="lg:col-span-8 lg:col-start-5">
          <ol className="relative border-l border-rule pl-8">
            {education.map(entry => (
              <Reveal as="li" key={entry.title} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[2.35rem] top-1 flex h-3 w-3 items-center justify-center border border-brand bg-paper"
                >
                  <span className="h-1 w-1 bg-brand" />
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
                    {entry.period}
                  </span>
                  <span className="border border-brand/40 bg-brand/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-brand">
                    {entry.status}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-4xl">
                  {entry.title}
                </h3>

                <div className="mt-2 flex items-center gap-2 text-ink">
                  <GraduationCap
                    className="h-4 w-4 text-brand"
                    aria-hidden="true"
                  />
                  <span className="text-[0.95rem]">
                    {entry.institution} · {entry.location}
                  </span>
                </div>

                <p className="prose-ink mt-4 max-w-2xl text-[0.95rem]">
                  {entry.description}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {entry.highlights.map(highlight => (
                    <li
                      key={highlight}
                      className="border border-rule bg-paper-raised px-3 py-1.5 text-xs text-ink-soft"
                    >
                      {highlight}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
