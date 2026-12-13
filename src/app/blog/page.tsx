import Link from "next/link";
import Blogs from "../../components/sections/Blogs";
import { blogEntries } from "../../data/BlogEntry";
import { blogBuckets } from "../../types/blog";

export const metadata = {
  title: "Blog | Chunyue Ma",
  description: "Notes on algorithms, high performance computing, software engineering, and programming languages.",
};

const bucketStyles = {
  "algorithms-and-data-structures": "from-sky-400/15 text-sky-200",
  "high-performance-computing": "from-rose-400/15 text-rose-200",
  "software-engineering-thoughts": "from-amber-400/15 text-amber-200",
  "programming-language-investigations": "from-violet-400/15 text-violet-200",
};

export default async function BlogIndex({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string | string[]; bucket?: string | string[] }>;
}) {
  const { tag, bucket } = await searchParams;
  const selectedTag = typeof tag === "string" ? tag.trim() : "";
  const selectedBucket = blogBuckets.find((entry) => entry.slug === bucket);
  const allPosts = blogEntries.map(({ metadata }) => metadata);
  const posts = allPosts
    .filter((post) =>
      selectedTag
        ? post.pillarTag.toLowerCase() === selectedTag.toLowerCase()
        : !selectedBucket || post.bucket === selectedBucket.slug,
    )
    .sort((first, second) => second.date.localeCompare(first.date));

  return (
    <main className="mx-auto max-w-4xl px-6 pb-12 pt-8">
      {selectedTag ? (
        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm">
          <h1 className="sr-only">Blog</h1>
          <p className="text-zinc-300">Tag <span className="font-bold">{selectedTag}</span></p>
          <Link href="/blog" className="text-zinc-400 underline underline-offset-4 hover:text-white">
            View all posts
          </Link>
        </div>
      ) : (
        <nav aria-label="Blog categories" className="mb-8">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h1 className="text-3xl font-bold tracking-tight text-white">Blog</h1>
            <Link
              href="/blog"
              aria-current={selectedBucket ? undefined : "page"}
              className="text-sm text-zinc-400 underline-offset-4 hover:text-white hover:underline aria-[current=page]:text-white aria-[current=page]:underline"
            >
              All posts
            </Link>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {blogBuckets.map(({ slug, label }) => {
              const count = allPosts.filter((post) => post.bucket === slug).length;

              return (
                <li key={slug}>
                  <Link
                    href={{ pathname: "/blog", query: { bucket: slug } }}
                    aria-current={slug === selectedBucket?.slug ? "page" : undefined}
                    className={`glass-panel group flex h-full flex-col justify-between gap-3 bg-linear-to-br to-transparent p-4 hover:border-current focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:border-current aria-[current=page]:bg-white/10 sm:min-h-28 sm:p-5 ${bucketStyles[slug]}`}
                  >
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-base font-semibold leading-snug text-white">{label}</span>
                      <span aria-hidden="true" className="leading-snug transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                    <span className="text-xs text-zinc-300">
                      {count} {count === 1 ? "post" : "posts"}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
      <Blogs key={selectedTag || selectedBucket?.slug} posts={posts} />
    </main>
  );
}
