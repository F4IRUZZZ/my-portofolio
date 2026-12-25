import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjects, getSite } from "@/lib/content";
import { ProjectDetail, projectMetadata } from "@/components/project-detail";

type Params = { params: Promise<{ slug: string }> };

function resolve(slug: string) {
  const semua = getProjects();
  const i = semua.findIndex((d) => d.frontmatter.slug === slug);
  if (i < 0) return null;
  return {
    project: semua[i],
    previous: i > 0 ? semua[i - 1] : null,
    next: i < semua.length - 1 ? semua[i + 1] : null,
  };
}

export function generateStaticParams() {
  return getProjects().map((d) => ({ slug: d.frontmatter.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const data = resolve(slug);
  if (!data) return {};
  return projectMetadata(data.project, getSite(), "en");
}

export default async function ProjectPageEn({ params }: Params) {
  const { slug } = await params;
  const data = resolve(slug);
  if (!data) notFound();
  return <ProjectDetail {...data} locale="en" />;
}