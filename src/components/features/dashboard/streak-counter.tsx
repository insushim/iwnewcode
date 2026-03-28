"use client";

import { motion } from "framer-motion";
import { StreakFlame } from "@/components/features/gamification/streak-flame";

interface StreakCounterProps {
  streak?: number;
}

export function StreakCounter({ streak = 23 }: StreakCounterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex items-center gap-3 rounded-xl border border-orange-400/20 bg-[#0F0F23]/80 p-4"
    >
      <StreakFlame active={streak > 0} />
      <div>
        <p className="text-3xl font-bold text-white">{streak}일</p>
        <p className="text-sm text-muted-foreground">연속 학습 중</p>
      </div>
    </motion.div>
  );
}
