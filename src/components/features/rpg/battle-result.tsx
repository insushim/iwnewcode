"use client";

import { motion } from "framer-motion";
import { Trophy, RotateCcw, ArrowRight, Star, Coins } from "lucide-react";
import { Button } from "@/components/ui/button";

interface BattleResultProps {
  result: "victory" | "defeat";
  xpGained: number;
  goldGained: number;
  onNext?: () => void;
  onRestart: () => void;
}

export function BattleResult({
  result,
  xpGained,
  goldGained,
  onNext,
  onRestart,
}: BattleResultProps) {
  const isVictory = result === "victory";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.5, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.5, y: 50 }}
        className={`mx-4 w-full max-w-md rounded-2xl border p-8 text-center ${
          isVictory
            ? "border-yellow-500/30 bg-gradient-to-b from-yellow-900/40 to-[#0F0F23]"
            : "border-red-500/30 bg-gradient-to-b from-red-900/40 to-[#0F0F23]"
        }`}
      >
        {isVictory ? (
          <>
            {/* Confetti particles */}
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute text-lg"
                initial={{ opacity: 1, x: 0, y: 0 }}
                animate={{
                  opacity: 0,
                  x: (Math.random() - 0.5) * 300,
                  y: -Math.random() * 200 - 50,
                  rotate: Math.random() * 360,
                }}
                transition={{ duration: 1.5, delay: i * 0.05 }}
              >
                {["🎉", "✨", "⭐", "🎊"][i % 4]}
              </motion.span>
            ))}

            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Trophy className="mx-auto mb-4 h-16 w-16 text-yellow-400" />
            </motion.div>
            <h2 className="mb-2 text-3xl font-bold text-yellow-400">승리!</h2>
            <p className="mb-6 text-gray-300">몬스터를 처치했습니다!</p>

            <div className="mb-6 flex justify-center gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-2 text-lg"
              >
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="font-bold text-yellow-300">
                  +{xpGained} XP
                </span>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-2 text-lg"
              >
                <Coins className="h-5 w-5 text-amber-400" />
                <span className="font-bold text-amber-300">
                  +{goldGained} G
                </span>
              </motion.div>
            </div>

            {onNext && (
              <Button
                onClick={onNext}
                className="bg-violet-600 hover:bg-violet-700"
                size="lg"
              >
                다음 전투 <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            )}
          </>
        ) : (
          <>
            <motion.span
              className="mb-4 block text-6xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              💀
            </motion.span>
            <h2 className="mb-2 text-3xl font-bold text-red-400">패배...</h2>
            <p className="mb-6 text-gray-300">다시 도전하세요!</p>
            <Button onClick={onRestart} variant="outline" size="lg">
              <RotateCcw className="mr-1 h-4 w-4" /> 처음부터 다시
            </Button>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
