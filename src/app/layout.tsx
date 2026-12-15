import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "양산 AI 실전연구소",
  description: "교육용 가상 신청 프로젝트의 개발환경 확인 페이지입니다.",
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
