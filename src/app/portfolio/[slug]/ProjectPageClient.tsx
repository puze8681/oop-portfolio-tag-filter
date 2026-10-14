"use client";

import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectDetail from "@/components/portfolio/ProjectDetail";
import { useLanguage } from "@/contexts/LanguageContext";
import { getProjectBySlug } from "@/data";

interface ProjectPageClientProps {
  slug: string;
}

export default function ProjectPageClient({ slug }: ProjectPageClientProps) {
  const { language } = useLanguage();
  const project = getProjectBySlug(slug, language);

  if (!project) {
    notFound();
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main id="main-content" tabIndex={-1} className="w-full flex-1 focus:outline-none">
        <ProjectDetail project={project} />
      </main>
      <Footer />
    </div>
  );
}
