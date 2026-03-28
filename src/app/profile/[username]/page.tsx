"use client";

import { use } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Flame,
  Clock,
  Trophy,
  Lock,
  Zap,
  Calendar,
  Code2,
} from "lucide-react";
import Link from "next/link";

const userData: Record<
  string,
  {
    name: string;
    bio: string;
    level: number;
    xp: number;
    joinDate: string;
    stats: {
      lessons: number;
      streak: number;
      hours: number;
      challenges: number;
    };
    earnedBadgeKeys: string[];
    projects: { title: string; tags: string[]; likes: number }[];
  }
> = {
  coder123: {
    name: "코드 여행자",
    bio: "코딩의 세계를 탐험 중! 🚀",
    level: 12,
    xp: 3450,
    joinDate: "2025년 12월",
    stats: { lessons: 45, streak: 14, hours: 38, challenges: 12 },
    earnedBadgeKeys: [
      "첫 발걸음",
      "7일 연속",
      "별빛 코더",
      "슈퍼 스트릭",
      "아이디어 뱅크",
      "크리에이터",
      "정확한 한 발",
      "로켓 스타터",
    ],
    projects: [
      { title: "나만의 포트폴리오", tags: ["HTML", "CSS"], likes: 42 },
      { title: "계산기 앱", tags: ["JavaScript"], likes: 18 },
    ],
  },
};

const allBadges = [
  { emoji: "🚀", title: "첫 발걸음", desc: "첫 레슨 완료" },
  { emoji: "🔥", title: "7일 연속", desc: "7일 연속 학습 달성" },
  { emoji: "⭐", title: "별빛 코더", desc: "레슨 10개 완료" },
  { emoji: "🎯", title: "정확한 한 발", desc: "챌린지 첫 정답" },
  { emoji: "🧠", title: "알고리즘 마스터", desc: "알고리즘 트랙 완료" },
  { emoji: "💎", title: "코드 보석", desc: "프로젝트 좋아요 50개" },
  { emoji: "🌟", title: "슈퍼 스트릭", desc: "21일 연속 학습" },
  { emoji: "💡", title: "아이디어 뱅크", desc: "프로젝트 5개 공유" },
  { emoji: "🏆", title: "챌린지 마스터", desc: "챌린지 20개 해결" },
  { emoji: "🚀", title: "로켓 스타터", desc: "첫 프로젝트 공유" },
  { emoji: "🖥️", title: "풀스택 히어로", desc: "풀스택 트랙 완료" },
  { emoji: "🌈", title: "크리에이터", desc: "CSS 마스터 트랙 완료" },
];

export default function PublicProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = use(params);
  const user = userData[username];

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-space-dark text-white">
        <div className="text-center">
          <p className="text-6xl font-bold text-violet/40">404</p>
          <p className="mt-4 text-gray-400">사용자를 찾을 수 없습니다</p>
          <Link
            href="/"
            className="mt-4 inline-block text-sm text-violet underline"
          >
            홈으로 돌아가기
          </Link>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      label: "완료 레슨",
      value: `${user.stats.lessons}개`,
      icon: BookOpen,
      color: "text-violet",
    },
    {
      label: "연속 학습",
      value: `${user.stats.streak}일`,
      icon: Flame,
      color: "text-amber",
      prefix: "🔥",
    },
    {
      label: "총 학습시간",
      value: `${user.stats.hours}시간`,
      icon: Clock,
      color: "text-cyan",
    },
    {
      label: "해결 챌린지",
      value: `${user.stats.challenges}개`,
      icon: Trophy,
      color: "text-emerald",
    },
  ];

  return (
    <div className="min-h-screen bg-space-dark p-4 text-white md:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-violet/20 bg-space-light/50 p-6 md:p-8"
        >
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <div className="flex size-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan text-3xl font-bold">
              {user.name.slice(0, 2)}
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col items-center gap-3 md:flex-row">
                <h1 className="text-2xl font-bold">{user.name}</h1>
                <span className="rounded-full bg-violet/20 px-3 py-1 text-xs font-semibold text-violet">
                  Lv.{user.level}
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-400">@{username}</p>
              <p className="mt-2 text-gray-300">{user.bio}</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400 md:justify-start">
                <span className="flex items-center gap-1">
                  <Zap className="size-4 text-amber" />{" "}
                  {user.xp.toLocaleString()} XP
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="size-4" /> {user.joinDate} 가입
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-violet/20 bg-space-light/50 p-4"
            >
              <stat.icon className={`size-5 ${stat.color}`} />
              <p className="mt-3 text-2xl font-bold">
                {stat.prefix && <span className="mr-1">{stat.prefix}</span>}
                {stat.value}
              </p>
              <p className="text-sm text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <h2 className="mb-4 text-xl font-bold">🏅 뱃지</h2>
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
            {allBadges.map((badge, i) => {
              const earned = user.earnedBadgeKeys.includes(badge.title);
              return (
                <div
                  key={i}
                  className="group relative flex flex-col items-center rounded-xl border border-violet/20 bg-space-light/50 p-4 transition-colors hover:border-violet/40"
                >
                  <div
                    className={`text-3xl ${!earned ? "grayscale opacity-40" : ""}`}
                  >
                    {earned ? badge.emoji : ""}
                    {!earned && (
                      <Lock className="mx-auto size-7 text-gray-600" />
                    )}
                  </div>
                  <p
                    className={`mt-2 text-center text-xs font-medium ${earned ? "text-white" : "text-gray-600"}`}
                  >
                    {badge.title}
                  </p>
                  <div className="pointer-events-none absolute -top-12 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-space-dark px-3 py-1.5 text-xs text-gray-300 opacity-0 shadow-lg ring-1 ring-violet/20 transition-opacity group-hover:opacity-100">
                    {badge.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 pb-8"
        >
          <h2 className="mb-4 text-xl font-bold">💻 공개 프로젝트</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {user.projects.map((project, i) => (
              <div
                key={i}
                className="rounded-xl border border-violet/20 bg-space-light/50 p-4 transition-colors hover:border-violet/40"
              >
                <div className="mb-3 flex h-24 items-center justify-center rounded-lg bg-gradient-to-br from-violet/20 to-cyan/20">
                  <Code2 className="size-8 text-violet/60" />
                </div>
                <h3 className="font-medium">{project.title}</h3>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-violet/10 px-2 py-0.5 text-xs text-violet"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">
                    ❤️ {project.likes}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
