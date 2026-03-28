"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import Link from "next/link";

type Period = "weekly" | "monthly" | "all";

const leaderboardData = [
  {
    rank: 1,
    name: "김지훈",
    username: "jihun_dev",
    level: 42,
    xp: 15230,
    streak: 45,
  },
  {
    rank: 2,
    name: "이서연",
    username: "seoyeon_code",
    level: 38,
    xp: 12800,
    streak: 30,
  },
  {
    rank: 3,
    name: "박민준",
    username: "minjun_park",
    level: 35,
    xp: 11500,
    streak: 28,
  },
  {
    rank: 4,
    name: "최유진",
    username: "yujin_choi",
    level: 33,
    xp: 10200,
    streak: 22,
  },
  {
    rank: 5,
    name: "정하늘",
    username: "haneul_j",
    level: 31,
    xp: 9800,
    streak: 19,
  },
  {
    rank: 6,
    name: "강도윤",
    username: "doyun_k",
    level: 30,
    xp: 9350,
    streak: 25,
  },
  {
    rank: 7,
    name: "윤서아",
    username: "seoa_yun",
    level: 29,
    xp: 8900,
    streak: 17,
  },
  {
    rank: 8,
    name: "임재현",
    username: "jaehyun_im",
    level: 28,
    xp: 8500,
    streak: 14,
  },
  {
    rank: 9,
    name: "한소미",
    username: "somi_han",
    level: 27,
    xp: 8100,
    streak: 20,
  },
  {
    rank: 10,
    name: "송태양",
    username: "taeyang_s",
    level: 26,
    xp: 7600,
    streak: 12,
  },
  {
    rank: 11,
    name: "오지원",
    username: "jiwon_oh",
    level: 25,
    xp: 7200,
    streak: 16,
  },
  {
    rank: 12,
    name: "코드 여행자",
    username: "coder123",
    level: 12,
    xp: 3450,
    streak: 14,
    isCurrentUser: true,
  },
  {
    rank: 13,
    name: "배수진",
    username: "sujin_bae",
    level: 24,
    xp: 6800,
    streak: 11,
  },
  {
    rank: 14,
    name: "조은별",
    username: "eunbyul_jo",
    level: 23,
    xp: 6400,
    streak: 9,
  },
  {
    rank: 15,
    name: "신현우",
    username: "hyunwoo_s",
    level: 22,
    xp: 6000,
    streak: 15,
  },
  {
    rank: 16,
    name: "김나윤",
    username: "nayun_kim",
    level: 21,
    xp: 5600,
    streak: 8,
  },
  {
    rank: 17,
    name: "이준서",
    username: "junseo_lee",
    level: 20,
    xp: 5200,
    streak: 13,
  },
  {
    rank: 18,
    name: "박하린",
    username: "harin_park",
    level: 19,
    xp: 4800,
    streak: 7,
  },
  {
    rank: 19,
    name: "최시우",
    username: "siwoo_choi",
    level: 18,
    xp: 4400,
    streak: 10,
  },
  {
    rank: 20,
    name: "정예린",
    username: "yerin_jung",
    level: 17,
    xp: 4000,
    streak: 6,
  },
] as const;

const tabs: { key: Period; label: string }[] = [
  { key: "weekly", label: "주간" },
  { key: "monthly", label: "월간" },
  { key: "all", label: "전체" },
];

function getRankMedal(rank: number) {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return null;
}

export default function LeaderboardPage() {
  const [period, setPeriod] = useState<Period>("weekly");

  const top3 = leaderboardData.slice(0, 3);
  const rest = leaderboardData.slice(3);

  const rankStyles: Record<number, string> = {
    1: "from-yellow-500/20 to-yellow-600/5 border-yellow-500/40",
    2: "from-gray-300/20 to-gray-400/5 border-gray-400/40",
    3: "from-amber-700/20 to-amber-800/5 border-amber-700/40",
  };

  return (
    <div className="min-h-screen bg-space-dark p-4 text-white md:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">🏆 리더보드</h1>
          <p className="mt-2 text-gray-400">
            코드버스 최고의 코더들을 만나보세요
          </p>
        </div>

        {/* Tabs */}
        <div className="mx-auto mb-8 flex w-fit rounded-xl bg-space-light/50 p-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setPeriod(tab.key)}
              className={`rounded-lg px-6 py-2 text-sm font-medium transition-colors ${
                period === tab.key
                  ? "bg-violet text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        <div className="mb-8 grid grid-cols-3 gap-4">
          {[top3[1], top3[0], top3[2]].map((user, i) => {
            const isFirst = user.rank === 1;
            return (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-2xl border bg-gradient-to-b p-5 text-center ${rankStyles[user.rank]} ${isFirst ? "sm:-mt-4" : ""}`}
              >
                <p className="text-4xl">{getRankMedal(user.rank)}</p>
                <div className="mx-auto mt-3 flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-violet to-cyan text-xl font-bold">
                  {user.name.slice(0, 1)}
                </div>
                <h3 className="mt-3 text-lg font-bold">{user.name}</h3>
                <p className="text-xs text-gray-400">@{user.username}</p>
                <p className="mt-2 text-sm text-violet">Lv.{user.level}</p>
                <p className="text-xl font-bold text-cyan">
                  {user.xp.toLocaleString()} XP
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  🔥 {user.streak}일 연속
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-violet/20 bg-space-light/50">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-violet/20 text-gray-400">
                <th className="px-4 py-3 text-left font-medium">#</th>
                <th className="px-4 py-3 text-left font-medium">사용자</th>
                <th className="px-4 py-3 text-center font-medium">레벨</th>
                <th className="px-4 py-3 text-right font-medium">XP</th>
                <th className="px-4 py-3 text-right font-medium">스트릭</th>
              </tr>
            </thead>
            <tbody>
              {rest.map((user, i) => (
                <motion.tr
                  key={user.rank}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + i * 0.02 }}
                  className={`border-b border-violet/10 transition-colors hover:bg-violet/5 ${
                    "isCurrentUser" in user && user.isCurrentUser
                      ? "bg-violet/10 ring-1 ring-inset ring-violet/30"
                      : ""
                  }`}
                >
                  <td className="px-4 py-3 font-mono text-gray-400">
                    {user.rank}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/profile/${user.username}`}
                      className="flex items-center gap-3 hover:text-violet"
                    >
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet/60 to-cyan/60 text-xs font-bold">
                        {user.name.slice(0, 1)}
                      </div>
                      <div>
                        <p className="font-medium">
                          {user.name}
                          {"isCurrentUser" in user && user.isCurrentUser && (
                            <span className="ml-2 text-xs text-violet">
                              (나)
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-gray-500">
                          @{user.username}
                        </p>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className="rounded-full bg-violet/10 px-2 py-0.5 text-xs text-violet">
                      Lv.{user.level}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-cyan">
                    {user.xp.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-400">
                    🔥 {user.streak}일
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
