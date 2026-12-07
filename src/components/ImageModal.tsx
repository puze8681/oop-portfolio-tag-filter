"use client";

import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { publicAsset } from "@/lib/public-assets";
import { useLanguage } from "@/contexts/LanguageContext";
import Modal from "./Modal";

interface ImageModalProps {
  images: { src: string; alt: string }[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ImageModal({
  images,
  currentIndex,
  isOpen,
  onClose,
  onPrev,
  onNext,
}: ImageModalProps) {
  const { language } = useLanguage();
  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      label={
        language === "ko"
          ? `${currentImage.alt} 이미지 보기`
          : `View ${currentImage.alt}`
      }
      className="bg-black/90"
      onKeyDown={(event) => {
        if (images.length < 2) return;
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          onPrev();
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          onNext();
        }
      }}
    >
      {/* 닫기 버튼 */}
      <button
        type="button"
        aria-label={language === "ko" ? "닫기" : "Close"}
        data-modal-initial-focus
        onClick={onClose}
        className="absolute top-4 right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
      >
        <X className="w-6 h-6 text-white" aria-hidden="true" />
      </button>

      {/* 이미지 카운터 */}
      {images.length > 1 && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-white/10 text-white text-sm font-mono">
          {currentIndex + 1} / {images.length}
        </div>
      )}

      {/* 이전 버튼 */}
      {images.length > 1 && (
        <button
          type="button"
          aria-label={language === "ko" ? "이전 이미지" : "Previous image"}
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute bottom-4 left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/70 shadow-md ring-1 ring-white/20 transition-colors hover:bg-black/90"
        >
          <ChevronLeft className="w-8 h-8 text-white" aria-hidden="true" />
        </button>
      )}

      {/* 이미지 */}
      <div
        className="relative max-w-[90vw] max-h-[calc(100dvh-9rem)] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={publicAsset(currentImage.src)}
          alt={currentImage.alt}
          width={1200}
          height={800}
          className="max-w-full max-h-[calc(100dvh-9rem)] w-auto h-auto object-contain rounded-lg"
          priority
        />
      </div>

      {/* 다음 버튼 */}
      {images.length > 1 && (
        <button
          type="button"
          aria-label={language === "ko" ? "다음 이미지" : "Next image"}
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute bottom-4 right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-black/70 shadow-md ring-1 ring-white/20 transition-colors hover:bg-black/90"
        >
          <ChevronRight className="w-8 h-8 text-white" aria-hidden="true" />
        </button>
      )}

      {/* 이미지 설명 */}
      {currentImage.alt && (
        <div aria-live="polite" aria-atomic="true" className="absolute bottom-4 left-1/2 max-h-14 w-max max-w-[calc(100vw-9rem)] -translate-x-1/2 overflow-y-auto rounded-lg bg-black/70 px-4 py-2 text-center text-sm text-white">
          {currentImage.alt}
        </div>
      )}
    </Modal>
  );
}
