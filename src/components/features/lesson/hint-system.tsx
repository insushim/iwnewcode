"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lightbulb, ChevronDown, Zap } from "lucide-react";

interface HintSystemProps {
  hints: string[];
  mpCost?: number[];
}

export function HintSystem({ hints, mpCost = [5, 5, 5] }: HintSystemProps) {
  const [revealedLevel, setRevealedLevel] = useState(0);

  const hintLabels = ["방향 힌트", "키워드 힌트", "코드 힌트"];

  if (hints.length === 0) return null;

  const handleReveal = () => {
    if (revealedLevel < hints.length) {
      setRevealedLevel((prev) => prev + 1);
    }
  };

  return (
    <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/5 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Lightbulb className="size-4 text-yellow-400" />
          <span className="text-sm font-medium text-yellow-400">힌트</span>
        </div>
        {revealedLevel < hints.length && (
          <button
            onClick={handleReveal}
            className="flex items-center gap-1.5 rounded-lg bg-yellow-500/10 px-3 py-1.5 text-xs font-medium text-yellow-400 transition-colors hover:bg-yellow-500/20"
          >
            힌트 보기 ({revealedLevel + 1}/{hints.length})
            <Zap className="size-3" />
            <span className="text-yellow-500/60">
              -{mpCost[revealedLevel] ?? 5} XP
            </span>
          </button>
        )}
      </div>

      <AnimatePresence>
        {Array.from({ length: revealedLevel }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-2"
          >
            <div className="flex items-start gap-2 rounded bg-yellow-500/10 p-3">
              <ChevronDown className="mt-0.5 size-3 text-yellow-500/50" />
              <div>
                <span className="mb-1 block text-xs font-medium text-yellow-500/60">
                  Lv.{i + 1} {hintLabels[i]}
                </span>
                <p className="text-sm text-white/70">{hints[i]}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {revealedLevel === 0 && (
        <p className="text-xs text-white/30">힌트를 사용하면 XP 5가 차감됩니다</p>
      )}
    </div>
  );
}
