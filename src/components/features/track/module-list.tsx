"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Lock, CheckCircle2, Circle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface LessonItem {
  id: string;
  title: string;
  type: "concept" | "code_along" | "quiz" | "challenge" | "project";
  xp: number;
  status: "completed" | "available" | "locked";
}

export interface ModuleItem {
  slug: string;
  title: string;
  description: string;
  lessons: LessonItem[];
}

const typeIcon: Record<string, string> = {
  concept: "📖",
  code_along: "💻",
  quiz: "❓",
  challenge: "🏆",
  project: "🚀",
};

function StatusIcon({ status }: { status: string }) {
  if (status === "completed")
    return <CheckCircle2 className="h-4 w-4 text-green-400" />;
  if (status === "locked")
    return <Lock className="h-4 w-4 text-muted-foreground" />;
  return <Circle className="h-4 w-4 text-cyan-400" />;
}

export function ModuleList({
  modules,
  trackSlug,
}: {
  modules: ModuleItem[];
  trackSlug: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {modules.map((mod, i) => {
        const completed = mod.lessons.filter(
          (l) => l.status === "completed",
        ).length;
        const isOpen = openIndex === i;

        return (
          <div
            key={mod.slug}
            className="rounded-xl border border-white/10 bg-[#0F0F23]/80 overflow-hidden"
          >
            <button
              onClick={() => setOpenIndex(isOpen ? null : i)}
              className="flex w-full items-center justify-between p-4 text-left transition-colors hover:bg-white/5"
            >
              <div>
                <h4 className="font-semibold text-white">
                  모듈 {i + 1}: {mod.title}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {completed}/{mod.lessons.length} 완료
                </p>
              </div>
              <ChevronDown
                className={cn(
                  "h-5 w-5 text-muted-foreground transition-transform",
                  isOpen && "rotate-180",
                )}
              />
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-white/5 px-4 py-2 space-y-1">
                    {mod.lessons.map((lesson) => (
                      <Link
                        key={lesson.id}
                        href={
                          lesson.status === "locked"
                            ? "#"
                            : `/learn/${lesson.id}`
                        }
                        className={cn(
                          "flex items-center justify-between rounded-lg p-2 transition-colors",
                          lesson.status === "locked"
                            ? "opacity-50 cursor-not-allowed"
                            : "hover:bg-white/5",
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <StatusIcon status={lesson.status} />
                          <span className="text-sm">
                            {typeIcon[lesson.type]}
                          </span>
                          <span className="text-sm text-white">
                            {lesson.title}
                          </span>
                        </div>
                        <span className="text-xs text-violet-400">
                          +{lesson.xp} XP
                        </span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
