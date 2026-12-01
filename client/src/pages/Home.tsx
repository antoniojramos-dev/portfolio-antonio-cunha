import About from "@/components/About";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import SiteHeader from "@/components/SiteHeader";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <div className="min-h-screen bg-paper">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:border focus:border-ink focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Pular para o conteúdo
      </a>

      <SiteHeader />

      <main id="conteudo">
        <Hero />
        <About />
        <Skills />
        <Certifications />
        <Education />
        <Projects />
      </main>

      <Contact />
    </div>
  );
}
