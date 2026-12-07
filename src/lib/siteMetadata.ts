import type { Metadata } from "next";
import { publicAsset } from "@/lib/public-assets";

export const siteUrl = "https://puze8681.github.io";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = "/images/profile/profile1.webp",
  imageAlt = "박태준 프로필",
}: PageMetadataOptions): Metadata {
  const imageUrl = publicAsset(image);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: "박태준 포트폴리오",
      url: new URL(publicAsset(path), siteUrl).href,
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
    twitter: { card: "summary", title, description, images: [imageUrl] },
  };
}
