import { createPageMetadata } from "@/lib/siteMetadata";

export const metadata = createPageMetadata({
  title: "프로젝트 | 박태준 포트폴리오",
  description: "모바일 앱부터 웹·백엔드·AI/AX까지, 7년간 진행한 20개 이상의 제품·프로젝트와 역할·성과를 소개합니다.",
  path: "/portfolio",
});

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
