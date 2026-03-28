"use client";

import { motion } from "framer-motion";
import { BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";

interface Lesson {
  id: string;
  title: string;
  track: string;
  type: string;
  xp: number;
}

const mockLessons: Lesson[] = [
  {
    id: "1",
    title: "Flexbox 마스터하기",
    track: "HTML/CSS",
    type: "concept",
    xp: 50,
  },
  {
    id: "2",
    title: "배열 메서드 정복",
    track: "JavaScript",
    type: "code_along",
    xp: 75,
  },
  { id: "3", title: "함수 기초 퀴즈", track: "Python", type: "quiz", xp: 30 },
];

export function Recommended({ lessons = mockLessons }: { lessons?: Lesson[] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="rounded-xl border border-white/10 bg-[#0F0F23]/80 p-4"
    >
      <h3 className="mb-3 text-sm font-semibold text-white">추천 레슨</h3>
      <div className="space-y-2">
        {lessons.map((lesson) => (
          <Link
            key={lesson.id}
            href={`/learn/${lesson.id}`}
            className="flex items-center justify-between rounded-lg border border-white/5 p-3 transition-colors hover:bg-white/5"
          >
            <div className="flex items-center gap-3">
              <BookOpen className="h-4 w-4 text-cyan-400" />
              <div>
                <p className="text-sm font-medium text-white">{lesson.title}</p>
                <p className="text-xs text-muted-foreground">
                  {lesson.track} &middot; +{lesson.xp} XP
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground" />
          </Link>
        ))}
      </div>
    </motion.div>
  );
}
