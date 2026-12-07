"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/portfolio/ProjectCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { getAllProjects, type Language } from "@/data";
import { ProjectCatalog, ProjectTagFilter } from "@/lib/project-tags.mjs";

const sectionTexts = {
  ko: {
    label: "PORTFOLIO",
    title: "프로젝트",
    description: "7년간 진행한 20개 이상의 제품·프로젝트",
    tagLabel: "태그",
    allTags: "전체 태그",
    resultCount: (count: number) => `${count}개 프로젝트`,
    noResults: "표시할 프로젝트가 없습니다.",
  },
  en: {
    label: "PORTFOLIO",
    title: "Projects",
    description: "20+ products and projects developed over 7 years",
    tagLabel: "Tag",
    allTags: "All tags",
    resultCount: (count: number) => `${count} ${count === 1 ? "project" : "projects"}`,
    noResults: "There are no projects to show.",
  },
};

export default function PortfolioPage() {
  const { language } = useLanguage();
  const texts = sectionTexts[language];

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />

      <main id="main-content" tabIndex={-1} className="w-full flex-1 focus:outline-none">
        <section className="flex flex-col gap-10 md:gap-14 section-padding py-16 md:py-24 w-full">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold tracking-widest text-[var(--accent-cyan)] uppercase">
              {texts.label}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] tracking-[-0.01em]">
              {texts.title}
            </h1>
            <p className="text-base md:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
              {texts.description}
            </p>
          </div>

          <ProjectList key={language} language={language} />
        </section>
      </main>

      <Footer />
    </div>
  );
}

function ProjectList({ language }: { language: Language }) {
  const texts = sectionTexts[language];
  const [filter, setFilter] = useState(
    () => new ProjectTagFilter(new ProjectCatalog(getAllProjects(language), language)),
  );
  const projects = filter.projects;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="flex w-full flex-col gap-2 sm:w-auto">
          <label htmlFor="project-tag" className="text-sm font-semibold text-[var(--text-primary)]">
            {texts.tagLabel}
          </label>
          <select
            id="project-tag"
            value={filter.selectedTag ?? ""}
            onChange={(event) => {
              const tag = event.currentTarget.value || null;
              setFilter((current) => current.select(tag));
            }}
            className="min-h-11 w-full min-w-0 rounded-lg border border-[var(--text-muted)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] sm:w-72"
          >
            <option value="">{texts.allTags}</option>
            {filter.tags.map((tag) => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>
        <p role="status" className="text-sm tabular-nums text-[var(--text-secondary)]">
          {texts.resultCount(projects.length)}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.length === 0 && (
          <p className="col-span-full rounded-lg bg-[var(--bg-surface)] p-5 text-sm text-[var(--text-secondary)]">
            {texts.noResults}
          </p>
        )}
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} language={language} headingTag="h2" />
        ))}
      </div>
    </div>
  );
}
