"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Clock,
  Zap,
  Flame,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import { ActivityHeatmap } from "@/components/features/dashboard/activity-heatmap";
import { SkillRadar } from "@/components/features/dashboard/skill-radar";
import {
  BadgeCard,
  type BadgeData,
} from "@/components/features/gamification/badge-card";
import { cn } from "@/lib/utils";

/* ───── Mock Data ───── */

const stats = [
  {
    label: "총 XP",
    value: "1,250 XP",
    sub: "Lv. 4",
    icon: Zap,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20",
  },
  {
    label: "연속 학습",
    value: "7일",
    sub: null,
    icon: Flame,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/20",
    emoji: "\uD83D\uDD25",
  },
  {
    label: "완료 레슨",
    value: "23개",
    sub: null,
    icon: BookOpen,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
  },
  {
    label: "학습 시간",
    value: "12시간 30분",
    sub: null,
    icon: Clock,
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
  },
];

const recentBadges: BadgeData[] = [
  {
    id: "1",
    icon: "\uD83D\uDD25",
    title: "불꽃 7일",
    description: "7일 연속 학습 달성",
    rarity: "rare",
    earnedAt: "2026-03-27",
  },
  {
    id: "2",
    icon: "\uD83C\uDFC6",
    title: "첫 챌린지 클리어",
    description: "일일 챌린지 첫 완료",
    rarity: "common",
    earnedAt: "2026-03-25",
  },
  {
    id: "3",
    icon: "\u26A1",
    title: "번개 학습자",
    description: "하루 5레슨 완료",
    rarity: "epic",
    earnedAt: "2026-03-22",
  },
];

const dailyChallenge = {
  title: "배열 뒤집기",
  difficulty: "초급",
  xp: 100,
  description: "주어진 배열의 요소 순서를 뒤집는 함수를 작성하세요.",
};

/* ───── Page ───── */

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-violet-500/20 bg-gradient-to-r from-violet-600/10 to-cyan-500/10 p-6"
      >
        <h1 className="text-2xl font-bold text-white">
          안녕하세요, 코드 여행자님! {"\uD83D\uDE80"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          오늘도 코딩 우주를 탐험해볼까요?
        </p>
        <div className="mt-4 flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 p-3">
          <Sparkles className="h-5 w-5 text-cyan-400 shrink-0" />
          <div className="flex-1">
            <p className="text-xs text-muted-foreground">오늘의 추천</p>
            <p className="text-sm font-medium text-white">
              {"\uD83C\uDF3F"} 새싹 — 웹 기초 트랙 계속 학습하기
            </p>
          </div>
          <Link
            href="/tracks/html-css"
            className="shrink-0 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            계속 학습하기
          </Link>
        </div>
      </motion.div>

      {/* Stats Row (4 cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "rounded-xl border p-4 bg-[#0F0F23]/80 backdrop-blur-sm",
              stat.border,
            )}
          >
            <div className="flex items-center gap-3">
              <div className={cn("rounded-lg p-2", stat.bg)}>
                <stat.icon className={cn("h-5 w-5", stat.color)} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold text-white">
                  {"emoji" in stat && stat.emoji ? `${stat.emoji} ` : ""}
                  {stat.value}
                </p>
                {stat.sub && (
                  <p className="text-xs text-violet-400">{stat.sub}</p>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Activity Heatmap (GitHub grass style) */}
      <ActivityHeatmap />

      {/* Current Track Progress */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-white/10 bg-[#0F0F23]/80 p-5"
      >
        <h3 className="mb-3 text-sm font-semibold text-white">
          현재 진행 중인 트랙
        </h3>
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <span className="text-4xl">{"\uD83C\uDF3F"}</span>
          <div className="flex-1 w-full">
            <p className="text-lg font-bold text-white">새싹 — 웹 기초</p>
            <div className="mt-2 flex items-center gap-3">
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-400"
                  initial={{ width: 0 }}
                  animate={{ width: "45%" }}
                  transition={{ duration: 1 }}
                />
              </div>
              <span className="text-sm font-medium text-violet-400">45%</span>
            </div>
          </div>
          <Link
            href="/tracks/html-css"
            className="shrink-0 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            계속 학습하기
          </Link>
        </div>
      </motion.div>

      {/* Skill Radar + Recent Badges + Today's Challenge */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Skill Radar Chart */}
        <SkillRadar />

        {/* Recent Badges (3 most recent) */}
        <div className="rounded-xl border border-white/10 bg-[#0F0F23]/80 p-4">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-white">최근 획득 배지</h3>
            <Link
              href="/profile#badges"
              className="text-xs text-violet-400 hover:underline"
            >
              모든 뱃지 보기
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {recentBadges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} />
            ))}
          </div>
        </div>

        {/* Today's Challenge Preview */}
        <div className="rounded-xl border border-cyan-400/20 bg-[#0F0F23]/80 p-4">
          <h3 className="mb-2 text-sm font-semibold text-cyan-400">
            오늘의 챌린지
          </h3>
          <h4 className="text-lg font-bold text-white">
            {dailyChallenge.title}
          </h4>
          <p className="mt-1 text-sm text-muted-foreground">
            {dailyChallenge.description}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-full bg-cyan-500/20 px-2 py-0.5 text-xs font-medium text-cyan-400">
              {dailyChallenge.difficulty}
            </span>
            <span className="text-xs text-violet-400">
              +{dailyChallenge.xp} XP
            </span>
          </div>
          <Link
            href="/challenges"
            className="mt-4 flex w-full items-center justify-center gap-1 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-400 transition-colors hover:bg-cyan-400/20"
          >
            도전하기 <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
