export const blogBuckets = [
  { slug: "algorithms-and-data-structures", label: "Algorithms & Data Structures" },
  { slug: "high-performance-computing", label: "High Performance Computing" },
  { slug: "software-engineering-thoughts", label: "Software Engineering Thoughts" },
  { slug: "programming-language-investigations", label: "Programming Language Investigations" },
] as const;

export type BlogPillarTag = "HPC" | "Distributed Systems" | "Observability";

export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  date: string;
  bucket: (typeof blogBuckets)[number]["slug"];
  pillarTag: BlogPillarTag;
}
