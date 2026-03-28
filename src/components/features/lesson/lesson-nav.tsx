"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, PartyPopper } from "lucide-react";

interface LessonInfo {
  id: string;
  title: string;
}

interface LessonNavProps {
  prevLesson: LessonInfo | null;
  nextLesson: LessonInfo | null;
  showTitles?: boolean;
  isLastLesson?: boolean;
}

export function LessonNav({
  prevLesson,
  nextLesson,
  showTitles = false,
  isLastLesson = false,
}: LessonNavProps) {
  if (showTitles) {
    return (
      <div className="flex items-center justify-between gap-4">
        {prevLesson ? (
          <Link
            href={`/learn/${prevLesson.id}`}
            className="group flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-[#7C3AED]/30 hover:bg-[#7C3AED]/5"
          >
            <ChevronLeft className="size-5 text-white/40 transition-colors group-hover:text-[#7C3AED]" />
            <div>
              <p className="text-xs text-white/40">이전 레슨</p>
              <p className="text-sm font-medium text-white/70 transition-colors group-hover:text-white">
                {prevLesson.title}
              </p>
            </div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}

        {isLastLesson ? (
          <div className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-4">
            <PartyPopper className="size-5 text-yellow-400" />
            <span className="text-sm font-semibold text-yellow-400">
              모듈 완료!
            </span>
          </div>
        ) : nextLesson ? (
          <Link
            href={`/learn/${nextLesson.id}`}
            className="group flex flex-1 items-center justify-end gap-3 rounded-xl border border-white/10 bg-[#7C3AED]/10 p-4 transition-colors hover:border-[#7C3AED]/40 hover:bg-[#7C3AED]/20"
          >
            <div className="text-right">
              <p className="text-xs text-white/40">다음 레슨</p>
              <p className="text-sm font-medium text-white/70 transition-colors group-hover:text-white">
                {nextLesson.title}
              </p>
            </div>
            <ChevronRight className="size-5 text-[#7C3AED]" />
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {prevLesson ? (
        <Link
          href={`/learn/${prevLesson.id}`}
          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          title={prevLesson.title}
        >
          <ChevronLeft className="size-4" />
          <span className="hidden sm:inline">이전</span>
        </Link>
      ) : (
        <div className="w-16" />
      )}

      {nextLesson ? (
        <Link
          href={`/learn/${nextLesson.id}`}
          className="flex items-center gap-1 rounded-lg bg-[#7C3AED] px-3 py-1.5 text-sm font-medium transition-colors hover:bg-[#7C3AED]/80"
          title={nextLesson.title}
        >
          <span className="hidden sm:inline">다음</span>
          <ChevronRight className="size-4" />
        </Link>
      ) : (
        <div className="w-16" />
      )}
    </div>
  );
}
