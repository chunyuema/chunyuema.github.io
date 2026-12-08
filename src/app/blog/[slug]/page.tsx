import Link from "next/link";
import { notFound } from "next/navigation";
import { blogEntries } from "../../../data/BlogEntry";

type BlogPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogEntries.map(({ metadata }) => ({ slug: metadata.slug }));
}

export const dynamicParams = false;

function getEntry(slug: string) {
  const entry = blogEntries.find(({ metadata }) => metadata.slug === slug);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: BlogPageProps) {
  const { slug } = await params;
  const { metadata } = getEntry(slug);

  return {
    title: `${metadata.title} | Chunyue Ma`,
    description: metadata.summary,
  };
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const { metadata, Content } = getEntry(slug);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-6 py-12 sm:py-16">
      <Link href="/blog" className="text-sm text-zinc-400 hover:text-white">
        ← Back to blog
      </Link>
      <article>
        <header className="mb-9 mt-8 space-y-3 border-b border-white/10 pb-8">
          <time dateTime={metadata.date} className="block text-sm text-zinc-400">
            {metadata.date}
          </time>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{metadata.title}</h1>
          <p className="leading-relaxed text-zinc-400">{metadata.summary}</p>
        </header>
        <div className="space-y-8 leading-relaxed text-zinc-300">
          <Content />
        </div>
      </article>
    </main>
  );
}
