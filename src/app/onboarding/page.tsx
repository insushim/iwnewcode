"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Rocket, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";

interface Question {
  id: number;
  question: string;
  choices: { label: string; score: number }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "프로그래밍 경험이 있나요?",
    choices: [
      { label: "없어요", score: 0 },
      { label: "HTML 정도", score: 1 },
      { label: "간단한 앱 만들어봤어요", score: 2 },
      { label: "현업 개발자예요", score: 3 },
    ],
  },
  {
    id: 2,
    question: "HTML 태그 중 제목을 나타내는 것은?",
    choices: [
      { label: "<h1>", score: 1 },
      { label: "<p>", score: 0 },
      { label: "<div>", score: 0 },
      { label: "모르겠어요", score: 0 },
    ],
  },
  {
    id: 3,
    question: "이 코드의 출력 결과는?\nprint(2 + 3)",
    choices: [
      { label: "5", score: 1 },
      { label: '"2 + 3"', score: 0 },
      { label: "23", score: 0 },
      { label: "모르겠어요", score: 0 },
    ],
  },
  {
    id: 4,
    question: "CSS에서 글자 색을 바꾸는 속성은?",
    choices: [
      { label: "color", score: 1 },
      { label: "font-size", score: 0 },
      { label: "margin", score: 0 },
      { label: "모르겠어요", score: 0 },
    ],
  },
  {
    id: 5,
    question: "JavaScript에서 변수를 선언하는 키워드는?",
    choices: [
      { label: "let", score: 1 },
      { label: "print", score: 0 },
      { label: "class", score: 0 },
      { label: "모르겠어요", score: 0 },
    ],
  },
  {
    id: 6,
    question: "함수(function)란?",
    choices: [
      { label: "재사용 가능한 코드 묶음", score: 1 },
      { label: "변수의 한 종류", score: 0 },
      { label: "CSS 속성", score: 0 },
      { label: "모르겠어요", score: 0 },
    ],
  },
  {
    id: 7,
    question: "배열에서 첫 번째 요소의 인덱스는?",
    choices: [
      { label: "0", score: 1 },
      { label: "1", score: 0 },
      { label: "-1", score: 0 },
      { label: "모르겠어요", score: 0 },
    ],
  },
  {
    id: 8,
    question: "API가 무엇인지 아시나요?",
    choices: [
      { label: "프로그램 간 통신 규약", score: 1 },
      { label: "프로그래밍 언어", score: 0 },
      { label: "데이터베이스", score: 0 },
      { label: "모르겠어요", score: 0 },
    ],
  },
  {
    id: 9,
    question: "Git을 사용해 본 적이 있나요?",
    choices: [
      { label: "매일 사용", score: 3 },
      { label: "가끔", score: 2 },
      { label: "들어만 봤어요", score: 1 },
      { label: "처음 들어요", score: 0 },
    ],
  },
  {
    id: 10,
    question: "AI를 활용해 코드를 작성해 본 적이 있나요?",
    choices: [
      { label: "자주 사용", score: 3 },
      { label: "몇 번", score: 2 },
      { label: "관심 있어요", score: 1 },
      { label: "처음 들어요", score: 0 },
    ],
  },
];

interface Track {
  emoji: string;
  name: string;
  description: string;
  color: string;
}

function getTrack(score: number): Track {
  if (score <= 3)
    return {
      emoji: "\u{1F331}",
      name: "씨앗 트랙",
      description:
        "프로그래밍의 기초부터 차근차근 시작합니다. 변수, 조건문, 반복문을 배우며 코딩의 재미를 느껴보세요!",
      color: "text-green-400",
    };
  if (score <= 7)
    return {
      emoji: "\u{1F33F}",
      name: "새싹 트랙",
      description:
        "기초 지식이 있으시네요! 함수, 배열, 객체를 활용한 실전 프로젝트로 실력을 키워보세요.",
      color: "text-emerald-400",
    };
  if (score <= 12)
    return {
      emoji: "\u{1F333}",
      name: "나무 트랙",
      description:
        "탄탄한 기본기를 갖추고 계시네요! 알고리즘과 자료구조, 그리고 실전 웹 개발에 도전해보세요.",
      color: "text-cyan-400",
    };
  return {
    emoji: "\u{1F680}",
    name: "로켓 트랙",
    description:
      "이미 실력자시네요! 시스템 설계, AI 활용, 고급 알고리즘으로 한 단계 더 성장하세요.",
    color: "text-violet-400",
  };
}

