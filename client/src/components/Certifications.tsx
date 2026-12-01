import { BadgeCheck } from "lucide-react";
import { certifications } from "@/data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section
      id="certificacoes"
      aria-labelledby="certificacoes-title"
      className="container py-20 lg:py-28"
    >
      <Reveal>
        <SectionHeading
          index="03"
          kicker="Formação complementar"
          title="Certificações"
          id="certificacoes-title"
          description="Cursos que sustentam a prática de design e de programação, escolhidos para fechar lacunas específicas."
        />
      </Reveal>

      <ul className="mt-14 border-t border-ink">
        {certifications.map((certification, index) => (
          <Reveal as="li" key={certification.title} delay={index * 0.06}>
            <div className="group flex flex-col gap-3 border-b border-rule py-6 transition-colors duration-300 hover:bg-paper-raised sm:flex-row sm:items-center sm:gap-6">
              <span className="font-mono text-[11px] text-brand sm:w-12">
                C-{String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="flex-1 text-lg font-medium text-ink sm:text-xl">
                {certification.title}
              </h3>
              <span className="inline-flex w-fit items-center gap-2 border border-rule px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft">
                <BadgeCheck
                  className="h-3.5 w-3.5 text-brand"
                  aria-hidden="true"
                />
                {certification.area}
              </span>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
