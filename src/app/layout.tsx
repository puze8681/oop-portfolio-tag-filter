import type { Metadata } from "next";
import "./globals.css";
import Providers from "@/components/Providers";
import { siteUrl } from "@/lib/siteMetadata";
import { publicAsset } from "@/lib/public-assets";

const profileImage = publicAsset("/images/profile/profile1.webp");

export const metadata: Metadata = {
  title: "박태준 | Forward Deployed Engineer · Product Engineer",
  description:
    "Pinta AI에 AI 보안 제품의 고객 PoC·연동·검증을 담당하는 Forward Deployed Engineer로 합류했습니다. 7년간 모바일을 중심으로 제품 전반을 연결해 왔습니다.",
  keywords: [
    "박태준",
    "개발자",
    "포트폴리오",
    "Flutter",
    "Kotlin",
    "Swift",
    "React",
    "모바일 개발",
    "풀스택 개발자",
    "Product Engineer",
    "Forward Deployed Engineer",
    "FDE",
    "AI 보안",
    "AI",
    "RAG",
    "AX",
    "iOS",
    "Android",
    "앱 개발",
  ],
  authors: [{ name: "박태준", url: siteUrl }],
  creator: "박태준",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: new URL(publicAsset("/"), siteUrl).href,
    siteName: "박태준 포트폴리오",
    title: "박태준 | Forward Deployed Engineer · Product Engineer",
    description:
      "Pinta AI에 AI 보안 제품의 고객 PoC·연동·검증을 담당하는 Forward Deployed Engineer로 합류했습니다. 모바일부터 AI·인프라까지 제품 전반을 연결합니다.",
    images: [
      {
        url: profileImage,
        width: 800,
        height: 800,
        alt: "박태준 프로필",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "박태준 | Forward Deployed Engineer · Product Engineer",
    description:
      "Pinta AI의 Forward Deployed Engineer이자 7년차 Product Engineer.",
    images: [profileImage],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.jsdelivr.net" crossOrigin="anonymous" />
        <link
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
          rel="stylesheet"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="h-full font-sans bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-300">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
