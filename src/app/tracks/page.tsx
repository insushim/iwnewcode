"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import {
  TrackCard,
  type TrackData,
} from "@/components/features/track/track-card";
import { cn } from "@/lib/utils";

const mockTracks: (TrackData & {
  description: string;
  locked?: boolean;
})[] = [
  {
    slug: "seed",
    title: "\uD83C\uDF31 씨앗 — 코딩 첫걸음",
    subtitle: "프로그래밍의 기초 개념을 배워요",
    icon: "\uD83C\uDF31",
    difficulty: "입문",
    estimatedHours: 15,
    lessonCount: 24,
    progress: 100,
    description:
      "변수, 조건문, 반복문 등 프로그래밍의 기본 개념을 재미있는 예제와 함께 학습합니다. 코딩이 처음이라면 여기서 시작하세요!",
  },
  {
    slug: "html-css",
    title: "\uD83C\uDF3F 새싹 — 웹 기초",
    subtitle: "HTML/CSS로 나만의 웹페이지를 만들어요",
    icon: "\uD83C\uDF3F",
    difficulty: "입문",
    estimatedHours: 20,
    lessonCount: 32,
    progress: 45,
    description:
      "웹 개발의 기초인 HTML과 CSS를 체계적으로 학습합니다. 시멘틱 마크업부터 Flexbox, Grid까지 마스터하세요.",
  },
  {
    slug: "javascript",
    title: "\u26A1 가지 — JavaScript",
    subtitle: "웹을 동적으로 만드는 마법",
    icon: "\u26A1",
    difficulty: "초급",
    estimatedHours: 40,
    lessonCount: 48,
    progress: 12,
    description:
      "JavaScript의 핵심 개념부터 DOM 조작, 이벤트 처리, 비동기 프로그래밍까지 깊이 있게 학습합니다.",
  },
  {
    slug: "python",
    title: "\uD83D\uDC0D 뿌리 — Python",
    subtitle: "데이터와 자동화의 세계로",
    icon: "\uD83D\uDC0D",
    difficulty: "초급",
    estimatedHours: 30,
    lessonCount: 36,
    description:
      "Python의 기초 문법부터 파일 처리, 데이터 분석 입문까지. 다양한 분야에서 활용되는 Python을 배워보세요.",
  },
  {
    slug: "algorithm",
    title: "\uD83E\uDDE0 열매 — 알고리즘",
    subtitle: "문제 해결 능력을 키우세요",
    icon: "\uD83E\uDDE0",
    difficulty: "중급",
    estimatedHours: 60,
    lessonCount: 54,
    description:
      "정렬, 탐색, 그래프, DP 등 핵심 알고리즘과 자료구조를 체계적으로 학습합니다. 코딩 테스트 대비에도 최적!",
    locked: true,
  },
  {
    slug: "vibe-coding",
    title: "\uD83C\uDFB5 꽃 — 바이브코딩",
    subtitle: "AI와 함께 창작하는 코딩",
    icon: "\uD83C\uDFB5",
    difficulty: "고급",
    estimatedHours: 25,
    lessonCount: 20,
    description:
      "Cursor, Claude Code 등 AI 도구를 활용한 차세대 코딩 방법론을 배웁니다. 프롬프트 엔지니어링부터 AI 페어 프로그래밍까지.",
    locked: true,
  },
];

const difficulties = ["전체", "입문", "초급", "중급", "고급"] as const;

export default function TracksPage() {
  const [filter, setFilter] = useState<string>("전체");

  const filtered =
    filter === "전체"
      ? mockTracks
      : mockTracks.filter((t) => t.difficulty === filter);

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold text-white">학습 트랙</h1>
        <p className="text-sm text-muted-foreground">
          단계별로 코딩의 세계를 탐험하세요
        </p>
      </motion.div>

      {/* Filter */}
      <div className="flex gap-2">
        {difficulties.map((d) => (
          <button
            key={d}
            onClick={() => setFilter(d)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              filter === d
                ? "bg-violet-500/20 text-violet-400"
                : "text-muted-foreground hover:bg-white/5",
            )}
          >
            {d}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((track, i) => (
          <motion.div
            key={track.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="relative"
          >
            {track.locked && (
              <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-black/50 backdrop-blur-[2px]">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <Lock className="h-8 w-8" />
                  <span className="text-sm font-medium">
                    이전 트랙을 완료하세요
                  </span>
                </div>
              </div>
            )}
            <TrackCard track={track} />
            <p className="mt-2 px-1 text-xs text-muted-foreground line-clamp-2">
              {track.description}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
