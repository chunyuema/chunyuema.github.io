"use client";

import { useState } from "react";
import Link from "next/link";
import { HiArrowRight, HiSearch } from "react-icons/hi";
import type { BlogPost } from "../../types/blog";

export default function Blogs({ posts }: { posts: BlogPost[] }) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const results = posts.filter((post) =>
    [post.title, post.summary, ...post.tags].some((value) =>
      value.toLowerCase().includes(query),
    ),
  );

  if (posts.length === 0) {
    return <p className="text-sm text-zinc-400">No posts yet.</p>;
  }

  return (
    <div className="space-y-6">
      <label className="glass-panel flex max-w-md items-center gap-3 px-4 focus-within:border-zinc-400">
        <span className="sr-only">Search posts</span>
        <HiSearch aria-hidden="true" className="shrink-0 text-zinc-400" />
        <input
          type="search"
          placeholder="Search posts and tags"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full bg-transparent py-3 text-sm text-zinc-100 outline-none placeholder:text-zinc-400"
        />
      </label>

      {results.length === 0 ? (
        <p role="status" className="text-sm text-zinc-400">No posts match your search.</p>
      ) : (
        <ul className="space-y-4">
          {results.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/blog/${post.slug}`}
                className="glass-panel group flex items-start gap-4 p-5 hover:border-white/25 hover:bg-white/10 sm:p-6"
              >
                <div className="min-w-0 flex-1">
                  <time dateTime={post.date} className="mb-2 block text-xs text-zinc-400">
                    {post.date}
                  </time>
                  <h2 className="text-lg font-bold text-zinc-100">{post.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">{post.summary}</p>
                  <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <li key={tag} className="rounded bg-white/5 px-2 py-1 text-xs text-zinc-400">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <HiArrowRight aria-hidden="true" className="mt-1 shrink-0 text-zinc-400 group-hover:text-white" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
