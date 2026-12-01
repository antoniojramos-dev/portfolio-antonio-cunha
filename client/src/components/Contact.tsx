import { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { profile } from "@/data/content";
import Reveal from "./Reveal";

function fallbackCopy(value: string) {
  const field = document.createElement("textarea");
  field.value = value;
  field.setAttribute("readonly", "");
  field.style.position = "fixed";
  field.style.opacity = "0";
  document.body.appendChild(field);
  field.select();
  const succeeded = document.execCommand("copy");
  document.body.removeChild(field);
  return succeeded;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email);
      } else if (!fallbackCopy(profile.email)) {
        return;
      }
      setCopied(true);
    } catch {
      if (fallbackCopy(profile.email)) setCopied(true);
    }
  };

  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="ink-panel relative bg-ink text-paper"
    >
      <div className="container py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs panel-accent">05</span>
              <span aria-hidden="true" className="h-px w-10 bg-paper/25" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-paper/60">
                Vamos conversar
              </span>
            </div>

            <h2
              id="contato-title"
              className="mt-5 font-display text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Tem um desafio
              <span className="block italic panel-accent">para resolver?</span>
            </h2>

            <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-paper/70">
              Estou em busca de uma oportunidade de estágio em desenvolvimento
              front-end, UI/UX ou áreas correlatas. Se você tem um projeto, uma
              vaga ou uma conversa para propor, meu e-mail está aberto.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${profile.email}`}
                className="panel-accent-bg group inline-flex items-center justify-between gap-6 border px-5 py-3.5 text-sm transition-opacity duration-300 hover:opacity-90"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Enviar e-mail
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-between gap-6 border border-paper/25 px-5 py-3.5 text-sm text-paper transition-colors duration-300 hover:border-paper"
              >
                <span className="inline-flex items-center gap-2">
                  {copied ? (
                    <Check
                      className="h-4 w-4 panel-accent"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                  {copied ? "E-mail copiado" : "Copiar e-mail"}
                </span>
                <span className="font-mono text-[10px] text-paper/50">⌘C</span>
              </button>
            </div>

            <p aria-live="polite" className="sr-only">
              {copied
                ? `Endereço ${profile.email} copiado para a área de transferência.`
                : ""}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
            <div className="border border-paper/15">
              <a
                href={`mailto:${profile.email}`}
                className="group flex items-start justify-between gap-4 border-b border-paper/15 p-5 transition-colors duration-300 hover:bg-paper/5"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/50">
                    E-mail
                  </span>
                  <p className="mt-1.5 break-all text-sm text-paper">
                    {profile.email}
                  </p>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 panel-accent"
                  aria-hidden="true"
                />
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-4 border-b border-paper/15 p-5 transition-colors duration-300 hover:bg-paper/5"
              >
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/50">
                    LinkedIn
                  </span>
                  <p className="mt-1.5 text-sm text-paper">
                    /antônio-josé-ramos-cunha
                  </p>
                </div>
                <Linkedin
                  className="h-4 w-4 shrink-0 panel-accent"
                  aria-hidden="true"
                />
              </a>

              <div className="p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/50">
                  Base
                </span>
                <p className="mt-1.5 text-sm text-paper">{profile.location}</p>
                <p className="mt-3 inline-flex items-center gap-2 text-xs text-paper/60">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[var(--panel-accent)]"
                    aria-hidden="true"
                  />
                  Aberto a oportunidades presenciais ou remotas
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <footer className="mt-16 flex flex-col gap-4 border-t border-paper/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-paper/55">
            © {new Date().getFullYear()} {profile.name}
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-2 text-sm text-paper/80 hover:text-paper"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="link-underline inline-flex items-center gap-2 text-sm text-paper/80 hover:text-paper"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 border border-paper/20 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-paper/70 transition-colors hover:border-paper hover:text-paper"
            >
              Topo
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
