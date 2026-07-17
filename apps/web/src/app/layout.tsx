import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "정신차려앱",
  description: "개인 패턴 기록과 호코치의 조용한 코칭을 위한 MVP",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
