"use client";

import { motion } from "framer-motion";

interface LessonProgressProps {
  current: number;
  total: number;
}

export function LessonProgress({ current, total }: LessonProgressProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className="flex items-center gap-3">
      <div className="h-2 w-24 overflow-hidden rounded-full bg-white/10 sm:w-40">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-[#7C3AED] to-[#06B6D4]"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>
      <span className="text-xs font-medium text-white/50">
        {current} / {total}
      </span>
    </div>
  );
}
