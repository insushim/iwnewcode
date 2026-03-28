"use client";

import { motion } from "framer-motion";
import { Zap, TrendingUp, Flame, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsOverviewProps {
  totalXp?: number;
  level?: number;
  streak?: number;
  lessonsCompleted?: number;
}

const stats = [
  {
    key: "xp" as const,
    label: "총 XP",
    icon: Zap,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
    border: "border-yellow-400/20",
  },
  {
    key: "level" as const,
    label: "레벨",
    icon: TrendingUp,
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
  },
  {
    key: "streak" as const,
    label: "연속 학습",
    icon: Flame,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/20",
  },
  {
    key: "lessons" as const,
    label: "완료한 레슨",
    icon: BookOpen,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
  },
];

export function StatsOverview({
  totalXp = 12450,
  level = 15,
  streak = 23,
  lessonsCompleted = 87,
}: StatsOverviewProps) {
  const values = {
    xp: totalXp.toLocaleString(),
    level: `Lv.${level}`,
    streak: `${streak}일`,
    lessons: `${lessonsCompleted}개`,
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={cn(
            "rounded-xl border p-4",
            "bg-[#0F0F23]/80 backdrop-blur-sm",
            stat.border,
          )}
        >
          <div className="flex items-center gap-3">
            <div className={cn("rounded-lg p-2", stat.bg)}>
              <stat.icon className={cn("h-5 w-5", stat.color)} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold text-white">
                {values[stat.key]}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
