"use client";

import {
  X,
  AlertCircle,
  Lightbulb,
  Wrench,
  TrendingUp,
  GraduationCap,
} from "lucide-react";
import { Retrospective, retrospectiveTexts } from "@/data/retrospectives";
import Modal from "./Modal";

interface RetrospectiveModalProps {
  retrospective: Retrospective | Omit<Retrospective, "slug">;
  projectTitle: string;
  language: "ko" | "en";
  isOpen: boolean;
  onClose: () => void;
}

export default function RetrospectiveModal({
  retrospective,
  projectTitle,
  language,
  isOpen,
  onClose,
}: RetrospectiveModalProps) {
  const texts = retrospectiveTexts[language];

  const sections = [
    {
      key: "problem",
      icon: AlertCircle,
      title: texts.problem,
      content: retrospective.problem,
      color: "text-red-400",
      bgColor: "bg-red-500/10",
    },
    {
      key: "solution",
      icon: Lightbulb,
      title: texts.solution,
      content: retrospective.solution,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/10",
    },
    {
      key: "challenges",
      icon: Wrench,
      title: texts.challenges,
      content: retrospective.challenges,
      color: "text-orange-400",
      bgColor: "bg-orange-500/10",
    },
    {
      key: "results",
      icon: TrendingUp,
      title: texts.results,
      content: retrospective.results,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
    },
    {
      key: "lessons",
      icon: GraduationCap,
      title: texts.lessons,
      content: retrospective.lessons,
      color: "text-blue-400",
      bgColor: "bg-blue-500/10",
    },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      label={`${projectTitle} ${texts.title}`}
      className="bg-black/80 p-4"
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] bg-[var(--bg-surface)] rounded-xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--bg-inset)] shrink-0">
          <div className="flex flex-col gap-1">
            <span
              className={`text-xs font-semibold text-[var(--accent-cyan)] ${language === "ko" ? "tracking-normal" : "tracking-widest uppercase"}`}
            >
              {texts.title}
            </span>
            <h2 className="text-lg md:text-xl font-bold text-[var(--text-primary)]">
              {projectTitle}
            </h2>
          </div>
          <button
            type="button"
            aria-label={language === "ko" ? "닫기" : "Close"}
            data-modal-initial-focus
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-[var(--bg-inset)]"
          >
            <X className="w-5 h-5 text-[var(--text-secondary)]" aria-hidden="true" />
          </button>
        </div>

        {/* 콘텐츠 */}
        <div className="flex flex-col gap-4 p-5 overflow-y-auto">
          {sections.map((section) => (
            <div
              key={section.key}
              className="flex flex-col gap-3 p-4 rounded-xl bg-[var(--bg-inset)]"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg ${section.bgColor}`}
                >
                  <section.icon className={`w-4 h-4 ${section.color}`} aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-[var(--text-primary)]">
                  {section.title}
                </h3>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
                {section.content}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}
