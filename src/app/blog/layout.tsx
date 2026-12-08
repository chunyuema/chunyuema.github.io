import type { ReactNode } from "react";
import SiteHeader from "../../components/ui/SiteHeader";
import { blogEntries } from "../../data/BlogEntry";

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader activeSection="blog" hasBlogPosts={blogEntries.length > 0} />
      <div className="pt-16">{children}</div>
    </>
  );
}
