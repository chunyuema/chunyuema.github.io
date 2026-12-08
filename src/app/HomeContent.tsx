"use client";

import AboutMe from "../components/sections/AboutMe";
import EmploymentHistory from "../components/sections/EmploymentHistory";
import Skills from "../components/sections/Skills";

export default function HomeContent({
  activeTab,
  blogTags,
}: {
  activeTab: string;
  blogTags: string[];
}) {
  return (
    <main className="container mx-auto max-w-5xl px-6 pb-12 pt-24">
      <div className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
        {activeTab === "aboutMe" && <AboutMe blogTags={blogTags} />}
        {activeTab === "experience" && <EmploymentHistory />}
        {activeTab === "skills" && <Skills />}
      </div>
    </main>
  );
}
