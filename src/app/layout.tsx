import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "양산 AI 실전연구소",
  description: "양산 지역 AI 초보 성인을 위한 교육과정 소개와 교육용 모의 신청 페이지입니다.",
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
