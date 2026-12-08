import { Suspense } from "react";
import { blogEntries } from "../data/BlogEntry";
import HomeContent from "./HomeContent";

const blogTags = Array.from(new Set(blogEntries.flatMap(({ metadata }) => metadata.tags)));

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { tab } = await searchParams;
  const initialTab =
    typeof tab === "string" && ["aboutMe", "experience", "skills"].includes(tab)
      ? tab
      : "aboutMe";

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeContent initialTab={initialTab} blogTags={blogTags} hasBlogPosts={blogEntries.length > 0} />
    </Suspense>
  );
}
