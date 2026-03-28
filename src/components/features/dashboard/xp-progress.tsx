"use client";

import { motion } from "framer-motion";
import { calculateLevel, formatXP } from "@/lib/utils";

interface XpProgressProps {
  totalXp?: number;
}

export function XpProgress({ totalXp = 12450 }: XpProgressProps) {
  const { level, currentXp, xpForNext, progress } = calculateLevel(totalXp);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-violet-400/20 bg-[#0F0F23]/80 p-4"
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-semibold text-violet-400">
          Lv.{level}
        </span>
        <span className="text-xs text-muted-foreground">
          {formatXP(currentXp)} / {formatXP(xpForNext)}
        </span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-400"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        다음 레벨까지 {formatXP(xpForNext - currentXp)} 남음
      </p>
    </motion.div>
  );
}
