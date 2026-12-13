import { redirect } from "next/navigation";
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
  if (tab === "skills" || tab === "experience") {
    redirect(`/resume#${tab}`);
  }

  return (
    <>
      <SiteHeader activeSection="aboutMe" hasBlogPosts={blogEntries.length > 0} />
      <HomeContent blogTags={blogTags} />
    </>
  );
}
