"use client";

import { motion } from "framer-motion";

interface MonsterCardProps {
  name: string;
  emoji: string;
  level: number;
  hp: number;
  maxHp: number;
  isShaking: boolean;
}

export function MonsterCard({
  name,
  emoji,
  level,
  hp,
  maxHp,
  isShaking,
}: MonsterCardProps) {
  const hpPercent = (hp / maxHp) * 100;
  const hpColor =
    hpPercent > 50
      ? "bg-green-500"
      : hpPercent > 20
        ? "bg-yellow-500"
        : "bg-red-500";

  return (
    <motion.div
      animate={
        hp <= 0
          ? { opacity: 0, scale: 0.5, rotate: 20 }
          : isShaking
            ? {
                x: [-8, 8, -8, 8, 0],
                filter: ["brightness(1)", "brightness(2)", "brightness(1)"],
              }
            : {}
      }
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center gap-3"
    >
      <div className="rounded-lg bg-black/30 px-3 py-1 text-xs backdrop-blur-sm">
        Lv.{level} {name}
      </div>

      <motion.span
        className="text-7xl drop-shadow-lg"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {emoji}
      </motion.span>

      <div className="w-40">
        <div className="mb-1 text-center text-xs text-gray-300">
          HP {hp}/{maxHp}
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-black/40">
          <motion.div
            className={`h-full rounded-full ${hpColor}`}
            animate={{ width: `${hpPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>
    </motion.div>
  );
}
