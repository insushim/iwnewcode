"use client";

import { Check, Star } from "lucide-react";

interface ChallengeCardProps {
  date: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  completed: boolean;
  xpReward: number;
  isToday?: boolean;
}

const DIFFICULTY_COLORS = {
  easy: "bg-green-500",
  medium: "bg-yellow-500",
  hard: "bg-red-500",
};

export function ChallengeCard({
  date,
  title,
  difficulty,
  completed,
  xpReward,
  isToday,
}: ChallengeCardProps) {
  const day = new Date(date).getDate();

  return (
    <div
      className={`relative flex flex-col items-center rounded-lg p-2 text-center transition-colors ${
        isToday
          ? "border-2 border-violet-500 bg-violet-500/20"
          : completed
            ? "border border-green-500/30 bg-green-500/10"
            : "border border-white/10 bg-white/5 hover:bg-white/10"
      }`}
    >
      <span className="text-lg font-bold">{day}</span>
      <div
        className={`mt-1 h-1.5 w-1.5 rounded-full ${DIFFICULTY_COLORS[difficulty]}`}
      />
      {completed && (
        <Check className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-green-500 p-0.5 text-white" />
      )}
      {isToday && (
        <span className="mt-1 text-[10px] font-medium text-violet-300">
          TODAY
        </span>
      )}
    </div>
  );
}
