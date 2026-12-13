import SiteHeader from "../components/ui/SiteHeader";
import { blogEntries } from "../data/BlogEntry";
import HomeContent from "./HomeContent";

const blogTags = Array.from(new Set(blogEntries.map(({ metadata }) => metadata.pillarTag)));

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { tab } = await searchParams;
  const activeTab =
    typeof tab === "string" && ["aboutMe", "experience", "skills"].includes(tab)
      ? tab
      : "aboutMe";

  return (
    <>
      <SiteHeader activeSection={activeTab} hasBlogPosts={blogEntries.length > 0} />
      <HomeContent activeTab={activeTab} blogTags={blogTags} />
    </>
  );
}
