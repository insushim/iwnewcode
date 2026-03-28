"use client";

import { use } from "react";
import { motion } from "framer-motion";
import { Clock, BookOpen, ArrowLeft, Trophy } from "lucide-react";
import Link from "next/link";
import {
  ModuleList,
  type ModuleItem,
} from "@/components/features/track/module-list";
import { cn } from "@/lib/utils";

/* ───── All Track Data ───── */

interface TrackInfo {
  title: string;
  icon: string;
  subtitle: string;
  description: string;
  difficulty: string;
  estimatedHours: number;
  progress: number;
  modules: ModuleItem[];
}

const allTracks: Record<string, TrackInfo> = {
  seed: {
    title: "\uD83C\uDF31 씨앗 — 코딩 첫걸음",
    icon: "\uD83C\uDF31",
    subtitle: "프로그래밍의 기초 개념을 배워요",
    description:
      "변수, 조건문, 반복문 등 프로그래밍의 기본 개념을 재미있는 예제와 함께 학습합니다.",
    difficulty: "입문",
    estimatedHours: 15,
    progress: 100,
    modules: [
      {
        slug: "intro",
        title: "프로그래밍이란?",
        description: "컴퓨터와 소통하는 방법을 배워봅니다",
        lessons: [
          {
            id: "s1",
            title: "코딩이란 무엇인가?",
            type: "concept",
            xp: 20,
            status: "completed",
          },
          {
            id: "s2",
            title: "첫 번째 프로그램",
            type: "code_along",
            xp: 30,
            status: "completed",
          },
          {
            id: "s3",
            title: "프로그래밍 기초 퀴즈",
            type: "quiz",
            xp: 25,
            status: "completed",
          },
        ],
      },
      {
        slug: "variables",
        title: "변수와 자료형",
        description: "데이터를 저장하고 다루는 방법",
        lessons: [
          {
            id: "s4",
            title: "변수란?",
            type: "concept",
            xp: 25,
            status: "completed",
          },
          {
            id: "s5",
            title: "숫자와 문자열",
            type: "concept",
            xp: 25,
            status: "completed",
          },
          {
            id: "s6",
            title: "변수 활용 실습",
            type: "code_along",
            xp: 40,
            status: "completed",
          },
          {
            id: "s7",
            title: "자료형 퀴즈",
            type: "quiz",
            xp: 30,
            status: "completed",
          },
        ],
      },
      {
        slug: "conditions",
        title: "조건문",
        description: "프로그램에게 판단력을 부여합니다",
        lessons: [
          {
            id: "s8",
            title: "if / else 문",
            type: "concept",
            xp: 30,
            status: "completed",
          },
          {
            id: "s9",
            title: "비교 연산자",
            type: "concept",
            xp: 25,
            status: "completed",
          },
          {
            id: "s10",
            title: "조건문 실습",
            type: "code_along",
            xp: 50,
            status: "completed",
          },
        ],
      },
      {
        slug: "loops",
        title: "반복문",
        description: "같은 작업을 효율적으로 반복합니다",
        lessons: [
          {
            id: "s11",
            title: "for 반복문",
            type: "concept",
            xp: 30,
            status: "completed",
          },
          {
            id: "s12",
            title: "while 반복문",
            type: "concept",
            xp: 30,
            status: "completed",
          },
          {
            id: "s13",
            title: "반복문 챌린지",
            type: "challenge",
            xp: 80,
            status: "completed",
          },
        ],
      },
      {
        slug: "seed-project",
        title: "씨앗 트랙 프로젝트",
        description: "배운 내용을 활용한 미니 프로젝트",
        lessons: [
          {
            id: "s14",
            title: "숫자 맞추기 게임 만들기",
            type: "project",
            xp: 150,
            status: "completed",
          },
        ],
      },
    ],
  },
  "html-css": {
    title: "\uD83C\uDF3F 새싹 — 웹 기초",
    icon: "\uD83C\uDF3F",
    subtitle: "HTML/CSS로 나만의 웹페이지를 만들어요",
    description:
      "웹 개발의 기초인 HTML과 CSS를 체계적으로 학습합니다. 시멘틱 마크업, Flexbox, Grid, 반응형 디자인까지 마스터하세요.",
    difficulty: "입문",
    estimatedHours: 20,
    progress: 45,
    modules: [
      {
        slug: "module-2-1",
        title: "HTML — 웹의 뼈대",
        description: "HTML의 기본 구조와 시멘틱 태그를 배웁니다",
        lessons: [
          {
            id: "h1",
            title: "HTML이란?",
            type: "concept",
            xp: 30,
            status: "completed",
          },
          {
            id: "h2",
            title: "태그와 요소",
            type: "concept",
            xp: 30,
            status: "completed",
          },
          {
            id: "h3",
            title: "시멘틱 HTML",
            type: "concept",
            xp: 35,
            status: "completed",
          },
          {
            id: "h4",
            title: "첫 웹페이지 만들기",
            type: "code_along",
            xp: 50,
            status: "completed",
          },
          {
            id: "h5",
            title: "HTML 기초 퀴즈",
            type: "quiz",
            xp: 40,
            status: "completed",
          },
        ],
      },
      {
        slug: "module-2-2",
        title: "CSS — 웹의 옷",
        description: "CSS로 웹페이지를 아름답게 꾸미는 방법",
        lessons: [
          {
            id: "c1",
            title: "CSS 선택자",
            type: "concept",
            xp: 30,
            status: "completed",
          },
          {
            id: "c2",
            title: "박스 모델",
            type: "concept",
            xp: 30,
            status: "available",
          },
          {
            id: "c3",
            title: "색상과 타이포그래피",
            type: "code_along",
            xp: 40,
            status: "locked",
          },
          {
            id: "c4",
            title: "레이아웃 기초",
            type: "code_along",
            xp: 50,
            status: "locked",
          },
          {
            id: "c5",
            title: "CSS 스타일링 퀴즈",
            type: "quiz",
            xp: 35,
            status: "locked",
          },
        ],
      },
      {
        slug: "module-2-3",
        title: "JavaScript 기초",
        description: "웹에 생명을 불어넣는 JavaScript 입문",
        lessons: [
          {
            id: "j1",
            title: "JavaScript란?",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "j2",
            title: "변수와 타입",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "j3",
            title: "함수 기초",
            type: "concept",
            xp: 35,
            status: "locked",
          },
          {
            id: "j4",
            title: "DOM 조작 입문",
            type: "code_along",
            xp: 60,
            status: "locked",
          },
          {
            id: "j5",
            title: "이벤트 핸들링",
            type: "code_along",
            xp: 60,
            status: "locked",
          },
          {
            id: "j6",
            title: "JS 기초 퀴즈",
            type: "quiz",
            xp: 40,
            status: "locked",
          },
        ],
      },
      {
        slug: "module-2-4",
        title: "첫 번째 웹 프로젝트",
        description: "배운 내용을 총동원하여 웹사이트를 만듭니다",
        lessons: [
          {
            id: "p1",
            title: "프로젝트 기획",
            type: "concept",
            xp: 20,
            status: "locked",
          },
          {
            id: "p2",
            title: "HTML/CSS 구현",
            type: "code_along",
            xp: 80,
            status: "locked",
          },
          {
            id: "p3",
            title: "JS 인터랙션 추가",
            type: "project",
            xp: 120,
            status: "locked",
          },
        ],
      },
    ],
  },
  javascript: {
    title: "\u26A1 가지 — JavaScript",
    icon: "\u26A1",
    subtitle: "웹을 동적으로 만드는 마법",
    description:
      "JavaScript의 핵심 개념부터 비동기 프로그래밍, 모던 ES6+ 문법까지 깊이 있게 학습합니다.",
    difficulty: "초급",
    estimatedHours: 40,
    progress: 12,
    modules: [
      {
        slug: "js-core",
        title: "JavaScript 핵심 문법",
        description: "타입, 연산자, 제어문을 마스터합니다",
        lessons: [
          {
            id: "js1",
            title: "자료형 깊이 파기",
            type: "concept",
            xp: 35,
            status: "completed",
          },
          {
            id: "js2",
            title: "연산자와 표현식",
            type: "concept",
            xp: 30,
            status: "completed",
          },
          {
            id: "js3",
            title: "조건문과 반복문",
            type: "code_along",
            xp: 50,
            status: "available",
          },
          {
            id: "js4",
            title: "핵심 문법 퀴즈",
            type: "quiz",
            xp: 40,
            status: "locked",
          },
        ],
      },
      {
        slug: "js-functions",
        title: "함수와 스코프",
        description: "함수 선언, 화살표 함수, 클로저까지",
        lessons: [
          {
            id: "js5",
            title: "함수 선언과 표현식",
            type: "concept",
            xp: 35,
            status: "locked",
          },
          {
            id: "js6",
            title: "화살표 함수",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "js7",
            title: "스코프와 클로저",
            type: "concept",
            xp: 45,
            status: "locked",
          },
          {
            id: "js8",
            title: "콜백 함수 실습",
            type: "code_along",
            xp: 60,
            status: "locked",
          },
        ],
      },
      {
        slug: "js-objects",
        title: "객체와 배열",
        description: "데이터를 구조화하는 방법",
        lessons: [
          {
            id: "js9",
            title: "객체 리터럴",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "js10",
            title: "배열 메서드 마스터",
            type: "code_along",
            xp: 60,
            status: "locked",
          },
          {
            id: "js11",
            title: "구조 분해 할당",
            type: "concept",
            xp: 35,
            status: "locked",
          },
          {
            id: "js12",
            title: "데이터 처리 챌린지",
            type: "challenge",
            xp: 100,
            status: "locked",
          },
        ],
      },
      {
        slug: "js-async",
        title: "비동기 프로그래밍",
        description: "Promise, async/await 완전 정복",
        lessons: [
          {
            id: "js13",
            title: "콜백과 Promise",
            type: "concept",
            xp: 40,
            status: "locked",
          },
          {
            id: "js14",
            title: "async/await",
            type: "concept",
            xp: 40,
            status: "locked",
          },
          {
            id: "js15",
            title: "API 호출 실습",
            type: "code_along",
            xp: 70,
            status: "locked",
          },
          {
            id: "js16",
            title: "비동기 챌린지",
            type: "challenge",
            xp: 100,
            status: "locked",
          },
        ],
      },
      {
        slug: "js-project",
        title: "JavaScript 프로젝트",
        description: "투두 앱을 만들며 실력을 검증합니다",
        lessons: [
          {
            id: "js17",
            title: "투두 앱 만들기",
            type: "project",
            xp: 200,
            status: "locked",
          },
        ],
      },
    ],
  },
  python: {
    title: "\uD83D\uDC0D 뿌리 — Python",
    icon: "\uD83D\uDC0D",
    subtitle: "데이터와 자동화의 세계로",
    description:
      "Python의 기초 문법부터 파일 처리, 데이터 분석 입문까지 학습합니다.",
    difficulty: "초급",
    estimatedHours: 30,
    progress: 0,
    modules: [
      {
        slug: "py-basics",
        title: "Python 기초 문법",
        description: "Python의 기본 문법과 자료형을 배웁니다",
        lessons: [
          {
            id: "py1",
            title: "Python 설치와 실행",
            type: "concept",
            xp: 20,
            status: "available",
          },
          {
            id: "py2",
            title: "변수와 자료형",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "py3",
            title: "연산자와 문자열",
            type: "code_along",
            xp: 40,
            status: "locked",
          },
          {
            id: "py4",
            title: "기초 퀴즈",
            type: "quiz",
            xp: 30,
            status: "locked",
          },
        ],
      },
      {
        slug: "py-control",
        title: "제어 흐름",
        description: "조건문, 반복문, 예외 처리",
        lessons: [
          {
            id: "py5",
            title: "if/elif/else",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "py6",
            title: "for와 while",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "py7",
            title: "리스트 컴프리헨션",
            type: "code_along",
            xp: 50,
            status: "locked",
          },
          {
            id: "py8",
            title: "예외 처리",
            type: "concept",
            xp: 35,
            status: "locked",
          },
        ],
      },
      {
        slug: "py-functions",
        title: "함수와 모듈",
        description: "재사용 가능한 코드 작성법",
        lessons: [
          {
            id: "py9",
            title: "함수 정의와 호출",
            type: "concept",
            xp: 35,
            status: "locked",
          },
          {
            id: "py10",
            title: "매개변수와 반환값",
            type: "code_along",
            xp: 45,
            status: "locked",
          },
          {
            id: "py11",
            title: "모듈과 패키지",
            type: "concept",
            xp: 30,
            status: "locked",
          },
        ],
      },
      {
        slug: "py-data",
        title: "데이터 다루기",
        description: "파일 입출력과 데이터 처리 기초",
        lessons: [
          {
            id: "py12",
            title: "파일 읽기/쓰기",
            type: "code_along",
            xp: 50,
            status: "locked",
          },
          {
            id: "py13",
            title: "JSON 데이터 처리",
            type: "code_along",
            xp: 50,
            status: "locked",
          },
          {
            id: "py14",
            title: "데이터 분석 입문",
            type: "code_along",
            xp: 60,
            status: "locked",
          },
          {
            id: "py15",
            title: "Python 미니 프로젝트",
            type: "project",
            xp: 150,
            status: "locked",
          },
        ],
      },
    ],
  },
  algorithm: {
    title: "\uD83E\uDDE0 열매 — 알고리즘",
    icon: "\uD83E\uDDE0",
    subtitle: "문제 해결 능력을 키우세요",
    description:
      "정렬, 탐색, 그래프, DP 등 핵심 알고리즘과 자료구조를 체계적으로 학습합니다.",
    difficulty: "중급",
    estimatedHours: 60,
    progress: 0,
    modules: [
      {
        slug: "algo-basics",
        title: "알고리즘 기초",
        description: "시간/공간 복잡도와 Big-O 표기법",
        lessons: [
          {
            id: "a1",
            title: "알고리즘이란?",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "a2",
            title: "시간 복잡도",
            type: "concept",
            xp: 40,
            status: "locked",
          },
          {
            id: "a3",
            title: "공간 복잡도",
            type: "concept",
            xp: 35,
            status: "locked",
          },
        ],
      },
      {
        slug: "algo-sort",
        title: "정렬 알고리즘",
        description: "버블, 선택, 삽입, 퀵, 병합 정렬",
        lessons: [
          {
            id: "a4",
            title: "기본 정렬 알고리즘",
            type: "concept",
            xp: 40,
            status: "locked",
          },
          {
            id: "a5",
            title: "고급 정렬 알고리즘",
            type: "concept",
            xp: 50,
            status: "locked",
          },
          {
            id: "a6",
            title: "정렬 구현 실습",
            type: "code_along",
            xp: 70,
            status: "locked",
          },
          {
            id: "a7",
            title: "정렬 챌린지",
            type: "challenge",
            xp: 120,
            status: "locked",
          },
        ],
      },
      {
        slug: "algo-search",
        title: "탐색과 자료구조",
        description: "스택, 큐, 해시, 이진 탐색",
        lessons: [
          {
            id: "a8",
            title: "스택과 큐",
            type: "concept",
            xp: 40,
            status: "locked",
          },
          {
            id: "a9",
            title: "해시 테이블",
            type: "concept",
            xp: 45,
            status: "locked",
          },
          {
            id: "a10",
            title: "이진 탐색",
            type: "code_along",
            xp: 60,
            status: "locked",
          },
          {
            id: "a11",
            title: "트리와 그래프",
            type: "concept",
            xp: 50,
            status: "locked",
          },
        ],
      },
      {
        slug: "algo-dp",
        title: "동적 프로그래밍",
        description: "메모이제이션과 타뷸레이션",
        lessons: [
          {
            id: "a12",
            title: "DP 개념 이해",
            type: "concept",
            xp: 50,
            status: "locked",
          },
          {
            id: "a13",
            title: "피보나치와 계단 오르기",
            type: "code_along",
            xp: 70,
            status: "locked",
          },
          {
            id: "a14",
            title: "DP 챌린지",
            type: "challenge",
            xp: 150,
            status: "locked",
          },
        ],
      },
    ],
  },
  "vibe-coding": {
    title: "\uD83C\uDFB5 꽃 — 바이브코딩",
    icon: "\uD83C\uDFB5",
    subtitle: "AI와 함께 창작하는 코딩",
    description:
      "Cursor, Claude Code 등 AI 도구를 활용한 차세대 코딩 방법론. 프롬프트 엔지니어링부터 AI 페어 프로그래밍까지.",
    difficulty: "고급",
    estimatedHours: 25,
    progress: 0,
    modules: [
      {
        slug: "vibe-intro",
        title: "바이브코딩 입문",
        description: "AI 코딩 도구의 세계를 소개합니다",
        lessons: [
          {
            id: "v1",
            title: "바이브코딩이란?",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "v2",
            title: "AI 코딩 도구 비교",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "v3",
            title: "첫 AI 코딩 체험",
            type: "code_along",
            xp: 50,
            status: "locked",
          },
        ],
      },
      {
        slug: "vibe-prompt",
        title: "프롬프트 엔지니어링",
        description: "AI에게 효과적으로 지시하는 방법",
        lessons: [
          {
            id: "v4",
            title: "좋은 프롬프트 작성법",
            type: "concept",
            xp: 40,
            status: "locked",
          },
          {
            id: "v5",
            title: "컨텍스트 관리",
            type: "concept",
            xp: 35,
            status: "locked",
          },
          {
            id: "v6",
            title: "프롬프트 실습",
            type: "code_along",
            xp: 60,
            status: "locked",
          },
          {
            id: "v7",
            title: "프롬프트 퀴즈",
            type: "quiz",
            xp: 40,
            status: "locked",
          },
        ],
      },
      {
        slug: "vibe-project",
        title: "AI 페어 프로그래밍 프로젝트",
        description: "AI와 함께 실제 프로젝트를 완성합니다",
        lessons: [
          {
            id: "v8",
            title: "프로젝트 설계",
            type: "concept",
            xp: 30,
            status: "locked",
          },
          {
            id: "v9",
            title: "AI와 함께 개발",
            type: "code_along",
            xp: 80,
            status: "locked",
          },
          {
            id: "v10",
            title: "바이브코딩 프로젝트",
            type: "project",
            xp: 200,
            status: "locked",
          },
        ],
      },
    ],
  },
};

