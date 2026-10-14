import { Metadata } from "next";
import { getAllProjects, getProjectBySlug } from "@/data";
import ProjectPageClient from "./ProjectPageClient";
import { createPageMetadata } from "@/lib/siteMetadata";

// Static export를 위한 경로 생성
export async function generateStaticParams() {
  const projects = getAllProjects("ko");
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// 메타데이터 생성
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug, "ko");

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const image = project.images?.[0] ?? project.portfolioImages?.[0];

  return createPageMetadata({
    title: `${project.title} | 박태준 포트폴리오`,
    description: project.description,
    path: `/portfolio/${project.slug}`,
    image: image?.src,
    imageAlt: image?.alt,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectPageClient slug={slug} />;
}
