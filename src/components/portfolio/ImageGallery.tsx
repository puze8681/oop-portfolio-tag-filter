"use client";

import Image from "next/image";
import { publicAsset } from "@/lib/public-assets";
import { useState, useCallback } from "react";
import { ProjectImage } from "@/data/types";
import { useLanguage } from "@/contexts/LanguageContext";
import ImageModal from "../ImageModal";

interface ImageGalleryProps {
  images: ProjectImage[];
  title: string;
}

export default function ImageGallery({ images, title }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { language } = useLanguage();

  const openLightbox = (index: number) => setSelectedIndex(index);
  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const goToPrevious = useCallback(() => {
    setSelectedIndex((index) =>
      index === null ? null : index === 0 ? images.length - 1 : index - 1,
    );
  }, [images.length]);

  const goToNext = useCallback(() => {
    setSelectedIndex((index) =>
      index === null ? null : index === images.length - 1 ? 0 : index + 1,
    );
  }, [images.length]);

  if (!images || images.length === 0) return null;

  return (
    <>
      <div role="group" aria-label={title} className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {images.map((image, index) => (
          <button
            type="button"
            key={index}
            aria-label={
              language === "ko" ? `${image.alt} 크게 보기` : `Open ${image.alt}`
            }
            onClick={() => openLightbox(index)}
            className="relative block w-full aspect-square rounded-lg overflow-hidden bg-[var(--bg-inset)] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-cyan)]"
          >
            <Image
              src={publicAsset(image.src)}
              alt={image.alt}
              fill
              className="object-contain"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
          </button>
        ))}
      </div>

      <ImageModal
        images={images}
        currentIndex={selectedIndex ?? 0}
        isOpen={selectedIndex !== null}
        onClose={closeLightbox}
        onPrev={goToPrevious}
        onNext={goToNext}
      />
    </>
  );
}
