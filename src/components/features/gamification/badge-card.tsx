"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface BadgeData {
  id: string;
  icon: string;
  title: string;
  description: string;
  rarity: "common" | "rare" | "epic" | "legendary";
  earnedAt?: string;
}

const rarityColor: Record<string, string> = {
  common: "border-gray-400/30 shadow-gray-400/10",
  rare: "border-cyan-400/30 shadow-cyan-400/10",
  epic: "border-violet-400/30 shadow-violet-400/10",
  legendary: "border-yellow-400/30 shadow-yellow-400/10",
};

const rarityLabel: Record<string, { text: string; color: string }> = {
  common: { text: "일반", color: "text-gray-400" },
  rare: { text: "희귀", color: "text-cyan-400" },
  epic: { text: "영웅", color: "text-violet-400" },
  legendary: { text: "전설", color: "text-yellow-400" },
};

export function BadgeCard({ badge }: { badge: BadgeData }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      className={cn(
        "rounded-xl border bg-[#0F0F23]/80 p-4 text-center shadow-lg",
        rarityColor[badge.rarity],
      )}
    >
      <span className="text-4xl">{badge.icon}</span>
      <h4 className="mt-2 text-sm font-bold text-white">{badge.title}</h4>
      <p className="mt-1 text-xs text-muted-foreground">{badge.description}</p>
      <span
        className={cn(
          "mt-2 inline-block text-[10px] font-medium",
          rarityLabel[badge.rarity].color,
        )}
      >
        {rarityLabel[badge.rarity].text}
      </span>
    </motion.div>
  );
}
