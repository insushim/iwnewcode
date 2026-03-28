"use client";

import { motion } from "framer-motion";
import { calculateLevel, formatXP } from "@/lib/utils";

interface LevelBarProps {
  totalXp?: number;
  className?: string;
}

export function LevelBar({ totalXp = 12450, className }: LevelBarProps) {
  const { level, currentXp, xpForNext, progress } = calculateLevel(totalXp);

  return (
    <div className={className}>
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-cyan-400 text-xs font-bold text-white">
          {level}
        </div>
        <div className="flex-1">
          <div className="mb-1 flex justify-between text-xs">
            <span className="text-muted-foreground">Lv.{level}</span>
            <span className="text-muted-foreground">
              {formatXP(currentXp)} / {formatXP(xpForNext)}
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-400"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
