"use client";

import { useState } from "react";
import Link from "next/link";
import { FiMenu, FiX } from "react-icons/fi";

const homeLinks = [
  { label: "ABOUT_ME", value: "aboutMe", href: "/" },
  { label: "EXPERIENCE", value: "experience", href: "/?tab=experience" },
  { label: "SKILLS", value: "skills", href: "/?tab=skills" },
];

export default function SiteHeader({
  activeSection,
  hasBlogPosts,
}: {
  activeSection: string;
  hasBlogPosts: boolean;
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItems = hasBlogPosts
    ? [...homeLinks, { label: "BLOG", value: "blog", href: "/blog" }]
    : homeLinks;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-white/5 bg-[#09090b]/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-full items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-4 text-sm font-black italic uppercase tracking-tighter" onClick={() => setIsMenuOpen(false)}>
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-zinc-500 shadow-[0_0_8px_rgba(161,161,170,0.8)]" />
            <span>Chunyue <span className="not-italic text-zinc-500">Ma</span></span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.value}
                href={item.href}
                aria-current={activeSection === item.value ? "page" : undefined}
                className={`rounded-md border px-4 py-1.5 text-[11px] font-bold tracking-widest transition-colors ${
                  activeSection === item.value
                    ? "border-zinc-500/20 bg-zinc-500/10 text-zinc-200"
                    : "border-transparent text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isMenuOpen}
            aria-controls={isMenuOpen ? "mobile-navigation" : undefined}
            className="p-2 text-white/70 hover:text-white md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          <nav
            id="mobile-navigation"
            aria-label="Main navigation"
            className="absolute inset-y-0 right-0 flex w-64 flex-col gap-4 border-l border-white/10 bg-[#0F0F1A] p-6 shadow-2xl"
          >
            {navItems.map((item) => (
              <Link
                key={item.value}
                href={item.href}
                aria-current={activeSection === item.value ? "page" : undefined}
                className={`rounded-xl border px-4 py-3 text-left transition-colors ${
                  activeSection === item.value
                    ? "border-white/10 bg-white/10 text-white"
                    : "border-transparent text-zinc-400 hover:bg-white/5 hover:text-white"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </>
  );
}