const difficultyColor: Record<string, string> = {
  입문: "bg-green-500/20 text-green-400",
  초급: "bg-cyan-500/20 text-cyan-400",
  중급: "bg-violet-500/20 text-violet-400",
  고급: "bg-red-500/20 text-red-400",
};

export default function TrackDetailPage({
  params,
}: {
  params: Promise<{ trackSlug: string }>;
}) {
  const { trackSlug } = use(params);
  const info = allTracks[trackSlug] || allTracks["html-css"];
  const totalLessons = info.modules.reduce((a, m) => a + m.lessons.length, 0);
  const completedLessons = info.modules.reduce(
    (a, m) => a + m.lessons.filter((l) => l.status === "completed").length,
    0,
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link
        href="/tracks"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> 트랙 목록
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-white/10 bg-[#0F0F23]/80 p-6"
      >
        <div className="flex items-start gap-4">
          <span className="text-5xl">{info.icon}</span>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-2xl font-bold text-white">{info.title}</h1>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs font-medium",
                  difficultyColor[info.difficulty],
                )}
              >
                {info.difficulty}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {info.subtitle}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {info.description}
            </p>

            {/* Progress overview bar */}
            <div className="mt-3">
              <div className="mb-1 flex justify-between text-xs">
                <span className="text-muted-foreground">
                  {completedLessons}/{totalLessons} 레슨 완료
                </span>
                <span className="text-violet-400">{info.progress}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-600 to-cyan-400 transition-all"
                  style={{ width: `${info.progress}%` }}
                />
              </div>
            </div>

            <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" /> 약 {info.estimatedHours}시간
              </span>
              <span className="flex items-center gap-1">
                <BookOpen className="h-3 w-3" /> {totalLessons}개 레슨
              </span>
              <span className="flex items-center gap-1">
                <Trophy className="h-3 w-3" /> {info.modules.length}개 모듈
              </span>
            </div>
            {info.progress > 0 && info.progress < 100 && (
              <button className="mt-4 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90">
                이어서 학습하기
              </button>
            )}
            {info.progress === 0 && (
              <button className="mt-4 rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-5 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90">
                학습 시작하기
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* Module list */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-white">커리큘럼</h2>
        <ModuleList modules={info.modules} trackSlug={trackSlug} />

        {/* Track project badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 flex items-center gap-3 rounded-xl border border-yellow-400/20 bg-[#0F0F23]/80 p-4"
        >
          <Trophy className="h-6 w-6 text-yellow-400" />
          <div>
            <p className="font-semibold text-white">트랙 프로젝트</p>
            <p className="text-xs text-muted-foreground">
              모든 모듈을 완료하면 트랙 프로젝트에 도전할 수 있습니다
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
