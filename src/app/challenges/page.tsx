"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Zap, Flame, Trophy, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Challenge {
  id: string;
  date: string;
  title: string;
  difficulty: "쉬움" | "보통" | "어려움";
  xpReward: number;
  completed: boolean;
  isToday: boolean;
}

const today = new Date();
const formatDate = (d: Date) => `${d.getMonth() + 1}/${d.getDate()}`;

const CHALLENGES: Challenge[] = [
  {
    id: "today",
    date: formatDate(today),
    title: "팰린드롬 확인",
    difficulty: "보통",
    xpReward: 50,
    completed: false,
    isToday: true,
  },
  ...Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (i + 1));
    const titles = [
      "배열 뒤집기",
      "피보나치 수열",
      "최대공약수 구하기",
      "문자열 압축",
      "중복 제거",
      "이진수 변환",
      "소수 판별",
    ];
    const diffs: Array<"쉬움" | "보통" | "어려움"> = [
      "쉬움",
      "어려움",
      "보통",
      "쉬움",
      "보통",
      "어려움",
      "쉬움",
    ];
    return {
      id: `past-${i + 1}`,
      date: formatDate(d),
      title: titles[i],
      difficulty: diffs[i],
      xpReward: diffs[i] === "쉬움" ? 30 : diffs[i] === "보통" ? 50 : 80,
      completed: Math.random() > 0.4,
      isToday: false,
    };
  }),
];

const DIFFICULTY_COLORS = {
  쉬움: "bg-green-500/20 text-green-400 border-green-500/30",
  보통: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  어려움: "bg-red-500/20 text-red-400 border-red-500/30",
};

export default function ChallengesPage() {
  return (
    <div className="min-h-screen bg-[#0F0F23] px-4 py-8 text-white md:px-8">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">
            <Zap className="mr-2 inline h-8 w-8 text-yellow-400" />
            일일 코딩 챌린지
          </h1>
          <p className="mt-2 text-gray-400">
            매일 새로운 문제에 도전하고 XP를 획득하세요
          </p>
        </div>

        {/* Stats Bar */}
        <div className="mb-8 grid grid-cols-3 gap-3">
          {[
            {
              icon: Trophy,
              label: "완료",
              value: "23개",
              color: "text-yellow-400",
            },
            {
              icon: Flame,
              label: "연속 기록",
              value: "7일",
              color: "text-orange-400",
            },
            {
              icon: Zap,
              label: "총 XP",
              value: "2,450",
              color: "text-cyan-400",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"
            >
              <stat.icon className={`mx-auto mb-1 h-5 w-5 ${stat.color}`} />
              <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Today's Challenge (Highlighted) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Link href="/challenges/today">
            <div className="group relative overflow-hidden rounded-2xl border-2 border-violet-500/50 bg-gradient-to-br from-violet-600/20 to-cyan-600/10 p-6 transition-all hover:border-violet-500/80 hover:shadow-lg hover:shadow-violet-500/20">
              <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-violet-500/20 px-3 py-1 text-xs font-medium text-violet-300">
                <Clock className="h-3 w-3" />
                오늘의 챌린지
              </div>
              <h2 className="text-xl font-bold text-white">
                {CHALLENGES[0].title}
              </h2>
              <div className="mt-2 flex items-center gap-3">
                <span
                  className={`rounded-full border px-3 py-0.5 text-xs font-medium ${DIFFICULTY_COLORS[CHALLENGES[0].difficulty]}`}
                >
                  {CHALLENGES[0].difficulty}
                </span>
                <span className="flex items-center gap-1 text-sm text-cyan-400">
                  <Zap className="h-3.5 w-3.5" />+{CHALLENGES[0].xpReward} XP
                </span>
              </div>
              <Button className="mt-4 bg-violet-600 hover:bg-violet-700">
                도전하기
              </Button>
            </div>
          </Link>
        </motion.div>

        {/* Past Challenges */}
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-300">
          <Calendar className="h-5 w-5 text-gray-500" />
          지난 챌린지
        </h3>
        <div className="space-y-2">
          {CHALLENGES.slice(1).map((challenge, index) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/challenges/${challenge.id}`}>
                <div className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.03] px-5 py-4 transition-all hover:border-white/10 hover:bg-white/[0.06]">
                  <div className="flex items-center gap-4">
                    <div className="text-sm text-gray-500">
                      {challenge.date}
                    </div>
                    <div>
                      <p className="font-medium text-white">
                        {challenge.title}
                      </p>
                      <div className="mt-0.5 flex items-center gap-2">
                        <span
                          className={`rounded-full border px-2 py-px text-[10px] font-medium ${DIFFICULTY_COLORS[challenge.difficulty]}`}
                        >
                          {challenge.difficulty}
                        </span>
                        <span className="text-xs text-gray-500">
                          +{challenge.xpReward} XP
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    {challenge.completed ? (
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    ) : (
                      <span className="text-xs text-gray-500">미완료</span>
                    )}
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
