import {
  Rocket,
  Code,
  Brain,
  Gamepad2,
  Award,
  Sparkles,
  ArrowRight,
  Star,
  Zap,
  Users,
  BookOpen,
  Clock,
  GitFork,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { TypingAnimation } from "@/components/features/landing/typing-animation";

const features = [
  {
    icon: Code,
    emoji: "🖥️",
    title: "인터랙티브 에디터",
    description:
      "브라우저에서 바로 코드를 작성하고 실행하세요. 설치 없이 즉시 시작!",
    color: "text-cyan",
  },
  {
    icon: Brain,
    emoji: "🤖",
    title: "AI 튜터",
    description:
      "막힐 때마다 AI 튜터에게 물어보세요. 3단계 힌트로 스스로 해결하는 힘을 길러요.",
    color: "text-violet",
  },
  {
    icon: Gamepad2,
    emoji: "⚔️",
    title: "코딩 RPG",
    description: "몬스터를 코드로 물리치며 레벨업! 게임하듯 코딩을 배워요.",
    color: "text-amber",
  },
  {
    icon: Award,
    emoji: "📜",
    title: "인증서 발급",
    description:
      "트랙을 완료하면 디지털 인증서를 받아요. LinkedIn에 공유하세요!",
    color: "text-emerald",
  },
];

const tracks = [
  {
    emoji: "🌱",
    title: "씨앗",
    subtitle: "코딩이 뭐야?",
    difficulty: "beginner",
    difficultyLabel: "입문",
    hours: 20,
    color: "from-emerald to-cyan",
  },
  {
    emoji: "🌿",
    title: "새싹",
    subtitle: "웹 기초",
    difficulty: "elementary",
    difficultyLabel: "초급",
    hours: 40,
    color: "from-cyan to-violet",
  },
  {
    emoji: "🌳",
    title: "나무",
    subtitle: "프론트엔드 개발",
    difficulty: "intermediate",
    difficultyLabel: "중급",
    hours: 60,
    color: "from-violet to-amber",
  },
  {
    emoji: "⛰️",
    title: "산",
    subtitle: "백엔드 & 풀스택",
    difficulty: "advanced",
    difficultyLabel: "고급",
    hours: 80,
    color: "from-amber to-red-500",
  },
  {
    emoji: "🏔️",
    title: "정상",
    subtitle: "알고리즘 & CS",
    difficulty: "expert",
    difficultyLabel: "전문",
    hours: 60,
    color: "from-red-500 to-violet",
  },
  {
    emoji: "🚀",
    title: "우주",
    subtitle: "바이브 코딩",
    difficulty: "vibe",
    difficultyLabel: "바이브",
    hours: 40,
    color: "from-violet to-cyan",
  },
];

const testimonials = [
  {
    name: "김민지",
    role: "고등학생",
    content: "코딩을 전혀 몰랐는데, 3개월 만에 나만의 웹사이트를 만들었어요!",
    avatar: "MJ",
  },
  {
    name: "박재현",
    role: "직장인",
    content:
      "다른 플랫폼은 영어라 어려웠는데, 코드버스는 한국어로 되어 있어서 이해하기 쉬워요.",
    avatar: "JH",
  },
  {
    name: "이수진",
    role: "기획자",
    content:
      "바이브 코딩 트랙으로 AI 활용법을 배우고, 실제 서비스를 출시했습니다.",
    avatar: "SJ",
  },
];

const stats = [
  { label: "학습 트랙", value: "6개" },
  { label: "레슨", value: "120개+" },
  { label: "일일 챌린지", value: "30개+" },
  { label: "AI 튜터", value: "24/7" },
];

const difficultyColors: Record<string, string> = {
  beginner: "bg-emerald/20 text-emerald",
  elementary: "bg-cyan/20 text-cyan",
  intermediate: "bg-violet/20 text-violet",
  advanced: "bg-amber/20 text-amber",
  expert: "bg-red-500/20 text-red-400",
  vibe: "bg-gradient-to-r from-violet/20 to-cyan/20 text-cyan",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-space-dark">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-violet/20 bg-space-dark/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Logo size="md" />
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/tracks"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              트랙
            </Link>
            <Link
              href="/challenges"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              챌린지
            </Link>
            <Link
              href="/leaderboard"
              className="text-sm text-gray-400 transition hover:text-white"
            >
              리더보드
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button
                variant="ghost"
                className="text-gray-300 hover:text-white"
              >
                로그인
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="bg-violet hover:bg-violet/80">
                무료로 시작하기
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
        {/* Starfield background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(124,58,237,0.15),_transparent_70%)]" />
          <div className="absolute top-1/4 left-1/4 size-96 rounded-full bg-violet/10 blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 size-96 rounded-full bg-cyan/10 blur-[128px]" />
          {/* CSS stars */}
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage: `
                radial-gradient(1px 1px at 20px 30px, white, transparent),
                radial-gradient(1px 1px at 40px 70px, white, transparent),
                radial-gradient(1px 1px at 50px 160px, white, transparent),
                radial-gradient(1px 1px at 90px 40px, white, transparent),
                radial-gradient(1px 1px at 130px 80px, white, transparent),
                radial-gradient(1px 1px at 160px 120px, white, transparent),
                radial-gradient(1.5px 1.5px at 200px 50px, rgba(124,58,237,0.8), transparent),
                radial-gradient(1px 1px at 250px 180px, white, transparent),
                radial-gradient(1.5px 1.5px at 300px 20px, rgba(6,182,212,0.8), transparent),
                radial-gradient(1px 1px at 350px 100px, white, transparent),
                radial-gradient(1px 1px at 400px 60px, white, transparent),
                radial-gradient(1px 1px at 450px 150px, white, transparent),
                radial-gradient(1px 1px at 500px 90px, white, transparent),
                radial-gradient(1px 1px at 550px 140px, white, transparent),
                radial-gradient(1.5px 1.5px at 600px 30px, rgba(124,58,237,0.6), transparent)
              `,
              backgroundSize: "650px 200px",
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet/30 bg-violet/10 px-4 py-1.5 text-sm text-violet">
            <Sparkles className="size-4" />
            <span>코딩 교육의 새로운 우주</span>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            코드의 세계를 여행하다
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400 sm:text-xl">
            완전 초보부터 바이브 코딩까지, AI 튜터와 함께하는
            <br className="hidden sm:block" />
            인터랙티브 코딩 학습 플랫폼
          </p>

          <TypingAnimation />

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/signup">
              <Button className="h-12 gap-2 bg-violet px-8 text-base hover:bg-violet/80">
                <Rocket className="size-5" />
                무료로 시작하기
              </Button>
            </Link>
            <Link href="/tracks">
              <Button
                variant="outline"
                className="h-12 gap-2 border-violet/30 px-8 text-base hover:bg-violet/10"
              >
                트랙 둘러보기
                <ArrowRight className="size-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              왜 CodeVerse인가요?
            </h2>
            <p className="mt-4 text-gray-400">
              최고의 학습 경험을 위한 4가지 핵심 기능
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-violet/20 bg-space-light/50 p-6 backdrop-blur-sm transition-all hover:border-violet/40 hover:shadow-[0_0_30px_rgba(124,58,237,0.1)]"
              >
                <div className="mb-3 text-3xl">{feature.emoji}</div>
                <h3 className="text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Track Preview Section */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              학습 트랙
            </h2>
            <p className="mt-4 text-gray-400">
              씨앗부터 우주까지, 단계별로 성장하세요
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tracks.map((track) => (
              <Link
                key={track.title}
                href="/tracks"
                className="group relative overflow-hidden rounded-2xl border border-violet/20 bg-space-light/50 p-6 transition-all hover:border-violet/40 hover:shadow-[0_0_30px_rgba(124,58,237,0.1)]"
              >
                <div
                  className={`mb-4 h-1.5 w-16 rounded-full bg-gradient-to-r ${track.color}`}
                />
                <div className="mb-3 text-3xl">{track.emoji}</div>
                <h3 className="text-lg font-semibold text-white">
                  {track.title}
                </h3>
                <p className="mt-1 text-sm text-gray-400">{track.subtitle}</p>
                <div className="mt-3 flex items-center gap-3 text-sm">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs ${difficultyColors[track.difficulty]}`}
                  >
                    {track.difficultyLabel}
                  </span>
                  <span className="flex items-center gap-1 text-gray-500">
                    <Clock className="size-3.5" />~{track.hours}시간
                  </span>
                </div>
                <div className="mt-4 flex items-center gap-1 text-sm text-cyan opacity-0 transition-opacity group-hover:opacity-100">
                  자세히 보기 <ArrowRight className="size-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              학습자들의 이야기
            </h2>
            <p className="mt-4 text-gray-400">
              CodeVerse와 함께 성장한 분들의 후기
            </p>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-violet/20 bg-space-light/50 p-6"
              >
                <div className="mb-4 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="size-4 fill-amber text-amber" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-gray-300">
                  &ldquo;{t.content}&rdquo;
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-violet/20 text-sm font-bold text-violet">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-16">
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-violet/20 bg-space-light/50 p-6 text-center"
              >
                <p className="text-2xl font-bold text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <div className="rounded-3xl border border-violet/30 bg-gradient-to-r from-violet/10 via-space-light to-cyan/10 p-12 sm:p-16">
            <Zap className="mx-auto mb-6 size-12 text-amber" />
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              지금 바로 코드의 세계로 떠나세요
            </h2>
            <p className="mt-4 text-gray-400">
              무료로 시작하고, AI 튜터와 함께 성장하세요. 신용카드 없이 바로
              시작할 수 있습니다.
            </p>
            <Link href="/signup">
              <Button className="mt-8 h-12 gap-2 bg-violet px-8 text-base hover:bg-violet/80">
                <Rocket className="size-5" />
                무료로 시작하기
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-violet/20 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Logo size="md" />
              <p className="mt-3 text-sm text-gray-500">
                AI 튜터와 함께하는 인터랙티브 코딩 학습 플랫폼
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">학습</h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="/tracks"
                    className="text-sm text-gray-400 hover:text-white transition"
                  >
                    트랙
                  </Link>
                </li>
                <li>
                  <Link
                    href="/challenges"
                    className="text-sm text-gray-400 hover:text-white transition"
                  >
                    챌린지
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">서비스</h4>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="/pricing"
                    className="text-sm text-gray-400 hover:text-white transition"
                  >
                    가격
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blog"
                    className="text-sm text-gray-400 hover:text-white transition"
                  >
                    블로그
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">소셜</h4>
              <div className="mt-3 flex gap-3">
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  <GitFork className="size-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  <MessageCircle className="size-5" />
                </a>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition"
                >
                  <MessageCircle className="size-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-violet/10 pt-8 text-center">
            <p className="text-sm text-gray-500">
              &copy; 2026 CodeVerse. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
