import { skillGroups } from "@/data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section
      id="competencias"
      aria-labelledby="competencias-title"
      className="relative"
    >
      <div
        aria-hidden="true"
        className="paper-grid absolute inset-0 -z-10 opacity-60"
      />
      <div className="container py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            index="02"
            kicker="O que eu sei fazer"
            title="Competências"
            id="competencias-title"
            description="Ferramentas que uso no dia a dia de estudo e o nível que cada uma ocupa hoje — sem inflar o currículo."
          />
        </Reveal>

        <div className="mt-14 grid gap-px border border-rule bg-rule md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, groupIndex) => (
            <Reveal
              key={group.id}
              className="bg-paper p-6 sm:p-8"
              delay={groupIndex * 0.08}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl text-ink">
                  {group.title}
                </h3>
                <span className="font-mono text-[10px] text-brand">
                  {String(groupIndex + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 text-sm text-ink-soft">{group.summary}</p>

              <ul className="mt-6 space-y-4">
                {group.skills.map(skill => (
                  <li key={skill.name}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-[0.95rem] text-ink">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-soft">
                        {skill.level}
                      </span>
                    </div>
                    <div
                      className="mt-2 flex gap-1"
                      role="img"
                      aria-label={`${skill.name}: nível ${skill.level}`}
                    >
                      {[1, 2, 3, 4].map(step => (
                        <span
                          key={step}
                          aria-hidden="true"
                          className={`h-[3px] flex-1 ${
                            step <= skill.strength ? "bg-brand" : "bg-rule"
                          }`}
                        />
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-6 max-w-3xl text-sm text-ink-soft">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand">
              Legenda —{" "}
            </span>
            Avançado: uso com autonomia em projetos próprios. Intermediário: uso
            com consulta e prática constante. Básico: primeiros projetos e
            estudos em andamento.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
