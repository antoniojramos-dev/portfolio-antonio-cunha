import { motion, useReducedMotion } from "framer-motion";
import type { Transition, Variants } from "framer-motion";
import { ArrowDownRight, MapPin } from "lucide-react";
import { profile } from "@/data/content";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const itemVariants: Variants = fadeUp;
const itemTransition: Transition = { duration: 0.7, ease: [0.2, 0.7, 0.3, 1] };

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="paper-grid paper-grid-fade absolute inset-0 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[1.25rem] -z-10 w-px bg-brand/25 sm:left-8 lg:left-12"
      />

      <div className="container pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.div
            variants={itemVariants}
            transition={itemTransition}
            className="flex flex-col gap-4 border-b border-rule pb-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <span className="eyebrow">Portfólio — 2026</span>
            <span className="inline-flex items-center gap-2 border border-rule bg-paper-raised px-3 py-1.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-soft">
                Aberto a estágio
              </span>
            </span>
          </motion.div>

          <motion.h1
            id="hero-title"
            variants={itemVariants}
            transition={itemTransition}
            className="mt-8 font-display text-[clamp(2.9rem,10.5vw,8.75rem)] leading-[0.88] tracking-[-0.02em] text-ink"
          >
            <span className="block">
              {profile.name.split(" ").slice(0, 2).join(" ")}
            </span>
            <span className="block italic text-ink">
              {profile.name.split(" ").slice(2).join(" ")}
              <span className="ml-3 align-middle font-mono text-[0.14em] not-italic tracking-[0.2em] text-brand sm:ml-6">
                {profile.monogram}
              </span>
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            transition={itemTransition}
            className="mt-6 max-w-3xl font-display text-xl leading-snug text-ink-soft sm:text-2xl"
          >
            {profile.role} <span className="text-brand">·</span> {profile.focus}
          </motion.p>

          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <motion.div
              variants={itemVariants}
              transition={itemTransition}
              className="lg:col-span-6"
            >
              <p className="text-lg leading-relaxed text-ink-soft">
                <span className="text-ink">{profile.headline}</span>{" "}
                {profile.intro}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#sobre"
                  className="group inline-flex items-center justify-between gap-6 border border-ink bg-ink px-5 py-3.5 text-sm text-paper transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-brand-ink sm:justify-start"
                >
                  Conhecer meu perfil
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#contato"
                  className="inline-flex items-center justify-between gap-6 border border-rule px-5 py-3.5 text-sm text-ink transition-colors duration-300 hover:border-ink sm:justify-start"
                >
                  Falar comigo
                  <span className="font-mono text-[10px] text-ink-soft">→</span>
                </a>
              </div>
            </motion.div>

            <motion.dl
              variants={itemVariants}
              transition={itemTransition}
              className="self-start border border-rule bg-paper-raised/80 lg:col-span-5 lg:col-start-8"
            >
              <div className="flex items-center justify-between border-b border-rule px-5 py-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                  Ficha rápida
                </span>
                <span className="font-mono text-[10px] text-brand">nº 001</span>
              </div>
              <div className="divide-y divide-rule">
                <div className="flex items-start gap-3 px-5 py-4">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                      Localização
                    </dt>
                    <dd className="mt-1 text-sm text-ink">
                      {profile.location}
                    </dd>
                  </div>
                </div>
                <div className="px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                    Formação
                  </dt>
                  <dd className="mt-1 text-sm text-ink">
                    Engenharia da Computação — CEUMA
                  </dd>
                </div>
                <div className="px-5 py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                    Buscando
                  </dt>
                  <dd className="mt-1 text-sm text-ink">
                    {profile.availability}
                  </dd>
                </div>
              </div>
            </motion.dl>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
