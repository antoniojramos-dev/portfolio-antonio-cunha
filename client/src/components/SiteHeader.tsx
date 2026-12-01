import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navigation, profile } from "@/data/content";
import { useTheme } from "@/contexts/ThemeContext";

function useActiveSection() {
  const [active, setActive] = useState<string>(navigation[0].id);

  useEffect(() => {
    const sections = navigation
      .map(item => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
}

export default function SiteHeader() {
  const active = useActiveSection();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-rule/80 bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
        <div className="container flex h-[4.5rem] items-center justify-between gap-4">
          <a
            href="#top"
            className="group flex items-center gap-3"
            aria-label={`${profile.name} — início`}
          >
            <span className="flex h-9 w-9 items-center justify-center border border-ink/80 font-display text-lg leading-none text-ink transition-colors duration-300 group-hover:border-brand group-hover:text-brand">
              {profile.monogram}
            </span>
            <span className="hidden flex-col leading-tight sm:flex">
              <span className="font-display text-lg tracking-tight text-ink">
                {profile.firstName} Cunha
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-soft">
                {profile.focus}
              </span>
            </span>
          </a>

          <nav aria-label="Seções do portfólio" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navigation.map(item => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`group relative flex items-baseline gap-1.5 pb-1 text-sm transition-colors duration-200 ${
                        isActive ? "text-ink" : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      <span className="font-mono text-[10px] text-brand/80">
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-brand transition-transform duration-300 ${
                          isActive
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center border border-rule text-ink-soft transition-colors duration-200 hover:border-ink hover:text-ink"
              aria-label={
                theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"
              }
            >
              <ThemeIcon className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#contato"
              className="hidden items-center border border-ink bg-ink px-4 py-2 text-sm text-paper transition-colors duration-200 hover:border-brand hover:bg-brand hover:text-brand-ink sm:inline-flex"
            >
              Falar comigo
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="flex h-9 w-9 items-center justify-center border border-rule text-ink transition-colors hover:border-ink lg:hidden"
              aria-label="Abrir menu de seções"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de seções"
          className="fixed inset-0 z-50 bg-paper lg:hidden"
        >
          <div className="container flex h-[4.5rem] items-center justify-between border-b border-rule">
            <span className="font-display text-lg text-ink">Seções</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="flex h-9 w-9 items-center justify-center border border-rule text-ink"
              aria-label="Fechar menu"
              autoFocus
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Seções do portfólio (menu mobile)"
            className="container py-6"
          >
            <ul className="divide-y divide-rule">
              {navigation.map(item => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active === item.id ? "true" : undefined}
                    className="flex items-baseline justify-between py-4"
                  >
                    <span className="font-display text-3xl text-ink">
                      {item.label}
                    </span>
                    <span className="font-mono text-xs text-brand">
                      {item.index}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-flex w-full items-center justify-center border border-ink bg-ink px-4 py-3 text-sm text-paper"
            >
              {profile.email}
            </a>
          </nav>
        </div>
      ) : null}
    </>
  );
}
