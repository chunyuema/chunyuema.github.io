"use client";

import AboutMe from "../components/sections/AboutMe";

export default function HomeContent({
  blogTags,
}: {
  blogTags: string[];
}) {
  return (
    <main className="container mx-auto max-w-5xl px-6 pb-12 pt-24">
      <div className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
        <AboutMe blogTags={blogTags} />
      </div>
    </main>
  );
}
