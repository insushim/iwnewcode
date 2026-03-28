"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Zap, BookOpen } from "lucide-react";
import Link from "next/link";
import {
  LessonList,
  type LessonData,
} from "@/components/features/track/lesson-list";

/* ───── Module data keyed by trackSlug/moduleSlug ───── */

interface ModuleInfo {
  title: string;
  description: string;
  lessons: LessonData[];
}

const moduleData: Record<string, Record<string, ModuleInfo>> = {
  "html-css": {
    "module-2-1": {
      title: "HTML — 웹의 뼈대",
      description:
        "HTML의 기본 구조와 시멘틱 태그를 학습합니다. 웹 개발의 첫 걸음을 내딛어보세요.",
      lessons: [
        {
          id: "h1",
          title: "HTML이란?",
          type: "concept",
          estimatedMinutes: 10,
          xp: 30,
          status: "completed",
        },
        {
          id: "h2",
          title: "태그와 요소",
          type: "concept",
          estimatedMinutes: 15,
          xp: 30,
          status: "completed",
        },
        {
          id: "h3",
          title: "시멘틱 HTML",
          type: "concept",
          estimatedMinutes: 12,
          xp: 35,
          status: "completed",
        },
        {
          id: "h4",
          title: "첫 웹페이지 만들기",
          type: "code_along",
          estimatedMinutes: 20,
          xp: 50,
          status: "completed",
        },
        {
          id: "h5",
          title: "HTML 기초 퀴즈",
          type: "quiz",
          estimatedMinutes: 10,
          xp: 40,
          status: "completed",
        },
      ],
    },
    "module-2-2": {
      title: "CSS — 웹의 옷",
      description:
        "CSS로 웹페이지를 아름답게 꾸미는 방법을 배웁니다. 선택자, 박스 모델, 레이아웃까지.",
      lessons: [
        {
          id: "c1",
          title: "CSS 선택자",
          type: "concept",
          estimatedMinutes: 15,
          xp: 30,
          status: "completed",
        },
        {
          id: "c2",
          title: "박스 모델",
          type: "concept",
          estimatedMinutes: 15,
          xp: 30,
          status: "available",
        },
        {
          id: "c3",
          title: "색상과 타이포그래피",
          type: "code_along",
          estimatedMinutes: 20,
          xp: 40,
          status: "locked",
        },
        {
          id: "c4",
          title: "레이아웃 기초",
          type: "code_along",
          estimatedMinutes: 25,
          xp: 50,
          status: "locked",
        },
        {
          id: "c5",
          title: "CSS 스타일링 퀴즈",
          type: "quiz",
          estimatedMinutes: 10,
          xp: 35,
          status: "locked",
        },
      ],
    },
    "module-2-3": {
      title: "JavaScript 기초",
      description:
        "웹에 생명을 불어넣는 JavaScript 입문. 기본 문법부터 DOM 조작까지 배웁니다.",
      lessons: [
        {
          id: "j1",
          title: "JavaScript란?",
          type: "concept",
          estimatedMinutes: 10,
          xp: 30,
          status: "locked",
        },
        {
          id: "j2",
          title: "변수와 타입",
          type: "concept",
          estimatedMinutes: 15,
          xp: 30,
          status: "locked",
        },
        {
          id: "j3",
          title: "함수 기초",
          type: "concept",
          estimatedMinutes: 15,
          xp: 35,
          status: "locked",
        },
        {
          id: "j4",
          title: "DOM 조작 입문",
          type: "code_along",
          estimatedMinutes: 25,
          xp: 60,
          status: "locked",
        },
        {
          id: "j5",
          title: "이벤트 핸들링",
          type: "code_along",
          estimatedMinutes: 25,
          xp: 60,
          status: "locked",
        },
        {
          id: "j6",
          title: "JS 기초 퀴즈",
          type: "quiz",
          estimatedMinutes: 10,
          xp: 40,
          status: "locked",
        },
      ],
    },
    "module-2-4": {
      title: "첫 번째 웹 프로젝트",
      description:
        "배운 내용을 총동원하여 웹사이트를 만듭니다. 기획부터 구현까지 전 과정을 체험합니다.",
      lessons: [
        {
          id: "p1",
          title: "프로젝트 기획",
          type: "concept",
          estimatedMinutes: 15,
          xp: 20,
          status: "locked",
        },
        {
          id: "p2",
          title: "HTML/CSS 구현",
          type: "code_along",
          estimatedMinutes: 40,
          xp: 80,
          status: "locked",
        },
        {
          id: "p3",
          title: "JS 인터랙션 추가",
          type: "project",
          estimatedMinutes: 45,
          xp: 120,
          status: "locked",
        },
      ],
    },
  },
  seed: {
    intro: {
      title: "프로그래밍이란?",
      description:
        "컴퓨터와 소통하는 방법을 배워봅니다. 코딩의 세계에 첫 발을 내딛어보세요.",
      lessons: [
        {
          id: "s1",
          title: "코딩이란 무엇인가?",
          type: "concept",
          estimatedMinutes: 10,
          xp: 20,
          status: "completed",
        },
        {
          id: "s2",
          title: "첫 번째 프로그램",
          type: "code_along",
          estimatedMinutes: 15,
          xp: 30,
          status: "completed",
        },
        {
          id: "s3",
          title: "프로그래밍 기초 퀴즈",
          type: "quiz",
          estimatedMinutes: 8,
          xp: 25,
          status: "completed",
        },
      ],
    },
    variables: {
      title: "변수와 자료형",
      description: "데이터를 저장하고 다루는 방법을 배웁니다.",
      lessons: [
        {
          id: "s4",
          title: "변수란?",
          type: "concept",
          estimatedMinutes: 10,
          xp: 25,
          status: "completed",
        },
        {
          id: "s5",
          title: "숫자와 문자열",
          type: "concept",
          estimatedMinutes: 12,
          xp: 25,
          status: "completed",
        },
        {
          id: "s6",
          title: "변수 활용 실습",
          type: "code_along",
          estimatedMinutes: 20,
          xp: 40,
          status: "completed",
        },
        {
          id: "s7",
          title: "자료형 퀴즈",
          type: "quiz",
          estimatedMinutes: 8,
          xp: 30,
          status: "completed",
        },
      ],
    },
  },
};

