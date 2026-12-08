"use client";

import React, { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

// Existing components - we will need to migrate these too
import AboutMe from '../components/sections/AboutMe';
import Skills from '../components/sections/Skills';
import EmploymentHistory from '../components/sections/EmploymentHistory';

export default function HomeContent({
  initialTab,
  blogTags,
  hasBlogPosts,
}: {
  initialTab: string;
  blogTags: string[];
  hasBlogPosts: boolean;
}) {
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab && ["aboutMe", "experience", "skills"].includes(tab)) {
      setActiveTab(tab);
    }
  }, [searchParams]);

  const navItems = [
    { label: "ABOUT_ME", value: "aboutMe" },
    { label: "EXPERIENCE", value: "experience" },
    { label: "SKILLS", value: "skills" },
    ...(hasBlogPosts ? [{ label: "BLOG", href: "/blog" }] : []),
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#F2F0FF] font-mono selection:bg-zinc-500/30">
      {/* NAVIGATION */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-[#09090b]/80 backdrop-blur-xl border-b border-white/5 z-50">
        <div className="container mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-zinc-500 animate-pulse shadow-[0_0_8px_rgba(161,161,170,0.8)]" />
            <h1 className="text-sm font-black tracking-tighter uppercase italic group cursor-default">
              CHUNYUE <span className="text-zinc-500 not-italic">MA</span>
              <span className="hidden md:inline text-[10px] ml-2 text-gray-600 font-mono font-normal tracking-normal not-italic lowercase opacity-0 group-hover:opacity-100 transition-opacity">
                --welcome to my personal website!
              </span>
            </h1>
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              item.href !== undefined ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="px-4 py-1.5 rounded-md transition-all duration-300 text-[11px] font-bold tracking-widest text-gray-500 hover:text-gray-300 hover:bg-white/5 border border-transparent"
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.value}
                  onClick={() => setActiveTab(item.value)}
                  className={`px-4 py-1.5 rounded-md transition-all duration-300 text-[11px] font-bold tracking-widest ${
                    activeTab === item.value
                    ? "bg-zinc-500/10 text-zinc-400 border border-zinc-500/20 shadow-[0_0_15px_rgba(161,161,170,0.1)]"
                    : "text-gray-500 hover:text-gray-300 hover:bg-white/5 border border-transparent"
                  }`}
                >
                  {item.label}
                </button>
              )
            ))}
          </nav>

          {/* MOBILE MENU TOGGLE */}
          <button
            className="md:hidden p-2 text-white/70 hover:text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-64 bg-[#0F0F1A] border-l border-white/10 p-6 flex flex-col space-y-4 shadow-2xl">
            <div className="flex justify-end mb-4">
              <button onClick={() => setIsMenuOpen(false)}>
                <FiX size={24} />
              </button>
            </div>
            {navItems.map((item) => (
              item.href !== undefined ? (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-left px-4 py-3 rounded-xl transition-all text-white/60 hover:bg-white/5"
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.value}
                  onClick={() => {
                    setActiveTab(item.value);
                    setIsMenuOpen(false);
                  }}
                  className={`text-left px-4 py-3 rounded-xl transition-all ${
                    activeTab === item.value
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "text-white/60 hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </button>
              )
            ))}
          </div>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="pt-24 pb-12 container mx-auto px-6 max-w-5xl">
        <div className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-4">
          {activeTab === "aboutMe" && <AboutMe blogTags={blogTags} />}
          {activeTab === "experience" && <EmploymentHistory />}
          {activeTab === "skills" && <Skills />}
        </div>
      </main>
    </div>
  );
}
