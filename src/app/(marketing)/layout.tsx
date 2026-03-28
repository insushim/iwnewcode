import { Logo } from "@/components/shared/logo";
import Link from "next/link";
import { Rocket } from "lucide-react";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-space-dark text-white">
      {/* Header */}
      <header className="border-b border-violet/20 bg-space-dark/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Logo size="sm" />
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/tracks"
              className="text-gray-400 transition-colors hover:text-white"
            >
              트랙
            </Link>
            <Link
              href="/pricing"
              className="text-gray-400 transition-colors hover:text-white"
            >
              가격
            </Link>
            <Link
              href="/blog"
              className="text-gray-400 transition-colors hover:text-white"
            >
              블로그
            </Link>
            <Link
              href="/login"
              className="text-gray-400 transition-colors hover:text-white"
            >
              로그인
            </Link>
            <Link
              href="/signup"
              className="rounded-lg bg-violet px-4 py-2 text-sm font-medium transition-colors hover:bg-violet/80"
            >
              무료로 시작하기
            </Link>
          </nav>
        </div>
      </header>

      {/* Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t border-violet/20 bg-space-dark">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2">
                <Rocket className="size-5 text-violet" />
                <span className="font-bold">CodeVerse</span>
              </div>
              <p className="mt-3 text-sm text-gray-400">
                코드의 세계를 여행하다.
                <br />
                RPG 스타일의 코딩 학습 플랫폼.
              </p>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold text-gray-300">제품</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <Link href="/tracks" className="hover:text-white">
                    학습 트랙
                  </Link>
                </li>
                <li>
                  <Link href="/challenges" className="hover:text-white">
                    챌린지
                  </Link>
                </li>
                <li>
                  <Link href="/playground" className="hover:text-white">
                    플레이그라운드
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="hover:text-white">
                    요금제
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold text-gray-300">
                커뮤니티
              </h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <Link href="/projects" className="hover:text-white">
                    프로젝트 갤러리
                  </Link>
                </li>
                <li>
                  <Link href="/leaderboard" className="hover:text-white">
                    리더보드
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white">
                    블로그
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-3 text-sm font-semibold text-gray-300">지원</h4>
              <ul className="space-y-2 text-sm text-gray-500">
                <li>
                  <a href="#" className="hover:text-white">
                    도움말 센터
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    이용약관
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    개인정보처리방침
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-violet/10 pt-6 text-center text-xs text-gray-600">
            &copy; 2026 CodeVerse. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
