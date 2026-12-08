import Link from "next/link";
import Blogs from "../../components/sections/Blogs";
import { blogEntries } from "../../data/BlogEntry";

export const metadata = {
  title: "Blog | Chunyue Ma",
  description: "Personal projects and technical notes on high-performance computing and systems.",
};

export default async function BlogIndex({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string | string[] }>;
}) {
  const { tag } = await searchParams;
  const selectedTag = typeof tag === "string" ? tag.trim() : "";
  const posts = blogEntries
    .map(({ metadata }) => metadata)
    .filter((post) => !selectedTag || post.tags.some(
      (postTag) => postTag.toLowerCase() === selectedTag.toLowerCase(),
    ))
    .sort((first, second) => second.date.localeCompare(first.date));

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-6 py-12 sm:py-16">
      <Link href="/" className="text-sm text-zinc-400 hover:text-white">
        ← Home
      </Link>
      <header className="mb-9 mt-8">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Blog</h1>
        <p className="mt-3 text-zinc-400">
          Personal projects and technical notes on high-performance computing and systems.
        </p>
      </header>
      {selectedTag && (
        <div className="mb-6 flex flex-wrap items-center gap-3 text-sm">
          <p className="text-zinc-300">Tag <span className="font-bold">{selectedTag}</span></p>
          <Link href="/blog" className="text-zinc-400 underline underline-offset-4 hover:text-white">
            View all posts
          </Link>
        </div>
      )}
      <Blogs posts={posts} />
    </main>
  );
}