export default function OnboardingPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [isComplete, setIsComplete] = useState(false);

  const totalQuestions = questions.length;
  const progress =
    ((currentQuestion + (isComplete ? 1 : 0)) / totalQuestions) * 100;

  const handleNext = useCallback(() => {
    if (selectedChoice === null) return;
    const newAnswers = [...answers, selectedChoice];
    setAnswers(newAnswers);
    setSelectedChoice(null);

    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setIsComplete(true);
    }
  }, [selectedChoice, answers, currentQuestion, totalQuestions]);

  const handleBack = useCallback(() => {
    if (currentQuestion > 0) {
      setSelectedChoice(answers[answers.length - 1]);
      setAnswers((prev) => prev.slice(0, -1));
      setCurrentQuestion((prev) => prev - 1);
    }
  }, [currentQuestion, answers]);

  const totalScore = answers.reduce((sum, s) => sum + s, 0);
  const track = getTrack(totalScore);

  return (
    <div className="flex min-h-screen flex-col bg-[#0F0F23]">
      {/* Progress bar */}
      <div className="fixed left-0 right-0 top-0 z-50">
        <div className="h-1 w-full bg-white/10">
          <motion.div
            className="h-full bg-gradient-to-r from-violet-600 to-cyan-500"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center p-4 pt-8">
        <div className="w-full max-w-xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <Rocket className="mx-auto mb-3 h-10 w-10 text-violet-400" />
            <h1 className="text-2xl font-bold text-white">레벨 테스트</h1>
            <p className="mt-1 text-sm text-gray-400">
              {isComplete
                ? "분석 완료!"
                : `${currentQuestion + 1} / ${totalQuestions}`}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {!isComplete ? (
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.25 }}
                className="rounded-2xl border border-violet-500/20 bg-white/[0.03] p-8 backdrop-blur-sm"
              >
                <h2 className="mb-6 whitespace-pre-line text-xl font-bold text-white">
                  {questions[currentQuestion].question}
                </h2>
                <div className="space-y-3">
                  {questions[currentQuestion].choices.map((choice, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedChoice(choice.score)}
                      className={`w-full rounded-xl border p-4 text-left text-sm transition-all ${
                        selectedChoice === choice.score
                          ? "border-violet-500 bg-violet-500/10 text-white"
                          : "border-white/10 bg-white/[0.02] text-gray-300 hover:border-white/20 hover:bg-white/[0.05]"
                      }`}
                    >
                      <span className="mr-2 text-gray-500">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {choice.label}
                    </button>
                  ))}
                </div>

                <div className="mt-8 flex justify-between">
                  <Button
                    variant="ghost"
                    onClick={handleBack}
                    disabled={currentQuestion === 0}
                    className="gap-1 text-gray-400"
                  >
                    <ArrowLeft className="h-4 w-4" /> 이전
                  </Button>
                  <Button
                    onClick={handleNext}
                    disabled={selectedChoice === null}
                    className="gap-1 bg-violet-600 hover:bg-violet-700"
                  >
                    {currentQuestion === totalQuestions - 1 ? "완료" : "다음"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-violet-500/20 bg-white/[0.03] p-8 text-center backdrop-blur-sm"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="mb-4 text-6xl"
                >
                  {track.emoji}
                </motion.div>

                <h2 className="text-2xl font-bold text-white">
                  <span className={track.color}>{track.name}</span>을
                  추천합니다!
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  {track.description}
                </p>

                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                    <Sparkles className="h-4 w-4 text-yellow-400" />
                    테스트 점수: {totalScore}점
                  </div>
                </div>

                <Button
                  onClick={() => router.push("/dashboard")}
                  className="mt-6 gap-2 bg-violet-600 px-8 hover:bg-violet-700"
                  size="lg"
                >
                  <Rocket className="h-4 w-4" /> 학습 시작하기
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
