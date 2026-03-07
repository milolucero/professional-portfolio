import About from "@/components/about";
import Awards from "@/components/awards";
import Contact from "@/components/contact";
import Educations from "@/components/educations";
import Experience from "@/components/experience";
import Intro from "@/components/intro";
import Projects from "@/components/projects";
import SectionDivider from "@/components/section-divider";
import Skills from "@/components/skills";

export default function Home() {
  return (
    <main className="flex flex-col items-center px-4">
      <Intro />
      <SectionDivider />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Educations />
      <Awards />
      <Contact />
    </main>
  );
}
