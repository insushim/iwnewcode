"use client";

import { cn } from "@/lib/utils";

interface StreakFlameProps {
  active?: boolean;
  size?: "sm" | "md" | "lg";
}

export function StreakFlame({ active = true, size = "md" }: StreakFlameProps) {
  const sizeClass = {
    sm: "text-xl",
    md: "text-4xl",
    lg: "text-6xl",
  };

  return (
    <span
      className={cn(
        "inline-block select-none",
        sizeClass[size],
        active && "animate-streak-flame",
      )}
    >
      <style jsx>{`
        @keyframes streak-flame {
          0%,
          100% {
            transform: scale(1) rotate(0deg);
            filter: brightness(1);
          }
          25% {
            transform: scale(1.1) rotate(-3deg);
            filter: brightness(1.2);
          }
          50% {
            transform: scale(1.15) rotate(2deg);
            filter: brightness(1.3);
          }
          75% {
            transform: scale(1.05) rotate(-1deg);
            filter: brightness(1.1);
          }
        }
        .animate-streak-flame {
          animation: streak-flame 1.5s ease-in-out infinite;
        }
      `}</style>
      {active ? "\uD83D\uDD25" : "\u2744\uFE0F"}
    </span>
  );
}
