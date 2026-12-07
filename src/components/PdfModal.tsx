"use client";

import { Download, ExternalLink, X } from "lucide-react";
import Modal from "./Modal";
import { publicAsset } from "@/lib/public-assets";
import { useLanguage } from "@/contexts/LanguageContext";

interface PdfModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  src: string;
}

export default function PdfModal({ isOpen, onClose, title, src }: PdfModalProps) {
  const { language } = useLanguage();
  const pdfUrl = publicAsset(src);

  return (
    <Modal isOpen={isOpen} onClose={onClose} label={title} className="bg-black/80 p-4">
      <div className="flex h-[90dvh] w-full max-w-6xl flex-col overflow-hidden rounded-xl bg-[var(--bg-surface)]">
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[var(--bg-inset)] p-4">
          <h2 className="min-w-0 flex-1 text-base font-bold text-[var(--text-primary)] md:text-lg">
            {title}
          </h2>
          <button
            type="button"
            data-modal-initial-focus
            aria-label={language === "ko" ? "닫기" : "Close"}
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors hover:bg-[var(--bg-inset)]"
          >
            <X className="h-5 w-5 text-[var(--text-secondary)]" aria-hidden="true" />
          </button>
          <div className="flex w-full flex-wrap gap-x-5 gap-y-2 text-sm text-[var(--accent-cyan)]">
            <a href={pdfUrl} download className="inline-flex items-center gap-2 py-1 hover:underline">
              <Download className="h-4 w-4" aria-hidden="true" />
              {language === "ko" ? "PDF 다운로드" : "Download PDF"}
            </a>
            <a href={pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-1 hover:underline">
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              {language === "ko" ? "새 탭에서 보기" : "Open in a new tab"}
            </a>
          </div>
        </div>
        <iframe src={pdfUrl} title={title} className="min-h-0 w-full flex-1 border-0" />
      </div>
    </Modal>
  );
}
