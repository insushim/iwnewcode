import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CodeVerse — 코드의 세계를 여행하다",
  description:
    "RPG 스타일의 코딩 학습 플랫폼. AI 튜터와 함께 프로그래밍의 우주를 탐험하고, 도전하고, 성장하세요.",
  keywords: [
    "코딩 교육",
    "프로그래밍 학습",
    "AI 튜터",
    "CodeVerse",
    "coding education",
  ],
  openGraph: {
    title: "CodeVerse — 코드의 세계를 여행하다",
    description:
      "RPG 스타일의 코딩 학습 플랫폼. AI 튜터와 함께 프로그래밍의 우주를 탐험하세요.",
    siteName: "CodeVerse",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${jetbrainsMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
