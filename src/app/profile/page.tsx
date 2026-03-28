"use client";

import { motion } from "framer-motion";
import {
  Edit3,
  BookOpen,
  Flame,
  Clock,
  Trophy,
  Lock,
  Award,
  Download,
  Eye,
  CheckCircle,
  Star,
  Zap,
  Target,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const stats = [
  { label: "완료 레슨", value: "45개", icon: BookOpen, color: "text-violet" },
  {
    label: "연속 학습",
    value: "14일",
    sub: "최장: 21일",
    icon: Flame,
    color: "text-amber",
    prefix: "🔥",
  },
  { label: "총 학습시간", value: "38시간", icon: Clock, color: "text-cyan" },
  { label: "해결 챌린지", value: "12개", icon: Trophy, color: "text-emerald" },
];

const badges = [
  { emoji: "🚀", title: "첫 발걸음", desc: "첫 레슨 완료", earned: true },
  { emoji: "🔥", title: "7일 연속", desc: "7일 연속 학습 달성", earned: true },
  { emoji: "⭐", title: "별빛 코더", desc: "레슨 10개 완료", earned: true },
  { emoji: "🎯", title: "정확한 한 발", desc: "챌린지 첫 정답", earned: true },
  {
    emoji: "🧠",
    title: "알고리즘 마스터",
    desc: "알고리즘 트랙 완료",
    earned: false,
  },
  {
    emoji: "💎",
    title: "코드 보석",
    desc: "프로젝트 좋아요 50개",
    earned: false,
  },
  { emoji: "🌟", title: "슈퍼 스트릭", desc: "21일 연속 학습", earned: true },
  {
    emoji: "💡",
    title: "아이디어 뱅크",
    desc: "프로젝트 5개 공유",
    earned: true,
  },
  {
    emoji: "🏆",
    title: "챌린지 마스터",
    desc: "챌린지 20개 해결",
    earned: false,
  },
  { emoji: "🚀", title: "로켓 스타터", desc: "첫 프로젝트 공유", earned: true },
  {
    emoji: "🖥️",
    title: "풀스택 히어로",
    desc: "풀스택 트랙 완료",
    earned: false,
  },
  {
    emoji: "🌈",
    title: "크리에이터",
    desc: "CSS 마스터 트랙 완료",
    earned: true,
  },
];

const certificates = [
  {
    id: "CV-2026-0315-001",
    track: "🌿 새싹 — 웹 기초 완료 인증서",
    date: "2026-03-15",
  },
  {
    id: "CV-2026-0228-002",
    track: "🐍 파이썬 기초 완료 인증서",
    date: "2026-02-28",
  },
];

const activities = [
  {
    icon: CheckCircle,
    text: "레슨 완료: 변수와 자료형",
    time: "2시간 전",
    color: "text-emerald",
  },
  {
    icon: Award,
    text: "뱃지 획득: 🔥 7일 연속!",
    time: "5시간 전",
    color: "text-amber",
  },
  {
    icon: Trophy,
    text: "챌린지 해결: 배열 뒤집기",
    time: "1일 전",
    color: "text-violet",
  },
  {
    icon: CheckCircle,
    text: "레슨 완료: 조건문과 반복문",
    time: "1일 전",
    color: "text-emerald",
  },
  {
    icon: Star,
    text: "프로젝트 좋아요 받음: 나만의 포트폴리오",
    time: "2일 전",
    color: "text-cyan",
  },
  {
    icon: CheckCircle,
    text: "레슨 완료: 함수 기초",
    time: "2일 전",
    color: "text-emerald",
  },
  {
    icon: Zap,
    text: "레벨 업! Lv.12 달성",
    time: "3일 전",
    color: "text-amber",
  },
  {
    icon: CheckCircle,
    text: "레슨 완료: CSS Flexbox",
    time: "3일 전",
    color: "text-emerald",
  },
  {
    icon: Award,
    text: "인증서 발급: 웹 기초 완료",
    time: "4일 전",
    color: "text-violet",
  },
  {
    icon: Target,
    text: "일일 챌린지 완료",
    time: "4일 전",
    color: "text-cyan",
  },
];

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-space-dark p-4 text-white md:p-8">
      <div className="mx-auto max-w-5xl">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-violet/20 bg-space-light/50 p-6 md:p-8"
        >
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start">
            <div className="flex size-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan text-3xl font-bold">
              코여
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col items-center gap-3 md:flex-row">
                <h1 className="text-2xl font-bold">코드 여행자</h1>
                <span className="rounded-full bg-violet/20 px-3 py-1 text-xs font-semibold text-violet">
                  Lv.12
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-400">@coder123</p>
              <p className="mt-2 text-gray-300">코딩의 세계를 탐험 중! 🚀</p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400 md:justify-start">
                <span className="flex items-center gap-1">
                  <Zap className="size-4 text-amber" /> 3,450 XP
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="size-4" /> 2025년 12월 가입
                </span>
              </div>
            </div>
            <Link href="/settings">
              <Button variant="outline" size="sm" className="shrink-0">
                <Edit3 className="mr-1 size-3.5" /> 프로필 편집
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, i) => (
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
              {stat.sub && (
                <p className="mt-0.5 text-xs text-gray-500">{stat.sub}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* Badge Collection */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8"
        >
          <h2 className="mb-4 text-xl font-bold">🏅 뱃지 컬렉션</h2>
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
            {badges.map((badge, i) => (
              <div
                key={i}
                className="group relative flex flex-col items-center rounded-xl border border-violet/20 bg-space-light/50 p-4 transition-colors hover:border-violet/40"
              >
                <div
                  className={`text-3xl ${!badge.earned ? "grayscale opacity-40" : ""}`}
                >
                  {badge.earned ? badge.emoji : ""}
                  {!badge.earned && (
                    <Lock className="mx-auto size-7 text-gray-600" />
                  )}
                </div>
                <p
                  className={`mt-2 text-center text-xs font-medium ${badge.earned ? "text-white" : "text-gray-600"}`}
                >
                  {badge.title}
                </p>
                <div className="pointer-events-none absolute -top-12 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-lg bg-space-dark px-3 py-1.5 text-xs text-gray-300 opacity-0 shadow-lg ring-1 ring-violet/20 transition-opacity group-hover:opacity-100">
                  {badge.desc}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Certificates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <h2 className="mb-4 text-xl font-bold">📜 인증서</h2>
          <div className="space-y-3">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col items-start justify-between gap-3 rounded-xl border border-violet/20 bg-space-light/50 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-medium">{cert.track}</p>
                  <p className="mt-1 text-xs text-gray-400">
                    {cert.date} · {cert.id}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link href={`/certificates/${cert.id}`}>
                    <Button variant="outline" size="sm">
                      <Eye className="mr-1 size-3.5" /> 보기
                    </Button>
                  </Link>
                  <Button variant="outline" size="sm">
                    <Download className="mr-1 size-3.5" /> 다운로드
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 pb-8"
        >
          <h2 className="mb-4 text-xl font-bold">📋 최근 활동</h2>
          <div className="space-y-1">
            {activities.map((act, i) => (
              <div
                key={i}
                className="flex items-center gap-3 rounded-lg px-4 py-3 transition-colors hover:bg-space-light/50"
              >
                <act.icon className={`size-4 shrink-0 ${act.color}`} />
                <span className="flex-1 text-sm">{act.text}</span>
                <span className="shrink-0 text-xs text-gray-500">
                  {act.time}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
