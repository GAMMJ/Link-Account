import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Link Account",
  description: "소셜 로그인 ↔ 이메일 계정 연동 연습",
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