/* Fallback for any module not explicitly defined */
const fallbackModule: ModuleInfo = {
  title: "모듈",
  description: "이 모듈의 레슨 목록입니다.",
  lessons: [
    {
      id: "f1",
      title: "레슨 1",
      type: "concept",
      estimatedMinutes: 10,
      xp: 30,
      status: "available",
    },
    {
      id: "f2",
      title: "레슨 2",
      type: "code_along",
      estimatedMinutes: 20,
      xp: 50,
      status: "locked",
    },
    {
      id: "f3",
      title: "레슨 3",
      type: "quiz",
      estimatedMinutes: 10,
      xp: 30,
      status: "locked",
    },
  ],
};

export default function ModuleDetailPage({
  params,
}: {
  params: Promise<{ trackSlug: string; moduleSlug: string }>;
}) {
  const { trackSlug, moduleSlug } = use(params);
  const mod = moduleData[trackSlug]?.[moduleSlug] || fallbackModule;

  const completedCount = mod.lessons.filter(
    (l) => l.status === "completed",
  ).length;
  const totalMinutes = mod.lessons.reduce((a, l) => a + l.estimatedMinutes, 0);
  const totalXp = mod.lessons.reduce((a, l) => a + l.xp, 0);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link
        href={`/tracks/${trackSlug}`}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> 트랙으로 돌아가기
      </Link>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-white/10 bg-[#0F0F23]/80 p-6"
      >
        <h1 className="text-xl font-bold text-white">{mod.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{mod.description}</p>
        <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <BookOpen className="h-3 w-3" /> 레슨 {mod.lessons.length}개
          </span>
          <span className="flex items-center gap-1">
            완료 {completedCount}/{mod.lessons.length}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> 총 {totalMinutes}분
          </span>
          <span className="flex items-center gap-1">
            <Zap className="h-3 w-3" /> {totalXp} XP
          </span>
        </div>
        {completedCount > 0 && (
          <div className="mt-3">
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-400"
                style={{
                  width: `${(completedCount / mod.lessons.length) * 100}%`,
                }}
              />
            </div>
          </div>
        )}
      </motion.div>

      <div>
        <h2 className="mb-3 text-lg font-semibold text-white">레슨 목록</h2>
        <LessonList lessons={mod.lessons} />
      </div>
    </div>
  );
}
