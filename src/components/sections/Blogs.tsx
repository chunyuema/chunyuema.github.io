import Link from "next/link";
import { HiArrowRight } from "react-icons/hi";
import type { BlogPost } from "../../types/blog";

export default function Blogs({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return <p className="text-sm text-zinc-400">No posts yet.</p>;
  }

  return (
    <ul className="space-y-4">
      {posts.map((post) => (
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
  );
}
