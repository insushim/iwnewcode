"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Send, CheckCircle, XCircle, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { ChallengeTimer } from "@/components/features/challenge/challenge-timer";
import { SolutionCompare } from "@/components/features/challenge/solution-compare";

const MonacoEditor = dynamic(
  () => import("@monaco-editor/react").then((m) => m.default),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-80 items-center justify-center bg-[#0F0F23] text-gray-400">
        에디터 로딩 중...
      </div>
    ),
  },
);

const TODAY_CHALLENGE = {
  id: "today",
  title: "두 수의 합 찾기",
  difficulty: "medium" as const,
  description: `정수 배열 nums와 정수 target이 주어졌을 때, 합이 target이 되는 두 수의 인덱스를 반환하세요.\n\n예시:\nnums = [2, 7, 11, 15], target = 9\n출력: [0, 1] (nums[0] + nums[1] = 9)`,
  starterCode: `function twoSum(nums, target) {\n  // 여기에 코드를 작성하세요\n\n}`,
  optimalSolution: `function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) {\n      return [map.get(complement), i];\n    }\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
  xpReward: 100,
  stats: { totalSubmissions: 1234, successRate: 67, avgTime: "12:34" },
};

const DIFFICULTY_COLORS = {
  easy: "bg-green-500/20 text-green-400",
  medium: "bg-yellow-500/20 text-yellow-400",
  hard: "bg-red-500/20 text-red-400",
};
const DIFFICULTY_LABELS = { easy: "쉬움", medium: "보통", hard: "어려움" };

export default function TodayChallengePage() {
  const [code, setCode] = useState(TODAY_CHALLENGE.starterCode);
  const [submitted, setSubmitted] = useState(false);
  const [testResults, setTestResults] = useState<
    Array<{ input: string; expected: string; actual: string; passed: boolean }>
  >([]);
  const [showSolution, setShowSolution] = useState(false);

  const handleSubmit = () => {
    setTestResults([
      {
        input: "twoSum([2,7,11,15], 9)",
        expected: "[0,1]",
        actual: "[0,1]",
        passed: true,
      },
      {
        input: "twoSum([3,2,4], 6)",
        expected: "[1,2]",
        actual: "[1,2]",
        passed: true,
      },
      {
        input: "twoSum([3,3], 6)",
        expected: "[0,1]",
        actual: "[0,1]",
        passed: true,
      },
    ]);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0F0F23] p-4 text-white md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="mb-1 flex items-center gap-3">
              <h1 className="text-2xl font-bold">{TODAY_CHALLENGE.title}</h1>
              <span
                className={`rounded-full px-3 py-0.5 text-xs font-medium ${DIFFICULTY_COLORS[TODAY_CHALLENGE.difficulty]}`}
              >
                {DIFFICULTY_LABELS[TODAY_CHALLENGE.difficulty]}
              </span>
            </div>
            <p className="text-sm text-gray-400">
              오늘의 챌린지 · {TODAY_CHALLENGE.xpReward} XP
            </p>
          </div>
          <ChallengeTimer />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Problem Description */}
          <div className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-6">
              <h2 className="mb-3 text-lg font-semibold text-cyan-400">
                문제 설명
              </h2>
              <pre className="whitespace-pre-wrap text-sm leading-relaxed text-gray-300">
                {TODAY_CHALLENGE.description}
              </pre>
            </div>

            {/* Test Results */}
            {testResults.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-white/10 bg-white/5 p-4"
              >
                <h3 className="mb-3 font-semibold">테스트 결과</h3>
                <div className="space-y-2">
                  {testResults.map((test, i) => (
                    <div
                      key={i}
                      className={`flex items-center gap-3 rounded-lg p-3 text-sm ${test.passed ? "bg-green-500/10" : "bg-red-500/10"}`}
                    >
                      {test.passed ? (
                        <CheckCircle className="h-4 w-4 text-green-400" />
                      ) : (
                        <XCircle className="h-4 w-4 text-red-400" />
                      )}
                      <div>
                        <p className="text-gray-300">입력: {test.input}</p>
                        <p className="text-gray-400">
                          기대: {test.expected} · 결과: {test.actual}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Stats after submit */}
            {submitted && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-xl border border-violet-500/30 bg-violet-500/10 p-4"
              >
                <div className="mb-2 flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-400" />
                  <span className="font-semibold">
                    +{TODAY_CHALLENGE.xpReward} XP 획득!
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-center text-sm">
                  <div>
                    <p className="text-lg font-bold text-cyan-400">
                      {TODAY_CHALLENGE.stats.totalSubmissions}
                    </p>
                    <p className="text-xs text-gray-400">총 제출</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-green-400">
                      {TODAY_CHALLENGE.stats.successRate}%
                    </p>
                    <p className="text-xs text-gray-400">성공률</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-violet-400">
                      {TODAY_CHALLENGE.stats.avgTime}
                    </p>
                    <p className="text-xs text-gray-400">평균 시간</p>
                  </div>
                </div>
                <Button
                  onClick={() => setShowSolution(true)}
                  variant="outline"
                  className="mt-3 w-full"
                  size="sm"
                >
                  최적 솔루션 비교하기
                </Button>
              </motion.div>
            )}
          </div>

          {/* Editor */}
          <div className="space-y-4">
            <div className="h-80 overflow-hidden rounded-xl border border-white/10">
              <MonacoEditor
                height="100%"
                language="javascript"
                theme="vs-dark"
                value={code}
                onChange={(v) => setCode(v || "")}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  scrollBeyondLastLine: false,
                }}
              />
            </div>
            <Button
              onClick={handleSubmit}
              className="w-full bg-violet-600 hover:bg-violet-700"
              size="lg"
              disabled={submitted}
            >
              <Send className="mr-2 h-4 w-4" />{" "}
              {submitted ? "제출 완료" : "제출하기"}
            </Button>
          </div>
        </div>

        {showSolution && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <SolutionCompare
              userSolution={code}
              optimalSolution={TODAY_CHALLENGE.optimalSolution}
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
