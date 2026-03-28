"use client";

import { type ReactNode } from "react";
import { motion } from "framer-motion";

interface Stage {
  id: number;
  name: string;
  emoji: string;
  gradient: string;
}

const BIOME_STYLES: Record<number, string> = {
  0: "from-green-950 via-green-900 to-emerald-800",
  1: "from-stone-950 via-stone-900 to-stone-800",
  2: "from-indigo-950 via-indigo-900 to-purple-800",
  3: "from-red-950 via-orange-900 to-amber-800",
  4: "from-violet-950 via-blue-950 to-indigo-900",
};

const BIOME_DECORATIONS: Record<number, string[]> = {
  0: ["🌳", "🌿", "🌸", "🦋"],
  1: ["🪨", "💎", "🕸️", "🦇"],
  2: ["🏰", "⚔️", "🛡️", "🗝️"],
  3: ["🔥", "💀", "🌋", "⚡"],
  4: ["⭐", "🌙", "🪐", "✨"],
};

export function RpgScene({
  stage,
  children,
}: {
  stage: Stage;
  children: ReactNode;
}) {
  const decorations = BIOME_DECORATIONS[stage.id] || [];

  return (
    <motion.div
      key={stage.id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b ${BIOME_STYLES[stage.id]} p-8`}
      style={{ minHeight: 280 }}
    >
      {/* Floating decorations */}
      {decorations.map((emoji, i) => (
        <motion.span
          key={i}
          className="absolute text-2xl opacity-30"
          style={{ left: `${15 + i * 22}%`, top: `${10 + (i % 2) * 60}%` }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2 + i * 0.5, repeat: Infinity }}
        >
          {emoji}
        </motion.span>
      ))}

      {/* Stage label */}
      <div className="absolute left-3 top-3 rounded-full bg-black/30 px-3 py-1 text-xs font-medium backdrop-blur-sm">
        {stage.emoji} {stage.name}
      </div>

      {/* Monster area */}
      <div className="flex items-center justify-center pt-4">{children}</div>

      {/* Ground */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-black/40 to-transparent" />
    </motion.div>
  );
}
