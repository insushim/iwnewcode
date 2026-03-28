"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Lock, Circle, Clock, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LessonData {
  id: string;
  title: string;
  type: "concept" | "code_along" | "quiz" | "challenge" | "project";
  estimatedMinutes: number;
  xp: number;
  status: "completed" | "available" | "locked";
}

const typeLabel: Record<string, { label: string; color: string }> = {
  concept: { label: "개념", color: "bg-blue-500/20 text-blue-400" },
  code_along: { label: "코드 실습", color: "bg-green-500/20 text-green-400" },
  quiz: { label: "퀴즈", color: "bg-yellow-500/20 text-yellow-400" },
  challenge: { label: "챌린지", color: "bg-red-500/20 text-red-400" },
  project: { label: "프로젝트", color: "bg-violet-500/20 text-violet-400" },
};

export function LessonList({ lessons }: { lessons: LessonData[] }) {
  return (
    <div className="space-y-2">
      {lessons.map((lesson, i) => (
        <motion.div
          key={lesson.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <Link
            href={lesson.status === "locked" ? "#" : `/learn/${lesson.id}`}
            className={cn(
              "flex items-center justify-between rounded-xl border border-white/10 bg-[#0F0F23]/80 p-4 transition-all",
              lesson.status === "locked"
                ? "opacity-50 cursor-not-allowed"
                : "hover:border-violet-500/30 hover:bg-white/5",
            )}
          >
            <div className="flex items-center gap-3">
              {lesson.status === "completed" ? (
                <CheckCircle2 className="h-5 w-5 text-green-400" />
              ) : lesson.status === "locked" ? (
                <Lock className="h-5 w-5 text-muted-foreground" />
              ) : (
                <Circle className="h-5 w-5 text-cyan-400" />
              )}
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-medium",
                      typeLabel[lesson.type].color,
                    )}
                  >
                    {typeLabel[lesson.type].label}
                  </span>
                  <span className="text-sm font-medium text-white">
                    {lesson.title}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {lesson.estimatedMinutes}분
                  </span>
                  <span className="flex items-center gap-1">
                    <Zap className="h-3 w-3" />
                    {lesson.xp} XP
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
