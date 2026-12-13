import EmploymentHistory from "../../components/sections/EmploymentHistory";
import Skills from "../../components/sections/Skills";
import SiteHeader from "../../components/ui/SiteHeader";
import { blogEntries } from "../../data/BlogEntry";

export const metadata = {
  title: "Resume | Chunyue Ma",
  description: "Technical skills and professional experience.",
};

export default function ResumePage() {
  return (
    <>
      <SiteHeader activeSection="resume" hasBlogPosts={blogEntries.length > 0} />
      <main className="container mx-auto max-w-5xl px-6 pb-12 pt-24">
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Resume
        </h1>
        <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-24">
          <h2 id="skills-heading" className="mb-5 text-xl font-bold text-white">
            Skills
          </h2>
          <Skills />
        </section>
        <section
          id="experience"
          aria-labelledby="experience-heading"
          className="mt-12 scroll-mt-24 border-t border-white/10 pt-8"
        >
          <h2 id="experience-heading" className="mb-6 text-xl font-bold text-white">
            Experience
          </h2>
          <EmploymentHistory />
        </section>
      </main>
    </>
  );
}
