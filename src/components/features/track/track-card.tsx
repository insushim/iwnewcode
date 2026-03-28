"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Clock, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TrackData {
  slug: string;
  title: string;
  subtitle: string;
  icon: string;
  difficulty: "입문" | "초급" | "중급" | "고급";
  estimatedHours: number;
  lessonCount: number;
  progress?: number;
}

const difficultyColor: Record<string, string> = {
  입문: "bg-green-500/20 text-green-400",
  초급: "bg-cyan-500/20 text-cyan-400",
  중급: "bg-violet-500/20 text-violet-400",
  고급: "bg-red-500/20 text-red-400",
};

export function TrackCard({ track }: { track: TrackData }) {
  return (
    <Link href={`/tracks/${track.slug}`}>
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="group relative rounded-xl border border-white/10 bg-[#0F0F23]/80 p-5 transition-all hover:border-violet-500/50 hover:shadow-[0_0_30px_rgba(124,58,237,0.15)]"
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-3xl">{track.icon}</span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              difficultyColor[track.difficulty],
            )}
          >
            {track.difficulty}
          </span>
        </div>
        <h3 className="text-lg font-bold text-white">{track.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{track.subtitle}</p>
        <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {track.estimatedHours}시간
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="h-3 w-3" />
            {track.lessonCount}개 레슨
          </span>
        </div>
        {track.progress !== undefined && track.progress > 0 && (
          <div className="mt-3">
            <div className="mb-1 flex justify-between text-xs">
              <span className="text-muted-foreground">진행률</span>
              <span className="text-violet-400">{track.progress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-400"
                style={{ width: `${track.progress}%` }}
              />
            </div>
          </div>
        )}
      </motion.div>
    </Link>
  );
}
