"use client";

import { motion } from "framer-motion";
import { formatXP } from "@/lib/utils";

interface LeaderboardEntry {
  rank: number;
  username: string;
  displayName: string;
  avatar?: string;
  level: number;
  xp: number;
}

const mockData: LeaderboardEntry[] = [
  {
    rank: 1,
    username: "star_coder",
    displayName: "별빛코더",
    level: 42,
    xp: 98500,
  },
  {
    rank: 2,
    username: "ninja_dev",
    displayName: "닌자개발자",
    level: 38,
    xp: 87200,
  },
  {
    rank: 3,
    username: "code_queen",
    displayName: "코드여왕",
    level: 35,
    xp: 76800,
  },
  {
    rank: 4,
    username: "byte_master",
    displayName: "바이트마스터",
    level: 33,
    xp: 71500,
  },
  {
    rank: 5,
    username: "pixel_wizard",
    displayName: "픽셀위자드",
    level: 31,
    xp: 65300,
  },
];

const rankStyle: Record<number, string> = {
  1: "text-yellow-400",
  2: "text-gray-300",
  3: "text-orange-400",
};

export function LeaderboardTable({
  entries = mockData,
}: {
  entries?: LeaderboardEntry[];
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#0F0F23]/80 overflow-hidden">
      <div className="px-4 py-3 border-b border-white/5">
        <h3 className="text-sm font-semibold text-white">리더보드</h3>
      </div>
      <div className="divide-y divide-white/5">
        {entries.map((entry, i) => (
          <motion.div
            key={entry.username}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-white/5"
          >
            <span
              className={`w-6 text-center text-sm font-bold ${rankStyle[entry.rank] || "text-muted-foreground"}`}
            >
              {entry.rank}
            </span>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-400 text-xs font-bold text-white">
              {entry.displayName[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {entry.displayName}
              </p>
              <p className="text-xs text-muted-foreground">Lv.{entry.level}</p>
            </div>
            <span className="text-sm font-semibold text-violet-400">
              {formatXP(entry.xp)}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
