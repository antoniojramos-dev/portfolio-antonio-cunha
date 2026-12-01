import { about } from "@/data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

/** Destaca trechos entre **asteriscos** sem recorrer a uma biblioteca de markdown. */
function renderText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((chunk, index) => {
    if (chunk.startsWith("**") && chunk.endsWith("**")) {
      return <strong key={index}>{chunk.slice(2, -2)}</strong>;
    }
    return <span key={index}>{chunk}</span>;
  });
}

export default function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="sobre-title"
      className="container border-t border-rule py-20 lg:py-28"
    >
      <Reveal>
        <SectionHeading
          index="01"
          kicker="Quem está por trás"
          title="Sobre"
          id="sobre-title"
          description="Design e engenharia como duas metades do mesmo problema: entender pessoas e construir soluções que funcionam."
        />
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <div className="space-y-5 text-[1.02rem] leading-relaxed text-ink-soft">
            {about.paragraphs.map(paragraph => (
              <p key={paragraph.slice(0, 24)}>{renderText(paragraph)}</p>
            ))}
          </div>
          <p className="mt-8 font-display text-2xl italic text-ink">
            “Bons produtos digitais nascem do equilíbrio entre qualidade técnica
            e uma experiência pensada para as pessoas.”
          </p>
        </Reveal>

        <Reveal className="lg:col-span-4 lg:col-start-9" delay={0.1}>
          <dl className="border-t border-ink">
            {about.facts.map(fact => (
              <div key={fact.label} className="border-b border-rule py-4">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-soft">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-[0.95rem] text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
