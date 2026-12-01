import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { projectCategories, projects, type Project } from "@/data/content";
import ProjectCover from "./ProjectCover";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Category = (typeof projectCategories)[number];

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group flex h-full flex-col border border-rule bg-paper-raised transition-colors duration-300 hover:border-ink/50">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-rule">
        <ProjectCover variant={project.cover} title={project.title} />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-brand">
            {project.category}
          </span>
          <span className="font-mono text-[10px] text-ink-soft">{project.year}</span>
        </div>

        <h3 className="mt-4 font-display text-3xl leading-none text-ink">{project.title}</h3>
        <p className="mt-1 text-sm text-ink-soft">{project.subtitle}</p>

        <p className="mt-4 flex-1 text-[0.92rem] leading-relaxed text-ink-soft">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map(technology => (
            <li
              key={technology}
              className="border border-rule px-2 py-1 font-mono text-[10px] text-ink-soft"
            >
              {technology}
            </li>
          ))}
        </ul>

        {project.repoUrl || project.demoUrl ? (
          <div className="mt-6 flex items-center gap-4 border-t border-rule pt-4">
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-1.5 text-sm text-ink"
              >
                Ver demonstração
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-1.5 text-sm text-ink"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                Repositório
              </a>
            ) : null}
          </div>
        ) : (
          <div className="mt-6 border-t border-rule pt-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
              Estudo de caso
            </span>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [category, setCategory] = useState<Category>("Todos");
  const reduceMotion = useReducedMotion();

  const visible = useMemo(
    () => (category === "Todos" ? projects : projects.filter(item => item.category === category)),
    [category],
  );

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="relative">
      <div aria-hidden="true" className="paper-grid absolute inset-0 -z-10 opacity-60" />
      <div className="container py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            index="05"
            kicker="Estudos e entregas"
            title="Projetos"
            id="projetos-title"
            description="Trabalhos que unem pesquisa, interface e código. Filtre por categoria para ver o que interessa."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="mt-10 flex flex-col gap-4 border-y border-rule py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos por categoria">
              {projectCategories.map(option => {
                const isActive = option === category;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setCategory(option)}
                    aria-pressed={isActive}
                    className={`border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors duration-200 ${
                      isActive
                        ? "border-ink bg-ink text-paper"
                        : "border-rule text-ink-soft hover:border-ink hover:text-ink"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
            <p aria-live="polite" className="font-mono text-[11px] text-ink-soft">
              {String(visible.length).padStart(2, "0")}{" "}
              {visible.length === 1 ? "projeto" : "projetos"}
            </p>
          </div>
        </Reveal>

        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map(project => (
              <motion.div
                key={project.slug}
                layout={!reduceMotion}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.3, 1] }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {visible.length === 0 ? (
          <p className="mt-10 border border-dashed border-rule p-8 text-center text-sm text-ink-soft">
            Ainda não há projetos nesta categoria. Selecione “Todos” para ver o portfólio completo.
          </p>
        ) : null}
      </div>
    </section>
  );
}
